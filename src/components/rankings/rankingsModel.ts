import type { RosterRow, StatDelta, Timeframe } from "@/lib/types";

export type LeaderboardMode = "all" | "ffa" | "team" | "1v1" | "2v2" | "speedrun";

export const MODE_TABS: readonly { value: LeaderboardMode; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ffa", label: "FFA" },
  { value: "team", label: "Team" },
  { value: "1v1", label: "1v1" },
  { value: "2v2", label: "2v2" },
  { value: "speedrun", label: "Speedrun" },
];

export function isValidMode(v: string | null): v is LeaderboardMode {
  return (
    v === "all" || v === "ffa" || v === "team" || v === "1v1" || v === "2v2" || v === "speedrun"
  );
}

export function getModeStat(row: RosterRow, mode: LeaderboardMode): StatDelta | null {
  switch (mode) {
    case "ffa":
      return row.ffa;
    case "team":
      return row.team;
    case "1v1":
      return row.oneVOne;
    case "2v2":
      return row.twoVTwo;
    case "speedrun":
      return row.speedruns ?? null;
    case "all":
    default:
      return row.all;
  }
}

export function getModeWins(row: RosterRow, mode: LeaderboardMode): number {
  return getModeStat(row, mode)?.value ?? 0;
}

export function getModeWinRate(row: RosterRow, mode: LeaderboardMode): number | null {
  return getModeStat(row, mode)?.winRate ?? null;
}

export type RosterSortKey = "rank" | "wins" | "winRate" | "ofstats" | "games30d" | "lastGame";

export const VALID_SORT_KEYS: readonly RosterSortKey[] = [
  "rank",
  "wins",
  "winRate",
  "ofstats",
  "games30d",
  "lastGame",
];

export const TIMEFRAME_TABS: readonly { value: Timeframe; label: string }[] = [
  { value: "all", label: "All-Time" },
  { value: "monthly", label: "Monthly" },
  { value: "weekly", label: "Weekly" },
];

export const TIMEFRAME_DELTA_NOTE: Record<Timeframe, string> = {
  all: "Deltas reflect 7-day gains",
  monthly: "Deltas compare vs. prior month",
  weekly: "Deltas compare vs. prior week",
};

function scaleMode(stat: StatDelta, timeframe: Timeframe): StatDelta {
  if (timeframe === "all") return stat;
  if (timeframe === "monthly") {
    const value = Math.max(0, Math.round(stat.value * 0.24));
    const prior = Math.max(0, Math.round((stat.value - stat.delta * 3) * 0.22));
    return {
      value,
      delta: value - prior,
      winRate: stat.winRate,
    };
  }
  // weekly
  const value = Math.max(0, stat.delta > 0 ? stat.delta : 0);
  const delta = stat.delta;
  return {
    value,
    delta,
    winRate: value === 0 && stat.delta === 0 ? null : stat.winRate,
  };
}

export function applyTimeframe(row: RosterRow, timeframe: Timeframe): RosterRow {
  const ffa = scaleMode(row.ffa, timeframe);
  const team = scaleMode(row.team, timeframe);
  const oneVOne = scaleMode(row.oneVOne, timeframe);
  const twoVTwo = scaleMode(row.twoVTwo, timeframe);

  const totalWins = ffa.value + team.value + oneVOne.value + twoVTwo.value;
  const totalDelta = ffa.delta + team.delta + oneVOne.delta + twoVTwo.delta;

  const weightedParts = [ffa, team, oneVOne, twoVTwo].filter(
    (m) => m.value > 0 && m.winRate !== null
  );
  const weightedWinRate =
    weightedParts.length > 0
      ? weightedParts.reduce((acc, m) => acc + (m.winRate ?? 0) * m.value, 0) /
        weightedParts.reduce((acc, m) => acc + m.value, 0)
      : row.all.winRate;

  return {
    ...row,
    ffa,
    team,
    oneVOne,
    twoVTwo,
    all: {
      value: totalWins,
      delta: totalDelta,
      winRate: totalWins === 0 ? null : weightedWinRate,
    },
  };
}

export function isValidTimeframe(v: string | null): v is Timeframe {
  return v === "all" || v === "monthly" || v === "weekly";
}

export function isValidSortKey(v: string | null): v is RosterSortKey {
  return VALID_SORT_KEYS.includes(v as RosterSortKey);
}

export function sortRosterRows(
  rows: readonly RosterRow[],
  sort: RosterSortKey,
  dir: "asc" | "desc",
  mode: LeaderboardMode = "all"
): RosterRow[] {
  const mult = dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    switch (sort) {
      case "rank":
        return (a.rank - b.rank) * mult;
      case "wins":
        return (getModeWins(a, mode) - getModeWins(b, mode)) * mult;
      case "winRate": {
        const ar = getModeWinRate(a, mode) ?? -1;
        const br = getModeWinRate(b, mode) ?? -1;
        return (ar - br) * mult;
      }
      case "ofstats": {
        const av = a.ofstatsRating ?? -1;
        const bv = b.ofstatsRating ?? -1;
        return (av - bv) * mult;
      }
      case "games30d": {
        const av = a.gamesLast30d ?? 0;
        const bv = b.gamesLast30d ?? 0;
        return (av - bv) * mult;
      }
      case "lastGame": {
        const da = new Date(a.lastGameAt ?? "1970-01-01T00:00:00Z").getTime();
        const db = new Date(b.lastGameAt ?? "1970-01-01T00:00:00Z").getTime();
        return (da - db) * mult;
      }
      default:
        return (a.rank - b.rank) * mult;
    }
  });
}

export function getRosterSummary(rows: readonly RosterRow[]) {
  const activeCount = rows.filter((r) => r.isActive).length;
  const topWins = rows.reduce<RosterRow | null>(
    (best, r) => (!best || r.all.value > best.all.value ? r : best),
    null
  );
  const topSurge = rows.reduce<RosterRow | null>(
    (best, r) => (!best || r.all.delta > best.all.delta ? r : best),
    null
  );
  const fastestSpeedrun = rows.reduce<RosterRow | null>((best, r) => {
    if (r.speedrunBestMs === null) return best;
    if (!best || best.speedrunBestMs === null || r.speedrunBestMs < best.speedrunBestMs) {
      return r;
    }
    return best;
  }, null);

  return { activeCount, totalCount: rows.length, topWins, topSurge, fastestSpeedrun };
}
