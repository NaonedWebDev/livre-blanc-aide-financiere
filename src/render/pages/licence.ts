import { fiches } from "../../data.ts";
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

export function licencePage(pageNum: number): string {
  return pageShell(
    `
    <section class="rounded-2xl bg-blue-100/70 px-8 py-7 text-slate-800">
      <div class="mb-6 flex items-center gap-2">
        <h2 class="text-xl font-bold tracking-tight text-blue-600">
          Licence
        </h2>
      </div>

      <div class="space-y-2 text-lg leading-relaxed">
        <p>
          Ce guide est mis à disposition sous licence
        </p>

        <p class="font-bold">
          Creative Commons Attribution – Pas d’Utilisation Commerciale 4.0
          International (CC BY-NC 4.0)
        </p>

        <ul class="ml-8 list-disc space-y-2">
          <li>
            Vous pouvez le partager et l’adapter à des fins non commerciales.
          </li>

          <li>
            Vous devez créditer l’auteur :
            <strong>Ludovic FAVRE ARTIGUES</strong>

            <ul class="mt-3 ml-8 list-[circle] text-slate-500">
              <li>
                <a
                  href="https://www.naoned-web.fr"
                  class="underline underline-offset-2 hover:text-blue-600"
                >
                  naoned-web.fr
                </a>
                <span> | </span>
                <a
                  href="mailto:contact@naoned-web.fr"
                  class="underline underline-offset-2 hover:text-blue-600"
                >
                  contact@naoned-web.fr
                </a>
              </li>
            </ul>
          </li>

          <li>
            Merci de respecter ces conditions pour soutenir le travail de création
            et de transmission
          </li>
        </ul>

        <p class="pt-2">
          <span aria-hidden="true">→</span>
          <a
            href="https://creativecommons.org/licenses/by-nc/4.0/deed.fr"
            target="_blank"
            rel="noopener noreferrer"
            class="ml-2 text-slate-500 underline underline-offset-2 hover:text-blue-600"
          >
            En savoir plus sur la licence
          </a>
        </p>
      </div>
    </section>
    `,
    pageNum,
  );
}
