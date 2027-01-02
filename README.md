# [LUX] — Official Clan Website

Official web platform for the **[LUX]** OpenFront clan, built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Prisma.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to preview locally.

## Verification

```bash
npm run typecheck
npm run build
```

## Routes

- `/` — Hero emblem, Latest Games feed (filterable by mode & map), Clan Summary, and Recruitment band
- `/overview` — Clan totals, live Discord widget, upcoming Game Nights, highlights, and Useful Links directory
- `/rankings` — Searchable & sortable Roster Member Stats leaderboard (All-Time / Monthly / Weekly)
- `/records` — Hall of Records (Speedrun leaderboard + Clan Records grid)
- `/events` — Next event countdown, Upcoming Clan Wars, Tournament Bracket, and Past Results
- `/clan` — Pinned announcements, category-filtered Clan News, Promotion Log, and Member Spotlight
- `/join` — Interactive requirements self-check and 3-step Discord application guide
- `/about` — Clan overview and rules
- `/member` — Member Area workspace (Analytics, Profile, Stats, Speedruns, Hall of Fame, and Quests)

## Backend & API Integration

See [`BACKEND_HANDOFF.md`](./BACKEND_HANDOFF.md) for the complete `src/lib/data.ts` contract map, `[LUX]` tag filter rules, and Discord OAuth integration hooks.
