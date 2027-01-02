import type { MetadataRoute } from "next";
import { divisions, products, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/ecosysteme",
    "/produits",
    "/tarifs",
    "/intelligence-artificielle",
    "/secteurs",
    "/a-propos",
    "/programme-startups",
    "/partenariats",
    "/carrieres",
    "/contact",
    "/marque",
    ...divisions.map((d) => `/divisions/${d.slug}`),
    ...products.map((p) => `/produits/${p.slug}`),
  ];
  const lastModified = new Date();
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    lastModified,
    changeFrequency: p === "" || p.startsWith("/produits") ? "weekly" : "monthly",
    priority: p === "" ? 1 : p.startsWith("/produits") || p === "/programme-startups" ? 0.9 : 0.7,
  }));
}
