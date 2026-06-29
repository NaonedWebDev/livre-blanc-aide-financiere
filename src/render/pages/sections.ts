import { categories, meta } from "../../data.ts";
import type { CategoryColor } from "../../types.ts";
import { colorMap, escapeHtml, logo, pageShell } from "../utils.ts";

export function couvertureSectionPage(
  num: number,
  title: string,
  subtitle: string,
): string {
  const logoPath = "./assets/logo-naoned-web.svg";
  const className = `border-emerald-200  bg-slate-50`;
  const bgColor = "white";
  return pageShell(
    `
 
 <section class="flex min-h-[70vh] items-center justify-center px-10">
      <div class="w-full max-w-5xl">
        <div class="relative rounded-[2rem] border-2 ${className} bg-${bgColor}-50/40 px-10 py-24 text-center">
         
          <!-- Titre principal -->
          <h1 class="text-2xl text-emerald-700 leading-none uppercase tracking-tight text-center">
            Partie ${num}
          </h1>
          <h1 class="text-4xl font-black leading-none uppercase tracking-tight text-emerald-900 my-4 ">
            ${escapeHtml(title)}
          </h1>
          <h2 class="text-center text-xl font-bold leading-tight text-emerald-600">
            ${escapeHtml(subtitle)}
          </h2>
        </div>

        
        </div>
      </div>
    </section>
  `,
    undefined,
    "bg-emerald-50",
  );
}
