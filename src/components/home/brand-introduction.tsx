"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { products } from "@/data/products";

export function BrandIntroduction() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-space overflow-hidden bg-background">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <div className="rounded-[2rem] bg-secondary p-2.5 shadow-[0_24px_60px_-36px_rgba(36,36,36,.45)] ring-1 ring-[var(--brand-gold)]/25 sm:p-3">
          <Image
            src="/images/Images/SVG.svg"
            alt="DIOMIR Professional brand card and Advance Repair hair care range"
            width={1536}
            height={1024}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="aspect-[3/2] h-auto w-full rounded-[1.5rem] object-cover"
          />
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.2em] text-primary">
            <span className="h-px w-7 bg-[var(--brand-gold)]" />
            DIOMIR Professional · Prestige Hair Care
          </p>
          <h2 className="mt-5 max-w-lg font-heading text-4xl font-semibold leading-[1.08] text-foreground sm:text-5xl lg:text-[3.4rem]">
            Professional care, shaped around your routine.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Discover the DIOMIR Advance Repair range: shampoo, conditioner and hair serum. Explore product sizes and details in one place, then follow the directions printed on each product.
          </p>

          <ul aria-label="Advance Repair product range" className="mt-6 flex flex-wrap gap-2">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={product.route}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-white/70 px-3.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--brand-gold)] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {product.category}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/products"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Explore the range <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
