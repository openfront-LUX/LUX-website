// src/data/mockMember.ts — Placeholder data for the Member Area tab views.
//
// All values are realistic fictional placeholders for layout evaluation
// (fictional 2026 LUX FFA season). No empty states inside tabs.

/** Compact banner shown at the very top of /member */
export const TOP_VERIFICATION_BANNER =
  "Member Area — Preview Mode (Discord Verification Gate Coming Soon)";

/* ------------------------------------------------------------------ */
/* Member Analytics                                                    */
/* ------------------------------------------------------------------ */

export interface StatCard {
  label: string;
  value: string;
  delta?: string;
  deltaDirection?: "up" | "down";
  hint: string;
}

/** Summary stat cards: Win Rate, Avg Match Duration, Current Streak, Clan Rank Delta */
export const ANALYTICS_STAT_CARDS: StatCard[] = [
  {
    label: "Win Rate",
    value: "72.4%",
    delta: "+4.2 pts",
    deltaDirection: "up",
    hint: "Public FFA · last 30 matches",
  },
  {
    label: "Avg Match Duration",
    value: "18m 42s",
    delta: "−1m 18s",
    deltaDirection: "down",
    hint: "Across all decided matches",
  },
  {
    label: "Current Streak",
    value: "12 wins",
    delta: "+3",
    deltaDirection: "up",
    hint: "Longest active streak in LUX",
  },
  {
    label: "Clan Rank Delta",
    value: "+3",
    delta: "+1 vs last week",
    deltaDirection: "up",
    hint: "Movement vs previous week",
  },
];

export interface TrendDay {
  day: string; // "04 Dec"
  winRate: number; // wins / matches * 100, one decimal
  matches: number;
  wins: number;
}

/** 14-day performance trend, ending 17 Dec 2026 */
export const PERFORMANCE_TREND_14D: TrendDay[] = [
  { day: "04 Dec", winRate: 66.7, matches: 3, wins: 2 },
  { day: "05 Dec", winRate: 50.0, matches: 4, wins: 2 },
  { day: "06 Dec", winRate: 75.0, matches: 4, wins: 3 },
  { day: "07 Dec", winRate: 66.7, matches: 3, wins: 2 },
  { day: "08 Dec", winRate: 60.0, matches: 5, wins: 3 },
  { day: "09 Dec", winRate: 75.0, matches: 4, wins: 3 },
  { day: "10 Dec", winRate: 66.7, matches: 3, wins: 2 },
  { day: "11 Dec", winRate: 80.0, matches: 5, wins: 4 },
  { day: "12 Dec", winRate: 50.0, matches: 4, wins: 2 },
  { day: "13 Dec", winRate: 75.0, matches: 4, wins: 3 },
  { day: "14 Dec", winRate: 66.7, matches: 3, wins: 2 },
  { day: "15 Dec", winRate: 80.0, matches: 5, wins: 4 },
  { day: "16 Dec", winRate: 75.0, matches: 4, wins: 3 },
  { day: "17 Dec", winRate: 75.0, matches: 4, wins: 3 },
];

export interface RecentMatchRow {
  matchId: string;
  date: string; // ISO
  opponent: string;
  result: "win" | "loss";
  duration: string;
  map: string;
}

/** Recent matches log — 6 rows */
export const RECENT_MATCHES: RecentMatchRow[] = [
  { matchId: "LUX-2026-1142", date: "2026-12-17", opponent: "Ironbound", result: "win", duration: "19m 12s", map: "Ashen Divide" },
  { matchId: "LUX-2026-1139", date: "2026-12-17", opponent: "Reckless", result: "loss", duration: "22m 03s", map: "Ironridge" },
  { matchId: "LUX-2026-1135", date: "2026-12-16", opponent: "Slayer Squad", result: "win", duration: "17m 44s", map: "Verdant Basin" },
  { matchId: "LUX-2026-1131", date: "2026-12-16", opponent: "Vanguard Five", result: "win", duration: "18m 55s", map: "Ironridge" },
  { matchId: "LUX-2026-1127", date: "2026-12-15", opponent: "Neon Seekers", result: "loss", duration: "21m 18s", map: "Cinder Ridge" },
  { matchId: "LUX-2026-1123", date: "2026-12-15", opponent: "Shatterhand", result: "win", duration: "16m 37s", map: "Frostwatch" },
];

/* ------------------------------------------------------------------ */
/* Your LUX Profile                                                    */
/* ------------------------------------------------------------------ */

