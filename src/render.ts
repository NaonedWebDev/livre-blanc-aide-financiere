import { clientPage, fiches, introPages, meta, offersPage } from "./data.ts";
import { coverPage } from "./render/pages/cover.ts";
import { introPage, offerIntroPage } from "./render/pages/intro.ts";
import { sommairePage } from "./render/pages/sommaire.ts";
import { aidTypesPage } from "./render/pages/aidTypes.ts";
import { fichePage } from "./render/pages/fiche.ts";
import { escapeHtml } from "./render/utils.ts";
import { ficheOffre } from "./render/pages/offer.ts";
import { introOffre } from "./render/pages/introOffre.ts";
import { licencePage } from "./render/pages/licence.ts";
import { glossairePage } from "./render/pages/glossaire.ts";
import { casClientPage } from "./render/pages/casClient.ts";
import { SchemaPage } from "./render/pages/schema.ts";
import { couverturePage } from "./render/pages/couverture.ts";
import { couvertureSectionPage } from "./render/pages/sections.ts";
import { ficheResumePage } from "./render/pages/ficheResume.ts";

export function renderDocument(): string {
  let page = 1;
  let partie = 1;
  const pages: string[] = [];
  pages.push(couverturePage());
  page++;
  pages.push(coverPage(page++));
  pages.push(sommairePage(page++));

  pages.push(
    couvertureSectionPage(
      partie++,
      "AVANT DE PLONGER",
      "Tout ce qu'il faut savoir avant de lire les fiches.",
    ),
  );

  pages.push(introPage(introPages[0], page++));
  pages.push(introPage(introPages[1], page++));
  pages.push(aidTypesPage(page++));
  pages.push(SchemaPage(page++));
  pages.push(casClientPage(clientPage, page++));
  pages.push(glossairePage(page++));

  fiches.forEach((f) => {
    pages.push(couvertureSectionPage(partie++, f.title, f.subtitle));
    f.fiches.forEach((f) => pages.push(fichePage(f, page++)));
  });

  pages.push(
    couvertureSectionPage(
      partie++,
      "PAR OÙ COMMENCER",
      "Comment transformer ce guide en dossier concret et en projet financé.",
    ),
  );

  pages.push(ficheResumePage(page++));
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
