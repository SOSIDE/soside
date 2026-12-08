import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Mark } from "@/components/brand/Logo";
import { levels, values } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/a-propos" },
  title: "À propos",
  description:
    "Vision, mission et valeurs de SOSIDE, un écosystème international de solutions né en République démocratique du Congo.",
};

const mission = [
  "Identifier les problèmes des entreprises, institutions et communautés.",
  "Concevoir des solutions concrètes et innovantes.",
  "Intégrer l'intelligence artificielle et les technologies.",
  "Développer des logiciels, des produits et des plateformes.",
  "Accompagner la transformation digitale et la croissance.",
  "Former des talents, incuber et accélérer les startups.",
  "Concevoir, gérer et implémenter des projets à impact.",
  "Contribuer aux objectifs de développement durable.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos de SOSIDE"
        title={
          <>
            Nés pour résoudre. <span className="text-orange-700">Pensés pour le monde.</span>
          </>
        }
        text="SOSIDE est né en République démocratique du Congo, avec une conviction : derrière chaque défi d'une organisation se trouve une solution, à condition de bien comprendre le problème et de savoir mobiliser la bonne technologie."
      />

      {/* Signification du nom */}
      <section className="container-x py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[32px] bg-charcoal">
              <div className="bg-grid-dark absolute inset-0" aria-hidden />
              <Mark tone="reversed" className="relative w-1/2" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Le nom</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05]">
              SOSIDE = <span className="text-orange-700">Solution Side.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-600">
              Chaque situation a deux côtés : le problème et la solution. Notre symbole est un horizon : la ligne
              anthracite, c&apos;est le terrain tel qu&apos;il est aujourd&apos;hui ; le soleil orange qui se lève, c&apos;est la
              solution qui arrive. Un regard tourné vers l&apos;avant, et la promesse d&apos;un jour meilleur.
            </p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-200 bg-paper p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">Origine</dt>
                <dd className="mt-2 font-display text-lg font-semibold">République démocratique du Congo</dd>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-paper p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">Zone d&apos;intervention</dt>
                <dd className="mt-2 font-display text-lg font-semibold">Monde</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-16 lg:grid-cols-2">
          <Reveal>
            <Eyebrow light>Vision</Eyebrow>
            <p className="mt-6 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.2]">
              Construire un écosystème international capable de concevoir, développer, intégrer et déployer des solutions
              intelligentes qui transforment les entreprises, les institutions, les communautés et les projets.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow light>Mission</Eyebrow>
            <ul className="mt-6 grid gap-4">
              {mission.map((m, i) => (
                <li key={m} className="flex gap-4 border-b border-ink-800 pb-4 text-[16px] text-ink-200">
                  <span className="font-mono text-xs text-orange-400">{String(i + 1).padStart(2, "0")}</span>
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Positionnement */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Positionnement"
          title="Plus qu'une agence logicielle."
          text="SOSIDE intervient à quatre niveaux complémentaires, de la résolution de problèmes jusqu'à l'impact durable."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {levels.map((l, i) => (
            <div key={l.title} className={`rounded-[20px] p-7 ${i === 0 ? "bg-orange-500" : "border border-ink-200 bg-paper"}`}>
              <span className="font-mono text-xs">0{i + 1}</span>
              <h3 className="mt-10 text-xl font-semibold">{l.title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? "text-charcoal/80" : "text-ink-600"}`}>{l.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Valeurs */}
      <section className="border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Valeurs" title="Ce qui nous guide." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v} className="bg-paper p-7">
                <span className="font-mono text-[11px] text-orange-700">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 font-display text-xl font-semibold">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
