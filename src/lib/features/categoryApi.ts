import { api } from './api';
import { Category } from '@/types/response';
import { setCategories } from '@/lib/store/slice/categorySlice';

export const categoryApi = api.injectEndpoints({
  endpoints: builder => ({
    getCategories: builder.query<
      Category[],
      { offset?: number; limit?: number; search?: string } | void
    >({
      query: params => {
        if (!params) {
          return '/categories';
        }
        const { offset, limit, search } = params;
        if(search){
          const query = new URLSearchParams({ searchedText: search});
          return `/categories/search?${query.toString()}`;
        }
        const queryParams = new URLSearchParams();
        if (offset !== undefined) {
          queryParams.append('offset', offset.toString());
        }
        if (limit !== undefined) {
          queryParams.append('limit', limit.toString());
        }
        return `/categories?${queryParams.toString()}`;
      },
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCategories(data));
        } catch (error) {
          console.error('Failed to fetch categories:', error);
        }
      }
    }),
    createCategory: builder.mutation<Category, Partial<Category>>({
      query: body => ({
        url: '/categories',
        method: 'POST',
        body
      })
    }),
    updateCategory: builder.mutation<
      Category,
      { id: string; data: Partial<Category> }
    >({
      query: ({ id, data }) => ({
        url: `/categories/${id}`,
        method: 'PUT',
        body: data
      })
    }),
    deleteCategory: builder.mutation<{ success: boolean; id: string }, string>({
      query: id => ({
        url: `/categories/${id}`,
        method: 'DELETE'
      })
    })
  }),
  overrideExisting: false
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation
} = categoryApi;
