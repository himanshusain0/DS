import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
export function SalonPartnershipSection(){return <section className="bg-primary py-16 text-primary-foreground sm:py-20 lg:py-24"><Container className="grid items-end gap-8 md:grid-cols-[1fr_auto]"><div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[.2em] text-[var(--brand-gold)]">For the professionals</p><h2 className="mt-4 font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Elevate Your Salon with DIOMIR Professional</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/80">We welcome enquiries from salon owners, beauty professionals, distributors, retailers and wholesalers.</p></div><Button asChild variant="secondary" className="min-h-12"><Link href="/salon-partnership">Become a Partner <ArrowUpRight/></Link></Button></Container></section>}
