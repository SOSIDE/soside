// Contenu central du site SOSIDE.
// Toutes les informations proviennent du dossier maître consolidé.
// Les statuts des produits reflètent l'état déclaré : à vérifier avant toute communication officielle.

export const site = {
  name: "SOSIDE",
  legalName: "SOSIDE Holding",
  tagline: "Solution side with AI",
  description:
    "SOSIDE est un écosystème international de solutions : technologie, intelligence artificielle, conseil, projets, impact durable, formation et incubation.",
  // URL publique (soside.org redirige vers www.soside.org) ; NEXT_PUBLIC_SITE_URL permet de la remplacer
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.soside.org",
  email: "contacts@soside.org",
  // boîte qui reçoit les formulaires du site (FormSubmit et secours Resend)
  inbox: "felicienmukamba.cd@gmail.com",
  phone: "+243 995 209 133",
  whatsapp: "243995209133" as string, // format international sans +
  location: "Bukavu, République démocratique du Congo",
  reach: "Interventions en RDC et à l'international",
  // fondateur : lien visible en pied de page et dans les données structurées
  founder: { name: "Félicien Mukamba", url: "https://felicienmukamba.vercel.app" },
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: "",
  } as Record<string, string>,
};

export type DivisionSlug = "technologies" | "consulting" | "ventures" | "projects" | "sdg" | "academy";

export type Division = {
  slug: DivisionSlug;
  code: string;
  name: string;
  short: string;
  headline: string;
  intro: string;
  mission: string;
  accent: string;
  services: { title: string; text: string }[];
  process?: { title: string; text: string }[];
  audiences: string[];
  deliverables?: string[];
  models: string[];
};

