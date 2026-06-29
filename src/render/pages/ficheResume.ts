import { fiches } from "../../data.ts";
import { escapeHtml, pageShell, standardHeader } from "../utils.ts";

function typeBadge(type: string): string {
  const styles: Record<string, string> = {
    Accompagnement: "bg-blue-100 text-blue-800",
    Diagnostic: "bg-violet-100 text-violet-800",
    Subvention: "bg-emerald-100 text-emerald-800",
    Prêt: "bg-amber-100 text-amber-800",
    Europe: "bg-purple-100 text-purple-800",
    "Crédit d'impôt": "bg-orange-100 text-orange-800",
  };
  const cls = styles[type] ?? "bg-slate-100 text-slate-600";
  return `<span class="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${cls}">${escapeHtml(type)}</span>`;
}

function groupMeta(title: string): { etape: string; dot: string } {
  if (title.includes("CADREZ")) return { etape: "Cadrer", dot: "bg-blue-400" };
  if (title.includes("DÉPLOIEMENT"))
    return { etape: "Déployer", dot: "bg-emerald-500" };
  return { etape: "Cadrer + Déployer", dot: "bg-violet-400" };
}

export function ficheResumePage(pageNum: number): string {
  const rows = fiches
    .flatMap((group) => {
      const { etape, dot } = groupMeta(group.title);

      const header = `
      <tr class="bg-slate-100">
        <td colspan="4" class="px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          <span class="inline-block w-1.5 h-1.5 rounded-full ${dot} mr-2 align-middle"></span>${escapeHtml(group.title)}
        </td>
      </tr>`;

      const ficheRows = group.fiches.map(
        (fiche, i) => `
      <tr class="${i % 2 === 0 ? "bg-white" : "bg-slate-50"} border-b border-slate-100">
        <td class="px-2 py-1 font-semibold text-[11px] text-slate-900 leading-snug">${escapeHtml(fiche.title)}</td>
        <td class="px-2 py-1">${typeBadge(fiche.type)}</td>
        <td class="px-2 py-1 text-[11px] text-slate-500">${escapeHtml(fiche.target)}</td>
        <td class="px-2 py-1 text-[11px] text-slate-700 leading-snug">${escapeHtml(fiche.coverage)}</td>
      </tr>`,
      );

      return [header, ...ficheRows];
    })
    .join("");

  return pageShell(
    `
    ${standardHeader("Récapitulatif de l'ensemble des aides")}
    <table class="mt-4 w-full overflow-hidden rounded-2xl border border-slate-200" style="table-layout:fixed; font-size:11px; border-collapse:collapse;">
      <colgroup>
        <col style="width:27%">
        <col style="width:14%">
        <col style="width:15%">
        <col style="width:30%">
      </colgroup>
      <thead class="bg-navy text-white">
        <tr>
          <th class="px-2 py-1 text-left text-[11px] font-semibold">Aide</th>
          <th class="px-2 py-1 text-left text-[11px] font-semibold">Type</th>
          <th class="px-2 py-1 text-left text-[11px] font-semibold">Cible</th>
          <th class="px-2 py-1 text-left text-[11px] font-semibold">Montant / couverture</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `,
    pageNum,
  );
}
