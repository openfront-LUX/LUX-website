// Fictional mock dataset for local development.
// IMPORTANT: Only src/lib/data.ts may import this module.

import type {
  ClanEvent,
  ClanRecord,
  ClanTotals,
  DiscordWidget,
  EventResult,
  ExternalLink,
  GameSummary,
  Highlight,
  JoinInfo,
  NewsPost,
  PlayerRef,
  Promotion,
  Quest,
  Recruitment,
  RosterRow,
  SpeedrunRecord,
  Tournament,
} from "./types";

export const MOCK_LAST_UPDATED = "2027-01-01T14:20:00Z";

export const PLAYERS: PlayerRef[] = [
  { id: "p-kestrel", name: "Kestrel_09", region: "EU" },
  { id: "p-ashford", name: "AshfordRook", region: "America" },
  { id: "p-tamaris", name: "TamarisVane", region: "EU" },
  { id: "p-solstice", name: "SolsticeDrift", region: "Asia" },
  { id: "p-halcyon", name: "HalcyonPike", region: "Oceania" },
  { id: "p-cinder", name: "CinderWarden", region: "America" },
  { id: "p-brentwood", name: "BrentwoodFox", region: "EU" },
  { id: "p-miramar", name: "MiramarKite", region: "Africa" },
  { id: "p-sable", name: "SableHorizon", region: "Asia" },
  { id: "p-corvus", name: "CorvusHex", region: "EU" },
];