export const divisions: Division[] = [
  {
    slug: "technologies",
    code: "ST · 01",
    name: "SOSIDE Technologies",
    short: "Logiciels, IA, automatisation et infrastructure.",
    headline: "Des systèmes qui fonctionnent sur le terrain.",
    intro:
      "Nous concevons, développons, intégrons et maintenons des solutions technologiques intelligentes : applications web et mobiles, ERP, CRM, SaaS, intégration d'IA et automatisation.",
    mission: "Concevoir, développer, intégrer et maintenir des solutions technologiques intelligentes.",
    accent: "#1F5F7A",
    services: [
      { title: "Développement web", text: "Applications, plateformes, portails et sites performants." },
      { title: "Applications mobiles", text: "Android, iOS et multiplateformes, y compris hors ligne." },
      { title: "Solutions IA", text: "IA générative, IA appliquée et intégration dans vos outils." },
      { title: "Automatisation", text: "Automatisation des processus et des workflows métier." },
      { title: "ERP & CRM", text: "Gestion intégrée des organisations, des clients et des ventes." },
      { title: "SaaS", text: "Conception de produits logiciels évolutifs et multi-clients." },
      { title: "API & intégrations", text: "APIs, interopérabilité, paiements et systèmes tiers." },
      { title: "Données", text: "Bases de données, traitement, analyse et tableaux de bord." },
      { title: "Cloud & DevOps", text: "Déploiement, conteneurs, supervision et optimisation." },
      { title: "Cybersécurité", text: "RBAC, 2FA, OAuth, isolation des données et sécurité applicative." },
      { title: "Conseil IT", text: "Architecture logicielle et choix technologiques." },
      { title: "Maintenance & support", text: "Évolution, support technique et contrats de maintenance." },
    ],
    process: [
      { title: "Cadrage", text: "Besoins, utilisateurs, contraintes et indicateurs de succès." },
      { title: "Architecture", text: "Architecture propre et modulaire, sécurité dès la conception." },
      { title: "Développement", text: "Itérations courtes, démonstrations régulières." },
      { title: "Déploiement", text: "Mise en production, formation des utilisateurs." },
      { title: "Évolution", text: "Maintenance, support et amélioration continue." },
    ],
    audiences: ["PME", "Grandes entreprises", "Institutions", "ONG", "Universités", "Hôpitaux", "Commerces"],
    models: ["Contrats de développement", "Licences", "Abonnements SaaS", "Hébergement", "Maintenance", "Support"],
  },
  {
    slug: "consulting",
    code: "SC · 02",
    name: "SOSIDE Consulting",
    short: "Stratégie, transformation et optimisation.",
    headline: "Comprendre avant de transformer.",
    intro:
      "Nous aidons les organisations à comprendre leurs défis, à structurer leurs stratégies et à améliorer leurs opérations grâce à des solutions concrètes et mesurables.",
    mission:
      "Aider les organisations à comprendre leurs défis, structurer leurs stratégies et améliorer leurs opérations.",
    accent: "#B5643C",
    services: [
      { title: "Business consulting", text: "Stratégie, modèle économique et développement commercial." },
      { title: "Transformation digitale", text: "Feuille de route, choix d'outils et conduite du changement." },
      { title: "Conseil en IA", text: "Cas d'usage, faisabilité, gouvernance et intégration de l'IA." },
      { title: "Conseil organisationnel", text: "Structures, rôles, gouvernance et manuels de procédures." },
      { title: "Optimisation des processus", text: "Analyse, cartographie et réduction des inefficacités." },
      { title: "Planification stratégique", text: "Vision, objectifs, priorités et plans d'action." },
      { title: "Analyse des systèmes", text: "Audit de l'existant et architecture de solution." },
      { title: "Assistance technique", text: "Appui opérationnel et renforcement des capacités." },
    ],
    process: [
      { title: "Découverte", text: "Comprendre l'organisation, son fonctionnement et ses objectifs." },
      { title: "Diagnostic", text: "Analyser les besoins, les problèmes et les contraintes." },
      { title: "Analyse", text: "Identifier les causes, les inefficacités et les opportunités." },
      { title: "Conception de la solution", text: "Concevoir une solution adaptée." },
      { title: "Plan de mise en œuvre", text: "Planifier les ressources, coûts, activités et délais." },
      { title: "Exécution", text: "Accompagner l'implémentation." },
      { title: "Évaluation", text: "Mesurer les résultats." },
      { title: "Amélioration continue", text: "Améliorer continuellement les solutions." },
    ],
    audiences: ["PME", "Grandes entreprises", "ONG", "Institutions", "Universités", "Startups", "Organisations internationales"],
    models: ["Missions de conseil", "Assistance technique", "Audits", "Accompagnement au forfait"],
  },
  {
    slug: "ventures",
    code: "SV · 03",
    name: "SOSIDE Ventures",
    short: "Opportunités, nouvelles activités et innovation.",
    headline: "Transformer les opportunités en entreprises.",
    intro:
      "SOSIDE Ventures identifie des opportunités, teste des modèles économiques et développe de nouvelles activités, en s'appuyant sur les compétences de tout l'écosystème.",
    mission:
      "Identifier des opportunités, créer de nouvelles activités, tester des modèles économiques et développer des entreprises.",
    accent: "#B5643C",
    services: [
      { title: "Identification d'opportunités", text: "Veille, études de marché et analyse de rentabilité." },
      { title: "Modèles économiques", text: "Conception et test de modèles économiques viables." },
      { title: "Création d'entreprises", text: "Lancement et structuration de nouvelles activités." },
      { title: "Product discovery", text: "Validation de produits avant investissement." },
      { title: "Partenariats commerciaux", text: "Alliances, distribution et co-entreprises." },
      { title: "Investissement", text: "Analyse d'opportunités et gestion de portefeuille." },
    ],
    audiences: ["Partenaires", "Investisseurs", "Entrepreneurs", "Entreprises"],
    models: ["Activités commerciales", "Participations", "Partenariats", "Co-développement"],
  },
  {
    slug: "projects",
    code: "SP · 04",
    name: "SOSIDE Projects",
    short: "Conception, gestion et implémentation de projets.",
    headline: "De la note conceptuelle au rapport final.",
    intro:
      "Nous concevons, planifions, gérons et implémentons des projets dans la technologie, l'éducation, la santé, l'environnement, le climat et le développement.",
    mission: "Concevoir, planifier, gérer et implémenter des projets dans différents secteurs.",
    accent: "#222222",
    services: [
      { title: "Conception de projets", text: "Analyse des besoins, faisabilité et note conceptuelle." },
      { title: "Propositions", text: "Propositions de projet, cadre logique et théorie du changement." },
      { title: "Budgétisation & planification", text: "Budgets, plans de travail et chronogrammes." },
      { title: "Gestion de projet", text: "Pilotage, coordination et gestion des risques." },
      { title: "Implémentation", text: "Mise en œuvre opérationnelle sur le terrain." },
      { title: "Suivi, évaluation & reporting", text: "M&E, rapports d'implémentation et capitalisation." },
    ],
    process: [
      { title: "Identification", text: "Problème, opportunité et analyse des besoins." },
      { title: "Formulation", text: "Note conceptuelle, proposition, cadre logique." },
      { title: "Planification", text: "Budget, plan de travail, partenariats." },
      { title: "Implémentation", text: "Exécution, coordination et suivi." },
      { title: "Évaluation", text: "Évaluation, reporting et leçons apprises." },
    ],
    audiences: ["ONG", "Institutions", "Bailleurs", "Entreprises", "Organisations internationales", "Universités"],
    deliverables: [
      "Concept Note",
      "Project Proposal",
      "Business Plan",
      "Project Charter",
      "Work Plan",
      "Budget",
      "Logical Framework",
      "Theory of Change",
      "M&E Framework",
      "Risk Register",
      "Implementation Report",
      "Evaluation Report",
    ],
    models: ["Conception de projets", "Gestion de projets", "Implémentation", "Sous-traitance & consortiums"],
  },
  {
    slug: "sdg",
    code: "SDG · 05",
    name: "SOSIDE SDG",
    short: "Durabilité, ODD, ESG et suivi-évaluation.",
    headline: "Un impact que l'on peut mesurer.",
    intro:
      "SOSIDE SDG intègre le développement durable, les ODD, l'ESG et la technologie dans les organisations et les projets, du conseil stratégique jusqu'aux plateformes numériques de suivi-évaluation.",
    mission:
      "Intégrer le développement durable, les ODD, la durabilité, l'impact et les technologies dans les organisations et les projets.",
    accent: "#2F6B4F",
    services: [
      { title: "Conseil en durabilité", text: "Stratégie d'impact, intégration des ODD et ESG." },
      { title: "Monitoring & Evaluation", text: "Cadres M&E, indicateurs, collecte et analyse." },
      { title: "M&E digital", text: "Plateformes de collecte, de suivi et de reporting." },
      { title: "Projets climat & environnement", text: "Conception et gestion de projets durables." },
      { title: "Évaluation d'impact", text: "Études, enquêtes et analyse des données d'impact." },
      { title: "Reporting de durabilité", text: "Rapports ESG et communication d'impact." },
      { title: "Renforcement des capacités", text: "Formation des équipes aux outils M&E et ODD." },
      { title: "IA pour le développement", text: "Solutions numériques et IA au service de l'impact." },
    ],
    audiences: ["ONG", "Organisations internationales", "Institutions publiques", "Bailleurs", "Agences de développement", "Entreprises", "Universités"],
    models: ["Conseil", "Conception & implémentation", "Abonnement SaaS", "Formation", "Recherche", "Assistance technique"],
  },
  {
    slug: "academy",
    code: "SA · 06",
    name: "SOSIDE Academy",
    short: "Formation, entrepreneuriat, incubation et coaching.",
    headline: "Former les talents. Faire grandir les entrepreneurs.",
    intro:
      "SOSIDE Academy développe les compétences, accompagne les entrepreneurs, forme les professionnels et incube les startups, avec des programmes pratiques ancrés dans la réalité du marché.",
    mission:
      "Développer des compétences, accompagner les entrepreneurs, former les professionnels, incuber les entreprises et accélérer les talents.",
    accent: "#D9A21B",
    services: [
      { title: "Formation professionnelle", text: "IT, IA, données, digital, gestion de projet, design." },
      { title: "Accompagnement entrepreneurial", text: "De l'idée au business plan, du branding aux ventes." },
      { title: "Incubation & accélération", text: "Programme de 3 à 6 mois, du diagnostic à la croissance." },
      { title: "Coaching & mentorat", text: "Entrepreneurial, business, carrière et leadership." },
      { title: "Formation en entreprise", text: "Programmes sur mesure pour les équipes et institutions." },
      { title: "Talents & employabilité", text: "Projets pratiques, compétences et insertion." },
    ],
    audiences: ["Entrepreneurs", "Startups", "Professionnels", "PME", "ONG", "Institutions", "Universités"],
    models: ["Frais de formation", "Programmes d'incubation", "Coaching", "Corporate training", "Programmes financés"],
  },
];

