# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build       # compile Tailwind CSS then generate PDF via Puppeteer → dist/livre-blanc.pdf
npm run html        # compile Tailwind CSS then write HTML only → dist/livre-blanc.html
npm run css         # compile Tailwind CSS only → dist/tailwind.css
npm run typecheck   # tsc --noEmit (no test suite exists)
```

Scripts are run with `tsx` (no compile step needed). There is no linter configured.

## Architecture

The pipeline has two stages:

1. **CSS**: `tailwindcss` scans `src/**` and `scripts/**` and outputs `dist/tailwind.css`.
2. **HTML / PDF**: `scripts/generate-html.ts` or `scripts/generate-pdf.ts` call `renderDocument()` from `src/render.ts`, write `dist/livre-blanc.html`, copy `src/assets/` → `dist/assets/`, and (for PDF) launch headless Puppeteer pointed at the local HTML file.

### Source layout

| File | Role |
|---|---|
| `src/types.ts` | All TypeScript types: `AidType`, `AidStatus`, `CategoryColor`, `Fiche`, `PathwayPage`, etc. |
| `src/data.ts` | All editorial content typed against those interfaces (edit here to change document content). |
| `src/render.ts` | Pure string-template functions producing HTML. `renderDocument()` is the single entry point. |
| `src/styles/input.css` | Tailwind directives + print/PDF-specific rules (`.pdf-page`, `.avoid-break`, `@media print`). |
| `tailwind.config.cjs` | Custom color palette (`navy`, `brand.*`), font family (Inter/Arial). |

### Key design constraints

- Every rendered page is a `<section class="pdf-page">` — 210 mm × 297 mm, styled for both screen preview and `@media print`.
- Page numbers are manual: `renderDocument()` increments a counter and passes it to each page function.
- `escapeHtml()` in `render.ts` must wrap every data value interpolated into HTML strings.
- The old `fichePage` layout is preserved as a commented-out block above the current implementation.
- `pathwayPages` rendering is currently commented out in `renderDocument()`; `sommairePage` still references hard-coded page numbers.
- Assets (`logo-naoned-web.svg`, `gear.svg`) are referenced as relative paths (`./assets/…`) from the HTML file's location in `dist/`.
