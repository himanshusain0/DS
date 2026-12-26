import Link from "next/link";
import { Container } from "@/components/common/container";
const names: Record<string, string> = {
  about: "About Us",
  products: "Products",
  "hair-care": "Hair Care",
  reviews: "Reviews",
  faq: "FAQs",
  "salon-partnership": "Salon Partnership",
  contact: "Contact Us",
  "privacy-policy": "Privacy Policy",
  "terms-and-conditions": "Terms and Conditions",
};
export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm">
      <Container>
        <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
          <li>
            <Link className="hover:text-primary" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {current}
          </li>
        </ol>
      </Container>
    </nav>
  );
}
export function RoutePage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <>
      <Breadcrumb current={title} />
      <Container className="min-h-[55vh] pb-16 sm:pb-20 lg:pb-24">
        <section aria-labelledby="route-title" className="relative overflow-hidden rounded-[2rem] border border-[var(--brand-gold)]/20 bg-secondary px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full border border-[var(--brand-gold)]/30" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-primary">DIOMIR Professional</p>
            <h1 id="route-title" className="font-heading text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.05]">{title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{description}</p>
          </div>
        </section>
      </Container>
    </>
  );
}
export function labelForSlug(slug: string) {
  return (
    names[slug] ??
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}