export const byId = (id: string): PlayerRef => {
  const found = PLAYERS.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown mock player: ${id}`);
  return found;
};

export const CLAN_TOTALS: ClanTotals = {
  members: 84,
  clanElo: 1864,
  clanRank: 4,
  wins1v1: 612,
  wins2v2: 438,
  winsTeam: 924,
  winsFfa: 1146,
  winsAll: 3120,
  caps: 14820,
  plutonium: 3890,
};

export const DISCORD_WIDGET: DiscordWidget = {
  onlineCount: 47,
  channels: [
    { id: "ch-realm", name: "PUBLIC REALM", kind: "text", connected: 29 },
    { id: "ch-vc-create", name: "VC CREATION", kind: "voice", connected: 3 },
    { id: "ch-vc-public", name: "PUBLIC VC", kind: "voice", connected: 15 },
  ],
  inviteUrl: "https://discord.gg",
};

export const HIGHLIGHTS: Highlight[] = [
  { id: "hl-top-winner", label: "Top winner", value: "41 wins", player: byId("p-kestrel") },
  { id: "hl-best-streak", label: "Best streak", value: "14 games", player: byId("p-tamaris") },
  { id: "hl-elo-climber", label: "Elo climber", value: "+148 Elo", player: byId("p-sable") },
];

// Intentionally empty — real external URLs are added when supplied.
export const EXTERNAL_LINKS: ExternalLink[] = [
  {
    "label": "OpenFront Tools",
    "url": "https://openfront-tools.frozenpenguin.media",
    "description": "Replays & classic versions"
  },
  {
    "label": "OF Stats",
    "url": "https://ofstats.io",
    "description": "Live stats & ranked data"
  },
  {
    "label": "Trackerfront",
    "url": "https://trackerfront.com",
    "description": "Match & player tracker"
  },
  {
    "label": "Main Test",
    "url": "https://main.openfront.dev",
    "description": "Main test server"
  },
  {
    "label": "Nightly",
    "url": "https://nightly.openfront.dev",
    "description": "Latest nightly build"
  },
  {
    "label": "Patterns",
    "url": "https://aotumuri.github.io/openfront-utility/",
    "description": "Territory pattern editor"
  },
  {
    "label": "Future",
    "url": "https://minhkarl.github.io",
    "description": "Community tools & previews"
  },
  {
    "label": "Atlas",
    "url": "https://www.openfront-atlas.xyz/",
    "description": "Interactive map intelligence"
  },
  {
    "label": "LUX Store",
    "url": "https://openfront.io/#modal=store&affiliateCode=Lux",
    "description": "Buy LUX skins and flags!"
  }
];

export const RECRUITMENT: Recruitment = {
  open: true,
  requirements: [
    "Wear the [LUX] clan tag in all counted matches",
    "Active on Discord voice & text during clan nights",
    "50+ played OpenFront games with steady sportsmanship",
  ],
  steps: [
    "Read the clan charter and tag rules",
    "Introduce yourself in the Discord intake channel",
    "Complete two trial team lobbies with an officer",
  ],
  joinUrl: "/join",
};

export const CLAN_TEAM_WIN_RATE = 0.712;

export const GAMES: GameSummary[] = [
  { id: "g-101", playedAt: "2027-01-01T13:45:00Z", player: byId("p-kestrel"), mode: "1v1_ranked", playerCount: 2, lobbySize: 10, isRegistered: true, scoreDelta: { kind: "elo", value: 24 }, luxCount: 1, map: "Europe", durationSec: 812, result: "victory", replayUrl: "https://openfront.io/replay/lux-2027-101", likes: 18, comments: 4 },
  { id: "g-102", playedAt: "2027-01-01T12:58:00Z", player: byId("p-ashford") , mode: "team", playerCount: 16, lobbySize: 16, isRegistered: true, scoreDelta: { kind: "winScore", value: 42 }, luxCount: 5, map: "Mediterranean", durationSec: 1345, result: "victory", replayUrl: "https://openfront.io/replay/lux-2027-102", likes: 27, comments: 6 },
  { id: "g-103", playedAt: "2027-01-01T11:32:00Z", player: byId("p-solstice") , mode: "ffa", playerCount: 24, lobbySize: 30, isRegistered: false, scoreDelta: { kind: "winScore", value: -11 }, luxCount: 3, map: "East Asia", durationSec: 1104, result: "defeat", replayUrl: "https://openfront.io/replay/lux-2027-103", likes: 9, comments: 2 },
  { id: "g-104", playedAt: "2027-01-01T10:15:00Z", player: byId("p-tamaris"), mode: "2v2", playerCount: 4, lobbySize: 8, isRegistered: true, scoreDelta: { kind: "elo", value: 19 }, luxCount: 2, map: "North Atlantic", durationSec: 964, result: "victory", replayUrl: "https://openfront.io/replay/lux-2027-104", likes: 14, comments: 3 },
  { id: "g-105", playedAt: "2026-12-31T22:48:00Z", player: byId("p-halcyon") , mode: "team", playerCount: 20, lobbySize: 20, isRegistered: true, scoreDelta: { kind: "winScore", value: 38 }, luxCount: 6, map: "World", durationSec: 1628, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-105", likes: 31, comments: 7 },
  { id: "g-106", playedAt: "2026-12-31T21:19:00Z", player: byId("p-cinder") , mode: "1v1_ranked", playerCount: 2, lobbySize: 2, isRegistered: true, scoreDelta: { kind: "elo", value: -16 }, luxCount: 1, map: "Iceland", durationSec: 695, result: "defeat", replayUrl: null, likes: 6, comments: 1 },
  { id: "g-107", playedAt: "2026-12-31T19:40:00Z", player: byId("p-brentwood") , mode: "ffa", playerCount: 30, lobbySize: 30, isRegistered: true, scoreDelta: { kind: "winScore", value: 55 }, luxCount: 4, map: "Europe", durationSec: 1480, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-107", likes: 22, comments: 5 },
  { id: "g-108", playedAt: "2026-12-31T18:05:00Z", player: byId("p-miramar") , mode: "2v2", playerCount: 4, lobbySize: 8, isRegistered: false, scoreDelta: { kind: "elo", value: -12 }, luxCount: 2, map: "Mediterranean", durationSec: 882, result: "defeat", replayUrl: "https://openfront.io/replay/lux-2026-108", likes: 4, comments: 0 },
  { id: "g-109", playedAt: "2026-12-31T16:50:00Z", player: byId("p-sable"), mode: "team", playerCount: 12, lobbySize: 12, isRegistered: true, scoreDelta: { kind: "winScore", value: 29 }, luxCount: 4, map: "East Asia", durationSec: 1215, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-109", likes: 15, comments: 2 },
  { id: "g-110", playedAt: "2026-12-31T15:22:00Z", player: byId("p-corvus") , mode: "1v1_ranked", playerCount: 2, lobbySize: 2, isRegistered: true, scoreDelta: { kind: "elo", value: 18 }, luxCount: 1, map: "North Atlantic", durationSec: 740, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-110", likes: 11, comments: 3 },
  { id: "g-111", playedAt: "2026-12-30T23:12:00Z", player: byId("p-kestrel"), mode: "team", playerCount: 18, lobbySize: 18, isRegistered: true, scoreDelta: { kind: "winScore", value: 47 }, luxCount: 7, map: "Europe", durationSec: 1510, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-111", likes: 34, comments: 8 },
  { id: "g-112", playedAt: "2026-12-30T21:44:00Z", player: byId("p-ashford"), mode: "2v2", playerCount: 4, lobbySize: 8, isRegistered: true, scoreDelta: { kind: "elo", value: 21 }, luxCount: 2, map: "Iceland", durationSec: 633, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-112", likes: 16, comments: 2 },
  { id: "g-113", playedAt: "2026-12-30T19:55:00Z", player: byId("p-tamaris"), mode: "ffa", playerCount: 28, lobbySize: 30, isRegistered: true, scoreDelta: { kind: "winScore", value: 61 }, luxCount: 3, map: "World", durationSec: 1790, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-113", likes: 29, comments: 5 },
  { id: "g-114", playedAt: "2026-12-30T18:10:00Z", player: byId("p-solstice"), mode: "1v1_ranked", playerCount: 2, lobbySize: 2, isRegistered: false, scoreDelta: { kind: "elo", value: 14 }, luxCount: 1, map: "Mediterranean", durationSec: 808, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-114", likes: 10, comments: 1 },
  { id: "g-115", playedAt: "2026-12-30T16:30:00Z", player: byId("p-halcyon"), mode: "ffa", playerCount: 20, lobbySize: 24, isRegistered: true, scoreDelta: { kind: "winScore", value: -9 }, luxCount: 2, map: "North Atlantic", durationSec: 1044, result: "defeat", replayUrl: null, likes: 3, comments: 0 },
  { id: "g-116", playedAt: "2026-12-29T22:18:00Z", player: byId("p-cinder"), mode: "team", playerCount: 14, lobbySize: 16, isRegistered: true, scoreDelta: { kind: "winScore", value: -14 }, luxCount: 4, map: "Europe", durationSec: 1298, result: "defeat", replayUrl: "https://openfront.io/replay/lux-2026-116", likes: 5, comments: 1 },
  { id: "g-117", playedAt: "2026-12-29T20:02:00Z", player: byId("p-brentwood"), mode: "2v2", playerCount: 4, lobbySize: 8, isRegistered: true, scoreDelta: { kind: "elo", value: 17 }, luxCount: 2, map: "East Asia", durationSec: 912, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-117", likes: 13, comments: 2 },
  { id: "g-118", playedAt: "2026-12-29T18:36:00Z", player: byId("p-sable"), mode: "1v1_ranked", playerCount: 2, lobbySize: 2, isRegistered: true, scoreDelta: { kind: "elo", value: 26 }, luxCount: 1, map: "Iceland", durationSec: 590, result: "victory", replayUrl: "https://openfront.io/replay/lux-2026-118", likes: 19, comments: 4 },
];

export const ROSTER_ROWS: RosterRow[] = [
  { rank: 1, player: byId("p-kestrel"), isActive: true, isRegistered: true, badges: [{ id: "b-officer", label: "Officer", icon: "shield" }, { id: "b-vet", label: "Season Vet", icon: "star" }, { id: "b-blitz", label: "Blitz Lead", icon: "bolt" }], ofstatsRating: 2664, gamesLast30d: 24, lastGameAt: "2026-12-30T14:20:00Z", ofstatsDelta: 12, speedruns: { value: 2, delta: 0, winRate: null }, ffa: { value: 184, delta: 12, winRate: 0.72 }, team: { value: 142, delta: 9, winRate: 0.78 }, oneVOne: { value: 96, delta: 6, winRate: 0.74 }, twoVTwo: { value: 68, delta: 4, winRate: 0.69 }, all: { value: 490, delta: 31, winRate: 0.735 }, speedrunBestMs: 548000 },
  { rank: 2, player: byId("p-ashford"), isActive: true, isRegistered: true, badges: [{ id: "b-shotcaller", label: "Shotcaller", icon: "flag" }, { id: "b-vet", label: "Season Vet", icon: "star" }], ofstatsRating: 2128, gamesLast30d: 18, lastGameAt: "2027-01-01T09:20:00Z", ofstatsDelta: 8, speedruns: { value: 1, delta: 0, winRate: null }, ffa: { value: 152, delta: 8, winRate: 0.67 }, team: { value: 164, delta: 14, winRate: 0.76 }, oneVOne: { value: 78, delta: 3, winRate: 0.64 }, twoVTwo: { value: 84, delta: 7, winRate: 0.71 }, all: { value: 478, delta: 32, winRate: 0.703 }, speedrunBestMs: 602000 },
  { rank: 3, player: byId("p-tamaris"), isActive: true, isRegistered: true, badges: [{ id: "b-streak", label: "Streak Holder", icon: "flame" }, { id: "b-mentor", label: "Mentor", icon: "compass" }], ofstatsRating: 1962, gamesLast30d: 22, lastGameAt: "2026-12-31T22:20:00Z", ofstatsDelta: 11, speedruns: { value: 1, delta: 0, winRate: null }, ffa: { value: 138, delta: 11, winRate: 0.71 }, team: { value: 119, delta: 5, winRate: 0.73 }, oneVOne: { value: 64, delta: 4, winRate: 0.68 }, twoVTwo: { value: 76, delta: 6, winRate: 0.75 }, all: { value: 397, delta: 26, winRate: 0.718 }, speedrunBestMs: 579000 },
  { rank: 4, player: byId("p-sable"), isActive: true, isRegistered: true, badges: [{ id: "b-climber", label: "Elo Climber", icon: "trend" }, { id: "b-duelist", label: "Duelist", icon: "sword" }], ofstatsRating: 1931, gamesLast30d: 15, lastGameAt: "2026-12-29T20:20:00Z", ofstatsDelta: 10, speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 94, delta: 5, winRate: 0.63 }, team: { value: 112, delta: 10, winRate: 0.74 }, oneVOne: { value: 108, delta: 11, winRate: 0.77 }, twoVTwo: { value: 52, delta: 3, winRate: 0.66 }, all: { value: 366, delta: 29, winRate: 0.702 }, speedrunBestMs: 590000 },
  { rank: 5, player: byId("p-halcyon"), isActive: true, isRegistered: true, badges: [{ id: "b-anchor", label: "Team Anchor", icon: "shield" }], ofstatsRating: 1847, gamesLast30d: 11, lastGameAt: "2026-12-25T20:20:00Z", ofstatsDelta: 4, speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 121, delta: 4, winRate: 0.62 }, team: { value: 134, delta: 8, winRate: 0.72 }, oneVOne: { value: 51, delta: -1, winRate: 0.56 }, twoVTwo: { value: 49, delta: 2, winRate: 0.61 }, all: { value: 355, delta: 13, winRate: 0.642 }, speedrunBestMs: 634000 },
  { rank: 6, player: byId("p-brentwood"), isActive: true, isRegistered: true, badges: [{ id: "b-ffa", label: "FFA Regular", icon: "crown" }], ofstatsRating: 1803, gamesLast30d: 19, lastGameAt: "2027-01-01T08:20:00Z", ofstatsDelta: 9, speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 144, delta: 9, winRate: 0.68 }, team: { value: 88, delta: 3, winRate: 0.65 }, oneVOne: { value: 42, delta: 1, winRate: 0.58 }, twoVTwo: { value: 58, delta: 4, winRate: 0.67 }, all: { value: 332, delta: 17, winRate: 0.656 }, speedrunBestMs: 675000 },
  { rank: 7, player: byId("p-solstice"), isActive: true, isRegistered: false, badges: [{ id: "b-scout", label: "Map Scout", icon: "compass" }], ofstatsRating: null, gamesLast30d: 8, lastGameAt: "2026-12-26T14:20:00Z", speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 102, delta: 3, winRate: 0.59 }, team: { value: 76, delta: 2, winRate: 0.63 }, oneVOne: { value: 61, delta: 4, winRate: 0.66 }, twoVTwo: { value: 39, delta: 1, winRate: 0.6 }, all: { value: 278, delta: 10, winRate: 0.618 }, speedrunBestMs: null },
  { rank: 8, player: byId("p-corvus"), isActive: true, isRegistered: true, badges: [{ id: "b-duelist", label: "Duelist", icon: "sword" }], ofstatsRating: 1721, gamesLast30d: 27, lastGameAt: "2026-12-31T14:20:00Z", ofstatsDelta: 2, speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 68, delta: 2, winRate: 0.57 }, team: { value: 71, delta: 4, winRate: 0.64 }, oneVOne: { value: 72, delta: 5, winRate: 0.69 }, twoVTwo: { value: 34, delta: 2, winRate: 0.62 }, all: { value: 245, delta: 13, winRate: 0.631 }, speedrunBestMs: 740000 },
  { rank: 9, player: byId("p-cinder"), isActive: false, isRegistered: true, badges: [{ id: "b-vet", label: "Season Vet", icon: "star" }], ofstatsRating: 1685, gamesLast30d: 5, lastGameAt: "2026-12-26T14:20:00Z", ofstatsDelta: 0, speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 58, delta: 0, winRate: 0.54 }, team: { value: 64, delta: -2, winRate: 0.58 }, oneVOne: { value: 49, delta: -3, winRate: 0.52 }, twoVTwo: { value: 29, delta: 0, winRate: 0.55 }, all: { value: 200, delta: -5, winRate: 0.548 }, speedrunBestMs: null },
  { rank: 10, player: byId("p-miramar"), isActive: true, isRegistered: false, badges: [{ id: "b-recruit", label: "Rising Member", icon: "star" }], ofstatsRating: null, gamesLast30d: 3, lastGameAt: "2026-12-22T14:20:00Z", speedruns: { value: 0, delta: 0, winRate: null }, ffa: { value: 31, delta: 2, winRate: 0.52 }, team: { value: 28, delta: 3, winRate: 0.61 }, oneVOne: { value: 0, delta: 0, winRate: null }, twoVTwo: { value: 19, delta: 1, winRate: 0.53 }, all: { value: 78, delta: 6, winRate: 0.551 }, speedrunBestMs: null },
];

export const PLAYER_ELO: Record<string, number | null> = {
  "p-kestrel": 2042, "p-ashford": 1988, "p-tamaris": 1964, "p-sable": 1938,
  "p-halcyon": 1852, "p-brentwood": 1824, "p-solstice": 1796, "p-corvus": 1768,
  "p-cinder": 1712, "p-miramar": null,
};

export const SPEEDRUNS: SpeedrunRecord[] = [
  { rank: 1, players: [byId("p-kestrel")], category: "any_solo", map: "Iceland", timeMs: 548000, date: "2026-12-18", replayUrl: "https://openfront.io/replay/sr-001" },
  { rank: 2, players: [byId("p-tamaris")], category: "any_solo", map: "Europe", timeMs: 579000, date: "2026-12-21", replayUrl: "https://openfront.io/replay/sr-002" },
  { rank: 3, players: [byId("p-kestrel"), byId("p-ashford")], category: "team_blitz", map: "Mediterranean", timeMs: 412000, date: "2026-12-26", replayUrl: "https://openfront.io/replay/sr-003" },
];

export const CLAN_RECORDS: ClanRecord[] = [
  { key: "fastest_1v1", value: 312000, unit: "ms", holders: [byId("p-sable")], map: "Iceland", mode: "1v1_ranked", date: "2026-12-20", replayUrl: "https://openfront.io/replay/rec-1v1" },
  { key: "fastest_team", value: 412000, unit: "ms", holders: [byId("p-kestrel"), byId("p-ashford")], map: "Mediterranean", mode: "team", date: "2026-12-26", replayUrl: "https://openfront.io/replay/rec-team" },
  { key: "elo_peak", value: 2089, unit: "elo", holders: [byId("p-kestrel")], mode: "1v1_ranked", date: "2026-12-28", replayUrl: null },
  { key: "win_streak", value: 14, unit: "wins", holders: [byId("p-tamaris")], mode: "ffa", date: "2026-12-29", replayUrl: null },
  { key: "most_caps", value: 1940, unit: "caps", holders: [byId("p-ashford")], mode: "team", date: "2026-12-30", replayUrl: null },
];

export const EVENTS: ClanEvent[] = [
  { id: "ev-game-night", type: "game_night", title: "Friday [LUX] Game Night", startsAt: "2027-01-02T19:00:00Z", endsAt: "2027-01-02T22:00:00Z", format: "Team & FFA Custom Lobbies", slots: { filled: 18, total: 24 }, signupUrl: "/events" },
  { id: "ev-clan-war", type: "clan_war", title: "Winter Scrim vs. Meridian", startsAt: "2027-01-05T20:00:00Z", format: "8v8 Best of 5", opponent: "Meridian [MRD]", slots: { filled: 8, total: 8 }, signupUrl: "/events" },
  { id: "ev-tourney", type: "tournament", title: "January 2v2 Invitational", startsAt: "2027-01-12T18:00:00Z", format: "Double Elimination", slots: { filled: 12, total: 16 }, signupUrl: "/events" },
];

export const PAST_RESULTS: EventResult[] = [
  { id: "res-1", date: "2026-12-22", title: "Holiday Exhibition", opponent: "Vesper [VSP]", score: "3 – 1", result: "win" },
  { id: "res-2", date: "2026-12-15", title: "December Ladder Match", opponent: "Aegis [AGS]", score: "2 – 3", result: "loss" },
];

export const TOURNAMENT: Tournament = {
  id: "t-jan-2027",
  title: "January 2v2 Invitational",
  matches: [
    { id: "m-1", round: 1, order: 1, teamA: "Gold Vanguard", teamB: "North Watch", scoreA: 2, scoreB: 0 },
    { id: "m-2", round: 1, order: 2, teamA: "Sea Lane", teamB: "East Bastion", scoreA: null, scoreB: null },
  ],
  rosters: [
    { team: "Gold Vanguard", captainId: "p-kestrel", players: [byId("p-kestrel"), byId("p-tamaris")] },
    { team: "North Watch", captainId: "p-ashford", players: [byId("p-ashford"), byId("p-halcyon")] },
  ],
};

export const NEWS_POSTS: NewsPost[] = [
  { id: "n-1", category: "announcement", title: "Winter Season Kickoff & Tag Rules Reminder", excerpt: "Only matches played under the [LUX] tag count toward clan totals and highlights.", body: "Please double-check your tag before queueing ranked or custom lobbies this season.", author: "Kestrel_09", publishedAt: "2027-01-01T09:00:00Z", pinned: true },
  { id: "n-2", category: "spotlight", title: "Player Spotlight: SableHorizon's Ranked Surge", excerpt: "Rising +148 Elo in two weeks with aggressive Iceland openers.", body: "Consistent timing windows pushed SableHorizon into the top four.", author: "AshfordRook", publishedAt: "2026-12-28T16:00:00Z", pinned: false, featuredPlayer: byId("p-sable") },
];

export const PROMOTIONS: Promotion[] = [
  { id: "pr-1", player: byId("p-tamaris"), from: "Member", to: "Senior", date: "2026-12-27" },
  { id: "pr-2", player: byId("p-sable"), from: "Trial", to: "Member", date: "2026-12-19" },
];

export const JOIN_INFO: JoinInfo = {
  ...RECRUITMENT,
  checklist: [
    { id: "chk-tag", label: "Equip [LUX] tag", detail: "Required in all counted OpenFront games." },
    { id: "chk-discord", label: "Join Discord", detail: "Participate in voice coordination and event check-ins." },
    { id: "chk-games", label: "Complete 2 trial lobbies", detail: "Play alongside an officer during Friday Game Night." },
  ],
};

export const QUESTS: Quest[] = [
  { id: "q-daily-1", cadence: "daily", title: "Win 2 tagged [LUX] matches", progress: 1, target: 2, resetsAt: "2027-01-02T00:00:00Z", reward: "+50 Clan XP" },
  { id: "q-weekly-1", cadence: "weekly", title: "Play 5 team lobbies with clanmates", progress: 3, target: 5, resetsAt: "2027-01-04T00:00:00Z", reward: "Season Badge Progress" },
];
