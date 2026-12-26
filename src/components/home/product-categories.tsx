import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";

export function ProductCategories() {
  return (
    <nav aria-label="Shop by product category" className="flex flex-wrap gap-2">
      {products.map((product) => (
        <Link
          key={product.slug}
          href={product.route}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {product.category} <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
