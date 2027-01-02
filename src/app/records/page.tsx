import { Suspense } from "react";
import { DataStatus } from "@/components/shared/DataStatus";
import { RecordsClient } from "@/components/records/RecordsClient";
import { getClanRecords, getSpeedruns } from "@/lib/data";

export const metadata = {
  title: "Hall of Records · [LUX]",
  description: "Clan speedruns and all-time [LUX] record holders.",
};

function RecordsFallback() {
  return (
    <div className="space-y-8 md:space-y-12" aria-busy="true">
      <div className="h-[48px] w-[280px] rounded-[4px] border border-separator bg-surface" />
      <div className="h-[74px] rounded-[4px] border border-separator bg-surface p-4 md:p-5" />
      <div className="h-[300px] rounded-[4px] border border-separator bg-surface" />
    </div>
  );
}

export default async function RecordsPage() {
  const [speedrunsRes, clanRecordsRes] = await Promise.all([
    getSpeedruns({}),
    getClanRecords(),
  ]);

  return (
    <div className="lux-shell space-y-8 py-8 md:space-y-12 md:py-12">
      <header className="flex flex-col gap-3 border-b border-separator pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-[27px] leading-tight text-ivory md:text-[36px]">
            Hall of Records
          </h1>
          <p className="m-0 text-[13px] text-secondary">
            Verified [LUX] speedrun benchmarks and all-time clan records.
          </p>
        </div>
        <DataStatus
          lastUpdated={speedrunsRes.lastUpdated}
          isStale={speedrunsRes.isStale || clanRecordsRes.isStale}
          source={speedrunsRes.source}
        />
      </header>

      <Suspense fallback={<RecordsFallback />}>
        <RecordsClient
          speedruns={speedrunsRes.data}
          clanRecords={clanRecordsRes.data}
        />
      </Suspense>
    </div>
  );
}
