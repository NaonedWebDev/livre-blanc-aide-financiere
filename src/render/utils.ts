import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { meta } from "../data.ts";
import type { CategoryColor, Offer } from "../types.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const logoPath = "./assets/logo-naoned-web.svg";

export const colorMap: Record<CategoryColor, string> = {
  teal: "border-brand-teal text-brand-teal",
  yellow: "border-brand-yellow text-yellow-600",
  purple: "border-brand-purple text-brand-purple",
  orange: "border-brand-orange text-brand-orange",
  red: "border-brand-red text-brand-red",
  blue: "border-brand-blue text-brand-blue",
};

export const nameColor: Record<string, string> = {
  Accompagnement: "teal",
  Diagnostic: "yellow",
  Europe: "purple",
  Prêt: "orange",
  "Prêt / Garantie": "red",
  Subvention: "blue",
  "Crédit d'impôt": "pink",
};

export const typeColor: Record<string, string> = {
  Accompagnement: "border-brand-teal text-brand-teal bg-teal-50",
  "Crédit d'impôt": "border-brand-pink text-brand-pink bg-pink-50",
  Diagnostic: "border-brand-yellow text-yellow-600 bg-yellow-50",
  Europe: "border-brand-purple text-brand-purple bg-purple-50",
  Prêt: "border-brand-orange text-brand-orange bg-orange-50",
  "Prêt / Garantie": "border-brand-red text-brand-red bg-red-50",
  Subvention: "border-brand-blue text-brand-blue bg-blue-50",
};

export const borderTypeColor: Record<string, string> = {
  Accompagnement: "border-l-brand-teal",
  Diagnostic: "border-l-brand-yellow",
  Europe: "border-l-brand-purple",
  Prêt: "border-l-brand-orange",
  "Prêt / Garantie": "border-l-brand-red",
  Subvention: "border-l-brand-blue",
  "Crédit d'impôt": "border-l-brand-pink",
};

export const textOfferColor: Record<Offer, string> = {
  audit: "text-blue-500",
  deployer: "text-green-500",
  transverse: "text-purple-500",
};

export const borderOfferColor: Record<Offer, string> = {
  audit: "border-blue-500/50 ",
  deployer: "border-green-500/50",
  transverse: "border-purple-500/50",
};

export const offerIconColor: Record<Offer, string> = {
  audit: "bg-blue-500/10 border-blue-500/25",
  deployer: "bg-green-500/10 border-green-500/25",
  transverse: "bg-purple-500/10 border-purple-500/25",
};

export function escapeHtml(value: unknown = ""): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function escapeHtmlWithBreaks(value: unknown = ""): string {
  return escapeHtml(value)
    .replaceAll("&lt;br /&gt;", "<br>")
    .replaceAll("&lt;br/&gt;", "<br>")
    .replaceAll("&lt;br&gt;", "<br>")
    .replaceAll("\n", "<br>");
}

export function pageFooter(pageNumber: number): string {
  return `
    <footer class="page-footer">
      <span>${escapeHtml(meta.footer)}</span>
      <span>Page ${pageNumber}</span>
      <span>contact@naoned-web.fr</span>
    </footer>
  `;
}

export function pageShell(
  content: string,
  pageNumber?: number,
  extraClass = "",
): string {
  return `
    <section class="pdf-page ${extraClass}">
      ${content}
      ${pageNumber ? pageFooter(pageNumber) : ""}
    </section>
  `;
}

export function logo(): string {
  return `<img src="${logoPath}" alt="${escapeHtml(meta.brand)}" class="h-20 w-auto object-contain" />`;
}

export function icon(name: string, size = "size-6", className = ""): string {
  const svgPath = path.join(__dirname, "../assets", `${name}.svg`);
  const svg = fs.readFileSync(svgPath, "utf8");
  return svg
    .replace(
      /class="[^"]*"/,
      `class="${size} inline-block shrink-0 ${className}"`,
    )
    .trim();
}

export function roundedIcon(
  name: string,
  size = "size-6",
  className = "",
  classNameIcon = "",
): string {
  return `<div class="flex rounded-full size-24 items-center justify-center border ${className}">${icon(name, size, classNameIcon)}</div>`;
}

export function roundedSmallIcon(
  name: string,
  size = "size-6",
  className = "",
  classNameIcon = "",
  sizeIcon = "size-16",
): string {
  return `<div class="flex rounded-full ${sizeIcon} items-center justify-center border ${className}">${icon(name, size, classNameIcon)}</div>`;
}

export function standardHeader(title: string): string {
  return `<header class="flex items-start justify-between"><h1 class="section-title max-w-[145mm]">${escapeHtml(title)}</h1>${logo()}</header>`;
}
