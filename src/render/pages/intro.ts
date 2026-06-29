import type { IntroPage, Offer } from "../../types.ts";
import {
  escapeHtml,
  escapeHtmlWithBreaks,
  textOfferColor,
  pageShell,
  roundedIcon,
  roundedSmallIcon,
  standardHeader,
  offerIconColor,
} from "../utils.ts";

export const regledor = `
      <div class="mx-auto rounded-3xl border-2 border-yellow-400 bg-yellow-50/70 p-4 mt-5">
        <div class="flex items-center gap-5">
          <!-- Avatar -->
          <div class="flex justify-center md:justify-start">
            <img
              src="./assets/avatars/avatar_08.png"
              alt="Avatar conseil Naoned Web"
              class="w-40 max-w-full drop-shadow-md "
            />
          </div>

          <!-- Contenu -->
          <div>
            <div class="mb-4 inline-flex items-center gap-2 rounded-lg bg-yellow-200 px-4 py-2 text-sm font-bold text-slate-950">
              <!-- Icône ampoule -->
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path
                  d="M12 2a7 7 0 0 0-4 12.74c.65.45 1 1.2 1 1.99V17h6v-.27c0-.79.35-1.54 1-1.99A7 7 0 0 0 12 2Z"
                />
              </svg>

              À retenir
            </div>

            <h3 class="text-xl font-black leading-tight text-slate-950">
              Règle d’or
            </h3>

            <div class="mt-2 h-1 w-20 rounded-full bg-yellow-400"></div>

            <p class="mt-2 max-w-2xl text-base leading-relaxed text-slate-900">
              Ne signez pas de devis et ne commandez pas avant d'avoir vérifié la
              chronologie de dépôt de l'aide.
            </p>
          </div>
        </div>
      </div>
    `;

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
                ? `<div class="flex items-center">${roundedSmallIcon(b.icon, "size-12")}<h2 class="h2-title ml-4">${escapeHtmlWithBreaks(b.heading)}</h2></div>`
                : `<h2 class="h2-title">${escapeHtmlWithBreaks(b.heading)}</h2>`
            }

            <p class="mt-2 text-[15px] leading-6 text-slate-800">${escapeHtmlWithBreaks(b.text)}</p>
          </div>`,
      )
      .join("") ?? "";

  const strQuote = data.quote
    ? `<p class="mt-2 max-w-2xl text-base leading-relaxed text-slate-900 font-bold">
              ${escapeHtmlWithBreaks(data.quote)}
            </p>`
    : "";

  const strSubQuote = data.subQuote
    ? `<p class="mt-2 max-w-2xl text-base leading-relaxed text-slate-900">${escapeHtmlWithBreaks(data.subQuote)}</p>`
    : "";

  const quote = data.quote
    ? `
      <div class="mx-auto rounded-3xl border-2 border-slate-300 bg-slate-50  p-5 mt-6">
        <div class="flex items-center gap-6">
          <!-- Avatar -->
          <div class="flex justify-center md:justify-start">
            <img
              src="./assets/avatars/avatar_10.png"
              alt="Avatar conseil Naoned Web"
              class="w-40 max-w-full drop-shadow-md "
            />
          </div>

          <!-- Contenu -->
          <div>
            ${strQuote}
            ${strSubQuote}

          </div>
        </div>
      </div>
    `
    : "";

  const callout = data.callout ? regledor : "";
  return pageShell(
    `${standardHeader(data.title)}<main class="mt-8">${paragraphs}${blocks}${quote}${callout}</main>`,
    pageNum,
  );
}

export function offerIntroPage(data: IntroPage, pageNum: number): string {
  const paragraphs =
    data.paragraphs
      ?.map(
        (p: string, index: number) =>
          `<p class="mt-5 text-[15.5px] leading-6 text-slate-800 ${index === 0 ? "font-bold" : ""}">${escapeHtml(p)}</p>`,
      )
      .join("") ?? "";
  const blocks =
    data.blocks
      ?.map(
        (b: { heading: string; text: string; icon?: string; type?: Offer }) => {
          const className = b.type ? textOfferColor[b.type] : "";
          const offerIconColorDiv = b.type ? offerIconColor[b.type] : "";
          return `<div class="mt-3  ${className} border rounded ${offerIconColorDiv} p-3">
            ${
              b.icon
                ? `<div class="flex items-center">${roundedSmallIcon(b.icon, "size-8", offerIconColorDiv, className, "size-12")}<h2 class="h2-title ml-4  ${className}">${escapeHtmlWithBreaks(b.heading)}</h2></div>`
                : `<h2 class="h2-title">${escapeHtmlWithBreaks(b.heading)}</h2>`
            }

            <p class="mt-2 text-[15px] leading-6 text-slate-800 font-bold">${escapeHtmlWithBreaks(b.text)}</p>
          </div>
          `;
        },
      )
      .join("") ?? "";
  const link = `
          <p class="mt-5 text-[15.5px] leading-6 text-slate-800">Plus d'informations sur nos offres : <a href="https://www.naoned-web.fr/nos-offres" >https://www.naoned-web.fr/nos-offres</a></p>
      `;
  const callout = `<div
        class="flex items-center gap-4 rounded-3xl border border-yellow-400 mt-9 p-6"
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
          <h2 class="text-xl font-black leading-tight text-slate-950">
            Vous avez un projet<br class="hidden sm:block" />
            numérique en préparation ?
          </h2>

          <p class="mt-4 max-w-2xl  leading-relaxed text-slate-700 text-lg">
            Parlons ensemble de votre projet et vérifions ensemble
            s'il peut mobiliser des aides.
          </p>

          <div class="mt-6 space-y-1 text-base text-slate-800 text-right">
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
            class="mt-7 inline-flex items-center gap-3 rounded-xl bg-yellow-400 px-6 py-4 text-base font-black text-black transition hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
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
    `${standardHeader(data.title)}<main class="mt-8">${paragraphs}${blocks} ${callout}</main>`,
    pageNum,
  );
}
