import type { Metadata } from "next";
import {
  GraduationCap,
  HeartPulse,
  Store,
  Wallet,
  Landmark,
  Handshake,
  Sprout,
  Leaf,
  Pickaxe,
  Truck,
  Building2,
  Rocket,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/primitives";
import { sectors } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/secteurs" },
  title: "Secteurs",
  description: "Éducation, santé, commerce, finance, administration, ONG, environnement, mines, agriculture : les secteurs où SOSIDE intervient.",
};

const icons = [GraduationCap, HeartPulse, Store, Wallet, Landmark, Handshake, Leaf, Pickaxe, Sprout, Truck, Building2, Rocket, Users];

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Secteurs"
        title={
          <>
            Une expertise <span className="text-orange-700">transversale.</span>
          </>
        }
        text="Nos solutions s'adaptent aux réalités de chaque secteur : contraintes de connectivité, multilinguisme, exigences des bailleurs, sécurité des données et rapidité d'adoption."
      >
        <Button href="/contact">Discuter de votre secteur</Button>
      </PageHero>
      <section className="container-x py-24">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.name} delay={(i % 3) * 0.06}>
                <li className="group h-full rounded-[20px] border border-ink-200 bg-paper p-7 transition-colors hover:border-charcoal">
                  <div className="flex items-center justify-between">
                    <Icon className="size-7 text-charcoal transition-colors group-hover:text-orange-600" strokeWidth={1.5} />
                    <span className="font-mono text-[11px] text-ink-400">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-10 text-2xl font-semibold">{s.name}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
