import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ProductCard } from "@/components/products/product-card";
import { ProductCategories } from "@/components/home/product-categories";
import { products } from "@/data/products";
export function FeaturedProductsSection() {
  return (
    <section
      id="featured-products"
      className="section-space scroll-mt-24 bg-white"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The Advance Repair range"
            title="Meet your everyday essentials"
            description="Explore the shampoo, conditioner and hair serum in the DIOMIR Professional range."
          />
          <ProductCategories />
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 border-b border-[var(--brand-gold)] text-sm font-semibold"
          >
            View All Products <ArrowUpRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
