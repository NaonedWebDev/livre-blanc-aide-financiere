# Livre blanc PDF — TypeScript + Tailwind + Puppeteer

Ce projet génère un livre blanc PDF A4 à partir de données TypeScript.
Il reprend la structure du PDF source : couverture, avant-propos, sommaire, pages de parcours, tableau des types d'aides et fiches détaillées.

## Installation

```bash
npm install
```

## Générer le PDF

```bash
npm run build
```

Le PDF est créé ici :

```txt
dist/livre-blanc.pdf
```

## Générer uniquement le HTML

```bash
npm run html
```

Le HTML est créé ici :

```txt
dist/livre-blanc.html
```

## Vérifier les types

```bash
npm run typecheck
```

## Structure

```txt
src/
  data.ts              # Contenu éditorial typé
  types.ts             # Types TypeScript du livre blanc
  render.ts            # Templates HTML
  styles/input.css     # Tailwind + règles print
  assets/logo-naoned-web.svg
scripts/
  generate-html.ts     # Génère dist/livre-blanc.html
  generate-pdf.ts      # Génère dist/livre-blanc.pdf avec Puppeteer
```

## Modifier le contenu

Le contenu se modifie principalement dans `src/data.ts`.
Les types disponibles dans `src/types.ts` permettent de sécuriser les champs : type d'aide, statut, fiche, parcours, catégories, etc.

## Modifier le design

Le rendu se modifie dans :

- `src/render.ts` pour la structure HTML ;
- `src/styles/input.css` pour Tailwind et les règles spécifiques à l'impression PDF.

## Remplacer le logo

Remplace simplement :

```txt
src/assets/logo-naoned-web.svg
```

par ton logo, en gardant le même nom de fichier ou en adaptant le chemin dans `src/render.ts`.
