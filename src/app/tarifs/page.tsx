import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/primitives";
import { pricing, pricingRules } from "@/content/pricing";

export const metadata: Metadata = {
  alternates: { canonical: "/tarifs" },
  title: "Tarifs",
  description:
    "Tarifs de SOSIDE School, SOSIDE Business, SOSIDE POS, SOSIDE ONG et SOSIDE Mine : abonnements simples en dollars, payables en francs congolais et par Mobile Money, avec 30 jours d'essai gratuit.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Tarifs"
        title={
          <>
            Des prix simples, <span className="text-orange-700">pensés pour la RDC.</span>
          </>
        }
        text="Un abonnement clair pour chaque produit, en dollars, payable en francs congolais au taux du jour. Essayez gratuitement pendant 30 jours."
      >
        <Button href="/contact?sujet=demo">Demander une démo</Button>
      </PageHero>

      <section className="container-x grid gap-20 py-20 md:py-28">
        {pricing.map((product) => (
          <Reveal key={product.slug}>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-6">
              <div>
                <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold leading-tight text-charcoal">
                  {product.name}
                </h2>
                <p className="mt-2 text-[15px] text-ink-600">{product.audience}</p>
              </div>
              <Link
                href={`/produits/${product.slug}`}
                className="text-[14.5px] font-medium text-ink-600 underline-offset-4 hover:text-charcoal hover:underline"
              >
                Voir le produit
              </Link>
            </div>
            <div
              className={clsx(
                "mt-8 grid gap-5",
                product.plans.length === 1 ? "md:max-w-md" : product.plans.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
              )}
            >
              {product.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={clsx(
                    "flex flex-col rounded-[24px] border p-7",
                    plan.highlight ? "border-charcoal bg-charcoal text-cream" : "border-ink-200 bg-paper",
                  )}
                >
                  <p
                    className={clsx(
                      "font-mono text-[12px] uppercase tracking-[0.14em]",
                      plan.highlight ? "text-orange-400" : "text-orange-700",
                    )}
                  >
                    {plan.name}
                  </p>
                  <p className="mt-5 font-display text-4xl font-semibold leading-none">{plan.price}</p>
                  {plan.unit && (
                    <p className={clsx("mt-2 text-[14px]", plan.highlight ? "text-ink-300" : "text-ink-500")}>
                      {plan.unit}
                    </p>
                  )}
                  <p
                    className={clsx(
                      "mt-6 text-[15.5px] leading-relaxed",
                      plan.highlight ? "text-cream/85" : "text-ink-600",
                    )}
                  >
                    {plan.note}
                  </p>
                  <div className="mt-auto pt-8">
                    <Button
                      href={`/contact?sujet=${product.slug}`}
                      variant={plan.highlight ? "primary" : "outline"}
                      className="w-full"
                    >
                      {plan.price === "Sur devis" ? "Demander un devis" : "Essayer 30 jours"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="rounded-[24px] border border-ink-200 bg-paper p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-charcoal">Pour tous les produits</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {pricingRules.map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-[15.5px] leading-relaxed text-ink-700">
                  <Check className="mt-1 size-4 shrink-0 text-orange-700" aria-hidden />
                  {rule}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14.5px] text-ink-500">
              SOSIDE AI et les projets sur mesure sont proposés sur devis.
            </p>
          </div>
        </Reveal>
      </section>

      <CtaBand
        title="Voyez-le fonctionner chez vous."
        text="La démonstration est gratuite, sur place ou en ligne. Nous vous aidons à choisir la formule qui correspond à votre école, votre commerce, votre ONG ou votre site."
      />
    </>
  );
}
