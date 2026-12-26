import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Container } from "@/components/common/container";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb current="Products" />
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">DIOMIR Professional</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold sm:text-6xl">Our Products</h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            Explore the Advance Repair collection, with product details and pricing in one place.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