export const holding = {
  name: "SOSIDE Holding",
  code: "SH · GROUPE",
  text: "Le centre de pilotage de l'écosystème : stratégie, gouvernance, finance, investissements et croissance internationale.",
  functions: [
    "Corporate Strategy",
    "Corporate Governance",
    "Finance & Administration",
    "Business Development",
    "Portfolio Management",
    "Investment Management",
    "Corporate Branding",
    "Human Resources",
    "Risk Management",
    "International Expansion",
  ],
};

export const levels = [
  { title: "Problem Solver", text: "Identifier et résoudre des problèmes concrets." },
  { title: "Technology Partner", text: "Concevoir et intégrer des technologies et l'IA." },
  { title: "Business Partner", text: "Accompagner les organisations dans leur croissance." },
  { title: "Development & Impact Partner", text: "Concevoir et implémenter des initiatives à impact." },
];

export const values = [
  "Innovation",
  "Excellence",
  "Intelligence",
  "Orientation solutions",
  "Entrepreneuriat",
  "Collaboration",
  "Impact",
  "Adaptabilité",
  "Responsabilité",
  "Créativité",
  "Transformation",
  "Vision internationale",
];

export const capabilities = [
  "Software Engineering",
  "Intelligence artificielle",
  "Automatisation",
  "ERP",
  "CRM",
  "SaaS",
  "Applications mobiles",
  "Transformation digitale",
  "Data & Analytics",
  "Cloud & DevOps",
  "Cybersécurité",
  "Monitoring & Evaluation",
  "ESG & ODD",
  "Gestion de projets",
  "Incubation",
  "Coaching",
];

