'use client';

import React, { MouseEvent } from 'react';
import { Product } from '@/types/response';
import Link from 'next/link';
import Swiper from '@/components/base/Swiper';
import { SwiperSlide } from 'swiper/react';
import { currencyFormat } from '@/lib/utils/helpers';
import PlaceholderImage from '@/assets/images/illustration/2.webp';
import Button from '@/components/base/Button';
import { FaCartPlus } from 'react-icons/fa';

interface ProductsCardProps {
  product: Product;
}

const ProductsCard = ({ product }: ProductsCardProps) => {
  const handleCartClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log(`Added product ${product.id} to cart`);
  };
  return (
    <Link
      href={`/product/${product.id}`}
      className="bg-primary-lighter hover:shadow-xl p-6 rounded-2xl transition-shadow duration-300 block"
    >
      <div className="w-full flex items-center justify-center">
        <Swiper
          loop={product.images && product.images.length > 1}
          autoplay={true}
          slidesPerView={1}
          navigation={false}
          pagination
        >
          {product.images ? (
            product.images.map((imageUrl, index) => (
              <SwiperSlide key={index}>
                <div className="w-full h-[25rem]">
                  <img
                    src={imageUrl ? imageUrl : PlaceholderImage.src}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div className="w-full h-[25rem]">
                <img
                  src={PlaceholderImage.src}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </div>
      <h3 className="md:text-lg font-semibold mb-2 mt-6 capitalize">
        {product.name}
      </h3>
      <div className="flex justify-between items-center gap-4">
        <p className="text-lg md:text-xl font-medium">
          {currencyFormat(product.price)}
        </p>
        <Button color="success" onClick={handleCartClick}>
          <FaCartPlus className="text-xl" />
        </Button>
      </div>
    </Link>
  );
};

export default ProductsCard;
