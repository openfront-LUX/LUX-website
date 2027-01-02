"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DataTable, type DataTableColumn } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterBar, FilterSelect, FilterTogglePill } from "@/components/shared/FilterBar";
import { Pill } from "@/components/shared/Pill";
import { PlayerName } from "@/components/shared/PlayerName";
import { Tabs } from "@/components/shared/Tabs";
import { formatMilliseconds, formatSpeedrunCategory, formatUtcDate } from "@/lib/format";
import type { ClanRecord, SpeedrunCategory, SpeedrunRecord } from "@/lib/types";
import { ClanRecordsGrid, ReplayLink } from "./ClanRecordsGrid";

type RecordsTab = "speedruns" | "clan";

const RECORD_TABS: readonly { value: RecordsTab; label: string }[] = [
  { value: "speedruns", label: "Speedruns" },
  { value: "clan", label: "Clan Records" },
];

const CATS: readonly { value: "" | SpeedrunCategory; label: string }[] = [
  { value: "", label: "All" },
  { value: "any_solo", label: "Any% Solo" },
  { value: "team_blitz", label: "Team Blitz" },
];

const SPEEDRUN_COLS: readonly DataTableColumn<SpeedrunRecord>[] = [
  {
    id: "rank", label: "Rank", align: "right", stickyLeft: 0,
    headerClassName: "w-[72px] min-w-[72px] max-w-[72px]",
    cellClassName: "w-[72px] min-w-[72px] max-w-[72px]",
    render: (r) => <span className="font-display text-[15px] text-secondary tabular-nums">{r.rank}</span>,
  },
  {
    id: "player", label: "Player", stickyLeft: 72, stickyDivider: true,
    headerClassName: "min-w-[200px]", cellClassName: "min-w-[200px]",
    render: (r) => (
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {r.players.map((p, i) => (
          <span key={p.id} className="inline-flex items-center gap-2">
            <PlayerName player={p} />
            {i < r.players.length - 1 ? <span className="text-secondary">&amp;</span> : null}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: "category", label: "Category",
    render: (r) => <Pill variant={r.category === "any_solo" ? "default" : "selected"}>{formatSpeedrunCategory(r.category)}</Pill>,
  },
  { id: "map", label: "Map", render: (r) => <span className="text-ivory">{r.map}</span> },
  {
    id: "time", label: "Time", align: "right",
    render: (r) => <span className="font-display text-[18px] leading-none text-pale-gold tabular-nums">{formatMilliseconds(r.timeMs)}</span>,
  },
  {
    id: "date", label: "Date (UTC)",
    render: (r) => <span className="whitespace-nowrap text-secondary tabular-nums">{formatUtcDate(r.date, false)}</span>,
  },
  { id: "replay", label: "Replay", align: "right", render: (r) => <ReplayLink url={r.replayUrl} /> },
];

export function RecordsClient({
  speedruns, clanRecords,
}: { speedruns: readonly SpeedrunRecord[]; clanRecords: readonly ClanRecord[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const tab: RecordsTab = sp.get("tab") === "clan" ? "clan" : "speedruns";
  const rawCat = sp.get("cat");
  const cat: "" | SpeedrunCategory = rawCat === "any_solo" || rawCat === "team_blitz" ? rawCat : "";
  const mapFilter = sp.get("map") ?? "";

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const mapOptions = useMemo(
    () => Array.from(new Set(speedruns.map((r) => r.map))).sort().map((m) => ({ value: m, label: m })),
    [speedruns]
  );

  const runs = useMemo(
    () => speedruns.filter((r) => (!cat || r.category === cat) && (!mapFilter || r.map === mapFilter)),
    [speedruns, cat, mapFilter]
  );

  return (
    <div className="space-y-8 md:space-y-12">
      <Tabs items={RECORD_TABS} value={tab} onChange={(t) => updateParams({ tab: t === "speedruns" ? null : t })} ariaLabel="Records sections" />

      {tab === "speedruns" ? (
        <section aria-label="Speedruns" className="space-y-4">
          <FilterBar
            ariaLabel="Speedrun filters"
            trailing={<Pill variant="muted" className="px-2.5 py-1 text-[12px] text-ivory tabular-nums">{runs.length} {runs.length === 1 ? "run" : "runs"}</Pill>}
          >
            <div className="flex flex-wrap items-center gap-2">
              {CATS.map((opt) => (
                <FilterTogglePill key={opt.value || "all"} active={cat === opt.value} onClick={() => updateParams({ cat: opt.value || null })} label={opt.label} />
              ))}
            </div>
            <FilterSelect id="speedrun-map-filter" label="Map" value={mapFilter} onChange={(v) => updateParams({ map: v || null })} options={mapOptions} allLabel="All maps" />
          </FilterBar>

          {runs.length > 0 ? (
            <DataTable columns={SPEEDRUN_COLS} rows={runs} rowKey={(r) => `${r.rank}-${r.category}-${r.map}-${r.date}`} getRankAccent={(r) => r.rank} caption="LUX speedrun leaderboard" />
          ) : (
            <EmptyState
              title="No runs match"
              message="Try switching the speedrun category or selecting a different map."
              action={<button type="button" onClick={() => updateParams({ cat: null, map: null })} className="min-h-[38px] cursor-pointer rounded-[3px] border border-gold/60 bg-selected px-4 py-2 text-[12px] font-medium text-gold hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2">Reset filters</button>}
            />
          )}
        </section>
      ) : (
        <ClanRecordsGrid clanRecords={clanRecords} />
      )}
    </div>
  );
}
