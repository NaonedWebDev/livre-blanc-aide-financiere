import type { ClientPage } from "../../types.ts";
import { escapeHtml, pageShell, standardHeader } from "../utils.ts";

export function casClientPage(data: ClientPage[], pageNum: number): string {
  const blocks = data.map(
    (
      b: { title: string; description: string; paragraphs: string[] },
      idx: number,
    ) => `
      <div class="mt-3">
        <h2 class="font-black">Exemple ${idx + 1} :  ${escapeHtml(b.title)}</h2>
        <p class="mt-2 text-[15.5px] leading-6 text-slate-800">${escapeHtml(b.description)}</p>
        <div class="mt-2 space-y-1 text-sm">
          ${b.paragraphs
            .map((p: string) => {
              if (!p || p === ",") return "";
              return `<p class="mt-1 text-slate-700 text-xs">${escapeHtml(p)}</p>`;
            })
            .join("")}
        </div>
      </div>`,
  );

  const content = pageShell(
    `${standardHeader("Exemples de parcours clients")}<main class="mt-8">${blocks.join("")}</main>`,
    pageNum++,
  );
  return content;
}
