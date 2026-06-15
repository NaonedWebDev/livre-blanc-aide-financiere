import { fiches } from "../../data.ts";
import type { IntroPage, Offre } from "../../types.ts";
import {
  escapeHtml,
  icon,
  textOfferColor,
  offerIconColor,
  pageShell,
  roundedIcon,
  roundedSmallIcon,
  typeColor,
  borderOfferColor,
  borderTypeColor,
  standardHeader,
} from "../utils.ts";

export function introOffre(data: IntroPage, pageNum: number): string {
  const paragraphs =
    data.paragraphs
      ?.map(
        (p: string) =>
          `<p class="mt-5 text-[15.5px] leading-6 text-slate-800">${escapeHtml(p)}</p>`,
      )
      .join("") ?? "";
  const blocks =
    data.blocks
      ?.map((b: { heading: string; text: string }) => {
        return `<div class="mt-6">
             <h2 class="h2-title">${escapeHtml(b.heading)}</h2>
             <p class="mt-2 text-[15px] leading-6 text-slate-800">${escapeHtml(b.text)}</p>
           </div>
           `;
      })
      .join("") ?? "";

  return pageShell(
    `${standardHeader(data.title)}<main class="mt-8">${paragraphs}${blocks} </main>`,
    pageNum,
  );
}
