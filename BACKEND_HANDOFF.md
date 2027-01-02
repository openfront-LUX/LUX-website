# LUX Website — Backend & API Integration Handoff

## Architecture Overview
- **Frontend Status:** 100% complete (`/`, `/overview`, `/rankings`, `/records`, `/events`, `/clan`, `/join`, `/about`, `/member`, `/not-found`).
- **Single Data Boundary:** Every page and API route imports typed async functions exclusively from `src/lib/data.ts`, conforming to the interfaces in `src/lib/types.ts` and returning `ApiResponse<T>` (`{ data, lastUpdated, isStale, source }`).
- **Mock Isolation:** `src/lib/mockData.ts` is imported ONLY by `src/lib/data.ts`. Replace the mock returns inside `src/lib/data.ts` with live OpenFront API calls and PostgreSQL/Prisma queries without changing UI component signatures.

## Functions to Wire in `src/lib/data.ts`
- `getClanTotals()`
- `getDiscordWidget()`
- `getHighlights()`
- `getLinks()`
- `getRecruitment()`
- `getClanRecords()`
- `getTournament()`
- `getEventResults()`
- `getPromotions()`
- `getClanSummaryStats()`
- `getJoinInfo()`
- `getQuests()`

## Existing Next.js API Route Handlers (`src/app/api/`)
- `GET /api/games` — Paginated & filtered match feed (`mode`, `map`, `limit`, `cursor`)
- `GET /api/players/[id]` — Player Quick-View Drawer profile payload (`PlayerProfile`)
- `GET /api/news` — Paginated & category-filtered clan news feed

## Key Domain Rules & Hooks
1. **[LUX] Clan Tag Filter:** Only matches played with the `[LUX]` tag count toward clan totals, highlights, rankings, and records.
2. **Discord OAuth & Member Gate:**
   - `/member` currently runs in Preview Mode (`getQuests("preview-member")`). Wire Discord OAuth + role verification to pass the authenticated member ID and gate `/member`.
   - `src/components/shared/GameRowActions.tsx` renders disabled `Like`, `Comment`, and `Save game` buttons labeled `"Member sign-in required"`—enable these once session auth is active.
3. **Database Schema:** Prisma schema and initial migration live in `prisma/schema.prisma` and `prisma/migrations/`.
4. **Deployment:** Configured for Cloudflare OpenNext (`wrangler.jsonc`).
