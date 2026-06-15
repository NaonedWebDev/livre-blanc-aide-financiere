import { fiches } from "../../data.ts";
import type { Fiche } from "../../types.ts";
import { escapeHtml, pageShell } from "../utils.ts";

export function sommairePage(pageNum: number): string {
  const groups: Array<[string, string[]]> = [
    [
      "Comprendre le guide",
      [
        "Avant-propos|2",
        "1. Introduction|4",
        "2. Comprendre les types d'aides|5",
      ],
    ],
    [
      "Fiches détaillées par type",
      fiches.map((f: Fiche, idx: number) => `${f.title}|${6 + idx}`),
    ],
    [
      "Offres",
      [
        "3. Préparer un projet finançable|25",
        "4. Nos offres|26",
        "Audit & cadrage|27",
        "Exécution du MVP|28",
        "Aides transverses - Parcours complet|29",
      ],
    ],
  ];
  return pageShell(
    `
    <h1 class="section-title">Sommaire</h1>
    <p class="mt-3 text-slate-500">Un parcours de lecture en trois temps : comprendre, consulter les fiches détaillées et les offres.</p>
    <div class="mt-3 mb-4 gap-9">
      ${groups
        .map(
          (
            [title, items]: [string, string[]],
            idx: number,
          ) => `<div class="mt-2">
        <h2 class="font-black">${escapeHtml(title)}</h2>
        <div class="mt-2 space-y-2 text-sm">
          ${items
            .map((item: string) => {
              const [label, page] = item.split("|");
              return `<div class="flex items-start gap-3"><span>•</span><span class="flex-1">${escapeHtml(label)}</span><span class="font-semibold">${page}</span></div>`;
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
