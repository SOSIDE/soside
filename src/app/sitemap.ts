import type { MetadataRoute } from "next";
import { divisions, products, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/ecosysteme",
    "/produits",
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
  return pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.7 }));
}
