# LUX Website — Backend & API Integration Handoff

## Architecture Overview
- **Frontend Status:** 100% complete (`/`, `/overview`, `/rankings`, `/records`, `/events`, `/clan`, `/join`, `/about`, `/member`, `/not-found`, `/sitemap.xml`, `/robots.txt`).
- **Single Data Boundary:** Every page and API route imports typed async functions exclusively from `src/lib/data.ts`, conforming to the interfaces in `src/lib/types.ts` and returning `ApiResponse<T>` (`{ data, lastUpdated, isStale, source }`).
- **Mock Isolation:** `src/lib/mockData.ts` is imported ONLY by `src/lib/data.ts`. Replace the mock returns inside `src/lib/data.ts` with live API/DB queries without changing UI component signatures.

## Functions in `src/lib/data.ts`
- `getAvailableMaps()`
- `getModeOptions()`
- `getGames()`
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
- `getRoster()`
- `getSpeedruns()`
- `getEvents()`
- `getNews()`
- `getPlayerProfile()`
- `luxData()`

## Data Sources & Auth Plan
1. **Discord OAuth & Role Verification (Guild `1511745650717622403`):**
   - `getDiscordWidget()` is already wired live to Discord guild `1511745650717622403` (live online count + public voice channel member names).
   - Add Discord OAuth to verify `[LUX]` membership and assign site roles (`member`, `staff`, `admin`).
   - Gate `/member` behind verified membership, pass the real member ID into `getQuests(memberId)`, and enable `Like`, `Comment`, and `Save game` in `src/components/shared/GameRowActions.tsx`.
2. **OpenFront API + OpenFront Token Verification + OFstats:**
   - Link each member's OpenFront player ID via OpenFront's native token verification (`isRegistered` in `/rankings`).
   - Pull live `[LUX]`-tagged match totals, roster stats (`All-Time`, `Monthly`, `Weekly`), player drawer profiles, highlights, and clan records from OpenFront + OFstats (`ofstats.io` for verified speedruns).
3. **PostgreSQL / Prisma Storage (`prisma/schema.prisma`):**
   - Verified member profiles (Discord ID, OpenFront ID, `member | staff | admin` role, `xp`, `level`, `badges`).
   - Daily & weekly quests + per-member quest progress & XP rewards.
   - Persistent match `likes`, `comments`, and `savedGames`.
   - Staff-managed Clan News posts, Promotion logs, Events/RSVPs, Tournament brackets, Recruitment status, and Speedrun/Record approval queue.
