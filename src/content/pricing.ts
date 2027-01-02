// Grille tarifaire SOSIDE, validée par le fondateur le 2 janvier 2027
// (SOSIDE Business à 10 $ par mois, SOSIDE School payé par an, SOSIDE ONG et SOSIDE Mine à 100 $ par an).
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
        note: "Minimum 150 $ par an, payé une fois par an.",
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
      {
        name: "Standard",
        price: "10 $",
        unit: "par mois",
        note: "Caisse, stock et tickets, même sans Internet.",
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
      {
        name: "Annuel",
        price: "100 $",
        unit: "par an",
        note: "Comptabilité SYCEBNL, suivi des conventions et des bailleurs.",
        highlight: true,
      },
    ],
  },
  {
    slug: "soside-mine",
    name: "SOSIDE Mine",
    audience: "Coopératives, comptoirs et entreprises minières",
    plans: [
      {
        name: "Annuel",
        price: "100 $",
        unit: "par an",
        note: "Production, ventes, redevances et rapports officiels.",
        highlight: true,
      },
    ],
  },
];

export const pricingRules = [
  "Essai gratuit de 30 jours.",
  "2 mois offerts si SOSIDE Business est payé à l'année.",
  "Paiement en USD, ou en CDF au taux du jour, y compris par Mobile Money.",
  "Mise en place et formation facturées à part : 50 $ pour un commerce, 300 $ pour une ONG, 250 $ pour un site minier, plus le déplacement hors de Bukavu.",
];
