import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  alternates: { canonical: "/marque" },
  title: "Centre de marque",
  description: "Logos officiels, couleurs et règles d'usage de la marque SOSIDE pour les partenaires et la presse.",
};

const logos = [
  { file: "soside-logo-horizontal-primary.svg", label: "Logo horizontal", bg: "bg-paper" },
  { file: "soside-logo-horizontal-reversed.svg", label: "Logo horizontal inversé", bg: "bg-charcoal" },
  { file: "soside-logo-stacked-primary.svg", label: "Logo empilé", bg: "bg-cream" },
  { file: "soside-mark-primary.svg", label: "Symbole", bg: "bg-sand" },
  { file: "soside-logo-horizontal-mono-charcoal.svg", label: "Monochrome", bg: "bg-orange-500" },
  { file: "soside-app-icon.svg", label: "Icône d'application", bg: "bg-paper" },
];

const colors = [
  { n: "Cream", h: "#FAF3E1", r: "Fond principal", c: "bg-cream text-charcoal border border-ink-200" },
  { n: "Light Sand", h: "#F5E7C6", r: "Fond secondaire", c: "bg-sand text-charcoal" },
  { n: "Orange", h: "#FA8112", r: "Accent & innovation", c: "bg-orange-500 text-charcoal" },
  { n: "Charcoal", h: "#222222", r: "Structure & contraste", c: "bg-charcoal text-cream" },
];

export default function BrandPage() {
  return (
    <>
      <PageHero
        eyebrow="Centre de marque"
        title="Ressources de marque SOSIDE."
        text="Logos officiels et couleurs à destination des partenaires, de la presse et des organisateurs d'événements. Merci de respecter les règles d'usage : ne pas déformer, recolorer ni modifier le logo."
      />
      <section className="container-x py-20">
        <Eyebrow>Logos</Eyebrow>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {logos.map((l) => (
            <li key={l.file} className="overflow-hidden rounded-[20px] border border-ink-200">
              <div className={`flex h-52 items-center justify-center p-10 ${l.bg}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/${l.file}`} alt={l.label} className="max-h-24 w-auto max-w-[80%]" />
              </div>
              <div className="flex items-center justify-between border-t border-ink-200 bg-paper px-5 py-4">
                <span className="text-[15px] font-medium">{l.label}</span>
                <a
                  href={`/brand/${l.file}`}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-[13px] font-medium hover:border-charcoal"
                >
                  <Download className="size-3.5" /> SVG
                </a>
              </div>
            </li>
          ))}
        </ul>

        <Eyebrow className="mt-20">Couleurs</Eyebrow>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((c) => (
            <li key={c.n} className={`flex h-52 flex-col justify-between rounded-[20px] p-6 ${c.c}`}>
              <span className="font-display text-xl font-semibold">{c.n}</span>
              <span className="font-mono text-[13px] leading-relaxed">
                {c.h}
                <br />
                {c.r}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            ["Titres", "Sora", "font-display"],
            ["Texte", "Inter", "font-sans"],
            ["Technique", "JetBrains Mono", "font-mono"],
          ].map(([k, n, f]) => (
            <div key={k} className="rounded-[20px] border border-ink-200 bg-paper p-7">
              <p className="eyebrow text-orange-700">{k}</p>
              <p className={`mt-6 text-6xl ${f}`}>Aa</p>
              <p className="mt-4 font-display text-xl font-semibold">{n}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