export type ProductStatus = "En ligne" | "En développement" | "Momentanément hors ligne";

export type Product = {
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  pitch: string;
  description: string;
  features: string[];
  audiences: string[];
  highlights?: string[];
  url?: string; // site public de l'application en ligne
  loginUrl?: string; // page de connexion des utilisateurs (jamais les adresses d'administration)
  image?: string; // capture de l'application réelle (public/products)
  gallery?: { src: string; caption: string }[]; // autres captures, données de démonstration
};

export const products: Product[] = [
  {
    slug: "soside-school",
    name: "SOSIDE School",
    category: "Gestion scolaire",
    status: "En ligne",
    pitch: "Toute votre école dans une seule application, même sans Internet.",
    description:
      "Inscriptions, bulletins officiels, frais en dollar et en franc congolais, personnel et paie. SOSIDE School est pensée pour la réalité des écoles congolaises : connexion instable, deux monnaies, programme EPST et plusieurs sites. Chaque saisie est enregistrée sur l'appareil, puis synchronisée dès que la connexion revient.",
    features: [
      "Fonctionne hors ligne, synchronisation automatique",
      "Frais et paiements en USD et CDF au taux du jour",
      "Notes, bulletins PDF officiels et délibérations",
      "Inscriptions, import Excel et passage de classe",
      "Personnel, présences et paie",
      "Plusieurs sites, une seule vue pour la direction",
      "7 rôles : direction, secrétariat, enseignant, caisse, parent…",
      "Windows, Android, iOS, macOS et Linux",
    ],
    audiences: ["Écoles maternelles", "Écoles primaires", "Écoles secondaires", "Complexes scolaires", "Réseaux d'écoles"],
    highlights: ["Hors ligne", "USD & CDF", "Programme EPST"],
    url: "https://school.soside.org/",
    loginUrl: "https://school.soside.org/console/",
    image: "/products/school.webp",
    gallery: [
      { src: "/products/school-eleves.webp", caption: "Élèves : liste, classes et import Excel" },
      { src: "/products/school-sync.webp", caption: "Synchronisation : ce qui attend le retour du réseau" },
    ],
  },
  {
    slug: "soside-business",
    name: "SOSIDE Business",
    category: "Caisse, stock & marché en ligne",
    status: "En ligne",
    pitch: "La caisse et le stock de votre commerce, avec sa vitrine en ligne.",
    description:
      "Boutique, pharmacie, restaurant, hôtel, salle de fêtes ou billetterie : vous vendez en dollars et en francs, vous suivez le stock et les dates d'expiration, même sans Internet. Vos articles peuvent aussi rejoindre le marché en ligne SOSIDE, où les clients commandent sans compte et paient à la réception.",
    features: [
      "Vente, stock et tickets, même sans Internet",
      "Pharmacie : lots et dates d'expiration suivis",
      "Bar et restaurant : tables, commandes et cuisine",
      "Hôtel, salles et terrains sur réservation",
      "Billetterie : billets à QR code contrôlés à l'entrée",
      "Maison d'achat d'or et transfert d'argent",
      "Marché en ligne : un seul panier, paiement à la réception",
      "Application Windows et Android",
    ],
    audiences: ["Boutiques", "Pharmacies", "Restaurants", "Hôtels", "Billetteries", "Comptoirs d'or"],
    highlights: ["Hors ligne", "USD & CDF", "Marché en ligne"],
    url: "https://business.soside.org/",
    loginUrl: "https://business.soside.org/login",
    image: "/products/business.webp",
  },
  {
    slug: "soside-ong",
    name: "SOSIDE ONG",
    category: "Comptabilité des ONG & bailleurs",
    status: "En ligne",
    pitch: "Toute la comptabilité de votre ONG dans une seule application.",
    description:
      "Conventions des bailleurs, budgets, caisse, banque et biens, selon le SYCEBNL. L'équipe enregistre ses dépenses sur le terrain, même sans réseau ; le siège les retrouve dès que la connexion revient. Chaque montant garde sa pièce, son auteur et sa convention, pour une ONG prête pour l'audit toute l'année.",
    features: [
      "Conventions : montant, période, budget et devises",
      "Budget suivi ligne par ligne : dépensé, engagé, disponible",
      "Dépense demandée, vérifiée, puis approuvée",
      "Rapprochement bancaire et comptage de caisse",
      "États financiers SYCEBNL et US GAAP",
      "Cotisations, dons et inventaire des biens",
      "Un accès par rôle : direction, comptable, terrain",
      "Application Windows et Android, export PDF",
    ],
    audiences: ["ONG locales", "ONG nationales", "Associations", "Bailleurs", "Projets financés"],
    highlights: ["SYCEBNL", "US GAAP", "Suivi des bailleurs"],
    url: "https://ong.soside.org/",
    loginUrl: "https://ong.soside.org/login",
    image: "/products/ong.webp",
    gallery: [
      { src: "/products/ong-conventions.webp", caption: "Conventions : chaque financement et son budget" },
      { src: "/products/ong-budget.webp", caption: "Exécution budgétaire, ligne par ligne" },
    ],
  },
  {
    slug: "soside-mine",
    name: "SOSIDE Mine",
    category: "Exploitation minière",
    status: "En ligne",
    pitch: "Toute votre exploitation minière dans une seule application.",
    description:
      "Production, caisse, redevances et rapports officiels, pour les coopératives et les entreprises qui exploitent un ou plusieurs sites. Le terrain saisit même sans Internet, et chaque opération garde son auteur, sa date et son motif.",
    features: [
      "Production journalière : lots, puits et teneurs",
      "Journées clôturées et contrôlées par une seconde personne",
      "Ventes de minerai, espèces et Mobile Money",
      "Redevances du ministère des Mines et du SAEMAPE",
      "Rapports officiels en PDF, Excel ou CSV",
      "Partenariats : échéances, versements et obligations",
      "Projets communautaires avec budget et preuves",
      "Application de terrain Windows et Android",
    ],
    audiences: ["Coopératives minières", "Entreprises minières", "Chefs de site", "Services de l'État"],
    highlights: ["Multi-sites", "Mines & SAEMAPE", "Hors ligne"],
    url: "https://mine.soside.org/",
    loginUrl: "https://mine.soside.org/login",
    image: "/products/mine.webp",
    gallery: [
      { src: "/products/mine-production.webp", caption: "Production : journées, lots et teneurs" },
      { src: "/products/mine-redevances.webp", caption: "Redevances calculées sur les ventes" },
    ],
  },
  {
    slug: "soside-ai",
    name: "SOSIDE AI",
    category: "Intelligence artificielle & langues",
    status: "En ligne",
    pitch: "L'IA ne parle pas mashi. Nous lui apprenons.",
    description:
      "La branche intelligence artificielle de SOSIDE crée à Bukavu des solutions pour les familles, les ONG, les entreprises et l'État, en partant des langues congolaises que les grands modèles ont oubliées. Des volontaires donnent des phrases, d'autres locuteurs les relisent, et nos modèles apprennent sur les phrases validées.",
    features: [
      "Quinze langues reconnues, dont le mashi",
      "Lugha : reconnaissance des langues congolaises",
      "Civitas : une photo d'acte devient une fiche de registre",
      "Impact : de l'idée au dossier de financement",
      "Compta IA : la dépense écrite trouve son compte SYSCOHADA",
      "Alerte : analyse des SMS d'argent mobile douteux",
      "Climat : la météo traduite en gestes agricoles",
      "Collecte ouverte aux volontaires, phrases sous licence ouverte",
    ],
    audiences: ["Familles", "ONG", "Entreprises", "État", "Développeurs", "Volontaires"],
    highlights: ["Langues congolaises", "Modèles maison", "Essai en ligne"],
    url: "https://ai.soside.org/",
    loginUrl: "https://ai.soside.org/login",
    image: "/products/ai.webp",
  },
  {
    slug: "soside-pos",
    name: "SOSIDE POS",
    category: "Point de vente",
    status: "En ligne",
    pitch: "Encaissez partout, même sans réseau.",
    description:
      "La caisse de l'écosystème SOSIDE, reliée à SOSIDE Business : au comptoir, en tournée ou à crédit, chaque vente met à jour le stock et la caisse. Les vendeurs encaissent depuis leur téléphone et tout remonte au bureau dès le retour de la connexion.",
    features: [
      "Caisse rapide et tickets 58 mm",
      "Espèces, M-Pesa, Airtel Money et Orange Money",
      "Encaissement hors ligne sur téléphone",
      "Ventes à crédit et suivi des créances",
      "Stock mis à jour à chaque vente",
      "Synchronisation sans doublon ni ressaisie",
    ],
    audiences: ["Boutiques", "Quincailleries", "Supermarchés", "Vendeurs terrain", "Distributeurs"],
    highlights: ["Mobile Money", "Hors ligne", "Windows & Android"],
    url: "https://business.soside.org/open-business",
  },
  {
    slug: "soside-company",
    name: "SOSIDE Company",
    category: "ERP · Comptabilité & fiscalité",
    status: "Momentanément hors ligne",
    pitch: "Vous vendez. Votre comptabilité suit.",
    description:
      "L'ERP conçu pour la RDC et la zone OHADA : chaque facture, encaissement et mouvement de stock devient une écriture SYSCOHADA, une facture normalisée DGI et une ligne de vos états financiers. En dollars, en francs congolais ou en euros, même sans réseau.",
    features: [
      "Comptabilité SYSCOHADA révisé automatique",
      "Factures normalisées DGI (MCF / DEF)",
      "Ventes, devis, avoirs et ventes à crédit",
      "Stocks multi-dépôts et coût de revient",
      "Achats et fournisseurs",
      "Paie & RH : CNSS et IPR calculés",
      "Budgets et comptabilité analytique",
      "Lecture de documents par IA, API et webhooks",
    ],
    audiences: ["Commerce", "Industrie", "Services", "ONG & projets", "Secteur public"],
    highlights: ["SYSCOHADA", "Normalisé DGI", "USD · CDF · EUR"],
    image: "/products/company.png",
  },
  {
    slug: "soside-eco",
    name: "SOSIDE Eco",
    category: "Assainissement & économie circulaire",
    status: "Momentanément hors ligne",
    pitch: "Des villes propres, du ménage à la ressource.",
    description:
      "La plateforme qui relie citoyens, opérateurs, stations et mairies : vidange à la demande, suivi en temps réel, traçabilité des boues jusqu'à la station et valorisation en compost, biochar et énergie.",
    features: [
      "Vidange à la demande, devis immédiat avec subventions",
      "Suivi GPS des camions et preuve de service",
      "Traçabilité des boues jusqu'à la station",
      "Valorisation : compost, biochar et énergie",
      "Signalements citoyens géolocalisés",
      "Événements et mobilisation avec QR codes",
      "Application mobile hors ligne, paiement Mobile Money",
    ],
    audiences: ["Citoyens", "Villes et mairies", "Opérateurs de vidange", "Bailleurs & ONG"],
    highlights: ["Bukavu · Goma · Kigali", "Économie circulaire", "Impact mesuré"],
    image: "/products/eco.png",
  },
  {
    slug: "soside-academy",
    name: "SOSIDE Academy",
    category: "Formation en ligne",
    status: "Momentanément hors ligne",
    pitch: "Développez les compétences qui comptent, à votre rythme.",
    description:
      "La plateforme d'apprentissage en ligne de SOSIDE : cours et parcours complets pour les ONG et les professionnels, avec des modules structurés, des leçons illustrées, des références vérifiées et des quiz pour valider les acquis.",
    features: [
      "28 cours disponibles",
      "Parcours pour les ONG locales, nationales et internationales",
      "Gestion de projet, MEAL et suivi-évaluation",
      "Intelligence artificielle",
      "Parcours métiers, labs et référentiel de compétences",
      "Quiz de validation des acquis",
    ],
    audiences: ["Personnels d'ONG", "Professionnels", "Étudiants", "Organisations"],
    highlights: ["28 cours", "Parcours ONG", "Inscription gratuite"],
    image: "/products/academy.png",
  },
  {
    slug: "soside-pay",
    name: "SOSIDE Pay",
    category: "Fintech · Paiements",
    status: "En développement",
    pitch: "La solution de paiement de l'écosystème SOSIDE.",
    description: "SOSIDE Pay est en cours de développement. Inscrivez-vous pour être informé de son lancement.",
    features: ["Traitement des transactions", "APIs de paiement", "Intégrations financières"],
    audiences: ["Commerçants", "Entreprises", "Plateformes"],
  },
];

