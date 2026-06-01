import type {
  AidTypeRow,
  Category,
  Fiche,
  IntroPage,
  Meta,
  PathwayPage,
} from "./types.ts";

export const meta: Meta = {
  title: "Financer votre transformation digitale",
  subtitle: "Le guide des aides mobilisables pour vos projets numériques",
  territory:
    "Loire-Atlantique, Pays de la Loire et dispositifs nationaux - Mai 2026",
  footer: "Livre blanc - Aides à la digitalisation",
  brand: "Naoned Web",
  brandLine:
    "Accompagnement stratégique et opérationnel des projets numériques",
};

export const categories: Category[] = [
  { label: "Accompagnement", count: "4 fiches", color: "teal" },
  { label: "Crédit d'impôt", count: "1 fiche", color: "teal" },
  { label: "Diagnostic", count: "4 fiches", color: "yellow" },
  { label: "Europe", count: "2 fiches", color: "purple" },
  { label: "Prêt", count: "2 fiches", color: "orange" },
  { label: "Prêt / Garantie", count: "1 fiche", color: "red" },
  { label: "Subvention", count: "5 fiches", color: "blue" },
];

export const introPages: IntroPage[] = [
  {
    title: "Avant-propos",
    paragraphs: [
      "Vous dirigez une PME, une ETI, une startup ou une structure qui doit faire évoluer ses outils, ses processus ou son modèle numérique. La question n'est plus seulement de savoir s'il faut se digitaliser, mais comment le faire dans le bon ordre, avec les bons moyens, et sans fragiliser la trésorerie.",
      "Ce livre blanc a été conçu pour répondre à une question très concrète : quelles aides peuvent réellement soutenir un projet digital, et à quel moment les activer ? Il ne cherche pas à lister tous les dispositifs existants. Il rassemble les aides les plus utiles pour cadrer, financer et sécuriser un parcours de transformation numérique.",
      "La lecture suit un chemin simple : comprendre les grandes familles d'aides, repérer les dispositifs adaptés à chaque étape du projet, puis consulter les fiches détaillées. L'objectif est de vous aider à passer d'une information dispersée à une vision claire, actionnable et exploitable avant tout engagement de dépenses.",
    ],
    quote:
      "Il existe des aides, mais je ne sais pas lesquelles me concernent, ni comment les activer sans perdre de temps.",
  },
  {
    title: "1. Introduction",
    blocks: [
      {
        heading: "La digitalisation, un investissement à piloter",
        text: "Un projet numérique réussi ne se limite pas au choix d'un outil. Il suppose de clarifier le besoin, de prioriser les chantiers, de sécuriser le budget et d'accompagner les équipes. La digitalisation devient alors un investissement structurant, capable d'améliorer l'efficacité, la visibilité commerciale, la qualité de service ou la capacité d'innovation.",
      },
      {
        heading: "Le problème : des aides nombreuses, mais dispersées",
        text: "Entre dispositifs régionaux, diagnostics Bpifrance, programmes européens, prêts, crédits d'impôt et accompagnements publics, le paysage des aides est dense. Les critères d'éligibilité, les calendriers et les pièces demandées varient fortement d'un dispositif à l'autre. C'est souvent cette complexité qui empêche les dirigeants de mobiliser les aides au bon moment.",
      },
      {
        heading: "Ce que vous trouverez dans ce guide",
        text: "Ce guide présente une lecture opérationnelle des aides : d'abord les types de financements, ensuite leur place dans un parcours en deux étapes - clarifier puis déployer - et enfin une fiche détaillée par aide. La règle à garder en tête est simple : dans la majorité des cas, le dossier doit être déposé avant tout engagement de dépense.",
      },
    ],
    callout: {
      title: "Règle d’or",
      text: "Ne signez pas de devis et ne commandez pas avant d'avoir vérifié la chronologie de dépôt de l'aide.",
      color: "yellow",
    },
  },
];

