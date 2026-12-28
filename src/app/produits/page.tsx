import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, StatusBadge } from "@/components/ui/primitives";
import { products, type ProductStatus } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/produits" },
  title: "Produits & plateformes",
  description:
    "SOSIDE School, SOSIDE Business, SOSIDE ONG, SOSIDE Mine et SOSIDE AI : les produits et plateformes SOSIDE, en ligne et pensés pour la RDC.",
};

const legend: { s: ProductStatus; t: string }[] = [
  { s: "En ligne", t: "Application en production, accessible dès aujourd'hui." },
  { s: "Momentanément hors ligne", t: "Contactez-nous pour une présentation." },
  { s: "En développement", t: "Développement actif, lancement à venir." },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Produits & plateformes"
        title={
          <>
            Des produits nés <span className="text-orange-700">de vrais problèmes.</span>
          </>
        }
        text="Chaque produit SOSIDE part d'un problème observé sur le terrain : écoles, commerces, ONG, sites miniers, langues congolaises. Tous sont pensés pour la RDC : hors ligne, multi-devises et Mobile Money."
      >
        <Button href="/contact?sujet=demo">Demander une démo</Button>
      </PageHero>

      <section className="container-x py-20 md:py-28">
        <div className="mb-14 flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-ink-200 bg-paper p-5">
          {legend.map((l) => (
            <div key={l.s} className="flex items-center gap-2 text-[13px] text-ink-600">
              <StatusBadge status={l.s} />
              <span className="hidden sm:inline">{l.t}</span>
            </div>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Un besoin sur mesure ?" text="Nos produits sont une base. Nous les adaptons, ou concevons une solution entièrement nouvelle, à partir de votre problème." />
    </>
  );
}
