// /llms.txt : résumé du site pour les assistants IA (format llmstxt.org), généré depuis le contenu du site.
import { divisions, products, site } from "@/content/site";
import { homeFaq } from "@/content/faq";

export function GET() {
  const u = (p: string) => new URL(p, site.url).toString();
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description} Basé à Bukavu (Sud-Kivu, RDC). Devise : « ${site.tagline} ».`,
    "",
    "SOSIDE conçoit des applications pensées pour la RDC : fonctionnement hors ligne, dollar et franc congolais, Mobile Money, comptabilité SYCEBNL des ONG et redevances minières.",
    "",
    "## Produits",
    "",
    ...products.map((p) => `- [${p.name}](${u(`/produits/${p.slug}`)}) (${p.status}) : ${p.pitch}${p.url ? ` Application : ${p.url}` : ""}`),
    "",
    "## Divisions",
    "",
    ...divisions.map((d) => `- [${d.name}](${u(`/divisions/${d.slug}`)}) : ${d.short}`),
    "",
    "## Pages clés",
    "",
    `- [Startup Program](${u("/programme-startups")}) : incubation et accélération de 3 à 6 mois pour les startups tech de RDC et d'Afrique.`,
    `- [Intelligence artificielle](${u("/intelligence-artificielle")}) : intégration de l'IA dans les organisations.`,
    `- [Partenariats](${u("/partenariats")}) : consortiums, implémentation et suivi-évaluation.`,
    `- [Contact](${u("/contact")}) : demande de démo ou de projet. Téléphone : ${site.phone}.`,
    "",
    "## Questions fréquentes",
    "",
    ...homeFaq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
