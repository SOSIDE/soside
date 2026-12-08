import type { Metadata } from "next";
import { Bot, ChartLine, FileText, MessageSquare, TrendingUp, Workflow, ShieldCheck, Target, Layers } from "lucide-react";
import { Traces } from "@/components/brand/Traces";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { aiUseCases } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/intelligence-artificielle" },
  title: "Intelligence artificielle",
  description:
    "Intégration de l'IA, automatisation et assistants intelligents : SOSIDE intègre l'intelligence artificielle là où elle crée une valeur mesurable.",
};

const icons = [Bot, FileText, ChartLine, MessageSquare, Workflow, TrendingUp];

const steps = [
  { t: "Identifier", d: "Repérer les tâches répétitives, coûteuses ou sources d'erreurs." },
  { t: "Prioriser", d: "Évaluer la valeur, la faisabilité et les risques de chaque cas d'usage." },
  { t: "Prototyper", d: "Construire rapidement un pilote mesurable sur des données réelles." },
  { t: "Intégrer", d: "Connecter l'IA à vos outils : ERP, CRM, WhatsApp, documents." },
  { t: "Mesurer", d: "Suivre le temps gagné, la qualité et l'adoption, puis itérer." },
];

const principles = [
  { icon: Target, t: "Valeur d'abord", d: "Nous ne déployons pas d'IA sans indicateur de succès défini à l'avance." },
  { icon: ShieldCheck, t: "Données protégées", d: "Contrôle d'accès, isolation des données et supervision humaine des décisions sensibles." },
  { icon: Layers, t: "Intégrée, pas isolée", d: "L'IA s'insère dans vos processus et vos outils existants." },
];

export default function AIPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal pt-[72px] text-cream">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <Traces tone="dark" />
        <div className="container-x relative py-24 md:py-36">
          <Reveal className="max-w-4xl">
            <Eyebrow light>Solution side with AI</Eyebrow>
            <h1 className="mt-7 text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              L&apos;intelligence artificielle, <span className="text-orange-500">appliquée.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-300 md:text-xl">
              L&apos;IA n&apos;est pas une fin en soi. C&apos;est un levier qui fait avancer la solution : nous l&apos;intégrons dans vos
              opérations pour réduire les tâches répétitives, accélérer les décisions et mieux servir vos clients.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact?sujet=ia">Identifier vos cas d&apos;usage</Button>
              <Button href="/divisions/technologies" variant="outline-light">
                SOSIDE Technologies
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Cas d'usage" title="Où l'IA crée de la valeur." />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiUseCases.map((u, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={u.title} delay={(i % 3) * 0.06}>
                <li className="h-full rounded-[20px] border border-ink-200 bg-paper p-7">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-charcoal">
                    <Icon className="size-6 text-orange-500" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold">{u.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{u.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Démarche" title="De l'idée au résultat mesuré." />
          <ol className="mt-14 grid gap-3 md:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}>
                <li className={`h-full rounded-2xl p-6 ${i === 4 ? "bg-orange-500" : "border border-ink-200 bg-paper"}`}>
                  <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 text-lg font-semibold">{s.t}</h3>
                  <p className={`mt-2 text-[14px] leading-relaxed ${i === 4 ? "text-charcoal/80" : "text-ink-600"}`}>{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Principes" title="Une IA responsable." />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.t} className="rounded-[20px] border border-ink-200 bg-paper p-7">
              <p.icon className="size-7 text-orange-700" strokeWidth={1.75} />
              <h3 className="mt-6 text-xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Quel processus voulez-vous automatiser ?" />
    </>
  );
}
