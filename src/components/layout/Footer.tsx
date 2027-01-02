import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { divisions, products, site } from "@/content/site";

const company = [
  { label: "À propos", href: "/a-propos" },
  { label: "Écosystème", href: "/ecosysteme" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "Startup Program", href: "/programme-startups" },
  { label: "Partenariats", href: "/partenariats" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Centre de marque", href: "/marque" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-cream">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="reversed" className="h-[26px]" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink-300">{site.description}</p>
            <ul className="mt-8 grid gap-3 text-[14.5px] text-ink-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-orange-500" />
                <span>
                  {site.location}
                  <br />
                  <span className="text-ink-400">{site.reach}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-orange-500" />
                <a href={`mailto:${site.email}`} className="hover:text-cream">
                  {site.email}
                </a>
              </li>
              {site.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-orange-500" />
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-cream">
                    {site.phone}
                  </a>
                </li>
              )}
              {site.whatsapp && (
                <li className="flex items-center gap-3">
                  <MessageCircle className="size-4 shrink-0 text-orange-500" />
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                    WhatsApp Business
                  </a>
                </li>
              )}
            </ul>
          </div>

          <FooterCol title="Divisions" items={divisions.map((d) => ({ label: d.name, href: `/divisions/${d.slug}` }))} />
          <FooterCol
            title="Produits"
            items={products.slice(0, 6).map((p) => ({ label: p.name, href: `/produits/${p.slug}` }))}
          />
          <FooterCol title="Entreprise" items={company} />
        </div>

        <div className="mt-20 select-none whitespace-nowrap font-display text-[clamp(2.6rem,10vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-ink-800" aria-hidden>
          Solution side<span className="text-orange-500">.</span>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ink-800 pt-8 text-[13px] text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2027 {site.legalName}. Tous droits réservés. Fondé par{" "}
            <a href={site.founder.url} className="hover:text-cream">
              {site.founder.name}
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-cream">
                {name}
              </a>
            ))}
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">{site.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">{title}</p>
      <ul className="mt-5 grid gap-3 text-[14.5px]">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-ink-300 transition-colors hover:text-orange-400">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