export const aidTypes: AidTypeRow[] = [
  {
    type: "Subvention",
    what: "Aide versée sans remboursement, souvent après dépôt et validation.",
    impact: "Réduit directement le coût réel.",
  },
  {
    type: "Diagnostic",
    what: "Prestation cadrée et partiellement prise en charge.",
    impact: "Permet de démarrer avec un reste à charge maîtrisé.",
  },
  {
    type: "Prêt",
    what: "Financement remboursable, parfois sans garantie personnelle.",
    impact: "Soulage la trésorerie et complète une subvention.",
  },
  {
    type: "Crédit d'impôt",
    what: "Réduction fiscale calculée sur certaines dépenses éligibles.",
    impact: "Effet en N+1 lors de la déclaration.",
  },
  {
    type: "Accompagnement",
    what: "Orientation, mise en réseau ou ingénierie de projet.",
    impact: "Aide à structurer avant de dépenser.",
  },
  {
    type: "Europe",
    what: "Appels à projets à fort potentiel, souvent plus complexes.",
    impact: "Montants élevés mais dossiers exigeants.",
  },
];

export const pathwayPages: PathwayPage[] = [
  {
    title: "3. Étape 1 - Clarifier votre stratégie",
    intro:
      "Avant d’investir dans un outil ou un développement, la priorité est de clarifier le besoin, les objectifs, le périmètre et l’ordre des actions. Cette étape sécurise le projet et augmente les chances de mobiliser les bons financements.",
    finances: [
      "Audit de la situation actuelle",
      "Cadrage du besoin et priorisation",
      "Roadmap 3 à 6 mois",
      "Diagnostics IA, cyber ou transformation numérique",
      "Préparation des dossiers de financement",
    ],
    devices: [
      [
        "Pays de la Loire Conseil",
        "Accompagnement | PME",
        "Financement direct de la prestation de conseil : audit de situation, clarification stratégique, AMOA, cadrage.",
      ],
      [
        "Bpifrance - Diagnostic Transformation Numérique",
        "Diagnostic | ETI, PME",
        "Co-construction d'une feuille de route digitale 3 ans.",
      ],
      [
        "Bpifrance - Diagnostic IA (Diag Data IA)",
        "Diagnostic | ETI, PME",
        "Identification des cas d'usage IA et feuille de route IA.",
      ],
      [
        "Bpifrance - Diagnostic Cybersécurité",
        "Diagnostic | ETI, PME, TPE",
        "Si l'audit révèle un enjeu cyber, le diagnostic cyber peut être une première étape finançable.",
      ],
      [
        "DIVA - Digital Innovation Value Accelerator",
        "Accompagnement | ETI, PME",
        "À utiliser en amont pour structurer le besoin data/IA et identifier des financements.",
      ],
    ],
  },
  {
    title: "4. Étape 2 - Déployer et optimiser",
    intro:
      "Une fois la stratégie posée, vient la mise en œuvre : outils, process, automatisations, cybersécurité, IA ou formation des équipes. C’est souvent à cette étape que les montants mobilisables deviennent les plus significatifs.",
    finances: [
      "Acquisition de logiciels et solutions métier",
      "Paramétrage, intégration et accompagnement",
      "Formation des équipes",
      "Optimisation des processus",
      "Financement du reste à charge",
    ],
    devices: [
      [
        "PDLIN - Pays de la Loire Investissement Numérique",
        "Subvention | PME",
        "Finance l'acquisition des outils : ERP, CRM, logiciels métier, cybersécurité, IA.",
      ],
      [
        "Bpifrance - Prêt Boost Transformation Numérique",
        "Prêt | PME, TPE",
        "Finance logiciels, conseil, formation, cybersécurité, e-commerce ou recrutement spécialisé.",
      ],
      [
        "Osez l'IA - Bpifrance",
        "Accompagnement | ETI, PME",
        "Pour un déploiement IA : automatisation, outils IA métier et accompagnement.",
      ],
      [
        "AMI Industrie du Futur",
        "Subvention | ETI, Industrie, PME",
        "Pour les industriels : optimisation process, MES/ERP industriel, IoT.",
      ],
      [
        "FSE+ Formation numérique/IA via OPCO",
        "Formation | Toutes tailles",
        "Peut prendre en charge une partie de la formation des équipes aux nouveaux outils.",
      ],
    ],
  },
  {
    title: "5. Aides transverses - Parcours complet",
    intro:
      "Certains dispositifs peuvent intervenir à plusieurs moments du parcours. Ils concernent généralement les projets innovants, les programmes européens ou les leviers fiscaux qui couvrent à la fois la conception et la mise en œuvre.",
    finances: [
      "Structuration du dossier et preuve d’innovation",
      "Financement de la faisabilité et du développement",
      "Crédits d’impôt et statuts fiscaux",
      "Programmes nationaux et européens",
      "Accompagnement recommandé pour sécuriser le montage",
    ],
    devices: [
      [
        "France 2030 - Projets d'Innovation",
        "Subvention | ETI, PME, Startup",
        "Structuration du dossier, positionnement, plan et roadmap.",
      ],
      [
        "FEDER - Transition Numérique",
        "Europe | ETI, PME",
        "Prestations externes, équipements, logiciels et formation selon l'appel.",
      ],
      [
        "Crédit d'Impôt Innovation (CII)",
        "Crédit d'impôt | PME, Startup",
        "Pour la conception de prototypes ou nouveaux produits/services.",
      ],
      [
        "Horizon Europe - Innovation Deep Tech",
        "Europe | ETI, PME, Startup",
        "Pour structurer un dossier européen, un consortium et une roadmap.",
      ],
      [
        "Programme IA Nantes Métropole",
        "Accompagnement | ETI, PME",
        "Pour les missions d'accompagnement IA sur Nantes Métropole.",
      ],
    ],
  },
];

