import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/common/container";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "About DIO MIR Professional",
  description:
    "Discover the story, mission, vision, and Advance Repair hair care range of DIO MIR Professional.",
};

const productRange = products.map((product, index) => ({
  ...product,
  number: String(index + 1).padStart(2, "0"),
  href: product.route,
}));

const reasons = [
  "Premium professional hair care formulations.",
  "Salon-inspired hair care experience.",
  "Keratin and argan oil-based hair care range.",
  "Salt, sulphate and paraben-free shampoo and conditioner.",
  "Suitable products for keratin, botox, nanoplastia and colour-treated hair.",
  "Commitment to quality and customer satisfaction.",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary section-space">
        <div aria-hidden="true" className="absolute -right-24 -top-32 size-96 rounded-full border border-[var(--brand-gold)]/30" />
        <div aria-hidden="true" className="absolute -right-12 -top-20 size-72 rounded-full bg-[var(--brand-gold)]/10" />
        <Container className="relative">
          <p className="text-xs font-semibold uppercase tracking-[.22em] text-primary">
            About DIO MIR Professional
          </p>
          <h1 className="mt-5 max-w-4xl font-heading text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
            Where Luxury Meets Professional Hair Care
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            At DIO MIR Professional, we believe beautiful hair begins with exceptional care. We are a premium hair care brand dedicated to delivering salon-inspired hair care solutions that nourish, restore, and enhance the natural beauty of your hair.
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            Our Advance Repair Hair Care range combines carefully selected ingredients with professional formulations to help improve hair smoothness, shine, nourishment, and manageability.
          </p>
        </Container>
      </section>

      <section className="section-space">
        <Container className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Our Story</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Care with a clear purpose.
            </h2>
          </div>
          <div className="max-w-2xl space-y-5 text-base leading-7 text-muted-foreground">
            <p>
              Founded by Sanjeev Kumar, DIO MIR Professional was established with a vision to make premium professional hair care accessible to everyone.
            </p>
            <p>
              Our philosophy is simple: every individual deserves healthy-looking, beautiful, and manageable hair. From everyday hair care to chemically treated hair, our products are designed to complement different hair care needs.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white section-space">
        <Container className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-background p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Our Mission</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">Professional care for everyday life.</h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              To deliver premium-quality hair care products that combine professional formulations, luxurious experiences, and effective everyday hair care.
            </p>
          </article>
          <article className="rounded-3xl bg-[#242424] p-7 text-[var(--brand-ivory)] sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[var(--brand-gold)]">Our Vision</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">A name people trust.</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/70">
              To become a trusted name in professional hair care by focusing on quality, innovation, customer satisfaction, and excellence.
            </p>
          </article>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Our Premium Product Range</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">The Advance Repair collection.</h2>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {productRange.map((product) => (
              <article key={product.number} className="group flex min-h-64 flex-col overflow-hidden rounded-3xl border border-border bg-white p-3 shadow-[0_18px_48px_-40px_rgba(36,36,36,.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
                <div className="relative overflow-hidden rounded-[1.35rem] bg-secondary px-4">
                  <span className="absolute left-4 top-4 z-10 inline-flex size-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{product.number}</span>
                  <Image src={product.image} alt={product.name} width={1024} height={1536} sizes="(max-width: 1023px) 100vw, 33vw" className="h-44 w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none sm:h-48" />
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
                  <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[.14em] text-primary"><span>{product.category}</span><span className="rounded-full bg-secondary px-3 py-1 text-[.65rem] tracking-normal text-muted-foreground">{product.size}</span></div>
                  <h3 className="mt-3 font-heading text-2xl font-semibold leading-tight">{product.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{product.description}</p>
                  <Link href={product.href} className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-border pt-3 text-sm font-semibold text-primary hover:underline">
                  Product details <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary section-space">
        <Container className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Why Choose DIO MIR Professional?</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight sm:text-5xl">Made for care, quality, and confidence.</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason} className="flex gap-3 rounded-2xl border border-border/70 bg-background/80 p-4 text-sm leading-6">
                <Check size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-[var(--brand-gold)]/30 bg-white p-7 shadow-sm sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">A Message from Our Founder</p>
            <blockquote className="mt-6 font-heading text-3xl font-medium leading-snug sm:text-4xl">
              “At DIO MIR Professional, our vision is to bring the luxury of professional hair care into everyday life. We believe that beautiful hair is not just about appearance — it is about confidence, care, and self-expression.”
            </blockquote>
            <div className="mt-7 border-t border-border pt-5">
              <p className="font-semibold">Sanjeev Kumar</p>
              <p className="mt-1 text-sm text-muted-foreground">Founder, DIO MIR Professional</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[#242424] text-[var(--brand-ivory)]">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[var(--brand-gold)]">Experience the Difference</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">Discover a new standard of professional hair care.</h2>
            <p className="mt-4 text-white/70">Nourish. Repair. Restore. Shine.</p>
          </div>
          <Link href="/products" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[var(--brand-ivory)] px-5 text-sm font-semibold text-[#242424] transition-colors hover:bg-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-ivory)]">
            Explore Products <ArrowRight size={17} />
          </Link>
        </Container>
      </section>
    </>
  );
}
