import type { Metadata } from "next";
import { Mark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/primitives";

// Une page introuvable ne doit pas être indexée ni se déclarer copie de l'accueil.
export const metadata: Metadata = { title: "Page introuvable", robots: { index: false, follow: true }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-[72px]">
      <Mark className="w-24" />
      <p className="eyebrow mt-10 text-orange-700">Erreur 404</p>
      <h1 className="mt-5 text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[1.02]">
        Cette page n&apos;existe pas.
        <br />
        <span className="text-orange-700">La solution, si.</span>
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Retour à l&apos;accueil</Button>
        <Button href="/contact" variant="outline">
          Nous contacter
        </Button>
      </div>
    </section>
  );
}
