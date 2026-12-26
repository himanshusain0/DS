import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Container } from "@/components/common/container";
import { HairCareGuideCard } from "@/components/hair-care/hair-care-guide-card";
import { hairCareArticles } from "@/data/hair-care-articles";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "Hair Care Guide" };

export default function HairCarePage() {
  return (
    <>
      <div className="pt-6 sm:pt-8">
        <Breadcrumb current="Hair Care" />
      </div>

      <section className="relative isolate overflow-hidden bg-[#30241C] text-[var(--brand-ivory)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-44 -z-10 size-[32rem] rounded-full border border-[var(--brand-gold)]/20" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-24 -z-10 size-[22rem] rounded-full border border-[var(--brand-gold)]/15" />
        <Container className="relative grid items-end gap-10 py-14 sm:py-18 md:grid-cols-[1fr_auto] md:gap-12 lg:py-24">
          <FadeIn className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-[var(--brand-gold)]">The DIOMIR journal</p>
            <h1 className="mt-4 max-w-3xl font-heading text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[.98]">
              A little more care, <span className="text-[var(--brand-gold)]">every day.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Practical starting points for a considered hair care routine. Explore each guide, then follow the directions provided with your product.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[400px]:flex-row">
              <Link
                href="/#featured-products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand-ivory)] px-5 text-sm font-semibold text-[#30241C] transition-colors hover:bg-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-ivory)]"
              >
                Explore the range <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
              <Link
                href="#guide-list"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-gold)]"
              >
                Browse the guides <ArrowDown aria-hidden="true" size={16} />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="hidden max-w-56 border-l border-[var(--brand-gold)]/40 pl-5 md:block lg:mb-2">
            <p className="font-heading text-3xl font-medium leading-tight">Nourish.<br />Repair.<br />Restore. Shine.</p>
            <p className="mt-4 text-xs uppercase tracking-[.16em] text-white/55">Your routine, your rhythm</p>
          </FadeIn>
        </Container>
      </section>

      <section id="guide-list" className="section-space scroll-mt-24 bg-background">
        <Container>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Explore the journal</p>
              <h2 className="mt-3 font-heading text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-tight">Guidance for your routine.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                Discover professional hair care tips and simple, step-by-step routines designed to help you make the most of your DIOMIR Professional products. From cleansing and conditioning to the finishing touch, find the right guidance for your hair care needs.
              </p>
            </div>
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-[var(--brand-gold)]" />
              {String(hairCareArticles.length).padStart(2, "0")} helpful guides
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {hairCareArticles.map((article, index) => {
              const recommendedProducts = article.relatedProductSlugs.flatMap((slug) => {
                const product = products.find((item) => item.slug === slug);
                return product ? [product] : [];
              });

              return (
                <HairCareGuideCard
                  key={article.id}
                  article={article}
                  products={recommendedProducts}
                  index={index}
                />
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
            Always follow product label instructions and your salon professional’s aftercare recommendations.
          </p>
        </Container>
      </section>
    </>
  );
}