export interface MemberProfile {
  name: string;
  rank: string;
  joined: string; // human readable
  discordId: string;
  openfrontId: string;
  favoriteModes: string[];
  elo: number;
  matchesPlayed: number;
}

/** Sample member profile card */
export const MEMBER_PROFILE: MemberProfile = {
  name: "FaxMachine747",
  rank: "Vanguard Officer",
  joined: "1 March 2024",
  discordId: "faxmachine747#0001",
  openfrontId: "OF-8842-747",
  favoriteModes: ["Any% Solo", "Team Blitz", "1v1", "2v2"],
  elo: 1842,
  matchesPlayed: 236,
};

export interface MilestoneBadge {
  title: string;
  description: string;
  earned: string; // human readable date
}

/** 4 personal milestone badges */
export const PERSONAL_MILESTONES: MilestoneBadge[] = [
  { title: "First Blood", description: "Won a first public FFA match with LUX.", earned: "2 March 2024" },
  { title: "Century Club", description: "Reached 100 decided matches on the tracker.", earned: "14 January 2025" },
  { title: "Weekend Warrior", description: "Won 5 ranked matches in a single weekend.", earned: "21 June 2025" },
  { title: "Rank Vanguard", description: "Promoted to Vanguard Officer after the autumn ladder.", earned: "3 November 2025" },
];

export interface SubmissionRow {
  id: string;
  category: string;
  map: string;
  date: string; // ISO
  status: "approved" | "pending-review";
  time: string; // mm ss
  reviewer?: string;
}

/** Personal speedrun / match submission status table — 5 rows (Approved / Pending Review) */
export const PERSONAL_SUBMISSIONS: SubmissionRow[] = [
  { id: "SP-2026-1101", category: "Match", map: "Verdant Basin", date: "2026-12-03", status: "approved", time: "17m 44s", reviewer: "LUX-Staff-B" },
  { id: "SP-2026-1105", category: "Speedrun", map: "Ironridge", date: "2026-12-02", status: "pending-review", time: "9m 33s", reviewer: undefined },
  { id: "SP-2026-1110", category: "Speedrun", map: "Ashen Divide", date: "2026-12-04", status: "pending-review", time: "13m 02s", reviewer: undefined },
  { id: "SP-2026-1122", category: "Match", map: "Cinder Ridge", date: "2026-12-05", status: "approved", time: "20m 15s", reviewer: "LUX-Staff-C" },
  { id: "SP-2026-1142", category: "Speedrun", map: "Frostwatch", date: "2026-12-01", status: "approved", time: "18m 44s", reviewer: "LUX-Staff-A" },
];

export interface ClanWinTotals {
  weekly: { wins: number; decided: number; rate: number };
  monthly: { wins: number; decided: number; rate: number };
  allTime: { wins: number; decided: number; rate: number };
}

/** Internal clan performance summary */
export const CLAN_WIN_TOTALS: ClanWinTotals = {
  weekly: { wins: 14, decided: 28, rate: 50.0 },
  monthly: { wins: 52, decided: 88, rate: 59.1 },
  allTime: { wins: 1284, decided: 1944, rate: 66.0 },
};

export interface ModeWinRate {
  mode: string;
  matches: number;
  wins: number;
  rate: number;
}

/** Mode-by-mode win-rate breakdown table */
export const MODE_WIN_RATES: ModeWinRate[] = [
  { mode: "Public FFA", matches: 210, wins: 148, rate: 70.5 },
  { mode: "Ranked FFA", matches: 98, wins: 66, rate: 67.3 },
  { mode: "1v1", matches: 54, wins: 30, rate: 55.6 },
  { mode: "2v2", matches: 42, wins: 27, rate: 64.3 },
];

export interface RosterHighlight {
  name: string;
  rank: string;
  role: string;
  wins: number;
  winRate: number;
}

/** 4 active roster highlights */
export const ACTIVE_ROSTER: RosterHighlight[] = [
  { name: "Ironclad", rank: "Warlord Captain", role: "Shotcaller", wins: 234, winRate: 78.2 },
  { name: "Nova Storm", rank: "Elite Lieutenant", role: "Fragger", wins: 189, winRate: 71.4 },
  { name: "Silent Byte", rank: "Vanguard Officer", role: "Support", wins: 156, winRate: 66.7 },
  { name: "Pulse Drive", rank: "Sergeant First Class", role: "Anchor", wins: 112, winRate: 62.5 },
];

export interface StrategyCard {
  id: string;
  tag: "Members Only";
  title: string;
  category: string;
  summary: string;
  updated: string;
  author: string;
}

