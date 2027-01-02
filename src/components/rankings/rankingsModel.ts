import type { RosterRow, StatDelta, Timeframe } from "@/lib/types";

export type RosterSortKey =
  | "rank"
  | "badges"
  | "ffa"
  | "team"
  | "oneVOne"
  | "twoVTwo"
  | "speedrun"
  | "all";

export const VALID_SORT_KEYS: readonly RosterSortKey[] = [
  "rank",
  "badges",
  "ffa",
  "team",
  "oneVOne",
  "twoVTwo",
  "speedrun",
  "all",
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
  dir: "asc" | "desc"
): RosterRow[] {
  const mult = dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    if (sort === "speedrun") {
      if (a.speedrunBestMs === null && b.speedrunBestMs === null) return a.rank - b.rank;
      if (a.speedrunBestMs === null) return 1;
      if (b.speedrunBestMs === null) return -1;
      return (a.speedrunBestMs - b.speedrunBestMs) * mult;
    }

    let diff = 0;
    switch (sort) {
      case "rank":
        diff = a.rank - b.rank;
        break;
      case "badges":
        diff = a.badges.length - b.badges.length;
        break;
      case "ffa":
        diff = a.ffa.value - b.ffa.value;
        break;
      case "team":
        diff = a.team.value - b.team.value;
        break;
      case "oneVOne":
        diff = a.oneVOne.value - b.oneVOne.value;
        break;
      case "twoVTwo":
        diff = a.twoVTwo.value - b.twoVTwo.value;
        break;
      case "all":
      default:
        diff = a.all.value - b.all.value;
        break;
    }

    return diff !== 0 ? diff * mult : a.rank - b.rank;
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