export const sectors = [
  { name: "Éducation", text: "Gestion scolaire, formation en ligne et digitalisation académique." },
  { name: "Santé", text: "Digitalisation des services de santé, données et paiements." },
  { name: "Commerce", text: "Caisse, facturation, stocks et comptabilité." },
  { name: "Finance", text: "Comptabilité SYSCOHADA, fiscalité et paiements." },
  { name: "Administration publique", text: "Portails, identité numérique et digitalisation des services." },
  { name: "ONG & développement", text: "Comptabilité SYCEBNL, suivi des bailleurs, suivi-évaluation et données." },
  { name: "Environnement", text: "Assainissement urbain, économie circulaire, conservation." },
  { name: "Mines", text: "Production, redevances et rapports officiels des sites miniers." },
  { name: "Agriculture", text: "Agriculture durable, chaînes de valeur et données." },
  { name: "Logistique", text: "Opérations, collecte, traçabilité et flottes." },
  { name: "Institutions", text: "Gouvernance, procédures et systèmes d'information." },
  { name: "Entrepreneuriat", text: "Incubation, accompagnement et outils de gestion." },
  { name: "Services professionnels", text: "CRM, automatisation et productivité." },
];

export const aiUseCases = [
  { title: "Assistants intelligents", text: "Des assistants connectés à vos documents, procédures et données internes." },
  { title: "Lecture de documents", text: "Une photo d'un cahier ou d'une facture devient des données structurées, relues par un humain." },
  { title: "Analyse de données", text: "Des tableaux de bord enrichis d'analyses et de recommandations." },
  { title: "Service client", text: "Réponses multilingues sur WhatsApp, e-mail et web." },
  { title: "Suivi-évaluation augmenté", text: "Analyse automatique d'enquêtes et génération de rapports M&E." },
  { title: "Prévisions & anomalies", text: "Détection d'anomalies et prévisions de trésorerie à partir de vos données." },
];

