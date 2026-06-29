import { fiches } from "../../data.ts";
import type { Fiche } from "../../types.ts";
import { escapeHtml, pageShell } from "../utils.ts";

interface SommaireGroup {
  title: string;
  subtitle: string;
  items: string[];
}
const sommaire = [
  {
    title: "PARTIE 1 - COMPRENEZ AVANT D'AGIR",
    subtitle: "Tout ce qu'il faut savoir avant de lire les fiches.",
    items: [
      "Comment lire ce guide|4",
      "La digitalisation : pourquoi ça ne s'improvise pas|5",
      "Les 6 familles d'aides décryptées|6",
      "Le bon ordre pour mobiliser les aides|7",
      "4 situations, 4 parcours|8",
      "Les mots clés à connaître|9",
    ],
  },
  {
    title: "PARTIE 2 - CADREZ AVANT D'INVESTIR",
    subtitle:
      "Les aides pour clarifier votre besoin, auditer votre situation et structurer votre projet - avant de signer quoi que ce soit.",
    items: [
      "DIVA (CCI)|10",
      "France Num|11",
      "Osez l'IA – Bpifrance|12",
      "Pays de la Loire Conseil|13",
      "Diagnostic Cybersécurité – Bpifrance|14",
      "Diagnostic IA – Bpifrance|15",
      "Pays de la Loire Cyber Diagnostic|16",
    ],
  },
  {
    title: "PARTIE 3 - FINANCEZ LE DÉPLOIEMENT",
    subtitle:
      "Les aides pour concrétiser votre projet : logiciels, outils, intégration, cybersécurité, formation.",
    items: [
      "PDLIN – Pays de la Loire Investissement Numérique|17",
      "Prêt Boost Transformation Numérique – Bpifrance|18",
      "AMI Industrie du Futur|19",
      "Fonds d'intervention intercommunal|20",
    ],
  },
  {
    title: "PARTIE 4 - POUR LES PROJETS AMBITIEUX",
    subtitle:
      "Les dispositifs à plus fort potentiel, pour les projets innovants ou à dimension européenne.",
    items: [
      "Crédit d'Impôt Innovation (CII)|21",
      "FEDER – Transition Numérique|22",
      "Horizon Europe – Innovation Deep Tech|23",
      "France 2030 – Projets d'Innovation (Pays de la Loire)|24",
    ],
  },
  {
    title: "PARTIE 5 - PAR OÙ COMMENCER",
    subtitle:
      "Comment transformer ce guide en dossier concret et en projet financé.",
    items: [
      "Récapitulatif de l'ensemble des aides|25",
      "Structurer son projet : le mode d'emploi|26",
      "Comment je peux vous aider|28",
      "Audit & Cadrage|29",
      "Exécution du MVP|30",
      "Aides transverses – Parcours complet|31",
    ],
  },
];

export function sommairePage(pageNum: number): string {
  return pageShell(
    `
    <h1 class="section-title">Sommaire</h1>
    <div class="mt-3 mb-4 gap-9">
      ${sommaire
        .map(
          (
            { title, subtitle, items }: SommaireGroup,
            index: number,
          ) => `<div class="mt-2">
        <h2 class="font-black text-lg">${escapeHtml(title)}</h2>
        <p class="mt-1 text-slate-500 text-sm">${escapeHtml(subtitle)}</p>
        <div class="mt-1 space-y-1 text-xs">
          ${items
            .map((item: string) => {
              const [label, page] = item.split("|");
              return `<div class="flex items-start gap-2"><span>•</span><span class="flex-1">${escapeHtml(label)}</span><span class="font-semibold">${page}</span></div>`;
            })
            .join("")}
        </div>
      </div>`,
        )
        .join("")}
    </div>
  `,
    pageNum,
  );
}
