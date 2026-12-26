import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#242424] p-2.5 text-[#FAF5EB] shadow-lg transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
    >
      <Link
        href={product.route}
        aria-label={`View ${product.name} details`}
        className="block overflow-hidden rounded-[1.35rem] bg-[radial-gradient(circle_at_50%_32%,#fffdf8_0%,#F5EFE5_76%)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={1024}
          height={1536}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="h-64 w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none sm:h-72"
        />
      </Link>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <p className="text-xs uppercase tracking-[.16em] text-[#C9A54E]">{product.category} · {product.size}</p>
        <h3 className="mt-2 min-h-14 line-clamp-2 font-heading text-xl font-semibold leading-7 sm:text-2xl">{product.name}</h3>
        <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-white/65">{product.description}</p>
        <Link
          href={`/contact?product=${product.slug}`}
          className="mt-2 inline-flex min-h-11 w-fit items-center text-xs font-semibold text-[#C9A54E] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A54E]"
        >
          Enquire Now
        </Link>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/15 pt-4">
          <div>
            <p className="text-[.65rem] font-semibold uppercase tracking-[.15em] text-white/55">MRP</p>
            <p className="mt-1 font-heading text-3xl font-semibold">INR {product.price}</p>
          </div>
          <Link
            href={product.route}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FAF5EB] px-4 text-xs font-semibold text-[#242424] transition-colors hover:bg-[#C9A54E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF5EB]"
          >
            View Details <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
