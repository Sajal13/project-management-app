import React from 'react';
import Link from 'next/link';
import Button from '@/components/base/Button';
import Image from 'next/image';
import BannerImage from '@/assets/images/illustration/1.webp';

const HomepageBanner = () => {
  return (
    <section className="bg-primary-lighter py-6 min-h-[80vh] flex items-center">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 px-4 place-items-center h-full">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Premium Seller
          </h2>
          <p className="font-medium md:text-lg mb-6">
            Trusted and high quality service from best seller
          </p>
          <Link href="#">
            <Button color="warning">Learn More</Button>
          </Link>
        </div>
        <div className="hidden md:block">
          <Image
            src={BannerImage}
            alt="banner"
            height={400}
            width={400}
            className="object-cover h-auto w-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default HomepageBanner;
