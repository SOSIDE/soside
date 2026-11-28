import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Division } from "@/content/site";
import { divisionIcons } from "@/components/ui/icons";

export function DivisionCard({ d }: { d: Division }) {
  const Icon = divisionIcons[d.slug];
  return (
    <Link
      href={`/divisions/${d.slug}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-ink-200 bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-charcoal hover:shadow-[0_30px_60px_-40px_rgba(34,34,34,0.5)]"
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-cream ring-1 ring-ink-200 transition-colors duration-300 group-hover:bg-orange-500 group-hover:ring-orange-500">
            <Icon className="size-[22px] text-charcoal" strokeWidth={1.75} />
          </span>
          <span className="font-mono text-[11px] tracking-[0.12em] text-ink-500">{d.code}</span>
        </div>
        <h3 className="mt-8 text-2xl font-semibold text-charcoal">{d.name.replace("SOSIDE ", "")}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{d.short}</p>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-ink-100 pt-5 text-sm font-medium">
        <span className="text-ink-700">{d.services.length} expertises</span>
        <span className="inline-flex size-9 items-center justify-center rounded-full border border-ink-200 transition-all duration-300 group-hover:rotate-45 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-cream">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
