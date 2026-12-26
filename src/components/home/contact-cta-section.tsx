import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/common/container";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
export function ContactCTASection(){return <section className="py-16 sm:py-20"><Container className="flex flex-col gap-7 border-y border-border py-9 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Get in touch</p><h2 className="mt-2 font-heading text-3xl font-semibold">Questions about the range?</h2><p className="mt-2 text-sm text-muted-foreground">Send a product enquiry or contact our team.</p>{siteConfig.contact.email&&<a href={`mailto:${siteConfig.contact.email}`} className="mt-3 inline-flex items-center gap-2 text-sm"><Mail size={15}/>{siteConfig.contact.email}</a>}</div><div className="flex flex-wrap gap-3"><Button asChild><Link href="/contact?enquiry=product">Product Enquiry <ArrowUpRight/></Link></Button><Button asChild variant="outline"><Link href="/contact">Contact Us</Link></Button></div></Container></section>}
