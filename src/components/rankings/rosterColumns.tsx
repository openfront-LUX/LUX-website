import { BadgeIcon } from "@/components/shared/BadgeIcon";
import type { DataTableColumn } from "@/components/shared/DataTable";
import { Delta } from "@/components/shared/Delta";
import { Pill } from "@/components/shared/Pill";
import { PlayerName } from "@/components/shared/PlayerName";
import { RegionTag } from "@/components/shared/RegionTag";
import { WinRateBar } from "@/components/shared/WinRateBar";
import { formatMilliseconds, formatNumber } from "@/lib/format";
import type { RosterRow, StatDelta } from "@/lib/types";

function ModeCell({ stat, emphasis = false }: { stat: StatDelta; emphasis?: boolean }) {
  return (
    <div className="flex min-w-[128px] flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span
          className={`font-medium tabular-nums ${
            emphasis ? "text-[14px] text-pale-gold" : "text-ivory"
          }`}
        >
          {formatNumber(stat.value)}
        </span>
        <Delta value={stat.delta} className="text-[11px]" />
      </div>
      <WinRateBar winRate={stat.winRate} />
    </div>
  );
}

export const ROSTER_COLUMNS: readonly DataTableColumn<RosterRow>[] = [
  {
    id: "rank",
    label: "#",
    align: "right",
    sortable: true,
    stickyLeft: 0,
    headerClassName: "w-[60px] min-w-[60px] max-w-[60px]",
    cellClassName: "w-[60px] min-w-[60px] max-w-[60px]",
    render: (r) => (
      <span className="font-display text-[14px] text-secondary tabular-nums">{r.rank}</span>
    ),
  },
  {
    id: "name",
    label: "Name",
    stickyLeft: 60,
    stickyDivider: true,
    headerClassName: "min-w-[200px]",
    cellClassName: "min-w-[200px]",
    render: (r) => (
      <div className="flex flex-wrap items-center gap-2">
        <PlayerName player={r.player} />
        <RegionTag region={r.player.region} />
        {!r.isActive ? <Pill variant="muted">INACTIVE</Pill> : null}
      </div>
    ),
  },
  {
    id: "region",
    label: "Region",
    render: (r) => <RegionTag region={r.player.region} full />,
  },
  {
    id: "badges",
    label: "Badges",
    sortable: true,
    render: (r) => (
      <div className="flex items-center gap-1.5">
        {r.badges.slice(0, 3).map((b) => (
          <BadgeIcon key={b.id} icon={b.icon} label={b.label} />
        ))}
        <span className="ml-0.5 text-[12px] font-medium text-secondary tabular-nums">
          {r.badges.length}
        </span>
      </div>
    ),
  },
  { id: "ffa", label: "FFA", align: "right", sortable: true, render: (r) => <ModeCell stat={r.ffa} /> },
  { id: "team", label: "Team", align: "right", sortable: true, render: (r) => <ModeCell stat={r.team} /> },
  { id: "oneVOne", label: "1v1", align: "right", sortable: true, render: (r) => <ModeCell stat={r.oneVOne} /> },
  { id: "twoVTwo", label: "2v2", align: "right", sortable: true, render: (r) => <ModeCell stat={r.twoVTwo} /> },
  {
    id: "speedrun",
    label: "Speedrun",
    align: "right",
    sortable: true,
    render: (r) => (
      <span
        className={`tabular-nums ${
          r.speedrunBestMs === null ? "text-secondary" : "font-medium text-ivory"
        }`}
      >
        {formatMilliseconds(r.speedrunBestMs)}
      </span>
    ),
  },
  {
    id: "all",
    label: "All Wins",
    align: "right",
    sortable: true,
    render: (r) => <ModeCell stat={r.all} emphasis />,
  },
];
