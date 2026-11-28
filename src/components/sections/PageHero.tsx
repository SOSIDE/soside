import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Traces } from "@/components/brand/Traces";

export function PageHero({
  eyebrow,
  title,
  text,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 pt-[72px]">
      <div className="bg-grid mask-fade-b absolute inset-0" aria-hidden />
      <Traces tone="light" className="opacity-70" />
      <div className="container-x relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.6rem,6.4vw,5.4rem)] font-semibold leading-[1.0] text-charcoal">{title}</h1>
          {text && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-600 md:text-xl">{text}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
        {aside && <Reveal delay={0.15}>{aside}</Reveal>}
      </div>
    </section>
  );
}
