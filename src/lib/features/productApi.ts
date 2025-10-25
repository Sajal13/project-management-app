import { setProducts } from '@/lib/store/slice/productSlice';
import { api } from './api';
import { Product } from '@/types/response';

export const productApi = api.injectEndpoints({
  endpoints: builder => ({
    getProducts: builder.query<
      Product[],
      {
        offset?: number;
        limit?: number;
        categoryId?: string;
        search?: string;
      }
    >({
      // The query function is correct for handling search vs. pagination parameters
      query: ({ offset = 0, limit = 10, search = '', categoryId }) => {
        const params = new URLSearchParams();

        if (search) {
          // If searching, only send the search query. API must return all results.
          params.append('search', search);
        } else {
          // If NOT searching, send pagination parameters
          params.append('offset', offset.toString());
          params.append('limit', limit.toString());
        }

        // Include categoryId if present
        if (categoryId) {
          params.append('categoryId', categoryId);
        }

        return `/products?${params.toString()}`;
      },

      // ⭐️ FIX: Remove custom caching options for simple pagination
      // This is the most likely cause of conflict. We want RTK Query
      // to use the full query object (including offset/limit/search)
      // as the cache key.

      /*
      // REMOVED (or commented out):
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems) => {
        return newItems;
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.offset !== previousArg?.offset;
      },
      */

      // OPTIONAL: Use a tag to manage invalidation (RECOMMENDED)

      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setProducts(data));
        } catch (error) {
          console.error('Failed to fetch products:', error);
        }
      }
    }),

    getProductCounts: builder.query<number, void>({
      query: () => '/products',
      transformResponse: (response: Product[]) => response.length,
      async onQueryStarted(_, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
          console.error('Failed to fetch products:', error);
        }
      }
    }),

    getProductById: builder.query<Product, string>({
      query: id => `/products/${id}`,
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setProducts([data]));
        } catch (error) {
          console.error('Failed to fetch product by ID:', error);
        }
      }
    }),

    createProduct: builder.mutation<Product, Partial<Product>>({
      query: body => ({
        url: '/products',
        method: 'POST',
        body
      }),
    }),

    updateProduct: builder.mutation<
      Product,
      { id: string; data: Partial<Product> }
    >({
      query: ({ id, data }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: data
      }),
    }),

    deleteProduct: builder.mutation<{ success: boolean; id: string }, string>({
      query: id => ({
        url: `/products/${id}`,
        method: 'DELETE'
      })
    })
  }),
  overrideExisting: false
});

export const {
  useGetProductsQuery,
  useGetProductCountsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation
} = productApi;