export const academy = {
  pillars: [
    { n: "01", title: "Professional Training", text: "Formation professionnelle et développement des compétences." },
    { n: "02", title: "Entrepreneurship Support", text: "Accompagnement des entrepreneurs et porteurs de projets." },
    { n: "03", title: "Incubation & Acceleration", text: "Création, structuration, lancement et croissance des entreprises." },
    { n: "04", title: "Coaching & Mentorship", text: "Coaching entrepreneurial, professionnel, stratégique et individuel." },
    { n: "05", title: "Innovation & Talent", text: "Projets pratiques, compétences et employabilité." },
  ],
  phases: [
    "Sélection",
    "Diagnostic",
    "Idéation",
    "Validation",
    "Modèle économique",
    "Plan d'affaires",
    "Développement du produit",
    "Marketing",
    "Vente",
    "Gestion financière",
    "Pitch",
    "Croissance",
  ],
  trainings: [
    { cat: "IT", text: "Web, mobile, software engineering" },
    { cat: "IA", text: "Outils IA, intégration, automatisation" },
    { cat: "Data", text: "Gestion et analyse de données" },
    { cat: "Digital", text: "Marketing digital, transformation" },
    { cat: "Business", text: "Création et gestion d'entreprise" },
    { cat: "Finance", text: "Finance d'entreprise, éducation financière" },
    { cat: "Management", text: "Gestion de projet, leadership" },
    { cat: "Durabilité", text: "ODD, ESG, développement durable" },
    { cat: "Projets", text: "Notes conceptuelles, propositions, M&E" },
    { cat: "Design", text: "UI/UX, design graphique" },
    { cat: "Soft skills", text: "CV, communication, entretiens" },
    { cat: "Entrepreneuriat", text: "Startup, modèle économique, vente" },
  ],
  coaching: [
    { title: "Entrepreneurial Coaching", who: "Entrepreneurs" },
    { title: "Business Coaching", who: "PME" },
    { title: "Startup Coaching", who: "Startups" },
    { title: "Career Coaching", who: "Professionnels" },
    { title: "Leadership Coaching", who: "Managers" },
    { title: "Project Coaching", who: "Chefs de projet" },
    { title: "Digital Coaching", who: "Organisations" },
    { title: "Productivity Coaching", who: "Équipes" },
  ],
  formats: ["Présentiel", "En ligne", "Bootcamps", "Workshops", "Masterclasses", "Hybride", "Formation entreprise"],
};

