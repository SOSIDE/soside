import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Chip, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { partnerRoles, partnerTargets } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/partenariats" },
  title: "Partenariats",
  description:
    "Consortiums, implémentation, suivi-évaluation, digitalisation : SOSIDE s'associe aux ONG, agences des Nations Unies, bailleurs, universités et entreprises.",
};

const opportunities = ["Appels d'offres", "RFP / RFQ", "AMI", "Subventions", "Consultance", "Implémentation", "Consortiums", "Assistance technique", "Recherche", "Renforcement de capacités"];

const steps = [
  "Comprendre vos programmes et vos besoins",
  "Identifier les opportunités communes",
  "Proposer une collaboration claire",
  "Constituer le consortium ou l'équipe",
  "Exécuter, mesurer et capitaliser",
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partenariats & international"
        title={
          <>
            Construisons <span className="text-orange-700">ensemble.</span>
          </>
        }
        text="SOSIDE développe un réseau de partenaires locaux et internationaux pour répondre aux appels d'offres, implémenter des projets et déployer des solutions numériques à impact."
      >
        <Button href="/contact?sujet=partenariat">Proposer un partenariat</Button>
      </PageHero>

      <section className="container-x py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Nos rôles" title="Comment nous pouvons contribuer." />
            <ul className="mt-10 grid gap-2 sm:grid-cols-2">
              {partnerRoles.map((r) => (
                <li key={r} className="flex items-center gap-3 rounded-xl border border-ink-200 bg-paper px-4 py-3.5 text-[15px] font-medium">
                  <Check className="size-4 text-orange-700" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Avec qui" title="Nos partenaires cibles." />
            <ul className="mt-10 grid gap-2">
              {partnerTargets.map((t, i) => (
                <li key={t} className="flex items-center gap-4 border-b border-ink-200 py-4 font-display text-lg font-semibold">
                  <span className="font-mono text-xs font-normal text-orange-700">{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <Eyebrow light>Opportunités</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05]">Les types d&apos;opportunités que nous suivons.</h2>
            <div className="mt-10 flex flex-wrap gap-2">
              {opportunities.map((o) => (
                <Chip key={o} className="border-ink-700 bg-ink-900 text-ink-200">
                  {o}
                </Chip>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="grid gap-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-5 rounded-2xl border border-ink-700 bg-ink-900 p-5">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full font-mono text-xs ${i === steps.length - 1 ? "bg-orange-500 text-charcoal" : "border border-ink-600"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-lg font-semibold">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Un consortium à constituer ?" text="Présentez-nous votre programme ou votre appel d'offres. Nous revenons vers vous avec une proposition de collaboration." />
    </>
  );
}
