import * as M from "./mockData";
import type {
  ApiResponse, ClanEvent, ClanRecord, ClanSummaryStats, ClanTotals,
  DiscordWidget, EventResult, ExternalLink, GameMode, GamesQuery,
  GameSummary, Highlight, JoinInfo, LuxData, NewsCategory, NewsPost,
  Page, PlayerProfile, Promotion, Quest, Recruitment, RosterQuery,
  RosterRow, SpeedrunCategory, SpeedrunRecord, Tournament,
} from "./types";

const wrap = <T,>(data: T, isStale = false): ApiResponse<T> => ({
  data, lastUpdated: M.MOCK_LAST_UPDATED, isStale, source: "mock",
});

export async function getAvailableMaps(): Promise<ApiResponse<string[]>> {
  return wrap(Array.from(new Set(M.GAMES.map((g) => g.map))).sort((a, b) => a.localeCompare(b)));
}

export async function getModeOptions(): Promise<ApiResponse<{ value: GameMode; label: string }[]>> {
  return wrap([
    { value: "1v1_ranked", label: "1v1" },
    { value: "2v2", label: "2v2" },
    { value: "ffa", label: "FFA" },
    { value: "team", label: "Team" },
  ]);
}

export async function getGames(q: GamesQuery): Promise<ApiResponse<Page<GameSummary>>> {
  const filtered = M.GAMES.filter((g) => (!q.mode || g.mode === q.mode) && (!q.map || g.map === q.map));
  const offset = q.cursor ? Math.max(0, Number.parseInt(q.cursor, 10) || 0) : 0;
  const limit = Math.max(1, Math.min(q.limit, 50));
  const items = filtered.slice(offset, offset + limit);
  const next = offset + items.length;
  return wrap({ items, total: filtered.length, nextCursor: next < filtered.length ? String(next) : null });
}

