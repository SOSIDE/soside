import Link from "next/link";
import { ArrowRight, BrainCircuit, Check, Plus } from "lucide-react";
import { Traces } from "@/components/brand/Traces";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { DivisionCard } from "@/components/sections/DivisionCard";
import { ProductCard } from "@/components/sections/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { academy, aiUseCases, capabilities, divisions, levels, products, sectors } from "@/content/site";
import { homeFaq } from "@/content/faq";
import { JsonLd, faqLd } from "@/lib/seo";

const method = divisions.find((d) => d.slug === "consulting")!.process!;

export default function Home() {
  const featured = products.filter((p) => ["soside-school", "soside-business", "soside-ong", "soside-mine", "soside-ai", "soside-pos"].includes(p.slug));

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal pt-[72px] text-cream">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <Traces tone="dark" className="opacity-80" />
        <div className="container-x relative grid items-center gap-14 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <Eyebrow light>Solution side with AI</Eyebrow>
            <h1 className="mt-7 text-[clamp(2.9rem,7.2vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              Le côté <span className="text-orange-500">solution</span> de chaque défi.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-300 md:text-xl">
              SOSIDE réunit technologie, intelligence artificielle, conseil, projets, impact et formation dans un même
              écosystème, pour transformer les problèmes réels des organisations en résultats mesurables.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">Démarrer un projet</Button>
              <Button href="/ecosysteme" variant="outline-light">
                Découvrir l&apos;écosystème
              </Button>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-700 pt-8">
              {[
                ["7", "piliers stratégiques"],
                [String(products.filter((p) => p.status === "En ligne").length), "produits en ligne"],
                ["12+", "secteurs couverts"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-semibold text-cream md:text-4xl">{n}</dd>
                  <dd className="mt-1 text-[13px] leading-snug text-ink-400">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <HeroVisual />
        </div>

        {/* bandeau de compétences */}
        <div className="relative border-t border-ink-800 py-5">
          <div className="mask-fade-x flex overflow-hidden">
            <div className="flex shrink-0 animate-marquee gap-10 pr-10">
              {[...capabilities, ...capabilities].map((c, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.14em] text-ink-400">
                  {c}
                  <span className="size-1.5 rounded-full bg-orange-500" aria-hidden />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POSITIONNEMENT */}
      <section className="container-x py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Eyebrow>Notre positionnement</Eyebrow>
            <p className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              We don&apos;t just sell software. <span className="text-orange-700">We solve problems.</span>
            </p>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-600">
              Une organisation n&apos;a pas besoin d&apos;un logiciel de plus. Elle a besoin de comprendre ce qu&apos;elle
              perd aujourd&apos;hui, ce qu&apos;elle peut gagner et comment y parvenir. C&apos;est là que nous
              intervenons, à quatre niveaux.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {levels.map((l, i) => (
              <Reveal key={l.title} delay={i * 0.08}>
                <div className="h-full rounded-[20px] border border-ink-200 bg-paper p-7">
                  <span className="font-mono text-xs text-orange-700">0{i + 1}</span>
                  <h3 className="mt-10 text-xl font-semibold">{l.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{l.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ÉCOSYSTÈME */}
      <section className="border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="L'écosystème SOSIDE"
              title="Six divisions. Une même exigence."
              text="Autour de SOSIDE Holding, chaque division apporte une expertise spécifique. Ensemble, elles couvrent tout le cycle : comprendre, concevoir, construire, déployer, mesurer et transmettre."
            />
            <Button href="/ecosysteme" variant="outline" className="shrink-0">
              Architecture du groupe
            </Button>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.08}>
                <DivisionCard d={d} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Notre méthode"
            title={
              <>
                Du problème à <span className="text-orange-500">l&apos;amélioration continue.</span>
              </>
            }
            text="Une démarche en huit étapes, appliquée à chaque mission : on ne propose une solution qu'après avoir compris le contexte."
          />
          <ol className="relative mt-20 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 0.08}>
                <li className="relative">
                  {i % 4 !== 3 && (
                    <span className="absolute left-14 right-[-12px] top-[22px] hidden h-px bg-ink-700 lg:block" aria-hidden />
                  )}
                  <span
                    className={`relative z-10 flex size-11 items-center justify-center rounded-full font-mono text-xs ${
                      i === method.length - 1 ? "bg-orange-500 text-charcoal" : "border border-ink-600 bg-charcoal text-cream"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-400">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* PRODUITS */}
      <section className="container-x py-24 md:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Produits & plateformes"
            title="Des solutions conçues pour le terrain."
            text="Écoles, commerces, ONG, sites miniers et langues congolaises : nos applications sont en ligne et pensées pour la réalité du terrain."
          />
          <Button href="/produits" variant="outline" className="shrink-0">
            Tout le portefeuille
          </Button>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* IA */}
      <section className="container-x pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-[32px] bg-ink-950 px-6 py-16 text-cream sm:px-12 md:py-20">
          <Traces tone="dark" className="opacity-60" />
          <div className="relative grid gap-14 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-orange-500 text-charcoal">
                <BrainCircuit className="size-7" strokeWidth={1.75} />
              </span>
              <h2 className="mt-8 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05]">
                L&apos;IA au service de vos opérations, pas l&apos;inverse.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-300">
                Nous intégrons l&apos;intelligence artificielle là où elle crée une valeur mesurable : moins de tâches
                répétitives, de meilleures décisions et un service plus rapide.
              </p>
              <Button href="/intelligence-artificielle" className="mt-10">
                Notre approche de l&apos;IA
              </Button>
            </Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {aiUseCases.map((u, i) => (
                <Reveal key={u.title} delay={(i % 2) * 0.08}>
                  <li className="h-full rounded-2xl border border-ink-800 bg-ink-900/80 p-6 backdrop-blur">
                    <Check className="size-5 text-orange-500" />
                    <h3 className="mt-4 text-base font-semibold">{u.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-400">{u.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section className="border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="SOSIDE Academy"
              title="De l'idée au premier client."
              text="Notre programme d'incubation de 3 à 6 mois accompagne les entrepreneurs en 12 phases, du diagnostic à la croissance, avec formation, coaching et mise en réseau."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/divisions/academy" variant="dark">
                Découvrir l&apos;Academy
              </Button>
              <Button href="/programme-startups" variant="outline">
                Startup Program
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {academy.phases.map((p, i) => (
                <li
                  key={p}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-[14px] font-medium ${
                    i === academy.phases.length - 1
                      ? "border-orange-500 bg-orange-500 text-charcoal"
                      : "border-ink-200 bg-paper text-ink-800"
                  }`}
                >
                  <span className={`font-mono text-[11px] ${i === academy.phases.length - 1 ? "text-charcoal" : "text-orange-700"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* SECTEURS */}
      <section className="container-x py-24 md:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Secteurs" title="Là où nous intervenons." />
          <Link href="/secteurs" className="inline-flex items-center gap-2 text-[15px] font-medium text-charcoal hover:text-orange-700">
            Tous les secteurs <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-14 grid border-l border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.slice(0, 8).map((s, i) => (
            <li key={s.name} className="group border-b border-r border-ink-200 p-7 transition-colors hover:bg-paper">
              <span className="font-mono text-[11px] text-ink-500">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-lg font-semibold group-hover:text-orange-700">{s.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-600">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* QUESTIONS FRÉQUENTES : réponses courtes, reprises par Google et les assistants IA */}
      <section className="border-t border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Questions fréquentes" title="SOSIDE en quelques réponses." />
          <div className="grid gap-3">
            {homeFaq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-ink-200 bg-paper p-6 open:border-charcoal">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold">
                  <h3>{f.q}</h3>
                  <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden />
                </summary>
                <p className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={faqLd(homeFaq)} />

      <CtaBand />
    </>
  );
}
