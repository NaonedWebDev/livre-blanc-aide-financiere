import {
  clientPage,
  fiches,
  fichesByType,
  introPages,
  meta,
  offersPage,
  pathwayPages,
} from "./data.ts";
import { coverPage } from "./render/pages/cover.ts";
import { introPage, offerIntroPage } from "./render/pages/intro.ts";
import { sommairePage } from "./render/pages/sommaire.ts";
import { aidTypesPage } from "./render/pages/aidTypes.ts";
import { pathwayPage } from "./render/pages/pathway.ts";
import { fichePage, ficheTypePage } from "./render/pages/fiche.ts";
import { escapeHtml } from "./render/utils.ts";
import { ficheOffre } from "./render/pages/offer.ts";
import { introOffre } from "./render/pages/introOffre.ts";
import { licencePage } from "./render/pages/licence.ts";
import { glossairePage } from "./render/pages/glossaire.ts";
import { casClientPage } from "./render/pages/casClient.ts";
import { SchemaPage } from "./render/pages/schema.ts";
import { couverturePage } from "./render/pages/couverture.ts";

export function renderDocument(): string {
  let page = 1;
  const pages: string[] = [];
  pages.push(couverturePage());
  page++;
  pages.push(coverPage(page++));
  pages.push(sommairePage(page++));
  pages.push(glossairePage(page++));
  pages.push(introPage(introPages[0], page++));
  pages.push(introPage(introPages[1], page++));
  pages.push(aidTypesPage(page++));
  pages.push(SchemaPage(page++));
  pages.push(casClientPage(clientPage, page++));
  fichesByType.forEach((f) => {
    pages.push(ficheTypePage(f, page++));
    f.fiches.forEach((f) => pages.push(fichePage(f, page++)));
  });
  pages.push(introOffre(introPages[2], page++));
  page++; // car deux page dans le bloc précedent
  pages.push(offerIntroPage(introPages[3], page++));
  offersPage.forEach((o) => pages.push(ficheOffre(o, page++)));
  pages.push(licencePage(page++));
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
