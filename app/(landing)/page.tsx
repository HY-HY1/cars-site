import React from "react";

import { Hero } from "./sections/Hero";
import TestimonialsSection from "./sections/reviews";
import ProductCard from "./sections/ProductCard";
import { CTASection } from "./sections/CTA";

import { PurchaseProcess } from "./sections/PurchaseProcess";


export default async function Page() {

  const product = await getProductData()

  return (
    <div>
      <Hero />
      <TestimonialsSection />
      {/* <TikTokSection /> */}


      <div id="pricing">
        <ProductCard
          product={product}
          publishableKey={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
          returnUrl={`${process.env.NEXT_PUBLIC_BASE_URL}/success`}
        />
      </div>

      <PurchaseProcess />

      <CTASection />
    </div>
  );
}
