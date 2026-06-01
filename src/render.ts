import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  meta,
  categories,
  introPages,
  aidTypes,
  pathwayPages,
  fiches,
} from "./data.ts";
import type { CategoryColor, Fiche, IntroPage, PathwayPage } from "./types.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const logoPath = "./assets/logo-naoned-web.svg";

const colorMap: Record<CategoryColor, string> = {
  teal: "border-brand-teal text-brand-teal",
  yellow: "border-brand-yellow text-yellow-600",
  purple: "border-brand-purple text-brand-purple",
  orange: "border-brand-orange text-brand-orange",
  red: "border-brand-red text-brand-red",
  blue: "border-brand-blue text-brand-blue",
};

const typeColor: Record<string, string> = {
  Accompagnement: "border-brand-teal text-brand-teal bg-teal-50",
  Diagnostic: "border-brand-yellow text-yellow-600 bg-yellow-50",
  Europe: "border-brand-purple text-brand-purple bg-purple-50",
  Prêt: "border-brand-orange text-brand-orange bg-orange-50",
  "Prêt / Garantie": "border-brand-red text-brand-red bg-red-50",
  Subvention: "border-brand-blue text-brand-blue bg-blue-50",
  "Crédit d'impôt": "border-brand-teal text-brand-teal bg-teal-50",
};

function escapeHtml(value: unknown = ""): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function pageFooter(pageNumber: number): string {
  return `
    <footer class="page-footer">
      <span>${escapeHtml(meta.footer)}</span>
      <span>Page ${pageNumber}</span>
    </footer>
  `;
}

function pageShell(
  content: string,
  pageNumber: number,
  extraClass = "",
): string {
  return `
    <section class="pdf-page ${extraClass}">
      ${content}
      ${pageFooter(pageNumber)}
    </section>
  `;
}

function logo(): string {
  return `<img src="${logoPath}" alt="${escapeHtml(meta.brand)}" class="h-20 w-auto object-contain" />`;
}

function icon(name: string, size = "size-6"): string {
  const svgPath = path.join(__dirname, "assets", `${name}.svg`);
  const svg = fs.readFileSync(svgPath, "utf8");
  // Inline le SVG : remplace la classe de taille et ajoute inline-block shrink-0
  // pour que stroke="currentColor" hérite de la couleur du texte parent
  return svg
    .replace(/class="[^"]*"/, `class="${size} inline-block shrink-0"`)
    .trim();
}

function coverPage(): string {
  const left = categories.slice(0, 4);
  const right = categories.slice(4);
  const row = (cat: {
    label: string;
    count: string;
    color: CategoryColor;
  }): string =>
    `<div class="flex items-center justify-between rounded-2xl border-2 ${colorMap[cat.color]} px-5 py-3 font-bold"><span>${escapeHtml(cat.label)}</span><span class="font-medium text-slate-700">${escapeHtml(cat.count)}</span></div>`;

  return pageShell(
    `
    <div class="flex justify-end">${logo()}</div>
    <div class="rounded-3xl bg-slate-50 p-8 mt-4">
      <div class="flex items-start justify-between gap-6">
        <div>
          <h1 class="mt-3 text-[44px] leading-[0.98] font-black tracking-tight text-navy">Financer votre<br/>transformation digitale</h1>
          <p class="mt-4 text-[20px] font-medium text-slate-500">${escapeHtml(meta.subtitle)}</p>
          <p class="mt-2 text-sm font-semibold text-slate-400">${escapeHtml(meta.territory)}</p>
        </div>
      </div>
    </div>

    <div class="mt-9 rounded-3xl border border-slate-300 p-6 text-[17px] leading-snug text-slate-800">
      Un guide opérationnel pour comprendre les grandes familles d'aides, identifier les dispositifs mobilisables et préparer votre parcours de financement avant d'engager vos dépenses.
    </div>

  `,
    1,
  );
}

function standardHeader(title: string): string {
  return `<header class="flex items-start justify-between"><h1 class="section-title max-w-[145mm]">${escapeHtml(title)}</h1>${logo()}</header>`;
}

