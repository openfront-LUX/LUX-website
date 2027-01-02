import { Suspense } from "react";
import { DataStatus } from "@/components/shared/DataStatus";
import { RankingsClient } from "@/components/rankings/RankingsClient";
import { getRoster } from "@/lib/data";
import type { RosterRow } from "@/lib/types";

export const metadata = {
  title: "Roster Member Stats · [LUX]",
  description: "Active roster rankings, mode breakdowns, win rates, and speedrun bests for [LUX].",
};

async function loadFullRoster() {
  const rows: RosterRow[] = [];
  let cursor: string | undefined;
  let lastMeta = { lastUpdated: "", isStale: false, source: "mock" as "mock" | "live" };

  for (let i = 0; i < 20; i += 1) {
    const res = await getRoster({ timeframe: "all", cursor });
    lastMeta = { lastUpdated: res.lastUpdated, isStale: res.isStale, source: res.source };
    rows.push(...res.data.items);
    if (!res.data.nextCursor) break;
    cursor = res.data.nextCursor;
  }

  return { rows, ...lastMeta };
}

function RankingsFallback() {
  return (
    <div className="space-y-8 md:space-y-12" aria-busy="true">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[104px] rounded-[4px] border border-separator bg-surface p-4 md:p-5" />
        ))}
      </div>
      <div className="h-[74px] rounded-[4px] border border-separator bg-surface p-4 md:p-5" />
      <div className="h-[420px] rounded-[4px] border border-separator bg-surface" />
    </div>
  );
}

export default async function RankingsPage() {
  const roster = await loadFullRoster();

  return (
    <div className="lux-shell space-y-8 py-8 md:space-y-12 md:py-12">
      <header className="flex flex-col gap-3 border-b border-separator pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-[27px] leading-tight text-ivory md:text-[36px]">
            Roster Member Stats
          </h1>
          <p className="m-0 text-[13px] text-secondary">
            Mode win totals, win rates, and best speedruns across the [LUX] roster.
          </p>
        </div>
        <DataStatus
          lastUpdated={roster.lastUpdated}
          isStale={roster.isStale}
          source={roster.source}
        />
      </header>

      <Suspense fallback={<RankingsFallback />}>
        <RankingsClient initialRows={roster.rows} />
      </Suspense>
    </div>
  );
}
