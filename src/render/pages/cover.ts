import { categories, meta } from "../../data.ts";
import type { CategoryColor } from "../../types.ts";
import { colorMap, escapeHtml, logo, pageShell } from "../utils.ts";

export function coverPage(): string {
  const left = categories.slice(0, 4);
  const right = categories.slice(4);
  const row = (cat: {
    label: string;
    count: string;
    color: CategoryColor;
  }): string =>
    `<div class="flex items-center justify-between rounded-2xl border-2 ${colorMap[cat.color]} px-5 py-3 font-bold"><span>${escapeHtml(cat.label)}</span><span class="font-medium text-slate-700">${escapeHtml(cat.count)}</span></div>`;

  return pageShell(
    `
    <div class="flex justify-end">${logo()}</div>
    <div class="rounded-3xl bg-slate-50 p-8 mt-4">
      <div class="flex items-start justify-between gap-6">
        <div>
          <h1 class="mt-3 text-[40px] leading-[0.98] font-black tracking-tight text-navy">Aides numériques : <br />les bons réflexes avant d’investir</h1>
          <p class="mt-4 text-[20px] font-medium text-slate-500">${escapeHtml(meta.subtitle)}</p>
          <p class="mt-2 text-sm font-semibold text-slate-400">${escapeHtml(meta.territory)}</p>
        </div>
      </div>
    </div>

    <div class="mt-9 rounded-3xl border border-slate-300 p-6 text-[17px] leading-snug text-slate-800">
      Un guide opérationnel pour comprendre les grandes familles d'aides, identifier les dispositifs mobilisables et préparer votre parcours de financement avant d'engager vos dépenses.<br />
      En 15 minutes, identifiez les aides les plus probables selon votre projet, votre maturité et votre étape d’avancement.
    </div>

  `,
    1,
  );
}
