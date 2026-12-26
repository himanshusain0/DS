import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Container } from "@/components/common/container";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return {
    title: product?.name ?? "Product not found",
    description: product
      ? `${product.name}, ${product.size}. ${product.description}`
      : "The requested DIOMIR Professional product could not be found.",
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const relatedProducts = products.filter((item) => item.slug !== product.slug);

  return (
    <>
      <Breadcrumb current={product.name} />
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_.9fr] lg:gap-14">
            <div className="rounded-[2rem] border border-border/70 bg-secondary p-3 sm:p-5">
              <Image
                src={product.image}
                alt={product.name}
                width={1024}
                height={1536}
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="mx-auto h-[min(58svh,520px)] min-h-[280px] w-full rounded-[1.5rem] object-contain sm:h-[min(68vh,620px)] sm:min-h-0"
              />
            </div>

            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">{product.category} · Advance Repair</p>
              <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h1>
              <p className="mt-4 text-base leading-7 text-muted-foreground">{product.description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold">{product.size}</span>
                <span className="rounded-full bg-secondary px-4 py-2 text-sm font-medium">Salon exclusive range</span>
              </div>

              <div className="mt-7 border-y border-border py-5">
                <p className="text-xs font-semibold uppercase tracking-[.16em] text-muted-foreground">MRP</p>
                <p className="mt-1 font-heading text-4xl font-semibold">INR {product.price}</p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contact?product=${product.slug}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Enquire Now <ArrowUpRight size={17} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Contact Us
                </Link>
              </div>

              <section className="mt-9" aria-labelledby="product-highlights">
                <h2 id="product-highlights" className="font-heading text-2xl font-semibold">Product highlights</h2>
                <ul className="mt-4 space-y-3">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      <Check size={17} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-8 rounded-2xl border border-[var(--brand-gold)]/30 bg-white/70 p-4 text-sm leading-6 text-muted-foreground">
                Please follow the directions printed on the product packaging. Refer to the label for the complete ingredient list.
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Continue your routine</p>
              <h2 className="mt-3 font-heading text-4xl font-semibold">Explore the rest of the range.</h2>
            </div>
            <Link href="/products" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">
              All products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.slug} product={relatedProduct} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
