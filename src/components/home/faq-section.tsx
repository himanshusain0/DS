import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircleQuestion } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  const featuredFaqs = faqs.slice(0, 6);

  return (
    <section className="section-space bg-secondary">
      <Container className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
        <div className="lg:pt-5">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold)]/35 bg-background px-3.5 py-2 text-[.68rem] font-semibold uppercase tracking-[.16em] text-primary">
            <MessageCircleQuestion aria-hidden="true" size={15} /> Help and guidance
          </span>
          <SectionHeading
            eyebrow="Good to know"
            title="Questions about your hair care routine?"
            description="Get clear answers about the DIOMIR range and how to find the right product information."
          />
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/faq"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              See all questions <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            <Link
              href="/faq#ask-a-question"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Ask a question <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <p className="mt-5 max-w-sm text-xs leading-5 text-muted-foreground">
            For complete ingredients and directions, check the information on your product packaging.
          </p>
        </div>

        <div className="rounded-3xl border border-border/80 bg-background p-4 shadow-[0_20px_56px_-46px_rgba(48,36,28,.5)] sm:p-6">
          <div className="flex items-center justify-between gap-4 border-b border-border px-2 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.17em] text-primary">Quick answers</p>
              <p className="mt-1 text-xs text-muted-foreground">Choose a question to expand the answer.</p>
            </div>
            <span className="shrink-0 font-heading text-xl font-semibold text-[var(--brand-gold)] sm:text-2xl">
              {String(featuredFaqs.length).padStart(2, "0")} answers
            </span>
          </div>

          <Accordion type="single" collapsible defaultValue={featuredFaqs[0] ? "faq-0" : undefined} className="pt-1">
            {featuredFaqs.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`faq-${index}`}
                className="border-b border-border/70 px-1 last:border-b-0 sm:px-2"
              >
                <AccordionTrigger className="min-h-16 gap-4 rounded-xl px-2 py-4 text-left text-sm font-semibold leading-6 hover:no-underline sm:text-base">
                  <span className="flex min-w-0 items-start gap-3 sm:gap-4">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 font-heading text-lg font-semibold text-[var(--brand-gold)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-2xl pb-4 pl-9 pr-8 text-sm leading-6 text-muted-foreground sm:pl-10 sm:pr-10">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
