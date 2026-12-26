"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { HairCareArticle } from "@/data/hair-care-articles";
import type { Product } from "@/types/product";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function HairCareGuideCard({
  article,
  products,
  index,
}: {
  article: HairCareArticle;
  products: Product[];
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      id={article.slug}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-border/80 bg-white shadow-[0_18px_50px_-42px_rgba(36,36,36,.5)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/60 hover:shadow-[0_25px_55px_-38px_rgba(36,36,36,.32)] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#fffdf8_0%,#F5EFE5_78%)] px-5 sm:h-52">
        <span className="absolute left-4 top-4 z-10 rounded-full border border-[var(--brand-gold)]/35 bg-white/90 px-3 py-1.5 text-[.65rem] font-semibold uppercase tracking-[.14em] text-primary shadow-sm">
          {article.category}
        </span>
        <span aria-hidden="true" className="absolute right-4 top-4 z-10 font-heading text-xl font-semibold text-[var(--brand-gold)]">{article.id}</span>
        <Image
          src={article.image}
          alt={products[0]?.name ?? article.title}
          width={1024}
          height={1536}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-2xl font-semibold leading-tight sm:text-[1.75rem]">{article.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{article.description}</p>

        <div className="mt-5 flex flex-col gap-2 min-[420px]:flex-row">
          <Dialog>
            <DialogTrigger className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Read Full Guide <ArrowUpRight aria-hidden="true" size={16} />
            </DialogTrigger>
            <DialogContent className="max-h-[calc(100dvh-1.25rem)] w-full overflow-y-auto rounded-3xl border border-border bg-background p-0 sm:max-w-2xl">
              <div className="p-5 sm:p-8">
                <DialogHeader className="pr-9 text-left">
                  <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">Guide {article.id} · {article.category}</p>
                  <DialogTitle className="mt-1 text-3xl font-semibold leading-tight sm:text-4xl">{article.title}</DialogTitle>
                  <DialogDescription className="mt-2 text-sm leading-6 sm:text-base sm:leading-7">{article.description}</DialogDescription>
                </DialogHeader>

                <div className="mt-7 grid gap-7 sm:grid-cols-[1.15fr_.85fr] sm:gap-8">
                  <section aria-labelledby={`guide-steps-${article.id}`}>
                    <h4 id={`guide-steps-${article.id}`} className="font-heading text-2xl font-semibold">How to care for your hair</h4>
                    <ol className="mt-4 space-y-3">
                      {article.steps.map((step, stepIndex) => (
                        <li key={step} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[.65rem] font-bold text-primary">{stepIndex + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section aria-labelledby={`guide-tips-${article.id}`} className="rounded-2xl bg-secondary p-4 sm:p-5">
                    <h4 id={`guide-tips-${article.id}`} className="flex items-center gap-2 font-heading text-2xl font-semibold">
                      <Sparkles aria-hidden="true" size={18} className="text-primary" /> Hair care tips
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {article.tips.map((tip) => (
                        <li key={tip} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                          <Check aria-hidden="true" size={15} className="mt-1 shrink-0 text-primary" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section aria-labelledby={`guide-products-${article.id}`} className="mt-8 border-t border-border pt-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h4 id={`guide-products-${article.id}`} className="font-heading text-2xl font-semibold">Recommended products</h4>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">Product use and treatment compatibility depend on the individual label and salon advice.</p>
                    </div>
                    <Link href="/products" className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                      View all products <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {products.map((product) => (
                      <Link
                        key={product.slug}
                        href={product.route}
                        className="group/product flex min-w-0 items-center gap-3 rounded-2xl border border-border/80 bg-white p-3 transition-colors hover:border-[var(--brand-gold)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span className="relative inline-flex size-16 shrink-0 items-center justify-center rounded-xl bg-secondary p-1.5">
                          <Image src={product.image} alt="" width={1024} height={1536} sizes="64px" className="h-full w-full object-contain" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-foreground">{product.name}</span>
                          <span className="mt-1 block text-xs text-muted-foreground">{product.size} · MRP INR {product.price}</span>
                        </span>
                        <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 text-primary transition-transform group-hover/product:-translate-y-0.5 group-hover/product:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>
                </section>

                <p className="mt-6 rounded-xl border border-[var(--brand-gold)]/30 bg-white px-4 py-3 text-xs leading-5 text-muted-foreground">
                  Always follow the directions on each product label. For chemically treated hair, follow your salon professional’s aftercare recommendations.
                </p>
              </div>
            </DialogContent>
          </Dialog>

          <Link
            href="/products"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Explore Related Products <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
