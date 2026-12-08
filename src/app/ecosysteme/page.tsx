import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, SectionHeading } from "@/components/ui/primitives";
import { divisionIcons } from "@/components/ui/icons";
import { Mark } from "@/components/brand/Logo";
import { divisions, holding, roadmap } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/ecosysteme" },
  title: "Écosystème & divisions",
  description:
    "SOSIDE Holding et ses six divisions : Technologies, Consulting, Ventures, Projects, SDG et Academy. Un écosystème intégré de solutions.",
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="SOSIDE Holding"
        title={
          <>
            Un écosystème intégré, <span className="text-orange-700">sept piliers.</span>
          </>
        }
        text="SOSIDE est organisé comme un groupe : un holding qui pilote la stratégie et la gouvernance, et six divisions spécialisées qui travaillent ensemble pour couvrir tout le cycle de la solution."
      >
        <Button href="/contact">Travailler avec nous</Button>
        <Button href="#divisions" variant="outline">
          Voir les divisions
        </Button>
      </PageHero>

      {/* Organigramme */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-charcoal p-8 text-cream md:p-12">
            <div className="bg-grid-dark absolute inset-0" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div>
                <div className="flex items-center gap-4">
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-ink-950 ring-1 ring-ink-700">
                    <Mark tone="reversed" className="w-14" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-orange-400">{holding.code}</p>
                    <h2 className="text-3xl font-semibold">{holding.name}</h2>
                  </div>
                </div>
                <p className="mt-6 text-lg leading-relaxed text-ink-300">{holding.text}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {holding.functions.map((f) => (
                  <li key={f} className="rounded-full border border-ink-700 px-4 py-2 text-[13.5px] text-ink-200">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {/* liaisons */}
            <div className="relative mt-12 hidden h-10 lg:block" aria-hidden>
              <span className="absolute left-[8.33%] right-[8.33%] top-0 h-px bg-ink-600" />
              {divisions.map((_, i) => (
                <span key={i} className="absolute top-0 h-10 w-px bg-ink-600" style={{ left: `${8.33 + i * 16.67}%` }} />
              ))}
              <span className="absolute left-1/2 -top-12 h-12 w-px bg-ink-600" />
            </div>
            <ul id="divisions" className="relative mt-8 grid scroll-mt-28 gap-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-6">
              {divisions.map((d) => {
                const Icon = divisionIcons[d.slug];
                return (
                  <li key={d.slug}>
                    <Link
                      href={`/divisions/${d.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-ink-700 bg-ink-900 p-5 transition-colors hover:border-orange-500"
                    >
                      <Icon className="size-6 text-orange-500" strokeWidth={1.75} />
                      <span className="mt-6 font-mono text-[10.5px] tracking-[0.12em] text-ink-500">{d.code}</span>
                      <span className="mt-1 font-display text-lg font-semibold">{d.name.replace("SOSIDE ", "")}</span>
                      <span className="mt-2 text-[13px] leading-snug text-ink-400">{d.short}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Détail des divisions */}
      <section className="border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Divisions"
            title="Chaque division, une mission claire."
            text="Les divisions démarrent comme des départements internes et pourront évoluer en filiales selon la croissance de chaque activité."
          />
          <div className="mt-16 grid gap-4">
            {divisions.map((d, i) => {
              const Icon = divisionIcons[d.slug];
              return (
                <Reveal key={d.slug} delay={0.04 * i}>
                  <Link
                    href={`/divisions/${d.slug}`}
                    className="group grid gap-6 rounded-[20px] border border-ink-200 bg-paper p-7 transition-colors hover:border-charcoal md:grid-cols-[64px_1.1fr_1.6fr_48px] md:items-center md:p-8"
                  >
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-cream ring-1 ring-ink-200 transition-colors group-hover:bg-orange-500 group-hover:ring-orange-500">
                      <Icon className="size-6" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.12em] text-ink-500">{d.code}</p>
                      <h3 className="mt-1 text-2xl font-semibold">{d.name}</h3>
                    </div>
                    <p className="text-[15.5px] leading-relaxed text-ink-600">{d.mission}</p>
                    <span className="hidden size-11 items-center justify-center rounded-full border border-ink-200 transition-all group-hover:rotate-45 group-hover:bg-charcoal group-hover:text-cream md:flex">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feuille de route */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Feuille de route 2027–2030"
          title="Une croissance par étapes."
          text="Structurer, générer des revenus, développer les produits, puis s'étendre à l'international. Cette feuille de route est indicative."
        />
        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((r, i) => (
            <Reveal key={r.year} delay={i * 0.08}>
              <li className="relative h-full rounded-[20px] border border-ink-200 bg-paper p-7">
                <span className={`font-display text-5xl font-semibold ${i === 0 ? "text-orange-500" : "text-ink-300"}`}>
                  {r.year}
                </span>
                <h3 className="mt-6 text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{r.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
