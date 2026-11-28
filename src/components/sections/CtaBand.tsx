import { Button } from "@/components/ui/primitives";
import { Mark } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  title = "Parlons de votre défi.",
  text = "Décrivez-nous votre problème. Nous revenons vers vous avec une première lecture de la situation et des pistes de solution concrètes.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-x py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] bg-orange-500 px-6 py-16 sm:px-12 md:py-20">
          <Mark tone="mono-dark" className="absolute -right-10 -bottom-16 h-80 w-auto opacity-[0.12] md:h-[26rem]" />
          <div className="relative max-w-2xl">
            <p className="eyebrow text-charcoal before:!bg-charcoal">Démarrer</p>
            <h2 className="mt-5 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] text-charcoal">{title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/80">{text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact" variant="dark">
                Démarrer un projet
              </Button>
              <Button href="/ecosysteme" variant="outline" className="border-charcoal/30 hover:bg-orange-400">
                Explorer l&apos;écosystème
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
