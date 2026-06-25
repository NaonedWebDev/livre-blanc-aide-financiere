import { categories, meta } from "../../data.ts";
import type { CategoryColor } from "../../types.ts";
import { colorMap, escapeHtml, logo, pageShell } from "../utils.ts";

export function couverturePage(): string {
  const logoPath = "./assets/logo-naoned-web.svg";
  const circleGreen = `background: radial-gradient(circle, rgba(5,150,105,0.1) 0%, transparent 70%);`;
  const circleBlue = `background: radial-gradient(circle, rgba(26,86,219,0.12) 0%, rgba(26,86,219,0.07) 40%, transparent 70%);`;
  const dotPattern = `background-image: radial-gradient(circle, #1e293b 1px, transparent 1px);`;
  return pageShell(
    `
  
<div class="flex items-center justify-center p-8">
  <!-- Page -->
  <div class="relative w-full h-full bg-[#0f172a] overflow-hidden flex flex-col ${dotPattern}">

    <!-- Barre accent top -->
    <div class="absolute top-0 left-0 right-0 h-1.5 bg-[#1a56db] z-10"></div>

    <!-- Cercle décoratif haut droite -->
    <div class="${circleBlue} absolute -top-16 -right-16 w-80 h-80 rounded-full pointer-events-none"></div>

    <!-- Cercle décoratif bas gauche -->
    <div class="${circleGreen} absolute -bottom-16 -left-16 w-64 h-64 rounded-full pointer-events-none"></div>

    <!-- Contenu principal -->
    <div class="relative z-10 flex flex-col flex-1 px-9 pt-10 pb-8">

      <!-- Header : logo + badge -->
      <div class="flex items-start justify-between">

        <div>
          <div class="bg-[#1e293b] rounded px-4 py-2 inline-block">
            <span class="text-[#1a56db] font-bold text-sm tracking-widest">NAONED</span>
          </div>
          <div class="mt-1.5 w-10 h-0.5 bg-[#1a56db] rounded"></div>
        </div>

        <div class="bg-[#1a56db]/20 rounded px-3 py-1.5">
          <span class="text-[#93c5fd] text-[10px] font-semibold tracking-widest">GUIDE 2026</span>
        </div>

      </div>

      <!-- Icône réseau hexagonal -->
      <div class="flex justify-center mt-10 mb-6">
        <svg width="200" height="200" viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
          <!-- Hexagone extérieur -->
          <polygon points="0,-44 38,-22 38,22 0,44 -38,22 -38,-22"
            fill="none" stroke="#1a56db" stroke-width="1.5" opacity="0.6"/>
          <!-- Hexagone intérieur rempli -->
          <polygon points="0,-26 22,-13 22,13 0,26 -22,13 -22,-13"
            fill="#1a56db" opacity="0.15"/>
          <!-- Point central -->
          <circle cx="0" cy="0" r="8" fill="#1a56db" opacity="0.9"/>
          <!-- Lignes satellites -->
          <line x1="0" y1="-44" x2="0" y2="-80" stroke="#1a56db" stroke-width="1" opacity="0.4"/>
          <line x1="38" y1="-22" x2="70" y2="-40" stroke="#1a56db" stroke-width="1" opacity="0.4"/>
          <line x1="38" y1="22" x2="70" y2="40" stroke="#1a56db" stroke-width="1" opacity="0.4"/>
          <line x1="0" y1="44" x2="0" y2="80" stroke="#059669" stroke-width="1" opacity="0.4"/>
          <line x1="-38" y1="22" x2="-70" y2="40" stroke="#059669" stroke-width="1" opacity="0.4"/>
          <line x1="-38" y1="-22" x2="-70" y2="-40" stroke="#1a56db" stroke-width="1" opacity="0.4"/>
          <!-- Points satellites -->
          <circle cx="0" cy="-80" r="5" fill="#1a56db" opacity="0.5"/>
          <circle cx="70" cy="-40" r="4" fill="#1a56db" opacity="0.4"/>
          <circle cx="70" cy="40" r="6" fill="#1a56db" opacity="0.6"/>
          <circle cx="0" cy="80" r="5" fill="#059669" opacity="0.5"/>
          <circle cx="-70" cy="40" r="4" fill="#059669" opacity="0.4"/>
          <circle cx="-70" cy="-40" r="5" fill="#1a56db" opacity="0.5"/>
        </svg>
      </div>

      <!-- Séparateur + label -->
      <div class="w-10 h-0.5 bg-[#1a56db] rounded mb-4"></div>
      <p class="text-[#93c5fd] text-[10px] font-semibold tracking-[0.2em] mb-6 uppercase">
        Livre blanc · Aides à la digitalisation
      </p>

      <!-- Titre principal -->
      <h1 class="text-[28px] font-extrabold leading-tight tracking-tight mb-4">
        <span class="text-white">Financer votre<br>projet numérique<br></span>
        <span class="text-[#1a56db]">avec les bonnes<br>aides.</span>
      </h1>

      <!-- Sous-titre -->
      <p class="text-[#94a3b8] text-[11.5px] leading-relaxed mb-auto">
        Identifier, comprendre et activer les dispositifs<br>
        mobilisables — sans se perdre dans la complexité.
      </p>

      <!-- Séparateur footer -->
      <div class="border-t border-[#1e293b] mt-8 pt-5">
        <div class="flex items-start justify-between">

          <div class="flex flex-col gap-1">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-[#1a56db] rounded-sm flex-shrink-0"></div>
              <span class="text-[#64748b] text-[9.5px]">
                Loire-Atlantique · Pays de la Loire · Dispositifs nationaux
              </span>
            </div>
            <span class="text-[#475569] text-[9px] ml-4">Juin 2026</span>
          </div>

          <div class="flex flex-col items-end gap-1">
            <span class="text-[#64748b] text-[9px]">contact@naoned-web.fr</span>
            <span class="text-[#475569] text-[9px]">www.naoned-web.fr</span>
          </div>

        </div>
      </div>

    </div>

    <!-- Barre accent bas -->
    <div class="absolute bottom-0 left-0 right-0 h-1.5 bg-[#059669]"></div>

  </div>
</div>
  `,
    1,
    "bg-gray-900",
  );
}
