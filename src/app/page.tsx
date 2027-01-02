import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BrainCircuit, Check, Plus } from "lucide-react";
import { HeroScreens } from "@/components/sections/HeroScreens";
import { DemoVideo } from "@/components/sections/DemoVideo";
import { Traces } from "@/components/brand/Traces";
import { DivisionCard } from "@/components/sections/DivisionCard";
import { ProductCard } from "@/components/sections/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { academy, aiUseCases, capabilities, divisions, products } from "@/content/site";
import { homeFaq } from "@/content/faq";
import { JsonLd, faqLd } from "@/lib/seo";

const method = divisions.find((d) => d.slug === "consulting")!.process!;

// Qui nous servons : le problème d'aujourd'hui, ce que SOSIDE change, le prix d'entrée.
const audiences = [
  {
    who: "Écoles",
    product: "SOSIDE School",
    slug: "soside-school",
    today: "Inscriptions, frais et bulletins tenus sur cahiers ou fichiers Excel.",
    with: "Toute l'école dans une application : frais en USD et en CDF, bulletins officiels, paie.",
    price: "Gratuit jusqu'à 100 élèves",
  },
  {
    who: "Commerces",
    product: "SOSIDE Business",
    slug: "soside-business",
    today: "Ventes notées à la main, stock compté au jugé, caisse difficile à vérifier.",
    with: "Caisse, stock et tickets, même sans Internet, pour boutiques, pharmacies, restaurants et hôtels.",
    price: "10 $ par mois",
  },
  {
    who: "ONG",
    product: "SOSIDE ONG",
    slug: "soside-ong",
    today: "Dépenses des bailleurs suivies dans plusieurs tableurs avant chaque rapport.",
    with: "Comptabilité SYCEBNL, budget suivi ligne par ligne, dépenses approuvées, prêtes pour l'audit.",
    price: "100 $ par an",
  },
  {
    who: "Sites miniers",
    product: "SOSIDE Mine",
    slug: "soside-mine",
    today: "Production, ventes et redevances notées sur papier, rapports refaits à la main.",
    with: "Production, ventes, redevances Mines et SAEMAPE, rapports officiels en PDF ou Excel.",
    price: "100 $ par an",
  },
];

// Cas d'usage : exemples illustratifs de la région, présentés comme tels (pas des témoignages).
const useCases = [
  {
    place: "Une école secondaire de Bukavu",
    product: "SOSIDE School",
    slug: "soside-school",
    image: "/products/school.webp",
    before: "Frais notés dans des cahiers, bulletins recopiés à la main chaque trimestre, travail bloqué quand le réseau coupe.",
    after: "La caisse encaisse les frais en USD ou en CDF au taux du jour, les notes donnent les bulletins officiels en PDF, et tout continue hors ligne.",
    price: "Gratuit jusqu'à 100 élèves, puis 1,50 $ par élève et par an",
  },
  {
    place: "Une pharmacie de Goma",
    product: "SOSIDE Business",
    slug: "soside-business",
    image: "/products/business.webp",
    before: "Ventes inscrites dans un cahier, stock compté à la main, dates d'expiration vérifiées boîte par boîte.",
    after: "Chaque vente sort un ticket, le stock baisse tout seul, et les lots et dates d'expiration sont suivis, même sans Internet.",
    price: "10 $ par mois",
  },
  {
    place: "Une ONG locale d'Uvira avec deux bailleurs",
    product: "SOSIDE ONG",
    slug: "soside-ong",
    image: "/products/ong-budget.webp",
    before: "Dépenses réparties dans plusieurs fichiers Excel, pièces justificatives à retrouver avant chaque rapport.",
    after: "Chaque dépense est demandée, vérifiée puis approuvée, rattachée à sa convention et à sa ligne budgétaire, et les états SYCEBNL sont prêts.",
    price: "100 $ par an",
  },
  {
    place: "Une coopérative minière du Sud-Kivu",
    product: "SOSIDE Mine",
    slug: "soside-mine",
    image: "/products/mine-production.webp",
    before: "Production et ventes notées dans des carnets, redevances calculées à la main, rapports refaits pour chaque service.",
    after: "Lots, puits et teneurs saisis sur le site sans réseau, journées contrôlées par une seconde personne, redevances Mines et SAEMAPE et rapports en PDF ou Excel.",
    price: "100 $ par an",
  },
];