function introPage(data: IntroPage, pageNum: number): string {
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
        (b: { heading: string; text: string }) =>
          `<div class="mt-6"><h2 class="h2-title">${escapeHtml(b.heading)}</h2><p class="mt-2 text-[15px] leading-6 text-slate-800">${escapeHtml(b.text)}</p></div>`,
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

function sommairePage(pageNum: number): string {
  const groups: Array<[string, string[]]> = [
    [
      "Comprendre le guide",
      [
        "Avant-propos|2",
        "1. Introduction|4",
        "2. Comprendre les types d'aides|5",
        "3. Étape 1 - Clarifier votre stratégie|6",
        "4. Étape 2 - Déployer et optimiser|7",
        "5. Aides transverses - Parcours complet|8",
      ],
    ],
    [
      "Fiches détaillées par type",
      fiches.map((f: Fiche, idx: number) => `${f.title}|${9 + idx}`),
    ],
  ];
  return pageShell(
    `
    <h1 class="section-title">Sommaire</h1>
    <p class="mt-3 text-slate-500">Un parcours de lecture en deux temps : comprendre, puis consulter les fiches détaillées.</p>
    <div class="mt-8 grid grid-cols-2 gap-9">
      ${groups
        .map(
          (
            [title, items]: [string, string[]],
            idx: number,
          ) => `<div class="${idx === 1 ? "col-span-1" : ""}">
        <h2 class="text-lg font-black">${escapeHtml(title)}</h2>
        <div class="mt-4 space-y-2 text-sm">
          ${items
            .map((item: string) => {
              const [label, page] = item.split("|");
              return `<div class="flex items-start gap-3"><span>•</span><span class="flex-1">${escapeHtml(label)}</span><span class="font-semibold">${page}</span></div>`;
            })
            .join("")}
        </div>
      </div>`,
        )
        .join("")}
    </div>
  `,
    pageNum,
  );
}

function aidTypesPage(pageNum: number): string {
  return pageShell(
    `
    ${standardHeader("2. Comprendre les types d'aides")}
    <p class="mt-8 text-[15px] leading-6 text-slate-800">Avant d'identifier les aides qui correspondent à votre projet, il est utile de distinguer ce que finance chaque catégorie. Toutes ne produisent pas le même effet : certaines réduisent directement le coût, d'autres améliorent la trésorerie ou sécurisent la réflexion en amont.</p>
    <table class="mt-8 w-full overflow-hidden rounded-2xl border border-slate-200 text-sm">
      <thead class="bg-navy text-white"><tr><th class="p-4 text-left">Type</th><th class="p-4 text-left">Ce que c’est concrètement</th><th class="p-4 text-left">Impact sur votre budget</th></tr></thead>
      <tbody>
        ${aidTypes.map((row, index) => `<tr class="${index % 2 ? "bg-slate-50" : "bg-white"} border-b border-slate-200"><td class="p-4 font-black">${escapeHtml(row.type)}</td><td class="p-4">${escapeHtml(row.what)}</td><td class="p-4">${escapeHtml(row.impact)}</td></tr>`).join("")}
      </tbody>
    </table>
  `,
    pageNum,
  );
}

function pathwayPage(data: PathwayPage, pageNum: number): string {
  return pageShell(
    `
    ${standardHeader(data.title)}
    <p class="mt-8 text-[15px] leading-6 text-slate-800">${escapeHtml(data.intro)}</p>
    <div class="mt-7 grid grid-cols-2 gap-8">
      <div>
        <h2 class="h2-title">Ce que finance cette étape</h2>
        <ul class="mt-3 space-y-2 text-sm text-slate-700">
          ${data.finances.map((item: string) => `<li class="flex gap-2"><span class="mt-1 h-2 w-2 rounded-full bg-brand-teal"></span><span>${escapeHtml(item)}</span></li>`).join("")}
        </ul>
      </div>
      <div class="rounded-2xl bg-slate-50 p-5">
        <h2 class="h2-title">Logique de parcours</h2>
        <p class="mt-3 text-sm leading-6 text-slate-700">Clarifier, vérifier l’éligibilité, déposer avant engagement, puis déployer avec une vision budgétaire maîtrisée.</p>
      </div>
    </div>
    <h2 class="mt-8 h2-title">Dispositifs mobilisables</h2>
    <div class="mt-4 grid grid-cols-2 gap-4">
      ${data.devices.map(([title, tag, text]: [string, string, string]) => `<article class="avoid-break rounded-2xl border border-slate-200 p-4"><h3 class="font-black leading-tight">${escapeHtml(title)}</h3><p class="mt-1 text-xs font-bold text-brand-teal">${escapeHtml(tag)}</p><p class="mt-2 text-xs leading-5 text-slate-700">${escapeHtml(text)}</p></article>`).join("")}
    </div>
  `,
    pageNum,
  );
}

/*
function fichePage(fiche: Fiche, pageNum: number): string {
  const className =
    typeColor[fiche.type] || "border-slate-300 text-slate-700 bg-slate-50";
  return pageShell(
    `
    <header class="grid grid-cols-[1fr_60mm] gap-8">
      <h1 class="text-[29px] leading-tight font-black tracking-tight text-navy">${escapeHtml(fiche.title)}</h1>
      <div class="space-y-3">
        <div class="rounded-2xl border-2 ${className} p-4"><p class="text-xs font-bold text-slate-500">Type</p><p class="mt-1 text-lg font-black">${escapeHtml(fiche.type)}</p></div>
        <div class="rounded-2xl border border-slate-200 p-4"><p class="text-xs font-bold text-slate-500">Statut</p><p class="mt-1 font-black">${escapeHtml(fiche.status)}</p></div>
      </div>
    </header>

    <main class="mt-8 grid grid-cols-[58mm_1fr] gap-8">
      <aside class="space-y-5 text-sm">
        <section><h2 class="font-black">◉ Éligibilité</h2><p class="mt-2 text-slate-700 leading-5">${escapeHtml(fiche.eligibility)}</p></section>
        <section><h2 class="font-black">◎ Cible</h2><p class="mt-2 text-slate-700 leading-5">${escapeHtml(fiche.target)}</p></section>
        <section><h2 class="font-black">↗ Source officielle</h2><p class="mt-2 break-words text-brand-blue leading-5">${escapeHtml(fiche.source)}</p></section>
      </aside>
      <section class="space-y-5">
        <div class="avoid-break rounded-2xl border border-slate-200 p-5">
          <h2 class="font-black">▣ Dépenses éligibles</h2>
          <p class="mt-3 text-sm leading-6 text-slate-700">${escapeHtml(fiche.expenses)}</p>
          <p class="mt-3 text-sm leading-6 text-slate-700"><strong>Couverture :</strong> ${escapeHtml(fiche.coverage)}</p>
        </div>
        <div class="avoid-break rounded-2xl border border-slate-200 p-5">
          <h2 class="font-black">☰ Processus</h2>
          <ol class="mt-3 list-decimal space-y-2 pl-5 text-sm leading-5 text-slate-700">${fiche.process.map((step: string) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
        </div>
        <div class="avoid-break rounded-2xl border-2 border-brand-yellow bg-yellow-50 p-5">
          <h2 class="font-black">✦ Conseil</h2>
          <p class="mt-3 text-sm leading-6 text-slate-800">${escapeHtml(fiche.advice)}</p>
        </div>
      </section>
    </main>
  `,
    pageNum,
  );
}
  */
function fichePage(fiche: Fiche, pageNum: number): string {
  const className =
    typeColor[fiche.type] || "border-slate-300 text-slate-700 bg-slate-50";
  return pageShell(
    `
    <header class="grid grid-cols-[1fr_60mm] gap-8">
      <div class="flex flex-col gap-8">
        <h1 class="text-3xl leading-tight font-black tracking-tight text-navy">${escapeHtml(fiche.title)}</h1>
        <hr class="border-2 ${className}  mb-3" />
      </div> 

      <div class="space-y-3">
        <div class="rounded-2xl border-2 ${className} p-4"><p class="text-xs font-bold text-slate-500">Type</p><p class="mt-1 text-lg font-black">${escapeHtml(fiche.type)}</p></div>
        <div class="rounded-2xl border border-slate-200 p-4"><p class="text-xs font-bold text-slate-500">Statut</p><p class="mt-1 font-black">${escapeHtml(fiche.status)}</p></div>
      </div>
    </header>

    <main class="mt-8 gap-8 font-medium">
      
      <aside class="">
        <div class="flex  gap-4 mb-4">
      
          <div class="flex-1 bg-white rounded-xl border-2 border-cyan-400 p-5 text-cyan-600 ">
            <div class="flex items-center gap-2 mb-3">
              ${icon("thumbUp", "size-5")}
              <h2 class="   font-bold text-lg leading-none">Éligibilité</h2>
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
            <p class="mt-3  leading-6 text-slate-700">${escapeHtml(fiche.expenses)}</p>
            <p class="mt-3 leading-6 text-slate-700"><strong>Couverture :</strong> ${escapeHtml(fiche.coverage)}</p>
          </div>
          <div class="avoid-break rounded-xl border-2 border-purple-500 p-5 text-purple-600">
            <div class="flex items-center gap-2 mb-3">
              ${icon("gear", "size-5")}
              <h2 class="font-bold text-lg text-purple-600"> Processus</h2>
            </div>
            <ol class="mt-3 list-decimal space-y-2 pl-5  leading-5 text-slate-700">${fiche.process.map((step: string) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
          </div>
          <div class="avoid-break rounded-2xl border-2 border-brand-yellow bg-yellow-50 p-5 ">
            <div class="flex items-center gap-2 mb-3">
              ${icon("exclamation", "size-5")}
              <h2 class="font-black"> Conseil</h2>
            </div>
            <p class="mt-3 leading-6 text-slate-800">${escapeHtml(fiche.advice)}</p>
          </div>
        </section>

      </aside>
      
    </main>
  `,
    pageNum,
  );
}

export function renderDocument(): string {
  let page = 1;
  const pages: string[] = [];
  pages.push(coverPage());
  page++;
  pages.push(introPage(introPages[0], page++));
  pages.push(sommairePage(page++));
  pages.push(introPage(introPages[1], page++));
  pages.push(aidTypesPage(page++));
  //pathwayPages.forEach((p) => pages.push(pathwayPage(p, page++)));
  fiches.forEach((f) => pages.push(fichePage(f, page++)));

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(meta.title)}</title>
  <link rel="stylesheet" href="./tailwind.css" />
</head>
<body>
  ${pages.join("\n")}
</body>
</html>`;
}
