import type { IntroPage, Offer } from "../../types.ts";
import {
  escapeHtml,
  textOfferColor,
  pageShell,
  roundedIcon,
  roundedSmallIcon,
  standardHeader,
  offerIconColor,
} from "../utils.ts";

export function introPage(data: IntroPage, pageNum: number): string {
  const paragraphs =
    data.paragraphs
      ?.map(
        (p: string) =>
          `<p class="mt-5 text-[15.5px] leading-6 text-slate-800">${escapeHtml(p)}</p>`,
      )
      .join("") ?? "";
  const blocks =
    data.blocks
      ?.map(
        (b: { heading: string; text: string; icon?: string }) =>
          `<div class="mt-6">
            ${
              b.icon
                ? `<div class="flex items-center">${roundedSmallIcon(b.icon, "size-12")}<h2 class="h2-title ml-4">${escapeHtml(b.heading)}</h2></div>`
                : `<h2 class="h2-title">${escapeHtml(b.heading)}</h2>`
            }
            
            <p class="mt-2 text-[15px] leading-6 text-slate-800">${escapeHtml(b.text)}</p>
          </div>`,
      )
      .join("") ?? "";
  const quote = data.quote
    ? `<div class="mt-20 rounded-3xl border border-slate-300 bg-slate-50 p-7 text-xl font-black leading-snug">« ${escapeHtml(data.quote)} »</div>`
    : "";
  const callout = data.callout
    ? `<div class="mt-10 rounded-2xl border-2 border-brand-yellow bg-brand-yellow/20 p-5"><p class="font-black">${escapeHtml(data.callout.title)}</p><p class="mt-2 text-sm">${escapeHtml(data.callout.text)}</p></div>`
    : "";
  return pageShell(
    `${standardHeader(data.title)}<main class="mt-8">${paragraphs}${blocks}${quote}${callout}</main>`,
    pageNum,
  );
}

export function offerIntroPage(data: IntroPage, pageNum: number): string {
  const paragraphs =
    data.paragraphs
      ?.map(
        (p: string) =>
          `<p class="mt-5 text-[15.5px] leading-6 text-slate-800">${escapeHtml(p)}</p>`,
      )
      .join("") ?? "";
  const blocks =
    data.blocks
      ?.map(
        (b: { heading: string; text: string; icon?: string; type?: Offer }) => {
          const className = b.type ? textOfferColor[b.type] : "";
          const offerIconColorDiv = b.type ? offerIconColor[b.type] : "";
          return `<div class="mt-6  ${className} border rounded ${offerIconColorDiv} p-6">
            ${
              b.icon
                ? `<div class="flex items-center">${roundedSmallIcon(b.icon, "size-12", offerIconColorDiv, className)}<h2 class="h2-title ml-4  ${className}">${escapeHtml(b.heading)}</h2></div>`
                : `<h2 class="h2-title">${escapeHtml(b.heading)}</h2>`
            }
            
            <p class="mt-2 text-[15px] leading-6 text-slate-800 font-bold">${escapeHtml(b.text)}</p>
          </div>
          `;
        },
      )
      .join("") ?? "";
  const link = `
          <p class="mt-5 text-[15.5px] leading-6 text-slate-800">Plus d'informations sur nos offres : <a href="https://www.naoned-web.fr/nos-offres" >https://www.naoned-web.fr/nos-offres</a></p>
      `;
  return pageShell(
    `${standardHeader(data.title)}<main class="mt-8">${paragraphs}${blocks} ${link}</main>`,
    pageNum,
  );
}
