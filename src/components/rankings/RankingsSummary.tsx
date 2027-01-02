import type { ReactNode } from "react";
import { PlayerName } from "@/components/shared/PlayerName";
import { StatTile } from "@/components/shared/StatTile";
import { formatMilliseconds, formatNumber, formatSigned } from "@/lib/format";
import type { RosterRow } from "@/lib/types";

interface RankingsSummaryProps {
  activeCount: number;
  totalCount: number;
  topWins: RosterRow | null;
  topSurge: RosterRow | null;
  fastestSpeedrun: RosterRow | null;
}

function HolderContext({ row, detail }: { row: RosterRow | null; detail?: ReactNode }) {
  if (!row) return "—";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5">
      <PlayerName player={row.player} />
      {detail}
    </span>
  );
}

export function RankingsSummary({
  activeCount,
  totalCount,
  topWins,
  topSurge,
  fastestSpeedrun,
}: RankingsSummaryProps) {
  return (
    <section
      aria-label="Roster summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5"
    >
      <StatTile
        label="Active Roster"
        value={`${activeCount}/${totalCount}`}
        context="Currently tagged active"
        className="bg-surface p-4 md:p-5"
      />
      <StatTile
        label="Top All-Time Wins"
        value={topWins ? formatNumber(topWins.all.value) : "—"}
        tone="gold"
        context={<HolderContext row={topWins} />}
        className="bg-surface p-4 md:p-5"
      />
      <StatTile
        label="7-Day Win Surge"
        value={topSurge ? formatSigned(topSurge.all.delta) : "—"}
        context={
          <HolderContext
            row={topSurge}
            detail={<span className="font-medium text-positive">wins (7d)</span>}
          />
        }
        className="bg-surface p-4 md:p-5"
      />
      <StatTile
        label="Fastest Clan Speedrun"
        value={fastestSpeedrun ? formatMilliseconds(fastestSpeedrun.speedrunBestMs) : "—"}
        context={<HolderContext row={fastestSpeedrun} />}
        className="bg-surface p-4 md:p-5"
      />
    </section>
  );
}
