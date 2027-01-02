"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DataTable, type SortDirection } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterBar, FilterSearchInput, FilterTogglePill } from "@/components/shared/FilterBar";
import { Pill } from "@/components/shared/Pill";
import { Tabs } from "@/components/shared/Tabs";
import type { RosterRow, Timeframe } from "@/lib/types";
import {
  applyTimeframe,
  getRosterSummary,
  isValidMode,
  isValidSortKey,
  isValidTimeframe,
  sortRosterRows,
  TIMEFRAME_DELTA_NOTE,
  TIMEFRAME_TABS,
  MODE_TABS,
  type RosterSortKey,
  type LeaderboardMode,
} from "./rankingsModel";
import { RankingsSummary } from "./RankingsSummary";
import { createRosterColumns } from "./rosterColumns";

interface RankingsClientProps {
  initialRows: readonly RosterRow[];
}

export function RankingsClient({ initialRows }: RankingsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const query = sp.get("q") ?? "";
  const activeOnly = sp.get("active") === "1";
  const regOnly = sp.get("reg") === "1";
  const timeframe: Timeframe = isValidTimeframe(sp.get("tf")) ? (sp.get("tf") as Timeframe) : "all";
  const mode: LeaderboardMode = isValidMode(sp.get("mode")) ? (sp.get("mode") as LeaderboardMode) : "all";
  const sort: RosterSortKey = isValidSortKey(sp.get("sort")) ? (sp.get("sort") as RosterSortKey) : "wins";
  const rawDir = sp.get("dir");
  const dir: SortDirection =
    rawDir === "asc" || rawDir === "desc"
      ? rawDir
      : sort === "rank"
        ? "asc"
        : "desc";

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSort = (colId: string) => {
    if (!isValidSortKey(colId)) return;
    if (sort === colId) updateParams({ sort: colId, dir: dir === "asc" ? "desc" : "asc" });
    else updateParams({ sort: colId, dir: colId === "rank" ? "asc" : "desc" });
  };

  const summary = useMemo(() => getRosterSummary(initialRows), [initialRows]);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = initialRows
      .filter((r) => {
        if (activeOnly && !r.isActive) return false;
        if (regOnly && !r.isRegistered) return false;
        if (
          needle &&
          !r.player.name.toLowerCase().includes(needle) &&
          !r.player.id.toLowerCase().includes(needle)
        ) {
          return false;
        }
        return true;
      })
      .map((r) => applyTimeframe(r, timeframe));
    return sortRosterRows(filtered, sort, dir, mode);
  }, [initialRows, query, activeOnly, regOnly, timeframe, sort, dir, mode]);

  const reset = () =>
    updateParams({ q: null, active: null, reg: null, tf: null, mode: null, sort: null, dir: null });

  const columns = useMemo(() => createRosterColumns(mode), [mode]);

  return (
    <div className="space-y-8 md:space-y-12">
      <RankingsSummary {...summary} />
      <section aria-label="Roster filters and standings" className="space-y-4">
        <FilterBar
          ariaLabel="Roster filters"
          trailing={
            <Pill variant="muted" className="px-2.5 py-1 text-[12px] text-ivory tabular-nums">
              {rows.length} {rows.length === 1 ? "player" : "players"}
            </Pill>
          }
        >
          <FilterSearchInput
            id="roster-search"
            value={query}
            onChange={(v) => updateParams({ q: v || null })}
            placeholder="Search player or ID..."
            ariaLabel="Search player or ID"
          />
          <FilterTogglePill
            active={activeOnly}
            onClick={() => updateParams({ active: activeOnly ? null : "1" })}
            label="Active only"
          />
          <FilterTogglePill
            active={regOnly}
            onClick={() => updateParams({ reg: regOnly ? null : "1" })}
            label="Registered only"
          />
          <Tabs
            items={MODE_TABS}
            value={mode}
            onChange={(v) => updateParams({ mode: v === "all" ? null : v })}
            ariaLabel="Roster mode"
            size="sm"
          />
          <Tabs
            items={TIMEFRAME_TABS}
            value={timeframe}
            onChange={(v) => updateParams({ tf: v === "all" ? null : v })}
            ariaLabel="Roster timeframe"
            size="sm"
          />
        </FilterBar>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-secondary">
          <span>{TIMEFRAME_DELTA_NOTE[timeframe]}.</span>
          <span>All Wins = FFA + Team + 1v1 + 2v2</span>
        </div>

        {rows.length > 0 ? (
          <DataTable
            columns={columns}
            rows={rows}
            rowKey={(r) => r.player.id}
            getRankAccent={(r) => r.rank}
            getRowDimmed={(r) => !r.isActive}
            sort={sort}
            dir={dir}
            onSort={handleSort}
            caption="LUX roster member statistics"
          />
        ) : (
          <EmptyState
            title="No players match"
            message="Adjust your search term or clear active toggle filters to see the full roster."
            action={
              <button
                type="button"
                onClick={reset}
                className="min-h-[38px] cursor-pointer rounded-[3px] border border-gold/60 bg-selected px-4 py-2 text-[12px] font-medium text-gold hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
              >
                Reset filters
              </button>
            }
          />
        )}
      </section>
    </div>
  );
}