export const getClanTotals = async (): Promise<ApiResponse<ClanTotals>> => wrap(M.CLAN_TOTALS);
export async function getDiscordWidget(): Promise<ApiResponse<DiscordWidget>> {
  try {
    const res = await fetch("https://discord.com/api/guilds/1511745650717622403/widget.json", {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`Discord widget HTTP ${res.status}`);
    const raw = (await res.json()) as {
      presence_count?: number;
      instant_invite?: string | null;
      channels?: { id: string; name: string }[];
      members?: { channel_id?: string; username?: string }[];
    };

    const membersByChannel = new Map<string, string[]>();
    for (const m of raw.members ?? []) {
      if (m.channel_id) {
        const list = membersByChannel.get(m.channel_id) ?? [];
        if (m.username) list.push(m.username);
        membersByChannel.set(m.channel_id, list);
      }
    }

    const channels: DiscordWidget["channels"] =
      raw.channels && raw.channels.length > 0
        ? raw.channels.slice(0, 6).map((ch) => ({
            id: ch.id,
            name: ch.name,
            kind: "voice" as const,
            connected: (membersByChannel.get(ch.id) ?? []).length,
            members: membersByChannel.get(ch.id) ?? [],
          }))
        : M.DISCORD_WIDGET.channels;

    return {
      data: {
        onlineCount: typeof raw.presence_count === "number" ? raw.presence_count : M.DISCORD_WIDGET.onlineCount,
        channels,
        inviteUrl: raw.instant_invite || "https://discord.gg/luxclan",
      },
      lastUpdated: new Date().toISOString(),
      isStale: false,
      source: "live",
    };
  } catch {
    return wrap(M.DISCORD_WIDGET, true);
  }
}
export const getHighlights = async (): Promise<ApiResponse<Highlight[]>> => wrap(M.HIGHLIGHTS);
export const getLinks = async (): Promise<ApiResponse<ExternalLink[]>> => wrap(M.EXTERNAL_LINKS);
export const getRecruitment = async (): Promise<ApiResponse<Recruitment>> => wrap(M.RECRUITMENT);
export const getClanRecords = async (): Promise<ApiResponse<ClanRecord[]>> => wrap(M.CLAN_RECORDS);
export const getTournament = async (): Promise<ApiResponse<Tournament | null>> => wrap(M.TOURNAMENT);
export const getEventResults = async (): Promise<ApiResponse<EventResult[]>> => wrap(M.PAST_RESULTS);
export const getPromotions = async (): Promise<ApiResponse<Promotion[]>> => wrap(M.PROMOTIONS);
export const getClanSummaryStats = async (): Promise<ApiResponse<ClanSummaryStats>> => wrap({ teamWinRate: M.CLAN_TEAM_WIN_RATE });
export const getJoinInfo = async (): Promise<ApiResponse<JoinInfo>> => wrap(M.JOIN_INFO);
export const getQuests = async (_memberId: string): Promise<ApiResponse<Quest[]>> => wrap(M.QUESTS);

export async function getRoster(q: RosterQuery): Promise<ApiResponse<Page<RosterRow>>> {
  const search = q.search?.trim().toLowerCase();
  const filtered = M.ROSTER_ROWS.filter((r) => {
    if (q.activeOnly && !r.isActive) return false;
    if (q.registeredOnly && !r.isRegistered) return false;
    if (search && !r.player.name.toLowerCase().includes(search)) return false;
    return true;
  });
  const offset = q.cursor ? Math.max(0, Number.parseInt(q.cursor, 10) || 0) : 0;
  const items = filtered.slice(offset, offset + 25);
  const next = offset + items.length;
  return wrap({ items, total: filtered.length, nextCursor: next < filtered.length ? String(next) : null });
}

export async function getSpeedruns(q: { category?: SpeedrunCategory; map?: string }): Promise<ApiResponse<SpeedrunRecord[]>> {
  return wrap(M.SPEEDRUNS.filter((r) => (!q.category || r.category === q.category) && (!q.map || r.map === q.map)));
}

export async function getEvents(q: { upcoming: boolean }): Promise<ApiResponse<ClanEvent[]>> {
  const refMs = new Date(M.MOCK_LAST_UPDATED).getTime();
  return wrap(
    M.EVENTS.filter((e) => (q.upcoming ? new Date(e.startsAt).getTime() >= refMs : new Date(e.startsAt).getTime() < refMs))
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
  );
}

export async function getNews(q: { category?: NewsCategory; cursor?: string }): Promise<ApiResponse<Page<NewsPost>>> {
  const filtered = M.NEWS_POSTS.filter((p) => !q.category || p.category === q.category);
  const offset = q.cursor ? Math.max(0, Number.parseInt(q.cursor, 10) || 0) : 0;
  const items = filtered.slice(offset, offset + 10);
  const next = offset + items.length;
  return wrap({ items, total: filtered.length, nextCursor: next < filtered.length ? String(next) : null });
}

const ALL_MODES: readonly GameMode[] = ["1v1_ranked", "2v2", "ffa", "team"];

export async function getPlayerProfile(id: string): Promise<ApiResponse<PlayerProfile | null>> {
  const player = M.PLAYERS.find((p) => p.id === id);
  if (!player) return wrap(null);
  const roster = M.ROSTER_ROWS.find((r) => r.player.id === id);
  const byMode: Record<GameMode, { wins: number; winRate: number | null }> = roster
    ? {
        "1v1_ranked": { wins: roster.oneVOne.value, winRate: roster.oneVOne.winRate },
        "2v2": { wins: roster.twoVTwo.value, winRate: roster.twoVTwo.winRate },
        ffa: { wins: roster.ffa.value, winRate: roster.ffa.winRate },
        team: { wins: roster.team.value, winRate: roster.team.winRate },
      }
    : { "1v1_ranked": { wins: 0, winRate: null }, "2v2": { wins: 0, winRate: null }, ffa: { wins: 0, winRate: null }, team: { wins: 0, winRate: null } };
  return wrap({
    player,
    isActive: roster?.isActive ?? true,
    elo: M.PLAYER_ELO[id] ?? null,
    badges: roster?.badges ?? [],
    modes: ALL_MODES.map((mode) => {
      const s = byMode[mode];
      const losses = s.winRate && s.winRate > 0 && s.winRate < 1 && s.wins > 0 ? Math.max(0, Math.round(s.wins / s.winRate - s.wins)) : 0;
      return { mode, wins: s.wins, losses, winRate: s.wins + losses === 0 ? null : s.winRate };
    }),
    recentGames: M.GAMES.filter((g) => g.player.id === id).slice(0, 5),
  });
}

export const luxData: LuxData = {
  getGames, getClanTotals, getDiscordWidget, getHighlights, getLinks,
  getRecruitment, getRoster, getSpeedruns, getClanRecords, getEvents,
  getTournament, getEventResults, getNews, getPromotions, getPlayerProfile,
  getClanSummaryStats, getJoinInfo, getQuests,
};
