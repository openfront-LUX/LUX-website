import type { ClanEvent, GameMode, Region, SpeedrunCategory } from "./types";

const MODE_LABELS: Record<GameMode, string> = {
  "1v1_ranked": "1v1",
  "2v2": "2v2",
  ffa: "FFA",
  team: "Team",
};

const MODE_LONG_LABELS: Record<GameMode, string> = {
  "1v1_ranked": "1v1 Ranked",
  "2v2": "2v2",
  ffa: "FFA",
  team: "Team",
};

const EVENT_TYPE_LABELS: Record<ClanEvent["type"], string> = {
  clan_war: "Clan War",
  game_night: "Game Night",
  tournament: "Tournament",
};

export function formatMode(mode: GameMode, long = false): string {
  return long ? MODE_LONG_LABELS[mode] : MODE_LABELS[mode];
}

export function formatEventType(type: ClanEvent["type"]): string {
  return EVENT_TYPE_LABELS[type];
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}h ${String(mins).padStart(2, "0")}m`;
  }
  return `${mins}m ${String(secs).padStart(2, "0")}s`;
}

export function formatUtcDate(iso: string, includeTime = true): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const day = String(d.getUTCDate()).padStart(2, "0");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const mon = months[d.getUTCMonth()];
  if (!includeTime) {
    return `${day} ${mon} ${d.getUTCFullYear()}`;
  }
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${day} ${mon} · ${hh}:${mm} UTC`;
}

export function formatUtcTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${day} ${months[d.getUTCMonth()]} ${hh}:${mm} UTC`;
}

export function formatWinRate(rate: number | null): string {
  if (rate === null || Number.isNaN(rate)) return "—";
  const pct = rate <= 1 ? rate * 100 : rate;
  return `${pct.toFixed(1)}%`;
}

export function formatSigned(value: number): string {
  if (value > 0) return `+${value}`;
  if (value < 0) return `−${Math.abs(value)}`;
  return "0";
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

export function formatCountdown(targetIso: string, nowMs: number): string {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) return "—";
  const diff = targetMs - nowMs;
  if (diff <= 0) return "Live now";
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${Math.max(1, minutes)}m`;
}

export function formatRegionShort(region: Region): string {
  if (region === "America") return "AMER";
  if (region === "Oceania") return "OCE";
  if (region === "Africa") return "AFR";
  if (region === "Unknown") return "UNK";
  return region;
}

export function isValidGameMode(value: string | undefined): value is GameMode {
  return (
    value === "1v1_ranked" ||
    value === "2v2" ||
    value === "ffa" ||
    value === "team"
  );
}

export function formatMilliseconds(ms: number | null): string {
  if (ms === null || !Number.isFinite(ms) || ms < 0) return "—";
  const totalTenths = Math.round(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const secs = totalSeconds % 60;
  const mins = Math.floor(totalSeconds / 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${tenths}`;
}

export function formatSpeedrunCategory(category: SpeedrunCategory): string {
  return category === "any_solo" ? "Any% Solo" : "Team Blitz";
}
