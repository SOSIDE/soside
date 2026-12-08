import type { Metadata } from "next";
import { Check, Plus } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Chip, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { academy } from "@/content/site";
import { programme, programmeSectors } from "@/content/programme";
import { ApplicationForm } from "./ApplicationForm";
import { JsonLd, faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/programme-startups" },
  title: "Startup Program",
  description:
    "Le SOSIDE Startup Program accompagne les startups technologiques de RDC et d'Afrique : incubation et accélération de 3 à 6 mois, mentorat, partenariat technique et Demo Day.",
};

const statusLabel = {
  ouvertes: "Candidatures ouvertes",
  bientôt: "Prochaine cohorte : bientôt",
  fermées: "Candidatures fermées",
}[programme.status];

export default function StartupProgramPage() {
  const open = programme.status === "ouvertes";
  return (
    <>
      <JsonLd data={faqLd(programme.faq)} />
      <PageHero
        eyebrow={programme.name}
        title={
          <>
            Faites grandir votre startup <span className="text-orange-700">avec tout un écosystème.</span>
          </>
        }
        text="Un programme hybride de 3 à 6 mois pour les startups technologiques de RDC et d'Afrique : mentorat, partenariat technique, ateliers pratiques et accès au réseau SOSIDE."
        aside={
          <div className="rounded-[24px] border border-ink-200 bg-paper p-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 font-mono text-[11px] font-medium text-orange-800 ring-1 ring-inset ring-orange-200">
              <span className="size-1.5 rounded-full bg-orange-500" />
              {statusLabel}
            </span>
            <ul className="mt-5 grid gap-2.5">
              {programme.tags.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] font-medium">
                  <Check className="size-4 text-orange-700" /> {t}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Button href="#candidature">{open ? "Candidater" : "Manifester mon intérêt"}</Button>
        <Button href="#criteres" variant="outline">
          Voir les critères
        </Button>
      </PageHero>

      {/* LE PROGRAMME */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Le programme"
          title="Un accompagnement concret, construit autour de vos défis."
          text="Des sessions individuelles, des ateliers de groupe et des projets de terrain, en ligne et en présentiel, avec des cohortes de 10 à 15 startups."
        />
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          {programme.about.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-ink-200 bg-paper p-7">
                <span className="font-mono text-[11px] text-orange-700">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold">{a.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-600">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading light eyebrow="Avantages clés" title="Ce que vous recevez." />
            <ul className="mt-10 grid gap-2">
              {programme.keyBenefits.map((b) => (
                <li key={b} className="flex items-center gap-3 border-b border-ink-700 py-3 text-[15.5px]">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-500">
                    <Check className="size-3 text-charcoal" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow light>L&apos;écosystème SOSIDE</Eyebrow>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {programme.ecosystemBenefits.map((b) => (
                <div key={b.title} className="rounded-2xl border border-ink-700 bg-ink-900 p-6">
                  <h3 className="font-display text-lg font-semibold text-orange-400">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-300">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARCOURS */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Deux parcours"
          title="Où que vous en soyez."
          text={`Le parcours complet compte ${academy.phases.length} phases, de la sélection à la croissance. Selon votre stade, vous suivez l'incubation ou l'accélération.`}
        />
        <div className="mt-14 grid gap-3 lg:grid-cols-2">
          {programme.tracks.map((t, i) => (
            <div key={t.name} className={`rounded-[24px] p-8 ${i === 1 ? "bg-orange-500 text-charcoal" : "border border-ink-200 bg-paper"}`}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-3xl font-semibold">{t.name}</h3>
                <span className="font-mono text-sm">{t.duration}</span>
              </div>
              <p className={`mt-2 text-[14px] font-medium ${i === 1 ? "text-charcoal/75" : "text-orange-700"}`}>{t.for}</p>
              <p className="mt-6 text-[16px] leading-relaxed">{t.text}</p>
              <p className={`mt-6 font-mono text-[12px] ${i === 1 ? "text-charcoal/70" : "text-ink-500"}`}>{t.phases}</p>
            </div>
          ))}
        </div>
        <ol className="mt-10 flex flex-wrap gap-2">
          {academy.phases.map((p, i) => (
            <li key={p} className="rounded-full border border-ink-200 bg-paper px-3.5 py-1.5 text-[13px]">
              <span className="font-mono text-orange-700">{String(i + 1).padStart(2, "0")}</span> {p}
            </li>
          ))}
        </ol>
      </section>

      {/* CRITÈRES + SECTEURS */}
      <section id="criteres" className="scroll-mt-24 border-y border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Critères d'éligibilité" title="Qui peut candidater ?" />
            <ul className="mt-10 grid gap-3">
              {programme.criteria.map((c) => (
                <li key={c} className="flex items-start gap-3 rounded-xl border border-ink-200 bg-paper px-5 py-4 text-[15.5px] font-medium">
                  <Check className="mt-0.5 size-4 shrink-0 text-orange-700" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-600">{programme.inclusion}</p>
          </div>
          <div>
            <SectionHeading eyebrow="Secteurs" title="Les secteurs que nous accompagnons." />
            <div className="mt-10 flex flex-wrap gap-2">
              {programmeSectors.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SÉLECTION + DATES */}
      <section className="container-x py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Sélection" title="Comment se passe la sélection." />
            <ol className="mt-10 grid gap-3">
              {programme.selection.map((s, i) => (
                <li key={s.t} className="flex items-start gap-5 rounded-2xl border border-ink-200 bg-paper p-5">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full font-mono text-xs ${
                      i === programme.selection.length - 1 ? "bg-orange-500 text-charcoal" : "border border-ink-300"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{s.t}</p>
                    <p className="mt-1 text-[14.5px] text-ink-600">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow="Dates clés" title="Calendrier." />
            <dl className="mt-10 rounded-2xl border border-ink-200 bg-paper p-2">
              {programme.dates.map((d) => (
                <div key={d.label} className="flex items-center justify-between gap-4 border-b border-ink-100 px-4 py-4 last:border-0">
                  <dt className="text-[15px] font-medium">{d.label}</dt>
                  <dd className="font-mono text-[13px] text-ink-500">{d.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[14px] text-ink-500">Enregistrez votre intérêt : vous serez prévenu dès l&apos;annonce des dates.</p>
          </div>
        </div>
      </section>

      {/* CANDIDATURE */}
      <section id="candidature" className="scroll-mt-24 border-t border-ink-100 bg-sand/50 py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={open ? "Candidature" : "Manifester votre intérêt"}
              title={open ? "Présentez votre startup." : "Soyez prêt pour la prochaine cohorte."}
              text={
                open
                  ? "Comptez une dizaine de minutes. Les champs marqués d'un astérisque sont obligatoires."
                  : "Remplissez le formulaire dès maintenant : votre dossier est enregistré et nous vous prévenons à l'ouverture des candidatures."
              }
            />
          </div>
          <ApplicationForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Questions fréquentes" title="Vos questions." />
        <div className="mt-12 grid gap-3">
          {programme.faq.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-ink-200 bg-paper p-6 open:border-charcoal">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold">
                {f.q}
                <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <p className="text-[15.5px] text-ink-600">Une autre question ?</p>
          <Button href="/contact?sujet=incubation" variant="outline">
            Écrivez-nous
          </Button>
        </div>
      </section>
    </>
  );
}
