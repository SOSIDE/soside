import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { ProductVisual } from "@/components/sections/ProductVisual";
import { ProductCard } from "@/components/sections/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Chip, Eyebrow, StatusBadge } from "@/components/ui/primitives";
import { products } from "@/content/site";
import { JsonLd, breadcrumbLd, productLd } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produits/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} : ${p.category}`,
    description: `${p.pitch} ${p.description}`.slice(0, 300),
    alternates: { canonical: `/produits/${p.slug}` },
  };
}

export default function ProductPage({ params }: PageProps<"/produits/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen pt-[72px]" aria-busy="true" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<PageProps<"/produits/[slug]">, "params">) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          productLd(p),
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Produits", path: "/produits" },
            { name: p.name, path: `/produits/${p.slug}` },
          ]),
        ]}
      />
      <section className="relative overflow-hidden border-b border-ink-100 pt-[72px]">
        <div className="bg-grid mask-fade-b absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal>
            <Link href="/produits" className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 hover:text-charcoal">
              <ArrowLeft className="size-4" /> Tous les produits
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">{p.category}</span>
              <StatusBadge status={p.status} />
            </div>
            <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.8rem)] font-semibold leading-[1]">{p.name}</h1>
            <p className="mt-6 font-display text-xl leading-snug text-ink-700 md:text-2xl">{p.pitch}</p>
            <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink-600">{p.description}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              {p.url ? (
                <Button href={p.url} external>
                  Ouvrir l&apos;application
                </Button>
              ) : (
                <Button href={`/contact?sujet=${p.slug}`}>
                  {p.status === "En développement" ? "Être informé du lancement" : "Demander une présentation"}
                </Button>
              )}
              {p.loginUrl && (
                <Button href={p.loginUrl} variant="outline" external>
                  Se connecter
                </Button>
              )}
              <Button href={`/contact?sujet=${p.slug}`} variant="outline">
                {p.url ? "Demander une démo" : "Parler à un expert"}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="rounded-[28px] bg-sand p-4 sm:p-8">
              <ProductVisual product={p} priority />
              <p className="mt-4 text-center font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-500">
                {!p.image ? "Aperçu illustratif" : p.url ? "Capture de l'application en ligne" : "Capture de l'application"}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow>Fonctionnalités</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold md:text-4xl">Ce que fait {p.name}</h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-ink-200 bg-paper p-5 text-[15.5px] font-medium">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-orange-500">
                    <Check className="size-3.5 text-charcoal" strokeWidth={2.5} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <aside className="grid content-start gap-8 rounded-[24px] bg-charcoal p-8 text-cream">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-400">Pour qui</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.audiences.map((a) => (
                  <Chip key={a} className="border-ink-700 bg-ink-900 text-ink-200">
                    {a}
                  </Chip>
                ))}
              </div>
            </div>
            {p.highlights && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-400">Points forts</p>
                <ul className="mt-4 grid gap-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="font-display text-xl font-semibold">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {p.gallery && (
        <section className="container-x pb-24">
          <Eyebrow>Captures</Eyebrow>
          <h2 className="mt-5 text-3xl font-semibold md:text-4xl">L&apos;application, écran par écran</h2>
          <p className="mt-4 text-[15.5px] text-ink-600">Captures réelles, avec des données de démonstration.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {p.gallery.map((g) => (
              <figure key={g.src} className="overflow-hidden rounded-[20px] border border-ink-200 bg-paper">
                <Image src={g.src} alt={`${p.name} : ${g.caption}`} width={1440} height={900} sizes="(min-width: 768px) 600px, 100vw" className="block h-auto w-full" />
                <figcaption className="border-t border-ink-100 px-5 py-4 text-[14px] text-ink-600">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-ink-100 bg-sand/50 py-24">
        <div className="container-x">
          <Eyebrow>Portefeuille</Eyebrow>
          <h2 className="mt-5 text-3xl font-semibold">Autres solutions</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <ProductCard key={o.slug} p={o} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
