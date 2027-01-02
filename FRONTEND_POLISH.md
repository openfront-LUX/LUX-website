# LUX Website — Frontend Polish & QA Checklist

Use this checklist to review every route on desktop and mobile before backend API wiring.

## Route-by-Route File Map & Review Items
- **Home (`/`)** — `src/app/page.tsx`, `src/components/home/`
  - Verify hero crest glow/bobbing, `GameFilters` mode pills + `Filters ▼` drawer, and `ClanSidebar` spacing on mobile & desktop.
- **Clan Overview (`/overview`)** — `src/app/overview/page.tsx`, `src/app/globals.css` (`.lux-overview-grid`)
  - Verify middle column spacing beneath the `[LUX]` tag banner, live Discord widget (`1511745650717622403`), and all 9 Useful Links.
- **Roster Rankings (`/rankings`)** — `src/components/rankings/`
  - Verify the 7-column single-line layout (`#`, `Player`, `Wins`, `Win Rate (100g)`, `OFstats Rating`, `Games (30d)`, `Last Game`), `Filters ▼` drawer, and `Load more` pagination.
- **Hall of Records (`/records`)** — `src/app/records/page.tsx`, `src/components/records/`
  - Check Speedruns table and Clan Records cards across mobile and desktop widths.
- **Events & Clan Wars (`/events`)** — `src/app/events/page.tsx`, `src/components/events/`
  - Check Next Event banner, Clan Wars schedule, Tournament Bracket overflow, and Past Results table.
- **Clan News (`/clan`)** — `src/app/clan/page.tsx`, `src/components/clan/`
  - Check category filter tabs, pinned announcements, Promotion Log, and Member Spotlight.
- **Join LUX (`/join`) & About (`/about`)** — `src/app/join/page.tsx`, `src/app/about/page.tsx`
  - Review recruitment checklist wording, copy, and Discord invite CTA.
- **Member Area (`/member`)** — `src/app/member/page.tsx`, `src/components/member/`
  - Check all 6 tabs (`Analytics`, `Profile`, `Stats`, `Speedruns`, `Hall of Fame`, `Quests`).

## Before Pushing Polish Changes
```bash
npm run typecheck && npm run build
```
