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
  text: string;
}

export interface Callout {
  title: string;
  text: string;
  color: CategoryColor;
}

export interface IntroPage {
  title: string;
  paragraphs?: string[];
  quote?: string;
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
}