const steps = [
  { t: "Démonstration gratuite", d: "Sur place à Bukavu ou en ligne, avec vos propres cas." },
  { t: "Installation et formation", d: "Nous installons l'application et formons votre équipe." },
  { t: "Vous travaillez, même sans réseau", d: "Les saisies se font sur l'appareil et se synchronisent au retour de la connexion." },
];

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
            <Eyebrow light>Le côté solution de chaque défi</Eyebrow>
            <h1 className="mt-7 text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Gérez votre école, commerce, ONG ou mine, <span className="text-orange-500">même sans Internet.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-300 md:text-xl">
              SOSIDE conçoit à Bukavu des logiciels simples pour la réalité congolaise : deux monnaies, Mobile Money et
              réseau instable. Démonstration gratuite, sur place ou en ligne.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact?sujet=demo">Demander une démo gratuite</Button>
              <Button href="/tarifs" variant="outline-light">
                Voir les tarifs
              </Button>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-700 pt-8">
              {[
                [String(products.filter((p) => p.status === "En ligne").length), "produits en ligne"],
                ["USD · CDF", "et Mobile Money"],
                ["10 $", "par mois, dès"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-semibold text-cream md:text-3xl">{n}</dd>
                  <dd className="mt-1 text-[13px] leading-snug text-ink-400">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <HeroScreens />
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

      {/* POUR QUI : le problème d'aujourd'hui, ce qui change, le prix d'entrée */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Pour qui"
          title={
            <>
              Moins de cahiers. <span className="text-orange-700">Plus de temps.</span>
            </>
          }
          text="Chaque application SOSIDE remplace le papier et les tableurs par un outil fait pour votre métier."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {audiences.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 2) * 0.08}>
              <Link
                href={`/produits/${a.slug}`}
                className="group flex h-full flex-col rounded-[24px] border border-ink-200 bg-paper p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-charcoal md:p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-semibold">{a.who}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-orange-700">{a.product}</span>
                </div>
                <p className="mt-6 text-[15px] leading-relaxed text-ink-500">
                  <span className="font-medium text-ink-700">Aujourd&apos;hui : </span>
                  {a.today}
                </p>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-800">
                  <span className="font-medium text-charcoal">Avec SOSIDE : </span>
                  {a.with}
                </p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                  <span className="rounded-full bg-sand px-3.5 py-1.5 text-[13px] font-medium text-charcoal">{a.price}</span>
                  <ArrowRight className="size-5 text-charcoal transition-transform group-hover:translate-x-1" aria-hidden />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EN ACTION : vidéo légère des vraies applications */}
      <section className="border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="En action"
              title="Voyez les applications, pas des promesses."
              text="École, commerce, ONG et mine : voici les écrans que votre équipe utilisera chaque jour."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact?sujet=demo" variant="dark">
                Demander une démo gratuite
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <DemoVideo />
          </Reveal>
        </div>
      </section>

      {/* CAS D'USAGE : exemples illustratifs, annoncés comme tels */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Cas d'usage"
          title="À quoi ressemble une journée avec SOSIDE."
          text="Ces quatre situations sont des exemples types de la région, pour montrer ce que chaque application change. Ce ne sont pas des témoignages de clients."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {useCases.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-ink-200 bg-paper">
                <div className="relative border-b border-ink-100 bg-sand/60 p-4">
                  <Image
                    src={c.image}
                    alt={`Écran de ${c.product}`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="block h-auto w-full rounded-xl border border-ink-200"
                  />
                  <span className="absolute left-7 top-7 rounded-full bg-charcoal px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-cream">
                    Exemple
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-orange-700">{c.product}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{c.place}</h3>
                  <p className="mt-5 text-[15px] leading-relaxed text-ink-500">
                    <span className="font-medium text-ink-700">Avant : </span>
                    {c.before}
                  </p>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-800">
                    <span className="font-medium text-charcoal">Avec {c.product} : </span>
                    {c.after}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                    <span className="rounded-full bg-sand px-3.5 py-1.5 text-[13px] font-medium text-charcoal">{c.price}</span>
                    <Link href={`/produits/${c.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-orange-700">
                      Voir {c.product} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMMENT ÇA MARCHE : trois étapes simples */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Comment ça marche" title="Trois étapes pour démarrer." align="center" />
        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {steps.map((st, i) => (
            <Reveal key={st.t} delay={i * 0.1}>
              <li className="relative h-full rounded-[24px] border border-ink-200 bg-paper p-8">
                <span className="flex size-11 items-center justify-center rounded-full bg-orange-500 font-mono text-xs text-charcoal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-xl font-semibold">{st.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{st.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button href="/contact?sujet=demo">Demander une démo gratuite</Button>
          <Button href="/tarifs" variant="outline">
            Voir les tarifs
          </Button>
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
