import { aidTypes } from "../../data.ts";
import { escapeHtml, pageShell, standardHeader } from "../utils.ts";

export function aidTypesPage(pageNum: number): string {
  return pageShell(
    `
    ${standardHeader("2. Comprendre les types d'aides")}
    <p class="mt-8 text-[15px] leading-6 text-slate-800">Avant d'identifier les aides qui correspondent à votre projet, il est utile de distinguer ce que finance chaque catégorie. Toutes ne produisent pas le même effet : certaines réduisent directement le coût, d'autres améliorent la trésorerie ou sécurisent la réflexion en amont.</p>
    <table class="mt-8 w-full overflow-hidden rounded-2xl border border-slate-200 text-sm">
      <thead class="bg-navy text-white"><tr><th class="p-4 text-left">Type</th><th class="p-4 text-left">Ce que c'est concrètement</th><th class="p-4 text-left">Impact sur votre budget</th></tr></thead>
      <tbody>
        ${aidTypes.map((row, index) => `<tr class="${index % 2 ? "bg-slate-50" : "bg-white"} border-b border-slate-200"><td class="p-4 font-black">${escapeHtml(row.type)}</td><td class="p-4">${escapeHtml(row.what)}</td><td class="p-4">${escapeHtml(row.impact)}</td></tr>`).join("")}
      </tbody>
    </table>
  `,
    pageNum,
  );
}
