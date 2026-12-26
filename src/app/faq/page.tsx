import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = { title: "FAQs" };

export default function FAQPage() {
  return (
    <>
      <Breadcrumb current="FAQs" />
      <Container className="pb-16 sm:pb-20 lg:pb-24">
        <SectionHeading
          eyebrow="DIOMIR Professional"
          title="Frequently asked questions"
          description="Product-specific directions and ingredients should always be checked against approved packaging."
        />
        <Accordion type="single" collapsible className="mt-8 max-w-3xl">
          {faqs.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="min-h-12 gap-4 text-left">{item.question}</AccordionTrigger>
              <AccordionContent><p className="pr-6 text-sm leading-6 text-muted-foreground">{item.answer}</p></AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <section id="ask-a-question" className="mt-10 scroll-mt-24 rounded-3xl bg-secondary p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Still have a question?</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Get in touch with DIOMIR Professional about the range.</p>
          <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Contact Us <ArrowUpRight size={16} />
          </Link>
        </section>
      </Container>
    </>
  );
}
