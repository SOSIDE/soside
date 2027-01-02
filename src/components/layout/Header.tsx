"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/brand/Logo";
import { divisions } from "@/content/site";
import { divisionIcons } from "@/components/ui/icons";

const links = [
  { label: "Écosystème", href: "/ecosysteme" },
  { label: "Produits", href: "/produits" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Intelligence artificielle", href: "/intelligence-artificielle" },
  { label: "Startups", href: "/programme-startups" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "À propos", href: "/a-propos" },
];

// Pages dont le haut est sombre : l'en-tête passe en version claire tant qu'on n'a pas défilé.
const darkTop = ["/", "/intelligence-artificielle"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermer les menus lors d'un changement de page (ajustement pendant le rendu, sans effet).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMega(false);
    setMobile(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const onDark = darkTop.includes(pathname) && !scrolled && !mega && !mobile;

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          onDark ? "bg-transparent" : "border-b border-ink-100 bg-cream/85 backdrop-blur-xl",
        )}
        onMouseLeave={() => setMega(false)}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="SOSIDE — accueil" className="shrink-0">
            <Logo tone={onDark ? "reversed" : "primary"} className="h-[21px]" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 xl:flex">
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega-menu"
              onClick={() => setMega((v) => !v)}
              onMouseEnter={() => setMega(true)}
              className={clsx(
                "inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[14.5px] font-medium transition-colors",
                onDark ? "text-cream/85 hover:text-cream" : "text-ink-700 hover:text-charcoal",
              )}
            >
              Solutions
              <ChevronDown className={clsx("size-4 transition-transform", mega && "rotate-180")} aria-hidden />
            </button>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={() => setMega(false)}
                className={clsx(
                  "inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 text-[14.5px] font-medium transition-colors",
                  pathname.startsWith(l.href)
                    ? onDark
                      ? "text-cream"
                      : "text-charcoal"
                    : onDark
                      ? "text-cream/75 hover:text-cream"
                      : "text-ink-600 hover:text-charcoal",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact?sujet=demo"
              className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-5 text-[14.5px] font-medium text-charcoal transition-colors hover:bg-orange-400 sm:inline-flex"
            >
              Démo gratuite
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-label={mobile ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobile}
              aria-controls="menu-mobile"
              className={clsx(
                "inline-flex size-11 items-center justify-center rounded-full xl:hidden",
                onDark ? "text-cream" : "text-charcoal",
              )}
            >
              {mobile ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Méga-menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full hidden border-b border-ink-100 bg-cream xl:block"
            >
              <div className="container-x grid grid-cols-[1fr_2.2fr] gap-10 py-10">
                <div className="flex flex-col justify-between rounded-2xl bg-charcoal p-7 text-cream">
                  <div>
                    <p className="eyebrow text-orange-400">SOSIDE Holding</p>
                    <p className="mt-4 font-display text-2xl font-semibold leading-tight">
                      Un écosystème, six divisions, une seule exigence : résoudre.
                    </p>
                  </div>
                  <Link
                    href="/ecosysteme"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-orange-400 hover:text-orange-300"
                  >
                    Voir l&apos;architecture du groupe <ArrowRight className="size-4" />
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-2">
                  {divisions.map((d) => {
                    const Icon = divisionIcons[d.slug];
                    return (
                      <li key={d.slug}>
                        <Link href={`/divisions/${d.slug}`} className="group flex gap-4 rounded-2xl p-4 transition-colors hover:bg-paper">
                          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-paper text-charcoal transition-colors group-hover:border-orange-500 group-hover:bg-orange-500">
                            <Icon className="size-5" strokeWidth={1.75} />
                          </span>
                          <span>
                            <span className="block font-display text-[15.5px] font-semibold text-charcoal">{d.name}</span>
                            <span className="mt-0.5 block text-sm text-ink-600">{d.short}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {/* Menu mobile */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="menu-mobile"
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto overscroll-contain bg-cream xl:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-x flex flex-col gap-8 py-8">
              <div>
                <p className="eyebrow text-orange-700">Solutions</p>
                <ul className="mt-4 grid gap-1">
                  {divisions.map((d) => {
                    const Icon = divisionIcons[d.slug];
                    return (
                      <li key={d.slug}>
                        <Link href={`/divisions/${d.slug}`} className="flex items-center gap-3 rounded-xl py-2.5">
                          <Icon className="size-5 text-orange-700" strokeWidth={1.75} />
                          <span className="font-display text-lg font-semibold">{d.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <ul className="grid gap-1 border-t border-ink-200 pt-6">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-2 font-display text-2xl font-semibold">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/partenariats" className="block py-2 font-display text-2xl font-semibold">
                    Partenariats
                  </Link>
                </li>
                <li>
                  <Link href="/carrieres" className="block py-2 font-display text-2xl font-semibold">
                    Carrières
                  </Link>
                </li>
              </ul>
              <Link
                href="/contact?sujet=demo"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-orange-500 font-medium text-charcoal"
              >
                Démo gratuite <ArrowRight className="size-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