export const fiches: Fiche[] = [
  {
    title: "DIVA - Digital Innovation Value Accelerator (CCI)",
    type: "Accompagnement",
    status: "Confirmé",
    eligibility:
      "Entreprises régionales tous secteurs : TPE, PME, ETI, collectivités, associations.",
    target: "ETI, PME",
    source: "edih-diva.eu/collaborer-avec-diva/",
    expenses:
      "Diagnostic, ateliers, cadrage data/IA, mise en réseau, aide à l'identification de financements.",
    coverage:
      "Hub d'accompagnement : pas d'aide financière directe, orientation et ingénierie de projet.",
    process: [
      "Inscription CCI, parcours structuré.",
      "Porté par le centre de ressources technologique Clarté.",
    ],
    advice:
      "DIVA n'est pas une aide financière directe mais un hub d'accompagnement. À utiliser avant un POC IA pour sécuriser le ROI.",
  },
  {
    title: "France Num - Activateurs",
    type: "Accompagnement",
    status: "Confirmé",
    eligibility: "TPE/PME débutant leur transformation digitale.",
    target: "PME, TPE",
    source: "francenum.gouv.fr",
    expenses:
      "Orientation vers aides financières, formations, experts et diagnostics numériques.",
    coverage:
      "Portail gratuit : orientation vers aides, diagnostics, formations et experts référencés.",
    process: ["Inscription via activateurs régionaux sur francenum.gouv.fr."],
    advice:
      "Bon point d'entrée avant investissements plus lourds. Le chèque France Num de 500 EUR était un dispositif de 2021, il n'est plus actif.",
  },
  {
    title: "Osez l’IA - Bpifrance",
    type: "Accompagnement",
    status: "Confirmé",
    eligibility: "PME/ETI pour premier projet IA.",
    target: "ETI, PME",
    source: "bpifrance.fr/catalogue-offres/osez-lia",
    expenses:
      "Accompagnement, formation, identification de solutions IA adaptées.",
    coverage:
      "Accompagnement pour intégrer des solutions IA, coût à préciser selon parcours.",
    process: [
      "Programme Bpifrance dédié.",
      "Inscription sur le catalogue Bpifrance.",
    ],
    advice:
      "Osez l'IA remplace utilement l'ancien libellé Pack IA dans ce fichier.",
  },
  {
    title: "Pays de la Loire Conseil",
    type: "Accompagnement",
    status: "Confirmé",
    eligibility: "PME ligériennes pour prestations conseil ponctuelles.",
    target: "PME",
    source: "paysdelaloire.fr/les-aides",
    expenses: "Conseil stratégique, audit, AMOA, cadrage projets.",
    coverage:
      "30% du coût conseil, maximum 15 kEUR, à vérifier selon règlement en vigueur.",
    process: ["Dossier simplifié avant engagement de la prestation."],
    advice:
      "Excellent préalable à un investissement PDLIN : permet de cadrer le besoin avant d'engager.",
  },
  {
    title: "Crédit d'Impôt Innovation (CII)",
    type: "Crédit d'impôt",
    status: "Confirmé",
    eligibility: "PME au sens européen engagées dans l’innovation.",
    target: "PME, Startup",
    source: "entreprises.gouv.fr/credit-dimpot-innovation",
    expenses:
      "Salaires, sous-traitance agréée, amortissements R&D, frais de propriété intellectuelle.",
    coverage:
      "20% des dépenses, maximum 400 kEUR/an, soit 80 kEUR de CII maximum depuis janvier 2025.",
    process: [
      "Déclaration fiscale annuelle avec formulaire 2069-A-SD.",
      "Rescrit possible pour sécuriser l’éligibilité.",
    ],
    advice:
      "Taux abaissé à 20% depuis le 1er janvier 2025. Prorogé jusqu’au 31/12/2027.",
  },
  {
    title: "Bpifrance - Diagnostic Cybersécurité",
    type: "Diagnostic",
    status: "Confirmé",
    eligibility:
      "PME et ETI de tous secteurs, priorité aéronautique et énergie.",
    target: "ETI, PME, TPE",
    source: "diag.bpifrance.fr/diag-cyber-securite",
    expenses:
      "Audit sécurité, analyse de risque, plan de sécurisation priorisé.",
    coverage:
      "Deux cas : 6 000 EUR HT après subvention 32% ou 4 400 EUR HT après subvention 50%.",
    process: [
      "Expert agréé Bpifrance.",
      "Résultat postérieur au 1er janvier 2024 requis pour accéder à certaines aides futures.",
    ],
    advice:
      "La phase de mise en œuvre est clôturée depuis le 26/11/2025. Le diagnostic reste utile.",
  },
  {
    title: "Bpifrance - Diagnostic IA (Diag Data IA)",
    type: "Diagnostic",
    status: "Confirmé",
    eligibility: "PME/ETI souhaitant intégrer l’IA.",
    target: "ETI, PME",
    source: "diag.bpifrance.fr/diag-data-ia",
    expenses:
      "Analyse cas d’usage, feuille de route IA, état des lieux données.",
    coverage:
      "25% pris en charge sur 10 000 EUR HT, soit 7 500 EUR de reste à charge.",
    process: ["Consultant agréé, bon de commande sur diag.bpifrance.fr."],
    advice:
      "Taux de prise en charge abaissé à 25% depuis le 1er janvier 2026. À coupler avec DIVA.",
  },
  {
    title: "Bpifrance - Diagnostic Transformation Numérique",
    type: "Diagnostic",
    status: "À confirmer",
    eligibility:
      "PME/ETI souhaitant structurer leur stratégie digitale, conditions à vérifier.",
    target: "ETI, PME",
    source: "bpifrance.fr/nos-solutions/diagnostics",
    expenses: "État des lieux, priorisation chantiers, plan d’action.",
    coverage:
      "Conditions annoncées 50% / max 16 kEUR non validées par une fiche officielle active.",
    process: [
      "Bon de commande, consultant référencé Bpifrance.",
      "Vérifier la disponibilité actuelle du produit.",
    ],
    advice:
      "Source officielle trop vague pour valider les conditions. À conserver uniquement après confirmation.",
  },
  {
    title: "Pays de la Loire Cyber Diagnostic",
    type: "Diagnostic",
    status: "Confirmé",
    eligibility:
      "TPE et PME ligériennes, créées depuis plus de 2 ans, hors certains secteurs exclus.",
    target: "PME, TPE",
    source: "paysdelaloire.fr/les-aides/pays-de-la-loire-cyber-diagnostic",
    expenses: "Audit sécurité, recommandations priorisées.",
    coverage: "Cofinancement régional/Europe, environ 51%.",
    process: ["Guichet régional simplifié."],
    advice:
      "Alternative régionale au Diag Cyber Bpifrance, à combiner avec PDLIN si achat de solutions derrière.",
  },
  {
    title: "FEDER - Transition Numérique",
    type: "Europe",
    status: "À confirmer",
    eligibility: "PME/ETI selon critères du programme régional 2021-2027.",
    target: "ETI, PME",
    source: "paysdelaloire.fr/les-missions-regionales/europe",
    expenses: "Équipements, logiciels, formation, prestations externes.",
    coverage:
      "Variable selon appel et axe, taux à vérifier au moment du dépôt.",
    process: [
      "Appels à projets FEDER.",
      "Vérifier le calendrier auprès de la Région Pays de la Loire.",
    ],
    advice:
      "Programme 2021-2027 en fin de cycle : les crédits peuvent s’épuiser.",
  },
  {
    title: "Horizon Europe - Innovation Deep Tech",
    type: "Europe",
    status: "Confirmé",
    eligibility:
      "Projets innovants européens, partenariats requis : au moins 3 partenaires de 3 pays différents.",
    target: "ETI, PME, Startup",
    source: "eic.ec.europa.eu/eic-work-programme-2026",
    expenses: "R&D avancée, technologies de rupture.",
    coverage:
      "100% pour Research & Innovation Action, 70% pour Innovation Action selon appel.",
    process: [
      "Appels compétitifs 2026-2027, accompagnement obligatoire.",
      "Échéances variables selon les appels.",
    ],
    advice: "Réservé aux projets très innovants avec potentiel européen.",
  },
  {
    title: "Bpifrance - Prêt Boost Transformation Numérique",
    type: "Prêt",
    status: "Confirmé",
    eligibility:
      "TPE/PME <= 49 salariés, plus de 3 ans, sans garantie personnelle ni caution.",
    target: "PME, TPE",
    source:
      "flash.bpifrance.fr/financement/pret-boost-transformation-numerique",
    expenses:
      "Logiciels, prestations conseil, formation, cybersécurité, e-commerce, recrutement spécialisé.",
    coverage: "5 kEUR à 75 kEUR, taux à partir de 3,93%, différé 9 à 12 mois.",
    process: [
      "100% en ligne sur flash.bpifrance.fr.",
      "Réponse sous 48h, fonds débloqués en 7 jours.",
    ],
    advice:
      "Idéal en complément d’une subvention PDLIN. Le cofinancement bancaire est obligatoire.",
  },
  {
    title: "Impulsion Proximité - ancien libellé à vérifier",
    type: "Prêt",
    status: "À confirmer",
    eligibility: "PME régionales, conditions non confirmées.",
    target: "PME, TPE",
    source: "paysdelaloire.fr/les-aides",
    expenses: "Matériel, logiciels, prestations numériques.",
    coverage:
      "Conditions historiques non confirmées, dispositif introuvable sous ce nom en 2026.",
    process: [
      "Aucun dispositif actif clairement identifié sous ce nom en 2026.",
    ],
    advice:
      "Avant publication, remplacer par le dispositif régional/local actuel ou retirer cette ligne.",
  },
  {
    title: "Garantie France 2030 Transformation",
    type: "Prêt / Garantie",
    status: "Confirmé",
    eligibility:
      "Conditions non vérifiables, aucune page officielle active retrouvée.",
    target: "PME, TPE",
    source: "bpifrance.fr",
    expenses: "Investissements immatériels transformation, à vérifier.",
    coverage:
      "Dispositif non retrouvé sous ce nom sur les portails officiels Bpifrance en 2026.",
    process: ["Aucune page Bpifrance active retrouvée correspondant à ce nom."],
    advice:
      "Ne pas s’appuyer sur ce dispositif sans confirmation directe auprès de Bpifrance.",
  },
  {
    title: "AMI Industrie du Futur",
    type: "Subvention",
    status: "Confirmé",
    eligibility:
      "PME/ETI industrielles régionales hors industries agroalimentaires.",
    target: "ETI, Industrie, PME",
    source: "paysdelaloire.fr/les-aides/ami-industrie-du-futur",
    expenses:
      "MES, robotique, IoT, IA industrielle, études préalables, intégration.",
    coverage:
      "Subvention phase diagnostic/faisabilité + prêts phases intégration et déploiement.",
    process: [
      "AMI régional selon calendrier dédié.",
      "Vérifier le prochain appel auprès de la Région.",
    ],
    advice:
      "Aligner avec un plan MES/ERP. Ciblage PMI et outils de production.",
  },
  {
    title: "Aides Culture - Transition Numérique",
    type: "Subvention",
    status: "À confirmer",
    eligibility:
      "Librairies, éditeurs, diffuseurs, structures culturelles, conditions à reconfirmer.",
    target: "Culture, TPE",
    source: "paysdelaloire.fr/les-aides",
    expenses: "Site e-commerce, logiciels de gestion, matériel.",
    coverage:
      "Montants non vérifiés, 80% max / 20 kEUR non retrouvés sur portail officiel actuel.",
    process: [
      "Aucun dispositif actuel clairement identifié sous ce nom avec ces montants.",
      "Vérifier auprès de la DRAC ou de la Région.",
    ],
    advice: "Ne pas s’y appuyer sans vérification directe auprès de la Région.",
  },
  {
    title: "Fonds d'intervention intercommunal",
    type: "Subvention",
    status: "À confirmer",
    eligibility:
      "Entreprises commerciales et artisanales selon territoire et EPCI concerné.",
    target: "Commerce, TPE",
    source: "les-aides.fr",
    expenses:
      "Sites internet, acquisition matériel numérique, solutions digitales.",
    coverage:
      "Variable selon intercommunalité, à vérifier auprès de l’EPCI ou de la commune.",
    process: [
      "Dépôt auprès de l’intercommunalité concernée.",
      "Pas de guichet régional unique.",
      "Vérifier le règlement local avant toute diffusion.",
    ],
    advice:
      "Ce n’est pas un dispositif unique mais un ensemble d’aides locales variables.",
  },
  {
    title: "France 2030 - Projets d'Innovation (Pays de la Loire)",
    type: "Subvention",
    status: "Confirmé",
    eligibility:
      "PME/ETI régionales, fonds propres >= aide demandée, à jour obligations fiscales et sociales.",
    target: "ETI, PME, Startup",
    source: "pia.paysdelaloire.fr/projets-d-innovation/",
    expenses: "R&D, prototypage, industrialisation, prestations externes.",
    coverage:
      "Faisabilité : subvention 100 kEUR à 200 kEUR ; Développement : avance récupérable 200 kEUR à 500 kEUR.",
    process: [
      "Appel ouvert jusqu’au 30/09/2026 à 12h00.",
      "Instructions au fil de l’eau par Bpifrance.",
      "Aucune dépense antérieure au dépôt n’est éligible.",
    ],
    advice:
      "Projets deep tech ou innovation disruptive privilégiés. Dépôt anticipé recommandé.",
  },
  {
    title: "PDLIN - Pays de la Loire Investissement Numérique",
    type: "Subvention",
    status: "Confirmé",
    eligibility:
      "PME < 50 salariés, CA < 10 MEUR, plus de 2 ans, investissement minimum 5 kEUR HT.",
    target: "PME",
    source:
      "paysdelaloire.fr/les-aides/pays-de-la-loire-investissement-numerique",
    expenses:
      "ERP/CRM, cybersécurité, solutions IA, logiciels métier, frais d’installation et abonnements sur 1 an max.",
    coverage: "30% jusqu’à 15 kEUR, 40% si éco-conçu.",
    process: [
      "Dépôt en ligne avant engagement des dépenses.",
      "Avance de 30% sur devis signé, solde sur factures acquittées.",
      "Délai de réalisation : 24 mois.",
    ],
    advice: "Prioriser un ERP structurant ou une brique IA à ROI rapide.",
  },
];
