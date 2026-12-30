// Données structurées (schema.org, JSON-LD) : lues par Google et par les moteurs de réponse IA.
import { divisions, site, type Product } from "@/content/site";

export const abs = (path = "/") => new URL(path, site.url).toString();

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // échappement de « < » contre l'injection, comme le recommande la doc Next.js
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const ORG_ID = abs("/#organisation");

export function organizationLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    alternateName: site.legalName,
    url: abs("/"),
    logo: abs("/brand/soside-logo-512.png"),
    slogan: site.tagline,
    description: site.description,
    email: site.email || undefined,
    telephone: site.phone || undefined,
    address: { "@type": "PostalAddress", addressLocality: "Bukavu", addressRegion: "Sud-Kivu", addressCountry: "CD" },
    areaServed: ["République démocratique du Congo", "Afrique"],
    knowsAbout: [
      "Transformation digitale",
      "Intelligence artificielle",
      "Développement logiciel",
      "ERP et comptabilité SYSCOHADA",
      "Gestion scolaire",
      "Suivi-évaluation et ODD",
      "Incubation de startups",
    ],
    founder: { "@type": "Person", name: site.founder.name, url: site.founder.url },
    department: divisions.map((d) => ({ "@type": "Organization", name: d.name, url: abs(`/divisions/${d.slug}`) })),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#site"),
    name: site.name,
    url: abs("/"),
    inLanguage: "fr",
    publisher: { "@id": ORG_ID },
  };
}

const CATEGORY: Record<string, string> = {
  "soside-school": "EducationalApplication",
  "soside-business": "BusinessApplication",
  "soside-ong": "FinanceApplication",
  "soside-mine": "BusinessApplication",
  "soside-ai": "UtilitiesApplication",
  "soside-company": "BusinessApplication",
  "soside-pos": "BusinessApplication",
  "soside-eco": "UtilitiesApplication",
  "soside-academy": "EducationalApplication",
  "soside-pay": "FinanceApplication",
};

const OS: Record<string, string> = {
  "soside-school": "Windows, Android, iOS, macOS, Linux",
  "soside-business": "Web, Windows, Android",
  "soside-ong": "Web, Windows, Android",
  "soside-mine": "Web, Windows, Android",
  "soside-pos": "Windows, Android",
  "soside-ai": "Web",
};

export function productLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.description,
    applicationCategory: CATEGORY[p.slug] ?? "BusinessApplication",
    operatingSystem: OS[p.slug] ?? "Web, Android",
    featureList: p.features,
    url: p.url ?? abs(`/produits/${p.slug}`),
    mainEntityOfPage: abs(`/produits/${p.slug}`),
    ...(p.image ? { screenshot: abs(p.image) } : {}),
    inLanguage: "fr",
    publisher: { "@id": ORG_ID },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}
