import { fiches } from "../../data.ts";
import type { Offre } from "../../types.ts";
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
} from "../utils.ts";

export function ficheOffre(offre: Offre, pageNum: number): string {
  const className = offre.icon ? textOfferColor[offre.icon] : "";
  const offerIconColorDiv = offre.icon ? offerIconColor[offre.icon] : "";
  const avalaibleFiche = fiches.filter((f) => f.offer === offre.icon);
  return pageShell(
    `<div class="${className} border rounded ${offerIconColorDiv} px-6 py-2">
        ${
          offre.icon
            ? `<div class="flex items-center">${roundedSmallIcon(offre.icon, "size-12")}<h2 class="h2-title ml-4  ${className}">${escapeHtml(offre.title)}</h2></div>`
            : `<h2 class="h2-title">${escapeHtml(offre.title)}</h2>`
        }
        
    </div>
    <div class="mt-3">${escapeHtml(offre.explain)}</div>
    <div class="mt-3">Voici les aides disponibles avec cette offre :</div>
    
    <div class="mt-4 grid grid-cols-2 gap-4">
      ${avalaibleFiche
        .map((f) => {
          const className =
            typeColor[f.type] || "border-slate-300 text-slate-700 bg-slate-50";
          const borderClass = borderTypeColor[f.type];

          return `<article class="avoid-break rounded-2xl border-l-4 p-4 bg-slate-50 ${borderClass} border-t border-b border-r">
            <h3 class="font-black leading-tight">${escapeHtml(f.title)}</h3>
            <p class="mt-1 text-xs font-bold">${escapeHtml(f.type)}</p>
            </article>`;
        })

        .join("")}
    </div>
    <div class="mt-6 space-y-4">
      <p> <span class="font-bold">Vous avez identifié une aide potentielle ?</span></p>
      <p>Avant de signer un devis ou de déposer un dossier, nous pouvons vérifier ensemble si votre projet est suffisamment clair, priorisé et défendable.</p>
      <p>

        <a href="#" class="text-white bg-blue-600 box-border border border-transparent hover:bg-blue-700 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        Réserver un échange de 30 minutes
        </a>
      </p>
    </div>

    `,
    pageNum,
  );
}
