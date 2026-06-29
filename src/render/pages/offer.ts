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

  const avalaibleFiche = fiches
    .flatMap((group) => group.fiches)
    .filter((f) => f.offer === offre.icon);

  const phrase =
    offre.icon === "audit"
      ? "Vous avez un projet à structurer ? Vérifions ensemble s'il est prêt à mobiliser des aides."
      : offre.icon === "deployer"
        ? "Votre projet est cadré et vous passez à la mise en œuvre ? Voyons quelles aides vous pouvez activer à cette étape."
        : "Votre projet a une dimension innovante ou européenne ? Parlons-en avant de vous lancer.";

  const callout = `<div
        class="flex items-center gap-4 rounded-3xl border border-yellow-400 mt-9 p-3"
      >
        <!-- Avatar -->
        <div class="flex justify-center md:justify-start">
          <img
            src="./assets/avatars/avatar_11.png"
            alt="Avatar de Ludovic FAVRE ARTIGUES"
            class="w-40 max-w-full drop-shadow-md"
          />
        </div>

        <!-- Contenu CTA -->
        <div>
          <p class="mt-4 max-w-2xl  leading-relaxed text-slate-700 text-md">
            ${phrase}
          </p>
          <div class="mt-3 space-y-1 flex-1 text-slate-800 text-right text-sm">
            <p class="flex items-center gap-3">
              <span class="flex h-6 w-6 items-center justify-center text-yellow-500">
                <!-- Icône utilisateur -->
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5Zm0 2c-4.418 0-8 2.239-8 5v1c0 1.105.895 2 2 2h12c1.105 0 2-.895 2-2v-1c0-2.761-3.582-5-8-5Z"
                  />
                </svg>
              </span>
              <strong class="font-bold text-slate-950">Ludovic FAVRE ARTIGUES</strong>
            </p>

            <p class="flex items-center gap-3">
              <span class="flex h-6 w-6 items-center justify-center text-yellow-500">
                <!-- Icône email -->
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm2.4.5 6.6 5.25L18.6 5.5H5.4Zm13.1 2.1-5.88 4.68a1 1 0 0 1-1.24 0L5.5 7.6V19h13V7.6Z"
                  />
                </svg>
              </span>
              <a
                href="mailto:contact@naoned-web.fr"
                class="transition hover:text-yellow-600"
              >
                contact@naoned-web.fr
              </a>
            </p>

            <p class="flex items-center gap-3">
              <span class="flex h-6 w-6 items-center justify-center text-yellow-500">
                <!-- Icône site web -->
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-3.16a15.5 15.5 0 0 0-1.33-3.13A8.04 8.04 0 0 1 18.93 8ZM12 4.04c.7 1.02 1.29 2.36 1.64 3.96h-3.28C10.71 6.4 11.3 5.06 12 4.04ZM4.26 14a8.17 8.17 0 0 1 0-4h3.57a17.4 17.4 0 0 0 0 4H4.26Zm.81 2h3.16c.32 1.16.77 2.22 1.33 3.13A8.04 8.04 0 0 1 5.07 16Zm3.16-8H5.07a8.04 8.04 0 0 1 4.49-3.13A15.5 15.5 0 0 0 8.23 8ZM12 19.96c-.7-1.02-1.29-2.36-1.64-3.96h3.28c-.35 1.6-.94 2.94-1.64 3.96ZM14.05 14h-4.1a15.13 15.13 0 0 1 0-4h4.1a15.13 15.13 0 0 1 0 4Zm.39 5.13c.56-.91 1.01-1.97 1.33-3.13h3.16a8.04 8.04 0 0 1-4.49 3.13ZM16.17 14a17.4 17.4 0 0 0 0-4h3.57a8.17 8.17 0 0 1 0 4h-3.57Z"
                  />
                </svg>
              </span>
              <a
                href="https://www.naoned-web.fr"
                target="_blank"
                rel="noopener noreferrer"
                class="transition hover:text-yellow-600"
              >
                www.naoned-web.fr
              </a>
            </p>
          </div>

          <!-- Bouton -->
          <a
            href="mailto:contact@naoned-web.fr?subject=Échange%20de%2030%20min%20-%20Projet%20numérique"
            class="mt-7 mb-3 inline-flex items-center gap-3 rounded-xl bg-yellow-400 px-6 py-4 text-base font-black text-black transition hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
          >
            <!-- Icône calendrier -->
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              class="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm12 8H5v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9ZM6 6a1 1 0 0 0-1 1v1h14V7a1 1 0 0 0-1-1H6Zm1 6h2v2H7v-2Zm4 0h2v2h-2v-2Zm4 0h2v2h-2v-2Zm-8 4h2v2H7v-2Zm4 0h2v2h-2v-2Z"
              />
            </svg>

            Échange de 30 min
          </a>
        </div>
      </div>`;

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
   ${callout}

    `,
    pageNum,
  );
}
