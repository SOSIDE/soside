import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/content/site";
import { StatusBadge } from "@/components/ui/primitives";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link
      href={`/produits/${p.slug}`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-ink-200 bg-sand/60 p-3 transition-colors duration-300 hover:border-charcoal"
    >
      <div className="overflow-hidden rounded-[18px] bg-cream p-3 sm:p-6">
        <div className="transition-transform duration-500 group-hover:-translate-y-1">
          <ProductVisual product={p} />
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">{p.category}</span>
            <StatusBadge status={p.status} />
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-charcoal">{p.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{p.pitch}</p>
        </div>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal">
          Découvrir
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
