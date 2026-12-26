import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { ContactForm } from "@/components/contact/contact-form";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Container } from "@/components/common/container";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact DIOMIR Professional with your hair care, product or partnership enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-6 sm:pt-8">
        <Breadcrumb current="Contact Us" />
      </div>
      <section className="section-space bg-secondary">
        <Container>
          <div className="grid items-start gap-6 lg:grid-cols-[.82fr_1.18fr] lg:gap-8">
            <FadeIn className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--brand-gold)]/25 bg-[radial-gradient(circle_at_50%_40%,#fffdf8_0%,#F5EFE5_72%)] p-2 shadow-[0_24px_60px_-40px_rgba(48,36,28,.35)]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.35rem] border border-white/70" />
                <Image
                  src="/images/Images/cont.png"
                  alt="DIOMIR Professional hair serum and contact support illustration"
                  width={1536}
                  height={1024}
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="relative z-10 aspect-[1.18] h-auto w-full rounded-[1.4rem] object-contain p-2 lg:aspect-[.86]"
                />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a href={`mailto:${siteConfig.contact.email}`} className="group flex min-h-16 min-w-0 items-center gap-3 rounded-2xl border border-border/80 bg-background px-4 py-3 transition-colors hover:border-[var(--brand-gold)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Mail aria-hidden="true" size={17} /></span>
                  <span className="min-w-0"><span className="block text-[.65rem] font-semibold uppercase tracking-[.14em] text-muted-foreground">Email</span><span className="mt-1 block break-all text-xs font-semibold text-foreground group-hover:text-primary">{siteConfig.contact.email}</span></span>
                </a>
                <a href={`tel:${siteConfig.contact.phone}`} className="group flex min-h-16 min-w-0 items-center gap-3 rounded-2xl border border-border/80 bg-background px-4 py-3 transition-colors hover:border-[var(--brand-gold)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Phone aria-hidden="true" size={17} /></span>
                  <span className="min-w-0"><span className="block text-[.65rem] font-semibold uppercase tracking-[.14em] text-muted-foreground">Phone</span><span className="mt-1 block text-sm font-semibold text-foreground group-hover:text-primary">+91 {siteConfig.contact.phone}</span></span>
                </a>
              </div>

              <p className="mt-3 flex items-start gap-3 rounded-2xl border border-border/80 bg-background px-4 py-3 text-sm leading-6 text-muted-foreground">
                <MapPin aria-hidden="true" size={17} className="mt-1 shrink-0 text-primary" />
                <span>{siteConfig.contact.address}</span>
              </p>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="rounded-3xl border border-border/80 bg-background p-5 shadow-[0_24px_60px_-44px_rgba(48,36,28,.35)] sm:p-7 lg:p-9">
                <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">We’re here to help</p>
                <h1 className="mt-3 font-heading text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.02]">Contact Us</h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                  Share your details and question with DIOMIR Professional. Our team can follow up using the contact information you provide.
                </p>
                <div className="my-6 h-px bg-border" />
                <Suspense fallback={<div className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">Loading enquiry form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
