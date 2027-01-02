// Grille tarifaire SOSIDE, validée par le fondateur le 2 janvier 2027.
// Prix en dollars américains, payables en francs congolais au taux du jour et par Mobile Money.

export type Plan = {
  name: string;
  price: string;
  unit?: string;
  note: string;
  highlight?: boolean;
};

export type ProductPricing = {
  slug: string;
  name: string;
  audience: string;
  plans: Plan[];
};

export const pricing: ProductPricing[] = [
  {
    slug: "soside-school",
    name: "SOSIDE School",
    audience: "Écoles maternelles, primaires et secondaires",
    plans: [
      { name: "FREE", price: "0 $", note: "Jusqu'à 100 élèves, pour découvrir l'application." },
      {
        name: "PRO",
        price: "1,50 $",
        unit: "par élève et par an",
        note: "Minimum 150 $ par an, payable par trimestre.",
        highlight: true,
      },
      { name: "ENTERPRISE", price: "Sur devis", unit: "dès 1 500 $ par an", note: "Groupes scolaires de plusieurs sites." },
    ],
  },
  {
    slug: "soside-business",
    name: "SOSIDE Business et SOSIDE POS",
    audience: "Boutiques, pharmacies, restaurants, hôtels",
    plans: [
      { name: "Boutique", price: "15 $", unit: "par mois", note: "Un point de vente." },
      {
        name: "Pro",
        price: "35 $",
        unit: "par mois",
        note: "Jusqu'à 3 caisses, modules hôtel, restaurant ou pharmacie.",
        highlight: true,
      },
      { name: "Multi-sites", price: "Sur devis", note: "Chaînes de magasins et grossistes." },
    ],
  },
  {
    slug: "soside-ong",
    name: "SOSIDE ONG",
    audience: "ONG locales et bureaux d'ONG internationales",
    plans: [
      { name: "Essentiel", price: "40 $", unit: "par mois", note: "Une convention." },
      { name: "Standard", price: "100 $", unit: "par mois", note: "Jusqu'à 5 conventions.", highlight: true },
      { name: "Bureau international", price: "Sur devis", unit: "dès 250 $ par mois", note: "Plusieurs bureaux et bailleurs." },
    ],
  },
  {
    slug: "soside-mine",
    name: "SOSIDE Mine",
    audience: "Coopératives, comptoirs et entreprises minières",
    plans: [
      { name: "Site", price: "75 $", unit: "par mois", note: "Un site minier." },
      { name: "Comptoir", price: "200 $", unit: "par mois", note: "Plusieurs sites.", highlight: true },
    ],
  },
];

export const pricingRules = [
  "Essai gratuit de 30 jours.",
  "2 mois offerts en cas de paiement annuel.",
  "Paiement en USD, ou en CDF au taux du jour, y compris par Mobile Money.",
  "Mise en place et formation facturées à part : 50 $ pour un commerce, 300 $ pour une ONG, 250 $ pour un site minier, plus le déplacement hors de Bukavu.",
];
