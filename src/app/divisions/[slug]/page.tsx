import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Chip, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { divisionIcons } from "@/components/ui/icons";
import { academy, divisions, products } from "@/content/site";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return divisions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/divisions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = divisions.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: d.name, description: d.intro, alternates: { canonical: `/divisions/${d.slug}` } };
}

const relatedProducts: Record<string, string[]> = {
  technologies: ["soside-school", "soside-business", "soside-mine", "soside-ai"],
  consulting: ["soside-ong", "soside-business"],
  sdg: ["soside-ong", "soside-eco"],
  projects: ["soside-ong", "soside-mine"],
  academy: ["soside-academy"],
};

export default function DivisionPage({ params }: PageProps<"/divisions/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen pt-[72px]" aria-busy="true" />}>
      <DivisionContent params={params} />
    </Suspense>
  );
}

async function DivisionContent({ params }: Pick<PageProps<"/divisions/[slug]">, "params">) {
  const { slug } = await params;
  const d = divisions.find((x) => x.slug === slug);
  if (!d) notFound();
  const Icon = divisionIcons[d.slug];
  const others = divisions.filter((x) => x.slug !== d.slug);
  const related = products.filter((p) => relatedProducts[d.slug]?.includes(p.slug));

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Écosystème", path: "/ecosysteme" },
          { name: d.name, path: `/divisions/${d.slug}` },
        ])}
      />
      <PageHero
        eyebrow={`${d.code} · ${d.name}`}
        title={d.headline}
        text={d.intro}
        aside={
          <div className="rounded-[24px] border border-ink-200 bg-paper p-7">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-orange-500">
              <Icon className="size-7 text-charcoal" strokeWidth={1.75} />
            </span>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">Mission</p>
            <p className="mt-2 font-display text-xl font-semibold leading-snug">{d.mission}</p>
          </div>
        }
      >
        <Button href={`/contact?sujet=${d.slug}`}>Parler à un expert</Button>
        <Button href="#expertises" variant="outline">
          Nos expertises
        </Button>
      </PageHero>

      {/* Expertises */}
      <section id="expertises" className="container-x scroll-mt-24 py-24 md:py-32">
        <SectionHeading eyebrow="Expertises" title="Ce que nous faisons." />
        <ul className="mt-14 grid border-l border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-3">
          {d.services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06} className="border-b border-r border-ink-200">
              <li className="group h-full p-7 transition-colors hover:bg-paper md:p-8">
                <span className="font-mono text-[11px] text-orange-700">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Processus */}
      {d.process && (
        <section className="relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
          <div className="bg-grid-dark absolute inset-0" aria-hidden />
          <div className="container-x relative">
            <SectionHeading light eyebrow="Démarche" title="Comment nous travaillons." />
            <ol className="mt-16 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {d.process.map((p, i) => (
                <Reveal key={p.title} delay={(i % 4) * 0.06}>
                  <li className="h-full rounded-2xl border border-ink-700 bg-ink-900 p-6">
                    <span
                      className={`flex size-10 items-center justify-center rounded-full font-mono text-xs ${
                        i === d.process!.length - 1 ? "bg-orange-500 text-charcoal" : "border border-ink-600"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-400">{p.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Academy : contenu spécifique */}
      {d.slug === "academy" && <AcademyDetails />}

      {/* Livrables */}
      {d.deliverables && (
        <section className="container-x py-24 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <SectionHeading eyebrow="Livrables" title="Des documents prêts pour les bailleurs." text="Nous produisons les livrables attendus par les bailleurs et les partenaires institutionnels, selon les standards internationaux." />
            <ul className="grid grid-cols-2 gap-2 self-start">
              {d.deliverables.map((x) => (
                <li key={x} className="flex items-center gap-3 rounded-xl border border-ink-200 bg-paper px-4 py-3 text-[14.5px] font-medium">
                  <Check className="size-4 shrink-0 text-orange-700" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Clients & modèles */}
      <section className="border-y border-ink-100 bg-sand/50 py-24">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>Pour qui</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold">Nos interlocuteurs</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {d.audiences.map((a) => (
                <Chip key={a}>{a}</Chip>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Engagement</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold">Modes de collaboration</h2>
            <ul className="mt-8 grid gap-3">
              {d.models.map((m) => (
                <li key={m} className="flex items-center gap-3 text-[15.5px]">
                  <span className="size-1.5 rounded-full bg-orange-500" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-24 md:py-32">
          <SectionHeading eyebrow="Réalisations" title="Solutions associées." />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {related.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}

      {/* Autres divisions */}
      <section className="container-x pb-8 pt-24">
        <Eyebrow>Écosystème</Eyebrow>
        <h2 className="mt-5 text-3xl font-semibold">Les autres divisions</h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((o) => {
            const OIcon = divisionIcons[o.slug];
            return (
              <li key={o.slug}>
                <Link
                  href={`/divisions/${o.slug}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-ink-200 bg-paper p-5 transition-colors hover:border-charcoal"
                >
                  <span className="flex items-center gap-3">
                    <OIcon className="size-5 text-orange-700" strokeWidth={1.75} />
                    <span className="font-display font-semibold">{o.name.replace("SOSIDE ", "")}</span>
                  </span>
                  <ArrowRight className="size-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-charcoal" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}

function AcademyDetails() {
  return (
    <>
      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Cinq piliers" title="Une académie complète." />
        <ol className="mt-14 grid gap-3 md:grid-cols-5">
          {academy.pillars.map((p) => (
            <li key={p.n} className="rounded-2xl border border-ink-200 bg-paper p-6">
              <span className="font-display text-3xl font-semibold text-orange-500">{p.n}</span>
              <h3 className="mt-6 text-[17px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-600">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading
              light
              eyebrow="SOSIDE Startup Incubation Program"
              title="12 phases, de 3 à 6 mois."
              text="Pré-incubation, incubation, post-incubation et accélération, avec également des bootcamps, des challenges d'innovation et de l'incubation corporate."
            />
            <Button href="/programme-startups" className="mt-10">
              Candidater au programme
            </Button>
          </div>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {academy.phases.map((p, i) => (
              <li key={p} className="rounded-xl border border-ink-700 bg-ink-900 p-4">
                <span className="font-mono text-[11px] text-orange-400">Phase {String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-display text-[15px] font-semibold">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>Formation professionnelle</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold">12 domaines de formation</h2>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200 sm:grid-cols-2">
              {academy.trainings.map((t) => (
                <li key={t.cat} className="bg-paper p-5">
                  <p className="font-display font-semibold">{t.cat}</p>
                  <p className="mt-1 text-[14px] text-ink-600">{t.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {academy.formats.map((f) => (
                <Chip key={f}>{f}</Chip>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Coaching</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold">Un coaching pour chaque profil</h2>
            <ul className="mt-10 grid gap-2">
              {academy.coaching.map((c) => (
                <li key={c.title} className="flex items-center justify-between rounded-xl border border-ink-200 bg-paper px-5 py-4">
                  <span className="font-display font-semibold">{c.title}</span>
                  <span className="text-[13.5px] text-ink-500">{c.who}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
