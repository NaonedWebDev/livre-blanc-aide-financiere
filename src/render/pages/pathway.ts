import type { PathwayPage } from "../../types.ts";
import { escapeHtml, pageShell, standardHeader } from "../utils.ts";

export function pathwayPage(data: PathwayPage, pageNum: number): string {
  return pageShell(
    `
    ${standardHeader(data.title)}
    <p class="mt-8 text-[15px] leading-6 text-slate-800">${escapeHtml(data.intro)}</p>
    <div class="mt-7 grid grid-cols-2 gap-8">
      <div>
        <h2 class="h2-title border-blue-500/50 border-2 bg-blue-500/10">Ce que contient l'offre</h2>
        <ul class="mt-3 space-y-2 ">
          ${data.finances.map((item: string) => `<li class="flex gap-2"><span class="mt-1 h-2 w-2 rounded-full bg-blue-500/50"></span><span>${escapeHtml(item)}</span></li>`).join("")}
        </ul>
      </div>
      <div class="rounded-2xl bg-slate-50 p-5">
        <h2 class="h2-title">Logique de parcours</h2>
        <p class="mt-3 text-sm leading-6 text-slate-700">Clarifier, vérifier l'éligibilité, déposer avant engagement, puis déployer avec une vision budgétaire maîtrisée.</p>
      </div>
    </div>
    <h2 class="mt-8 h2-title">Dispositifs mobilisables</h2>
    <div class="mt-4 grid grid-cols-2 gap-4">
      ${data.devices.map(([title, tag, text]: [string, string, string]) => `<article class="avoid-break rounded-2xl border border-slate-200 p-4"><h3 class="font-black leading-tight">${escapeHtml(title)}</h3><p class="mt-1 text-xs font-bold text-brand-teal">${escapeHtml(tag)}</p><p class="mt-2 text-xs leading-5 text-slate-700">${escapeHtml(text)}</p></article>`).join("")}
    </div>
  `,
    pageNum,
  );
}
