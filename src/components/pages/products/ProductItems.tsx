'use client';

import React, { useEffect, useState } from 'react';
import Pagination from '@/components/base/Pagination';
import Search from '@/components/base/Search';
import ProductsCard from '@/components/cards/ProductsCard';
import Loading from '@/components/common/Loading';
import {
  useGetProductCountsQuery,
  useGetProductsQuery
} from '@/lib/features/productApi';
import { useSearchParams, useRouter } from 'next/navigation';

const ProductItems = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [page, setPage] = useState(1);
  const limit = 10;
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const searchQuery = searchParams.get('search') || '';
  const offset = (currentPage - 1) * limit;
  const isSearching = !!searchQuery;

  // const { data: searchedProducts = [], isLoading } =
  //   useGetProductsQuery({ search: searchQuery }, { skip: !isSearching });

  const { data: paginatedProducts = [], isLoading } =
    useGetProductsQuery({ offset, limit }, { skip: isSearching });

  // 🔹 Fetch total products count
  // const { data: totalCount } = useGetProductCountsQuery();

  // const isLoading = isSearchLoading || isProductsLoading;
  // const displayData = isSearching ? searchedProducts : paginatedProducts;


  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set('search', query);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    router.push(`?${params.toString()}`, { scroll: false });
  };

  if (isLoading) return <Loading />;

  return (
    <section className="py-10 container mx-auto px-4 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Products</h2>
        <Search placeholder="Search products..." onSearch={handleSearch} />
      </div>

      {paginatedProducts?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
          {paginatedProducts.map((product: any) => (
            <ProductsCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">No products found</p>
      )}

      {!isSearching && (
        <Pagination
          totalItems={100}
          pageSize={limit}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          color="primary"
          size="small"
        />
      )}
    </section>
  );
};

export default ProductItems;
