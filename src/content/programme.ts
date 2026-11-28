// Contenu du SOSIDE Startup Program (page /programme-startups).
// Structure inspirée des grands accélérateurs : statut des candidatures, programme, avantages,
// critères, calendrier, sélection, FAQ. Rien n'est inventé : dates, conditions financières
// et chiffres d'anciens sont à compléter dès qu'ils sont décidés (voir les « À CONFIRMER »).

export const programme = {
  name: "SOSIDE Startup Program",
  // "ouvertes" | "bientôt" | "fermées" — pilote l'étiquette et le bouton principal
  status: "bientôt" as "ouvertes" | "bientôt" | "fermées",
  tags: ["RDC & Afrique", "3 à 6 mois", "Hybride : en ligne + présentiel", "Cohortes de 10 à 15 startups"],

  about: [
    {
      title: "Un accompagnement dédié",
      text: "Chaque startup est suivie par un référent SOSIDE et des mentors choisis selon ses besoins : produit, ventes, finance, organisation.",
    },
    {
      title: "Vos vrais défis, traités en priorité",
      text: "Au démarrage, vous listez vos principaux blocages techniques et commerciaux. Nous constituons autour de chacun une équipe d'experts pour les résoudre pendant le programme.",
    },
    {
      title: "Des ateliers pratiques",
      text: "Sessions de groupe et ateliers approfondis : modèle économique, acquisition de clients, fixation des prix, finance, levée de fonds et leadership.",
    },
    {
      title: "Un écosystème complet derrière vous",
      text: "Technologie, IA, conseil, projets, formation : les six divisions SOSIDE mettent leurs compétences au service de votre croissance.",
    },
  ],

  ecosystemBenefits: [
    // À CONFIRMER : conditions exactes d'accès aux produits pendant le programme
    { title: "Outils SOSIDE", text: "Accès aux produits de l'écosystème (Company, POS, School…) pour structurer votre gestion dès le départ." },
    { title: "SOSIDE Academy", text: "Accès aux cours en ligne : gestion de projet, IA, MEAL, entrepreneuriat." },
    { title: "Partenariat technique", text: "Les ingénieurs de SOSIDE Technologies travaillent avec vous sur vos défis techniques et l'intégration de l'IA." },
    { title: "Partenaires & financements", text: "Mise en relation avec nos partenaires, bailleurs, investisseurs et clients potentiels." },
  ],

  keyBenefits: [
    "Mentorat individuel par des experts SOSIDE",
    "Ateliers et bootcamps techniques",
    "Partenariat technique sur vos défis prioritaires",
    "Stratégie produit et stratégie d'entreprise",
    "Préparation à la levée de fonds et au pitch",
    "Accès au réseau de partenaires SOSIDE",
    "Visibilité lors du Demo Day",
    "Communauté des startups SOSIDE après le programme",
  ],

  tracks: [
    {
      name: "Incubation",
      duration: "6 mois",
      for: "Projets en phase d'idée ou de prototype",
      text: "Valider le problème, construire un premier produit et décrocher vos premiers clients.",
      phases: "Sélection → Validation → Business model → Développement produit",
    },
    {
      name: "Accélération",
      duration: "3 mois",
      for: "Startups avec un produit et des premiers clients",
      text: "Structurer la croissance, conquérir de nouveaux marchés et se préparer à lever des fonds.",
      phases: "Marketing → Ventes → Gestion financière → Pitch → Croissance",
    },
  ],

  criteria: [
    "Une startup basée en RDC ou en Afrique, ou qui y cible son marché",
    "Un problème réel et un marché suffisamment large pour grandir",
    "Une solution qui s'appuie sur la technologie (logiciel, mobile, IA, données…)",
    "Une équipe engagée, disponible pour suivre les sessions obligatoires",
    "Pour l'accélération : un produit en service et des premiers clients",
  ],
  inclusion:
    "Le programme est ouvert à tous les entrepreneurs qualifiés. Les candidatures portées par des femmes et des jeunes sont vivement encouragées.",

  // Étapes de sélection (les dates sont annoncées à l'ouverture de chaque cohorte)
  selection: [
    { t: "Candidature en ligne", d: "Vous remplissez le formulaire ci-dessous en 10 minutes." },
    { t: "Présélection", d: "Notre équipe étudie chaque dossier selon les critères d'éligibilité." },
    { t: "Entretien", d: "Échange de 30 minutes avec les fondateurs pour comprendre le projet." },
    { t: "Comité de sélection", d: "Décision finale et annonce de la cohorte." },
    { t: "Lancement", d: "Kick-off, diagnostic et plan d'accompagnement personnalisé." },
    { t: "Demo Day", d: "Présentation des startups aux partenaires, clients et investisseurs." },
  ],

  // À CONFIRMER : dates de la prochaine cohorte
  dates: [
    { label: "Ouverture des candidatures", value: "À annoncer" },
    { label: "Clôture des candidatures", value: "À annoncer" },
    { label: "Lancement de la cohorte", value: "À annoncer" },
    { label: "Demo Day", value: "À annoncer" },
  ],

  faq: [
    {
      q: "Le programme est-il payant ? SOSIDE prend-il des parts dans ma startup ?",
      // À CONFIRMER : décision sur la gratuité et la prise de participation
      a: "Les conditions de chaque cohorte (frais éventuels, bourses, prise de participation ou non) sont publiées à l'ouverture des candidatures, avant tout engagement de votre part.",
    },
    {
      q: "Qui peut candidater ?",
      a: "Les fondateurs de startups technologiques basées en RDC ou en Afrique, ou qui y ciblent leur marché. Les projets au stade de l'idée rejoignent le parcours Incubation, ceux qui ont déjà des clients le parcours Accélération.",
    },
    {
      q: "Le programme se déroule-t-il en ligne ou en présentiel ?",
      a: "Les deux. La plupart des sessions sont en ligne pour que les startups de toute la région puissent participer, avec des temps forts en présentiel, dont le Demo Day.",
    },
    {
      q: "Combien de temps faut-il y consacrer ?",
      a: "Comptez quelques heures par semaine pour les sessions, ateliers et rendez-vous de mentorat. Au moins un fondateur doit s'engager à suivre les sessions obligatoires.",
    },
    {
      q: "Que se passe-t-il après le programme ?",
      a: "Les startups rejoignent la communauté SOSIDE : accès au réseau de partenaires, invitations aux événements et possibilité de collaborer avec les divisions de l'écosystème.",
    },
    {
      q: "Les candidatures ne sont pas ouvertes. Que faire ?",
      a: "Remplissez le formulaire : votre dossier est enregistré et nous vous prévenons dès l'ouverture de la prochaine cohorte.",
    },
  ],
};

// Secteurs proposés dans le formulaire (cases à cocher)
export const programmeSectors = [
  "Agritech",
  "Intelligence artificielle & données",
  "Assainissement & gestion des déchets",
  "Climat & énergie propre",
  "Construction & immobilier",
  "Cybersécurité",
  "E-commerce & commerce de détail",
  "Edtech",
  "Fintech & Mobile Money",
  "Assurtech",
  "Healthtech & santé digitale",
  "RH & emploi",
  "Industrie & mines",
  "Logistique & chaîne d'approvisionnement",
  "Mobilité & transport",
  "Médias, télécoms & contenus",
  "Govtech & services publics",
  "Legal tech",
  "Tourisme & restauration",
  "SaaS & logiciels pour entreprises",
  "Impact social & ODD",
];

export const programmeStages = ["Idée", "Prototype / MVP", "Premiers clients", "Croissance (revenus réguliers)"];
export const programmeFunding = ["Aucun financement", "Moins de 10 000 $", "10 000 à 50 000 $", "50 000 à 250 000 $", "Plus de 250 000 $"];