/** 3 internal strategy / tactics cards tagged Members Only */
export const STRATEGY_CARDS: StrategyCard[] = [
  {
    id: "strat-01",
    tag: "Members Only",
    title: "Ashen Divide Early Choke Control",
    category: "Map Opening · FFA",
    summary:
      "Secure the central ridgeline before 03:30 to deny third-party flanks. Rotate two border tiles east once trade income clears 450/min.",
    updated: "15 Dec 2026",
    author: "Ironclad",
  },
  {
    id: "strat-02",
    tag: "Members Only",
    title: "Late-Game Blitz Timing Window",
    category: "Tempo · Team Blitz",
    summary:
      "Stagger allied pushes by 12 seconds on Verdant Basin so defensive reserves split before the main breach lands on the capital node.",
    updated: "12 Dec 2026",
    author: "Nova Storm",
  },
  {
    id: "strat-03",
    tag: "Members Only",
    title: "Border Conservation Under Pressure",
    category: "Defense · Ranked FFA",
    summary:
      "When pinched on two fronts, hold non-contested sea lanes and wait for the outer rival to over-commit before trading the southern pocket.",
    updated: "09 Dec 2026",
    author: "Silent Byte",
  },
];

export interface SpeedrunRow {
  rank: number;
  player: string;
  category: string;
  mapMode: string;
  time: string; // right-aligned mm ss
  date: string; // ISO
  proofLink: string;
}

/** Full 8-row speedrun leaderboard table */
export const SPEEDRUN_LEADERBOARD: SpeedrunRow[] = [
  { rank: 1, player: "Ironclad", category: "Any% Solo", mapMode: "Frostwatch", time: "11m 38s", date: "2026-10-14", proofLink: "#replays/frostwatch-ironclad" },
  { rank: 2, player: "Nova Storm", category: "Any% Solo", mapMode: "Ironridge", time: "11m 52s", date: "2026-10-22", proofLink: "#replays/ironridge-novastorm" },
  { rank: 3, player: "Silent Byte", category: "Any% Solo", mapMode: "Ashen Divide", time: "12m 04s", date: "2026-10-30", proofLink: "#replays/ashendivide-silentbyte" },
  { rank: 4, player: "Pulse Drive", category: "Team Blitz", mapMode: "Verdant Basin", time: "8m 47s", date: "2026-11-03", proofLink: "#replays/verdantbasin-pulsedrive" },
  { rank: 5, player: "Ironclad", category: "Team Blitz", mapMode: "Cinder Ridge", time: "9m 11s", date: "2026-11-10", proofLink: "#replays/cinderridge-ironclad" },
  { rank: 6, player: "Nova Storm", category: "1v1", mapMode: "Ironridge", time: "6m 22s", date: "2026-11-15", proofLink: "#replays/ironridge-novastorm-1v1" },
  { rank: 7, player: "Silent Byte", category: "1v1", mapMode: "Frostwatch", time: "6m 39s", date: "2026-11-20", proofLink: "#replays/frostwatch-silentbyte-1v1" },
  { rank: 8, player: "Pulse Drive", category: "Any% Solo", mapMode: "Frostwatch", time: "12m 17s", date: "2026-11-28", proofLink: "#replays/frostwatch-pulsedrive" },
];

export interface Plaque {
  title: string;
  earnedDate: string;
  rosterNames: string[];
  statCallout: string;
}

/** 4 featured legendary clan plaques */
export const HALL_OF_FAME: Plaque[] = [
  {
    title: "Founding Victory",
    earnedDate: "12 January 2024",
    rosterNames: ["Ironclad", "Nova Storm", "Silent Byte", "Pulse Drive"],
    statCallout: "First public FFA tournament win — 16–4 series vs Ironbound.",
  },
  {
    title: "Fastest Tournament Sweep",
    earnedDate: "3 May 2024",
    rosterNames: ["Ironclad", "Nova Storm"],
    statCallout: "Swept the Spring Open bracket 4–0 in 47 minutes total.",
  },
  {
    title: "Undefeated Monthly Run",
    earnedDate: "30 September 2024",
    rosterNames: ["Full roster (8 members)"],
    statCallout: "Went 22–0 across Ranked FFA in September.",
  },
  {
    title: "Top Season MVP",
    earnedDate: "14 December 2024",
    rosterNames: ["Ironclad"],
    statCallout: "Season 3 MVP — 41 wins at a 78.8% win rate.",
  },
];
