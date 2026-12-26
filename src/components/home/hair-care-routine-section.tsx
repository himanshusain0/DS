import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";

const labels = [
  {
    step: "01",
    name: "Cleanse",
    category: "Shampoo",
  },
  {
    step: "02",
    name: "Nourish",
    category: "Conditioner",
  },
  {
    step: "03",
    name: "Finish",
    category: "Hair Serum",
  },
];

export function HairCareRoutineSection() {
  return (
    <section className="section-space relative overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-24 size-80 rounded-full bg-[var(--brand-gold)]/8 blur-3xl" />
      <Container className="relative">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Your hair care ritual"
            title="Three steps. One considered routine."
            description="Explore the Advance Repair range in sequence. Product details below follow the information printed on each product."
          />
          <span className="hidden shrink-0 rounded-full border border-[var(--brand-gold)]/40 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-primary md:inline-flex">
            Advance Repair · 3 products
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
          {labels.map((item) => {
            const product = products.find((entry) => entry.category === item.category)!;
            return (
              <article
                key={item.step}
                className="group flex h-full flex-col rounded-[1.75rem] border border-border/80 bg-white p-3 shadow-[0_18px_50px_-38px_rgba(36,36,36,.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/60 hover:shadow-[0_24px_55px_-32px_rgba(36,36,36,.36)] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <div className="relative overflow-hidden rounded-[1.35rem] bg-[radial-gradient(circle_at_50%_32%,#fffdf8_0%,#F5EFE5_76%)] p-2">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={1024}
                    height={1536}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-[290px] w-full rounded-[1rem] object-contain transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none sm:h-[310px]"
                  />
                  <span className="absolute left-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-primary text-xs font-semibold tracking-wide text-primary-foreground shadow-md ring-4 ring-white/70">
                    {item.step}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
                  <div className="flex items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-primary"><span className="size-1.5 rounded-full bg-[var(--brand-gold)]" />{item.name}</p>
                    <span className="rounded-full bg-secondary px-3 py-1 text-[.68rem] font-medium text-muted-foreground">{product.size}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-semibold leading-tight text-foreground">{product.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{product.description}</p>
                  <ul className="mt-3 flex-1 space-y-2">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-xs leading-5 text-muted-foreground">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--brand-gold)]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={product.route}
                    className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-border pt-3 text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Explore product
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
