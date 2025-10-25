import React from 'react';
import Link from 'next/link';
import { useGetProductsQuery } from '@/lib/features/productApi';
import ProductsCard from '@/components/cards/ProductsCard';
import Button from '@/components/base/Button';

const ProductSection = () => {
  const { data: products } = useGetProductsQuery({ offset: 0, limit: 10 });

  console.log('Fetched categories:', products);

  return (
    <section className="py-10 px-4 container mx-auto ">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
        Shop by Product
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mb-6">
        {products?.map((product: any) => (
          <ProductsCard key={product.id} product={product} />
        ))}
      </div>
      <Link href="/products" className="flex justify-center">
        <Button variant="outlined">View all</Button>
      </Link>
    </section>
  );
};

export default ProductSection;