export const partnerRoles = [
  "Technology Provider",
  "Digitalization Partner",
  "AI Integration Partner",
  "Project Implementer",
  "M&E Partner",
  "Data Partner",
  "Training Partner",
  "Research Partner",
  "Consortium Partner",
  "Subcontractor",
];

export const partnerTargets = [
  "Agences des Nations Unies",
  "ONG nationales et internationales",
  "Banques de développement",
  "Universités",
  "Fondations et bailleurs",
  "Gouvernements et institutions",
  "Entreprises technologiques",
  "Accélérateurs et incubateurs",
];

export const roadmap = [
  { year: "2027", title: "Structuration & revenus", text: "Identité institutionnelle, structure juridique, site web, CRM, commercialisation de SOSIDE School, SOSIDE Company et SOSIDE POS, structuration de l'Academy et du SDG." },
  { year: "2028", title: "Produits & revenus récurrents", text: "Lancement de SOSIDE Pay, abonnements SaaS, intégration IA, contrats de maintenance, programmes d'incubation." },
  { year: "2029", title: "Expansion régionale & internationale", text: "Partenariats internationaux, consortiums, nouveaux marchés et projets internationaux." },
  { year: "2030", title: "Écosystème & investissement", text: "Consolidation du holding, filiales, produits propriétaires et portefeuille d'investissements." },
];

export const careers = [
  { title: "Développeur·se Full-Stack", team: "SOSIDE Technologies", text: "Next.js, NestJS, Laravel ou Django ; passion pour les systèmes robustes." },
  { title: "Développeur·se Mobile", team: "SOSIDE Technologies", text: "Flutter ou React Native, expérience du hors ligne appréciée." },
  { title: "Consultant·e en transformation", team: "SOSIDE Consulting", text: "Analyse des processus, gestion du changement, sens du terrain." },
  { title: "Chargé·e de suivi-évaluation", team: "SOSIDE SDG", text: "Cadres logiques, indicateurs, collecte et analyse de données." },
  { title: "Business Developer", team: "SOSIDE Holding", text: "Prospection, relation client, appels d'offres et partenariats." },
  { title: "Formateur·rice / Coach", team: "SOSIDE Academy", text: "Expertise métier et goût pour la transmission." },
];

export const nav = [
  { label: "Écosystème", href: "/ecosysteme" },
  { label: "Solutions", href: "/divisions/technologies", mega: true },
  { label: "Produits", href: "/produits" },
  { label: "IA", href: "/intelligence-artificielle" },
  { label: "Academy", href: "/divisions/academy" },
  { label: "À propos", href: "/a-propos" },
];
