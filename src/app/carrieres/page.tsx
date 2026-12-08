import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, SectionHeading } from "@/components/ui/primitives";
import { careers, values } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/carrieres" },
  title: "Carrières",
  description: "Rejoignez SOSIDE : technologie, conseil, suivi-évaluation, formation et développement commercial.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Carrières"
        title={
          <>
            Construisez des solutions <span className="text-orange-700">qui comptent.</span>
          </>
        }
        text="Nous cherchons des personnes qui aiment comprendre les problèmes en profondeur et livrer des solutions qui fonctionnent. Envoyez-nous une candidature spontanée pour l'un des profils ci-dessous."
      >
        <Button href="/contact?sujet=carriere">Candidature spontanée</Button>
      </PageHero>

      <section className="container-x py-24">
        <SectionHeading eyebrow="Profils recherchés" title="Les talents que nous recherchons." text="Ces profils correspondent aux besoins de nos divisions. Les postes ouverts sont annoncés au fil de la croissance de SOSIDE." />
        <ul className="mt-14 grid gap-3">
          {careers.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.04}>
              <li>
                <Link
                  href={`/contact?sujet=carriere&profil=${encodeURIComponent(c.title)}`}
                  className="group grid gap-3 rounded-[20px] border border-ink-200 bg-paper p-6 transition-colors hover:border-charcoal md:grid-cols-[1.2fr_1fr_1.6fr_44px] md:items-center md:p-7"
                >
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-orange-700">{c.team}</span>
                  <p className="text-[15px] text-ink-600">{c.text}</p>
                  <span className="hidden size-11 items-center justify-center rounded-full border border-ink-200 transition-all group-hover:rotate-45 group-hover:bg-charcoal group-hover:text-cream md:flex">
                    <ArrowUpRight className="size-5" />
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-y border-ink-100 bg-sand/50 py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Culture" title="Nos valeurs au quotidien." />
          <div className="mt-10 flex flex-wrap gap-2">
            {values.map((v, i) => (
              <span
                key={v}
                className={`rounded-full px-5 py-2.5 text-[15px] font-medium ${
                  i % 4 === 0 ? "bg-charcoal text-cream" : i === 6 ? "bg-orange-500" : "border border-ink-200 bg-paper"
                }`}
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Votre profil n'est pas listé ?" text="Écrivez-nous quand même. Nous accueillons les talents passionnés par la technologie, l'entrepreneuriat et l'impact." />
    </>
  );
}
