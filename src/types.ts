export type CategoryColor =
  | "teal"
  | "yellow"
  | "purple"
  | "orange"
  | "red"
  | "blue";

export type AidType =
  | "Accompagnement"
  | "Crédit d'impôt"
  | "Diagnostic"
  | "Europe"
  | "Prêt"
  | "Prêt / Garantie"
  | "Subvention";

export type AidStatus = "Confirmé" | "À confirmer";

export type Offer = "audit" | "deployer" | "transverse";

// export type Offer = Audit | Deployer | Transverse;

// export type Audit = {
//   icon: "audit";
//   color: "border-blue-500/50 border-2 bg-blue-500/10";
// };

// export type Deployer = {
//   icon: "deployer";
//   color: "border-green-500/50 border-2 bg-green-500/10";
// };

// export type Transverse = {
//   icon: "transverse";
//   color: "border-purple-500/50 border-2 bg-purple-500/10";
// };

export interface Meta {
  title: string;
  subtitle: string;
  territory: string;
  footer: string;
  brand: string;
  brandLine: string;
}

export interface Category {
  label: AidType;
  count: string;
  color: CategoryColor;
}

export interface TextBlock {
  heading: string;
  icon?: string;
  type?: Offer;
  text: string;
}

export interface Callout {
  title: string;
  text: string;
  color: CategoryColor;
}

export interface IntroPage {
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  quote?: string;
  subQuote?: string;
  blocks?: TextBlock[];
  callout?: Callout;
}

export interface AidTypeRow {
  type: AidType;
  what: string;
  impact: string;
}

export type DeviceRow = [
  title: string,
  typeAndTarget: string,
  description: string,
];

export interface PathwayPage {
  title: string;
  intro: string;
  finances: string[];
  devices: DeviceRow[];
}

export interface Fiche {
  title: string;
  type: AidType;
  status: AidStatus;
  eligibility: string;
  target: string;
  source: string;
  expenses: string;
  coverage: string;
  process: string[];
  advice: string;
  offer?: Offer;
}

export interface Offre {
  title: string;
  icon: Offer;
  color: string;
  explain?: string;
  description: string;
  process: string;
  advice: string;
}

export interface ClientPage {
  title: string;
  description: string;
  paragraphs: string[];
}
