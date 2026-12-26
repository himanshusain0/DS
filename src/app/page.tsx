import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { BrandHighlightsStrip } from "@/components/home/brand-highlights-strip";
import { BrandIntroduction } from "@/components/home/brand-introduction";
import { FeaturedProductsSection } from "@/components/home/featured-products-section";
import { HairCareRoutineSection } from "@/components/home/hair-care-routine-section";
import { IngredientsSpotlight } from "@/components/home/ingredients-spotlight";
import { ProductBenefitsSection } from "@/components/home/product-benefits-section";
import { CustomerReviewsSection } from "@/components/home/customer-reviews-section";
import { HairCareGuideSection } from "@/components/home/hair-care-guide-section";
import { FAQSection } from "@/components/home/faq-section";
import { SalonPartnershipSection } from "@/components/home/salon-partnership-section";
import { ContactCTASection } from "@/components/home/contact-cta-section";
export const metadata: Metadata = {
  title: "Prestige Hair Care",
  description:
    "Rediscover the Beauty of Your Hair with DIOMIR Professional. Explore our Advance Repair shampoo, conditioner and hair serum.",
};
export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandHighlightsStrip />
      <BrandIntroduction />
      <FeaturedProductsSection />
      <HairCareRoutineSection />
      <IngredientsSpotlight />
      <ProductBenefitsSection />
      <CustomerReviewsSection />
      <HairCareGuideSection />
      <FAQSection />
      <SalonPartnershipSection />
      <ContactCTASection />
    </>
  );
}
