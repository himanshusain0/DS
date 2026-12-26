"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import Image from "next/image";
export function HeroSection() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden bg-[var(--brand-warm-beige)] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20">
      <Container className="relative grid items-center gap-10 bg-[#FAF5EB] px-6 py-10 shadow-[0_28px_55px_-24px_rgba(36,36,36,.24)] sm:px-10 sm:py-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-16 lg:px-16 lg:py-20">
        <div className="relative z-10">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-primary"
          >
            DIOMIR Professional · Prestige Hair Care
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="max-w-2xl font-heading text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[.98]"
          >
            Rediscover the Beauty of Your Hair
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-7 text-[#514943] sm:text-lg"
          >
            Discover professional hair care designed to bring softness, shine
            and elegance to your everyday routine.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button
              asChild
              className="min-h-11 transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
            >
              <Link href="/products">
                Explore Products <ArrowUpRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-11 border-primary/30 bg-transparent"
            >
              <Link href="/about">Discover Our Brand</Link>
            </Button>
          </motion.div>
          <a
            href="#featured-products"
            className="mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[.16em] text-primary"
          >
            <ArrowDown size={15} /> Explore the range
          </a>
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.98, x: 8 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <Image src="/images/Images/diomir-hero-cutout.png" alt="DIOMIR Professional Advance Repair Conditioner" width={1024} height={1536} priority sizes="(max-width: 1024px) 80vw, 35vw" className="relative z-10 mx-auto h-[360px] w-auto max-w-full rotate-[8deg] object-contain transition-transform duration-500 hover:rotate-[5deg] sm:h-[480px]" />
        </motion.div>
      </Container>
    </section>
  );
}
