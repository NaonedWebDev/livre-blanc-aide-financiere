import type { ClientPage } from "../../types.ts";
import { escapeHtml, pageShell, standardHeader } from "../utils.ts";

export function SchemaPage(pageNum: number): string {
  const logoPath = "./assets/schema.png";
  const blocks = `<img src="${logoPath}" alt="Parcours d'un projet numérique finançable" class="w-auto object-contain" />`;
  const paragraph1 = `
<p  class="mt-5 text-[15.5px] leading-6 text-slate-800">Un projet numérique ne se finance pas au hasard. Il suit un ordre logique : d'abord comprendre et cadrer le besoin, ensuite déposer les dossiers d'aides, puis déployer la solution. Respecter cette séquence, c'est la condition pour mobiliser les bons dispositifs au bon moment et éviter de passer à côté d'une aide simplement parce qu'on a signé un devis trop tôt.</p>`;
  const paragraph2 = `
<p  class="mt-5 text-[15.5px] leading-6 text-slate-800">Les fiches qui suivent détaillent chaque aide disponible à chaque étape. Pour chacune, vous trouverez les conditions d'éligibilité, les dépenses couvertes, les montants possibles et les démarches à suivre. L'objectif est simple : que vous arriviez à votre premier rendez-vous avec un financeur ou un prestataire avec une vision claire de ce que vous pouvez mobiliser et dans quel ordre.</p>`;
  const content = pageShell(
    `${standardHeader("Parcours d'un projet numérique finançable")}<main class="mt-8">${paragraph1}${blocks}${paragraph2}</main>`,
    pageNum++,
  );
  return content;
}
