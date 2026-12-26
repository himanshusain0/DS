import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsappSquare } from "react-icons/fa";
import { FadeIn } from "@/components/animations/fade-in";
import { Container } from "@/components/common/container";
import { BrandLogo } from "@/components/common/brand-logo";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { CopyrightYear } from "@/components/common/copyright-year";

const linkClass = "inline-flex min-h-10 items-center text-sm text-white/70 transition-colors duration-200 hover:text-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-gold)]";
const contactClass = "group inline-flex min-h-11 items-start gap-3 text-sm leading-6 text-white/75 transition-colors hover:text-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-gold)]";

export function Footer() {
  const whatsappHref = getWhatsAppUrl();

  return (
    <footer className="relative isolate mt-auto overflow-hidden bg-[#242424] text-[var(--brand-ivory)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-52 -z-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(112,28,53,.38),transparent_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 -left-36 -z-10 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(201,165,78,.1),transparent_68%)]" />

      <Container className="relative">
        <div className="grid gap-7 border-b border-white/15 py-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10 lg:py-14">
          <FadeIn className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[var(--brand-gold)]">A little more care, every day</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl">Questions about your hair care routine?</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">We are here to help you explore the DIOMIR Professional range.</p>
          </FadeIn>
          <div className="flex flex-col gap-3 min-[420px]:flex-row">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-[#102719] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <FaWhatsappSquare aria-hidden="true" className="size-5" /> WhatsApp us <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-gold)]"
            >
              <Mail aria-hidden="true" size={16} /> Email us <ArrowRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-10 py-10 sm:grid-cols-2 sm:py-12 lg:grid-cols-12 lg:gap-y-8 lg:py-14">
          <FadeIn className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[.2em] text-[var(--brand-gold)]">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">
              Professional hair care for a considered everyday ritual. Nourish. Repair. Restore. Shine.
            </p>
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-[var(--brand-gold)]/60 hover:text-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-gold)]"
              >
                <Camera aria-hidden="true" size={16} /> Follow @daisy_makeover_
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            )}
          </FadeIn>

          <FadeIn delay={0.06} className="lg:col-span-2">
            <nav aria-label="Footer navigation">
              <h2 className="mb-3 font-heading text-2xl font-semibold">Explore</h2>
              <ul className="space-y-1">
                {footerNavigation.map((item) => (
                  <li key={item.href}><Link className={linkClass} href={item.href}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
          </FadeIn>

          <FadeIn delay={0.12} className="lg:col-span-3">
            <nav aria-label="Footer products">
              <h2 className="mb-3 font-heading text-2xl font-semibold">The collection</h2>
              <ul className="space-y-1">
                <li><Link className={linkClass} href="/products">All products</Link></li>
                {products.map((product) => (
                  <li key={product.slug}><Link className={linkClass} href={product.route}>{product.name}</Link></li>
                ))}
              </ul>
            </nav>
          </FadeIn>

          <FadeIn delay={0.18} className="lg:col-span-3">
            <div>
              <h2 className="mb-3 font-heading text-2xl font-semibold">Get in touch</h2>
              <address className="space-y-2 not-italic">
                <a className={contactClass} href={`mailto:${siteConfig.contact.email}`}>
                  <Mail aria-hidden="true" size={16} className="mt-1 shrink-0 text-[var(--brand-gold)]" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
                <a className={contactClass} href={`tel:${siteConfig.contact.phone}`}>
                  <Phone aria-hidden="true" size={16} className="mt-1 shrink-0 text-[var(--brand-gold)]" />
                  <span>+91 {siteConfig.contact.phone}</span>
                </a>
                <p className="flex items-start gap-3 text-sm leading-6 text-white/70">
                  <MapPin aria-hidden="true" size={16} className="mt-1 shrink-0 text-[var(--brand-gold)]" />
                  <span>{siteConfig.contact.address}</span>
                </p>
              </address>
              <Link href="/salon-partnership" className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--brand-gold)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-gold)]">
                Salon partnerships <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </Container>

      <Container className="relative flex flex-col gap-3 border-t border-white/15 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright <CopyrightYear /> {siteConfig.name}. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <Link className="inline-flex min-h-9 items-center transition-colors hover:text-[var(--brand-gold)]" href="/privacy-policy">Privacy Policy</Link>
          <Link className="inline-flex min-h-9 items-center transition-colors hover:text-[var(--brand-gold)]" href="/terms-and-conditions">Terms and Conditions</Link>
        </div>
      </Container>
    </footer>
  );
}
