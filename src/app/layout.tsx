import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/content/site";
import { Analytics } from "@/components/Analytics";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SOSIDE — Solution side with AI",
    template: "%s · SOSIDE",
  },
  description: site.description,
  applicationName: "SOSIDE",
  keywords: [
    "SOSIDE",
    "transformation digitale",
    "intelligence artificielle",
    "développement logiciel",
    "conseil",
    "ERP",
    "CRM",
    "SaaS",
    "suivi-évaluation",
    "ODD",
    "incubation",
    "gestion scolaire",
    "logiciel de comptabilité SYSCOHADA",
    "facture normalisée DGI",
    "point de vente Mobile Money",
    "RDC",
    "Bukavu",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  // jetons de validation : Google Search Console (GOOGLE_SITE_VERIFICATION) et Bing Webmaster Tools (BING_SITE_VERIFICATION)
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
  // titre et description propres à chaque page : les réseaux reprennent <title> et la meta description
  openGraph: { type: "website", locale: "fr_FR", siteName: "SOSIDE" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#222222",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-orange-500 focus:px-4 focus:py-2 focus:text-charcoal"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
