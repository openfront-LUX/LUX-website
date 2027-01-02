import { BadgeIcon } from "@/components/shared/BadgeIcon";
import type { DataTableColumn } from "@/components/shared/DataTable";
import { Delta } from "@/components/shared/Delta";
import { Pill } from "@/components/shared/Pill";
import { PlayerName } from "@/components/shared/PlayerName";
import { RegionTag } from "@/components/shared/RegionTag";
import { formatMilliseconds, formatNumber } from "@/lib/format";
import type { RosterRow } from "@/lib/types";
import { getModeWinRate, getModeWins, type LeaderboardMode } from "./rankingsModel";

function comma(n: number): string {
  return n.toLocaleString("en-US");
}

function speedrunTime(ms: number | null): string {
  if (ms === null) return "—";
  const total = ms / 1000;
  const m = Math.floor(total / 60);
  const s = total - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
}

function relativeTime(iso?: string): string {
  if (!iso) return "—";
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "—";
  const sec = Math.max(0, Math.floor((Date.now() - then) / 1000));
  if (sec < 60) return `${sec}s ago`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function createRosterColumns(mode: LeaderboardMode): readonly DataTableColumn<RosterRow>[] {
  const isSpeedrun = mode === "speedrun";
  return [
    {
      id: "rank",
      label: "#",
      align: "right",
      sortable: true,
      stickyLeft: 0,
      stickyDivider: false,
      headerClassName: "w-[60px] min-w-[60px] max-w-[60px]",
      cellClassName: "w-[60px] min-w-[60px] max-w-[60px]",
      render: (r) => (
        <span className="font-display text-[14px] text-secondary tabular-nums">{r.rank}</span>
      ),
    },
    {
      id: "name",
      label: "Player",
      stickyLeft: 60,
      stickyDivider: true,
      headerClassName: "min-w-[220px]",
      cellClassName: "min-w-[220px]",
      render: (r) => (
        <div className="flex items-center gap-2 whitespace-nowrap">
          <PlayerName player={r.player} />
          <RegionTag region={r.player.region} />
          {r.badges.slice(0, 3).map((b) => (
            <BadgeIcon key={b.id} icon={b.icon} label={b.label} />
          ))}
          {!r.isActive ? <Pill variant="muted">INACTIVE</Pill> : null}
        </div>
      ),
    },
    {
      id: "wins",
      label: "Wins",
      align: "right",
      sortable: true,
      render: (r) => (
        <span className="font-bold tabular-nums text-pale-gold">
          {comma(getModeWins(r, mode))}
        </span>
      ),
    },
    {
      id: "winRate",
      label: "Win Rate (100g)",
      align: "right",
      sortable: true,
      render: (r) => {
        if (isSpeedrun) {
          return (
            <span
              className={`tabular-nums ${
                r.speedrunBestMs === null ? "text-secondary" : "font-medium text-ivory"
              }`}
            >
              {formatMilliseconds(r.speedrunBestMs)}
            </span>
          );
        }
        const wr = getModeWinRate(r, mode);
        return (
          <span className="tabular-nums text-ivory">
            {wr === null ? "—" : `${(wr * 100).toFixed(1)}%`}
          </span>
        );
      },
    },
    {
      id: "ofstats",
      label: "OFstats Rating",
      align: "right",
      sortable: true,
      render: (r) => {
        if (r.ofstatsRating === null || r.ofstatsRating === undefined) {
          return <span className="text-secondary tabular-nums">—</span>;
        }
        return (
          <span className="inline-flex items-center gap-1 tabular-nums text-ivory">
            <span className="font-medium">{formatNumber(r.ofstatsRating)}</span>
            {r.ofstatsDelta !== undefined ? (
              <Delta value={r.ofstatsDelta} className="text-[11px]" />
            ) : null}
          </span>
        );
      },
    },
    {
      id: "games30d",
      label: "Games (30d)",
      align: "right",
      sortable: true,
      render: (r) => <span className="tabular-nums text-ivory">{r.gamesLast30d ?? 0}</span>,
    },
    {
      id: "lastGame",
      label: "Last Game",
      align: "right",
      sortable: true,
      render: (r) => (
        <span className="tabular-nums text-secondary">{relativeTime(r.lastGameAt)}</span>
      ),
    },
  ];
}

export const ROSTER_COLUMNS = createRosterColumns("all");
