import { FicheGroup } from "../../data.ts";
import type { Fiche } from "../../types.ts";
import {
  escapeHtml,
  icon,
  textOfferColor,
  offerIconColor,
  pageShell,
  roundedIcon,
  typeColor,
  roundedSmallIcon,
  nameColor,
} from "../utils.ts";

export function fichePage(fiche: Fiche, pageNum: number): string {
  const className =
    typeColor[fiche.type] || "border-slate-300 text-slate-700 bg-slate-50";
  const offerClassname = textOfferColor[fiche.offer || "deployer"];
  const offerIconColorDiv = offerIconColor[fiche.offer || "deployer"];
  return pageShell(
    `
    <header class="grid grid-cols-[1fr_50mm] gap-8">
      <div class="flex flex-col gap-8">
        
        <h1 class="text-3xl leading-tight font-black tracking-tight text-navy flex items-center gap-2">
          ${escapeHtml(fiche.title)}
          </h1>
        <div class="flex items-center justify-center gap-2">  
          <hr class="border-2 ${className}  w-full" />
        </div>
      </div>

      <div class="space-y-3">
        <div class="rounded-2xl border-2 ${className} p-4"><p class="text-xs font-bold text-slate-500">Type</p><p class="mt-1 text-lg font-black">${escapeHtml(fiche.type)}</p></div>
      </div>

    </header>
  
    <main class="mt-8 gap-8 font-medium">
      <aside class="">
        <div class="flex  gap-4 mb-4">

          <div class="flex-1 bg-white rounded-xl border-2 border-cyan-400 p-5 text-cyan-600 ">
            <div class="flex items-center gap-2 mb-3">
              ${icon("thumbUp", "size-5")}
              <h2 class="font-bold text-lg leading-none">Éligibilité</h2>
            </div>
            <hr class="border-gray-200 mb-3" />
            <p class="text-gray-700 leading-relaxed">
              ${escapeHtml(fiche.eligibility)}
            </p>
          </div>

          <div class="flex-1 bg-white rounded-xl border-2 border-amber-400 p-5 text-amber-600">
            <div class="flex items-center gap-2 mb-3">
             ${icon("globe", "size-5")}
              <h2 class="text-amber-600 font-bold text-lg"> Cible</h2>
            </div>
            <hr class="border-gray-200 mb-3" />
            <p class="text-gray-700 leading-relaxed">
            ${escapeHtml(fiche.target)}
            </p>
          </div>

          <div class="flex-1 bg-white rounded-xl border-2 border-blue-500 p-5 text-blue-600">
            <div class="flex items-center gap-2 mb-3">
              ${icon("link", "size-5")}
              <h2 class="text-blue-600 font-bold text-lg"> Source officielle</h2>
            </div>
            <hr class="border-gray-200 mb-3" />
            <p class="text-gray-700 leading-relaxed">
              ${escapeHtml(fiche.source)}
            </p>
          </div>

        </div>

        <section class="space-y-5">
          <div class="avoid-break rounded-xl border-2 border-green-500 p-5 text-green-600" >
          <div class="flex items-center gap-2 mb-3">
          ${icon("currency", "size-5")}
            <h2 class="font-bold text-lg text-green-600"> Dépenses éligibles</h2>
          </div>
           <hr class="border-gray-200 mb-3" />
            <p class="mt-3  leading-6 text-slate-700">${escapeHtml(fiche.expenses)}</p>
            <p class="mt-3 leading-6 text-slate-700"><strong>Couverture :</strong> ${escapeHtml(fiche.coverage)}</p>
          </div>
          <div class="avoid-break rounded-xl border-2 border-purple-500 p-5 text-purple-600">
            <div class="flex items-center gap-2 mb-3">
              ${icon("gear", "size-5")}
              <h2 class="font-bold text-lg text-purple-600"> Processus</h2>
            </div>
             <hr class="border-gray-200 mb-3" />
            <ol class="mt-3 list-decimal space-y-2 pl-5  leading-5 text-slate-700">${fiche.process.map((step: string) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
          </div>
          <div class="avoid-break rounded-2xl border-2 border-brand-yellow bg-yellow-50 p-5 ">
            <div class="flex items-center gap-2 mb-3">
              ${icon("exclamation", "size-5")}
              <h2 class="font-black"> Conseil</h2>
            </div>
             <hr class="border-gray-200 mb-3" />
            <p class="mt-3 leading-6 text-slate-800">${escapeHtml(fiche.advice)}</p>
          </div>
        </section>

      </aside>

    </main>
  `,
    pageNum,
  );
}

export function ficheTypePage(fiche: FicheGroup, pageNum: number): string {
  const className =
    typeColor[fiche.type] || "border-slate-300 text-slate-700 bg-slate-50";

  const bgColor = nameColor[fiche.type];

  return pageShell(
    `
    <section class="flex min-h-[70vh] items-center justify-center px-10">
      <div class="w-full max-w-5xl">
        <div class="relative rounded-[2rem] border-2 ${className} bg-${bgColor}-50/40 px-10 py-24 text-center">
          <!-- Badge supérieur -->
          <div
            class="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-xl border-2 ${className} bg-${bgColor}-50 px-6 py-3 "
          >
            <!-- Icône -->
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-7 w-7"
              aria-hidden="true"
            >
              <path d="M7 11v-1a5 5 0 0 1 10 0v1" />
              <path d="M5 20v-2a4 4 0 0 1 4-4h1" />
              <path d="M19 20v-2a4 4 0 0 0-4-4h-1" />
              <path d="M12 14v6" />
              <path d="M9 17h6" />
            </svg>

            <span class="text-lg font-black  tracking-wide">
              Type d’aide
            </span>
          </div>

          <!-- Titre principal -->
          <h1 class="text-4xl font-black leading-none uppercase tracking-tight text-slate-950 ">
            ${escapeHtml(fiche.type)}
          </h1>
          <p class="mt-2 text-lg font-medium text-slate-700">${escapeHtml(fiche.what)}</p>
        </div>

        
        </div>
      </div>
    </section>
`,
    pageNum,
  );
}
