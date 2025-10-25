import React from 'react';
import Link from 'next/link';
import { useGetCategoriesQuery } from '@/lib/features/categoryApi';
import Button from '@/components/base/Button';
import Loading from '@/components/common/Loading';
import CategoryCard from '@/components/cards/CategoryCard';

const CategorySection = () => {
  const { data: categories, isLoading, error } = useGetCategoriesQuery({ offset: 0, limit: 10 });
  if (isLoading) {
    return <Loading />;
  }

  return (
    <section className="py-10 px-4 container mx-auto ">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
        Shop by Category
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mb-6'>
        {categories?.map((category: any) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
      <Link href="/categories" className='flex justify-center'>
        <Button variant="outlined">View all</Button>
      </Link>
    </section>
  );
};

export default CategorySection;
