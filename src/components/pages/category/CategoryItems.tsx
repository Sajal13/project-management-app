'use client';

import React, { useState } from 'react';
import Pagination from '@/components/base/Pagination';
import Search from '@/components/base/Search';
import CategoryCard from '@/components/cards/CategoryCard';
import Loading from '@/components/common/Loading';
import { useGetCategoriesQuery } from '@/lib/features/categoryApi';

const CategoryItems = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const limit = 10;
  const offset = (currentPage - 1) * limit;

  const { data: searchedCategories = [], isLoading: isSearchLoading } =
    useGetCategoriesQuery({ search: searchQuery }, { skip: !searchQuery });

  const { data: paginatedCategories = [], isLoading: isCategoriesLoading } =
    useGetCategoriesQuery({ offset, limit }, { skip: !!searchQuery });

  const { data: allCategories = [] } = useGetCategoriesQuery(undefined, {
    skip: !!searchQuery
  });

  const isLoading = isSearchLoading || isCategoriesLoading;
  const displayData = searchQuery ? searchedCategories : paginatedCategories;

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <section className="py-10 container mx-auto px-4 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Categories</h2>
        <Search placeholder="Search categories..." onSearch={handleSearch} />
      </div>

      {displayData?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayData.map((category: any) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">No categories found</p>
      )}

      {!searchQuery && (
        <Pagination
          totalItems={allCategories.length}
          pageSize={limit}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          color="primary"
          size="small"
        />
      )}
    </section>
  );
};

export default CategoryItems;
