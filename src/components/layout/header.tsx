"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { mainNavigation } from "@/config/navigation";
import { products } from "@/data/products";
import { BrandLogo } from "@/components/common/brand-logo";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { SearchDialog } from "@/components/layout/search-dialog";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

function active(path: string, href: string) { return href === "/" ? path === href : path === href || path.startsWith(`${href}/`); }

export function Header() {
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const height = useTransform(scrollY, [0, 48], [80, 68], { clamp: true });

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 shadow-sm backdrop-blur">
      <motion.div style={{ height: reduceMotion ? 80 : height }} className="transition-colors">
        <Container className="flex h-full items-center justify-between gap-4">
          <div className="shrink-0"><BrandLogo priority /><p className="mt-1 text-[.55rem] uppercase tracking-[.2em] text-muted-foreground">Prestige Hair Care</p></div>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            {mainNavigation.slice(0, 2).map(item => <NavLink key={item.href} {...item} selected={active(pathname, item.href)} />)}
            <div className="group relative">
              <Link href="/products" aria-haspopup="true" className={`relative inline-flex min-h-11 items-center gap-1 px-2.5 text-sm font-medium after:absolute after:inset-x-2 after:bottom-1 after:h-px after:origin-left after:bg-[var(--brand-gold)] after:transition-transform ${active(pathname, "/products") ? "text-primary after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}>Products <ChevronDown size={14} /></Link>
              <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 rounded-lg border bg-card p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <Link className="block rounded-md p-3 text-sm font-semibold hover:bg-muted" href="/products">All Products</Link>
                {products.map(product => <Link key={product.slug} className="block rounded-md p-3 text-sm hover:bg-muted" href={product.route}>{product.name}<span className="block text-xs text-muted-foreground">{product.size} | INR {product.price}</span></Link>)}
              </div>
            </div>
            {mainNavigation.slice(2).map(item => <NavLink key={item.href} {...item} selected={active(pathname, item.href)} />)}
          </nav>
          <div className="hidden items-center gap-2 xl:flex"><SearchDialog /><Button asChild><Link href="/salon-partnership">Become a Partner</Link></Button></div>
          <div className="flex items-center gap-1 xl:hidden">
            <SearchDialog />
            <Sheet>
              <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open navigation"><Menu /></Button></SheetTrigger>
              <SheetContent side="right" className="w-[min(22rem,90vw)] overflow-y-auto">
                <SheetHeader><SheetTitle><BrandLogo /></SheetTitle></SheetHeader>
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 pb-4">
                  {mainNavigation.slice(0, 2).map(item => <MobileLink key={item.href} {...item} selected={active(pathname, item.href)} />)}
                  <Button type="button" variant="ghost" aria-expanded={productsOpen} onClick={() => setProductsOpen(!productsOpen)} className={`h-auto min-h-12 w-full justify-between rounded-md px-3 text-left text-sm font-medium ${active(pathname, "/products") ? "bg-muted text-primary" : "hover:bg-muted"}`}>Products <ChevronDown className={`size-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} /></Button>
                  {productsOpen && <div className="ml-3 border-l pl-3">{[{ name: "All Products", route: "/products" }, ...products.map(product => ({ name: product.name, route: product.route }))].map(product => <MobileLink key={product.route} label={product.name} href={product.route} selected={active(pathname, product.route)} />)}</div>}
                  {mainNavigation.slice(2).map(item => <MobileLink key={item.href} {...item} selected={active(pathname, item.href)} />)}
                  <Button asChild className="mt-4 min-h-11"><Link href="/salon-partnership">Become a Partner</Link></Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </Container>
      </motion.div>
    </header>
  );
}

function NavLink({ label, href, selected }: { label: string; href: string; selected: boolean }) {
  return <Link href={href} aria-current={selected ? "page" : undefined} className={`relative inline-flex min-h-11 items-center px-2.5 text-sm font-medium after:absolute after:inset-x-2 after:bottom-1 after:h-px after:origin-left after:bg-[var(--brand-gold)] after:transition-transform ${selected ? "text-primary after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}>{label}</Link>;
}

function MobileLink({ label, href, selected }: { label: string; href: string; selected: boolean }) {
  return <SheetClose asChild><Link href={href} aria-current={selected ? "page" : undefined} className={`flex min-h-12 items-center rounded-md px-3 text-sm font-medium ${selected ? "bg-muted text-primary" : "hover:bg-muted"}`}>{label}</Link></SheetClose>;
}
