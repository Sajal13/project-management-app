'use client';

import React from 'react';
import HomepageBanner from './HomepageBanner';
import CategorySection from './CategorySection';
import ProductSection from './ProductsSection';

const HomepageContainer = () => {
  return (
    <>
      <HomepageBanner />
      <CategorySection />
      <ProductSection />
    </>
  );
};

export default HomepageContainer;
