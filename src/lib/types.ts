export interface ApiResponse<T> {
  data: T;
  lastUpdated: string; // ISO 8601 UTC
  isStale: boolean;
  source: "mock" | "live";
}
export interface Page<T> {
  items: T[];
  total: number;
  nextCursor: string | null;
}

export type Region =
  | "EU"
  | "America"
  | "Asia"
  | "Oceania"
  | "Africa"
  | "Unknown";
export type GameMode = "1v1_ranked" | "2v2" | "ffa" | "team";
export type Timeframe = "all" | "monthly" | "weekly";
export type SpeedrunCategory = "any_solo" | "team_blitz";

export interface PlayerRef {
  id: string;
  name: string;
  region: Region;
}

export interface GameSummary {
  id: string;
  playedAt: string;
  player: PlayerRef;
  mode: GameMode;
  playerCount: number;
  lobbySize?: number;
  isRegistered?: boolean;
  scoreDelta: { kind: "elo" | "winScore"; value: number } | null;
  luxCount: number; // [LUX] ratio = luxCount / playerCount
  map: string;
  durationSec: number;
  result: "victory" | "defeat";
  replayUrl: string | null;
  likes: number;
  comments: number;
  viewer?: { liked: boolean; saved: boolean };
}

export interface ClanTotals {
  members: number;
  clanElo: number;
  clanRank: number | null;
  wins1v1: number;
  wins2v2: number;
  winsTeam: number;
  winsFfa: number;
  winsAll: number;
  caps: number;
  plutonium: number;
}
export interface DiscordWidget {
  onlineCount: number;
  channels: {
    id: string;
    name: string;
    kind: "text" | "voice";
    connected?: number;
    members?: string[];
  }[];
  inviteUrl: string;
}
export interface Highlight {
  id: string;
  label: string;
  value: string;
  player?: PlayerRef;
}
export interface ExternalLink {
  label: string;
  url: string;
  description?: string;
}
export interface Recruitment {
  open: boolean;
  requirements: string[];
  steps: string[];
  joinUrl: string;
}

export interface StatDelta {
  value: number;
  delta: number;
  winRate: number | null; // 0–1
}
export interface RosterRow {
  rank: number;
  player: PlayerRef;
  isActive: boolean;
  isRegistered: boolean;
  badges: { id: string; label: string; icon: string }[];
  ofstatsRating?: number | null;
  ofstatsDelta?: number;
  gamesLast30d?: number;
  lastGameAt?: string;
  ffa: StatDelta;
  team: StatDelta;
  oneVOne: StatDelta;
  twoVTwo: StatDelta;
  all: StatDelta;
  speedruns?: StatDelta;
  speedrunBestMs: number | null;
}
export interface RosterQuery {
  search?: string;
  activeOnly?: boolean;
  registeredOnly?: boolean;
  timeframe: Timeframe;
  sort?: string;
  dir?: "asc" | "desc";
  cursor?: string;
}

export interface SpeedrunRecord {
  rank: number;
  players: PlayerRef[];
  category: SpeedrunCategory;
  map: string;
  timeMs: number;
  date: string;
  replayUrl: string | null;
}
export interface ClanRecord {
  key: "fastest_1v1" | "fastest_team" | "elo_peak" | "win_streak" | "most_caps";
  value: number;
  unit: "ms" | "elo" | "wins" | "caps";
  holders: PlayerRef[];
  map?: string;
  mode?: GameMode;
  date: string;
  replayUrl: string | null;
}

export interface ClanEvent {
  id: string;
  type: "clan_war" | "game_night" | "tournament";
  title: string;
  startsAt: string;
  endsAt?: string;
  format: string;
  opponent?: string;
  slots?: { filled: number; total: number };
  signupUrl?: string;
}
export interface BracketMatch {
  id: string;
  round: number;
  order: number;
  teamA: string | null;
  teamB: string | null;
  scoreA: number | null;
  scoreB: number | null;
}
export interface Tournament {
  id: string;
  title: string;
  matches: BracketMatch[];
  rosters: { team: string; captainId: string; players: PlayerRef[] }[];
}
export interface EventResult {
  id: string;
  date: string;
  title: string;
  opponent?: string;
  score: string;
  result: "win" | "loss" | "draw";
}

export type NewsCategory = "announcement" | "meta" | "promotion" | "spotlight";
export interface NewsPost {
  id: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  body: string;
  author: string;
  publishedAt: string;
  pinned: boolean;
  patchVersion?: string;
  featuredPlayer?: PlayerRef;
}
export interface Promotion {
  id: string;
  player: PlayerRef;
  from: string;
  to: string;
  date: string;
}

export interface GamesQuery {
  limit: number;
  cursor?: string;
  mode?: GameMode;
  map?: string;
}

export interface PlayerProfile {
  player: PlayerRef;
  isActive: boolean;
  elo: number | null;
  badges: RosterRow["badges"];
  modes: {
    mode: GameMode;
    wins: number;
    losses: number;
    winRate: number | null;
  }[];
  recentGames: GameSummary[];
}
export interface JoinInfo extends Recruitment {
  checklist: { id: string; label: string; detail: string }[];
}
export interface Quest {
  id: string;
  cadence: "daily" | "weekly";
  title: string;
  progress: number;
  target: number;
  resetsAt: string;
  reward?: string;
}
export interface ClanSummaryStats {
  teamWinRate: number | null;
}

export interface LuxData {
  getGames(q: GamesQuery): Promise<ApiResponse<Page<GameSummary>>>;
  getClanTotals(): Promise<ApiResponse<ClanTotals>>;
  getDiscordWidget(): Promise<ApiResponse<DiscordWidget>>;
  getHighlights(): Promise<ApiResponse<Highlight[]>>;
  getLinks(): Promise<ApiResponse<ExternalLink[]>>;
  getRecruitment(): Promise<ApiResponse<Recruitment>>;
  getRoster(q: RosterQuery): Promise<ApiResponse<Page<RosterRow>>>;
  getSpeedruns(q: {
    category?: SpeedrunCategory;
    map?: string;
  }): Promise<ApiResponse<SpeedrunRecord[]>>;
  getClanRecords(): Promise<ApiResponse<ClanRecord[]>>;
  getEvents(q: { upcoming: boolean }): Promise<ApiResponse<ClanEvent[]>>;
  getTournament(): Promise<ApiResponse<Tournament | null>>;
  getEventResults(): Promise<ApiResponse<EventResult[]>>;
  getNews(q: {
    category?: NewsCategory;
    cursor?: string;
  }): Promise<ApiResponse<Page<NewsPost>>>;
  getPromotions(): Promise<ApiResponse<Promotion[]>>;
  getPlayerProfile(id: string): Promise<ApiResponse<PlayerProfile | null>>;
  getClanSummaryStats(): Promise<ApiResponse<ClanSummaryStats>>;
  getJoinInfo(): Promise<ApiResponse<JoinInfo>>;
  getQuests(memberId: string): Promise<ApiResponse<Quest[]>>;
}
