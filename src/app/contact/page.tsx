import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Eyebrow } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Parlez-nous de votre défi : projet logiciel, IA, conseil, suivi-évaluation, formation ou partenariat.",
};

const next = [
  { t: "Échange de découverte", d: "Nous écoutons votre contexte, vos objectifs et vos contraintes." },
  { t: "Première lecture", d: "Nous identifions le problème réel et les pistes de solution." },
  { t: "Proposition", d: "Vous recevez une proposition claire : approche, délais et budget." },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pt-[72px]">
      <div className="bg-grid mask-fade-b absolute inset-x-0 top-0 h-[600px]" aria-hidden />
      <div className="container-x relative grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.6rem,6vw,4.8rem)] font-semibold leading-[1]">
            Parlons de votre <span className="text-orange-700">défi.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-600">
            Projet logiciel, intégration de l&apos;IA, transformation, suivi-évaluation, formation ou partenariat : décrivez-nous votre besoin.
          </p>

          <ul className="mt-10 grid gap-4">
            <li className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-charcoal">
                <Mail className="size-5 text-orange-500" />
              </span>
              <div>
                <p className="text-[13px] text-ink-500">E-mail</p>
                <a href={`mailto:${site.email}`} className="font-display text-lg font-semibold hover:text-orange-700">
                  {site.email}
                </a>
              </div>
            </li>
            {site.phone && (
              <li className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-charcoal">
                  <Phone className="size-5 text-orange-500" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-500">Téléphone</p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-display text-lg font-semibold">
                    {site.phone}
                  </a>
                </div>
              </li>
            )}
            {site.whatsapp && (
              <li className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-charcoal">
                  <MessageSquare className="size-5 text-orange-500" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-500">WhatsApp Business</p>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-display text-lg font-semibold">
                    Écrire sur WhatsApp
                  </a>
                </div>
              </li>
            )}
            <li className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-charcoal">
                <MapPin className="size-5 text-orange-500" />
              </span>
              <div>
                <p className="text-[13px] text-ink-500">Basé à</p>
                <p className="font-display text-lg font-semibold">{site.location}</p>
                <p className="text-[14px] text-ink-500">{site.reach}</p>
              </div>
            </li>
          </ul>

          <div className="mt-12 rounded-[20px] bg-charcoal p-7 text-cream">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-400">Et ensuite ?</p>
            <ol className="mt-5 grid gap-5">
              {next.map((n, i) => (
                <li key={n.t} className="flex gap-4">
                  <span className="font-mono text-xs text-ink-400">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-display font-semibold">{n.t}</p>
                    <p className="text-[14px] text-ink-400">{n.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <Suspense fallback={<div className="min-h-[640px] rounded-[24px] border border-ink-200 bg-paper" />}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
