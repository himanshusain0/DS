import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Container } from "@/components/common/container";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type Props = {
  title: string;
  introduction: string;
  updatedOn: string;
  sections: LegalSection[];
};

const listClass = "mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground marker:text-[var(--brand-gold)]";

export function LegalBulletList({ items }: { items: string[] }) {
  return <ul className={listClass}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function LegalDocumentLayout({ title, introduction, updatedOn, sections }: Props) {
  return (
    <>
      <div className="pt-6 sm:pt-8">
        <Breadcrumb current={title} />
      </div>

      <section className="relative isolate overflow-hidden bg-secondary">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-40 -z-10 size-[28rem] rounded-full border border-[var(--brand-gold)]/20" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-28 -z-10 size-80 rounded-full bg-[radial-gradient(circle,rgba(201,165,78,.12),transparent_70%)]" />
        <Container className="relative py-12 sm:py-16 lg:py-20">
          <FadeIn className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">DIOMIR Professional · Legal information</p>
            <h1 className="mt-4 font-heading text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[1.02]">{title}</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">{introduction}</p>
            <p className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--brand-gold)]/35 bg-background/75 px-4 text-xs font-semibold text-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--brand-gold)]" />
              Last updated: {updatedOn}
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="section-space bg-background">
        <Container className="grid items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
          <aside className="min-w-0">
            <nav aria-label="On this page" className="sticky top-28 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-3xl border border-border/80 bg-white p-5 shadow-[0_18px_50px_-44px_rgba(36,36,36,.4)] lg:block">
              <p className="text-xs font-semibold uppercase tracking-[.17em] text-primary">On this page</p>
              <ul className="mt-3 space-y-1">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="group flex min-h-10 items-start gap-2 rounded-lg px-2 py-2 text-xs leading-5 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                      <span className="shrink-0 font-semibold text-[var(--brand-gold)]">{String(index + 1).padStart(2, "0")}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="mt-4 inline-flex min-h-11 w-full items-center justify-between border-t border-border pt-3 text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                Contact DIOMIR <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </nav>

            <details className="group rounded-2xl border border-border/80 bg-white p-4 shadow-sm lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                <span>On this page <span className="ml-1 text-xs font-normal text-muted-foreground">({sections.length} sections)</span></span>
                <ChevronDown aria-hidden="true" size={17} className="shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <nav aria-label="On this page" className="border-t border-border pt-2">
                <ul className="grid gap-1 sm:grid-cols-2">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="flex min-h-10 items-start gap-2 rounded-lg px-2 py-2 text-xs leading-5 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        <span className="shrink-0 font-semibold text-[var(--brand-gold)]">{String(index + 1).padStart(2, "0")}</span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          </aside>

          <article className="min-w-0 rounded-3xl border border-border/80 bg-white px-4 shadow-[0_22px_60px_-52px_rgba(36,36,36,.5)] sm:px-7 lg:px-9">
            {sections.map((section, index) => (
              <FadeIn key={section.id} delay={index * 0.025}>
                <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28 border-b border-border/80 py-6 last:border-b-0 sm:py-8">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span aria-hidden="true" className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-base font-semibold text-primary ring-1 ring-[var(--brand-gold)]/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 id={`${section.id}-title`} className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">{section.title}</h2>
                      <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">{section.content}</div>
                    </div>
                  </div>
                </section>
              </FadeIn>
            ))}
          </article>
        </Container>
      </section>
    </>
  );
}
