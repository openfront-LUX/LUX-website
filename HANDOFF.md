# LUX Website — AI & Contributor Handoff

## 1. Current Stack & Setup
- **Framework:** Next.js (App Router) + React + TypeScript + Tailwind CSS v4
- **Key Config Files:** `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`
- **Verification Scripts:** Run `npm run typecheck` and `npm run build` before committing.

## 2. Design Tokens & Styling (`src/styles/` & `src/app/`)
- **`src/styles/tokens.css`:** Defines the Obsidian (`#0B0A08`), Surface (`#141310`), Selected (`#42361C`), Separator (`#332F26`), Ivory (`#F2EDE0`), Secondary (`#B4AD9E`), Gold (`#DBB664`), Pale Gold (`#F3DC9A`), Positive (`#87C79D`), Negative (`#E7988B`), and focus (`#FFF3D2`) palette, `0–4px` border radiuses, `.lux-shell` (`1240px` max width), and crest/wordmark crops.
- **`src/app/globals.css`:** Imports Tailwind CSS v4 and `tokens.css` with `@theme inline` utility mappings.
- **Fonts & Assets:** Local `Inter` (tabular numerals) and `Marcellus` fonts in `src/styles/fonts/`; LUX crest/wordmark sprite at `public/images/lux.png`.

## 3. Implemented Components & Pages
- `src/components/layout/LuxBrand.tsx` — LUX crest and wordmark.
- `src/components/layout/SiteHeader.tsx` & `HeaderDialogs.tsx` — Responsive header (`72px` desktop / `64px` mobile), primary nav links, `/` Find Player modal trigger, and mobile drawer.
- `src/components/layout/Footer.tsx` — Responsive footer inside `.lux-shell`.
- `src/app/layout.tsx` — Root shell with skip link, `SiteHeader`, `<main id="content">`, and `Footer`.
- `src/app/page.tsx` — Minimal shell placeholder (Homepage content not built yet).
- `src/app/about/page.tsx` — `/about` placeholder page (`About LUX — Coming Soon`).

## 4. Unimplemented Routes (Next Up)
- `/overview`, `/rankings`, `/records`, `/events`, `/clan`, `/join`, and full Homepage sections (`src/app/page.tsx`).

## 5. Rules for AI Agents Building Next
1. **Reuse existing tokens:** Always use variables from `src/styles/tokens.css` and `@theme inline`—do not invent new colors, shadows, or rounded corners beyond `4px`.
2. **Keep root folders untouched:** Leave `database/`, `prisma/`, `planning/`, and `wireframe/` intact unless explicitly asked to wire up backend/DB features.
3. **No machine paths:** Never hardcode absolute local filesystem paths anywhere in code or docs.
4. **Verify before finishing:** Always run `npm run typecheck` and `npm run build`.
