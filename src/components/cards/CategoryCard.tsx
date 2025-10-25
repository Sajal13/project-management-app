import React from 'react';
import { Category } from '@/types/response';
import Link from 'next/link';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <>
      <Link
        href={`/products?categoryId=${category.id}`}
        key={category.id}
        className="rounded-lg p-4 flex flex-col items-center group hover:shadow-lg transition-shadow duration-300"
      >
        <div className='w-full h-90 mb-2'>
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="text-lg font-medium">{category.name}</h3>
      </Link>
    </>
  );
};

export default CategoryCard;
