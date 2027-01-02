"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DataTable, type SortDirection } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterBar, FilterSearchInput, FilterTogglePill } from "@/components/shared/FilterBar";
import { Pill } from "@/components/shared/Pill";
import { Tabs } from "@/components/shared/Tabs";
import type { Region, RosterRow, Timeframe } from "@/lib/types";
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


const PAGE_SIZE = 10;

export function RankingsClient({ initialRows }: RankingsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const query = sp.get("q") ?? "";
  const activeOnly = sp.get("active") === "1";
  const regOnly = sp.get("reg") === "1";
  const regionFilter = (sp.get("region") ?? "ALL") as "ALL" | Region;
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

  const activeExtraFilters =
    (activeOnly ? 1 : 0) + (regOnly ? 1 : 0) + (regionFilter !== "ALL" ? 1 : 0);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    setVisibleCount(PAGE_SIZE);
  };

  const handleSort = (colId: string) => {
    if (!isValidSortKey(colId)) return;
    if (sort === colId) updateParams({ sort: colId, dir: dir === "asc" ? "desc" : "asc" });
    else updateParams({ sort: colId, dir: colId === "rank" ? "asc" : "desc" });
  };

  const summary = useMemo(() => getRosterSummary(initialRows), [initialRows]);
  const REGIONS = useMemo(() => ["ALL" as const, ...Array.from(new Set(initialRows.map((r) => r.player.region)))], [initialRows]);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = initialRows
      .filter((r) => {
        if (activeOnly && !r.isActive) return false;
        if (regOnly && !r.isRegistered) return false;
        if (regionFilter !== "ALL" && r.player.region !== regionFilter) return false;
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
  }, [initialRows, query, activeOnly, regOnly, regionFilter, timeframe, sort, dir, mode]);

  const visibleRows = useMemo(() => rows.slice(0, visibleCount), [rows, visibleCount]);
  const remaining = Math.max(0, rows.length - visibleRows.length);

  const reset = () =>
    updateParams({
      q: null,
      active: null,
      reg: null,
      region: null,
      tf: null,
      mode: null,
      sort: null,
      dir: null,
    });

  const columns = useMemo(() => createRosterColumns(mode), [mode]);

  return (
    <div className="space-y-8 md:space-y-12">
      <RankingsSummary {...summary} />
      <section aria-label="Roster filters and standings" className="space-y-4">
        <FilterBar
          ariaLabel="Roster filters"
          trailing={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 text-[12px] font-medium transition-colors ${
                  filtersOpen || activeExtraFilters > 0
                    ? "border-gold/60 bg-selected text-gold"
                    : "border-separator bg-surface text-secondary hover:border-control-border hover:bg-hover hover:text-ivory"
                }`}
              >
                <span>Filters</span>
                {activeExtraFilters > 0 && (
                  <span className="rounded-[3px] bg-gold px-1.5 py-0.2 text-[10px] font-bold text-[#181204]">
                    {activeExtraFilters}
                  </span>
                )}
                <span aria-hidden="true" className="text-[10px]">
                  {filtersOpen ? "▲" : "▼"}
                </span>
              </button>
              <Pill variant="muted" className="px-2.5 py-1 text-[12px] text-ivory tabular-nums">
                {rows.length} {rows.length === 1 ? "player" : "players"}
              </Pill>
            </div>
          }
        >
          <FilterSearchInput
            id="roster-search"
            value={query}
            onChange={(v) => updateParams({ q: v || null })}
            placeholder="Search player or ID..."
            ariaLabel="Search player or ID"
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

        {filtersOpen && (
          <div className="grid gap-4 rounded-[4px] border border-separator bg-surface p-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <p className="m-0 text-[11px] font-semibold tracking-wider text-secondary uppercase">
                Membership Status
              </p>
              <div className="flex flex-wrap gap-2">
                <FilterTogglePill
                  active={activeOnly}
                  onClick={() => updateParams({ active: activeOnly ? null : "1" })}
                  label="Active only"
                />
                <FilterTogglePill
                  active={regOnly}
                  onClick={() => updateParams({ reg: regOnly ? null : "1" })}
                  label="Registered only (Discord)"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="m-0 text-[11px] font-semibold tracking-wider text-secondary uppercase">
                Region
              </p>
              <div className="flex flex-wrap gap-1.5">
                {REGIONS.map((reg) => {
                  const active = regionFilter === reg;
                  return (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => updateParams({ region: reg === "ALL" ? null : reg })}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center rounded-[4px] border px-3 text-[12px] font-medium transition-colors ${
                        active
                          ? "border-gold/60 bg-selected text-gold"
                          : "border-separator bg-surface text-secondary hover:border-control-border hover:bg-hover hover:text-ivory"
                      }`}
                    >
                      {reg === "ALL" ? "All regions" : reg}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-secondary">
          <span>{TIMEFRAME_DELTA_NOTE[timeframe]}.</span>
          <span>Wins dynamically follow selected mode &amp; timeframe</span>
        </div>

        {visibleRows.length > 0 ? (
          <div className="space-y-4">
            <DataTable
              columns={columns}
              rows={visibleRows}
              rowKey={(r) => r.player.id}
              getRankAccent={(r) => r.rank}
              getRowDimmed={(r) => !r.isActive}
              sort={sort}
              dir={dir}
              onSort={handleSort}
              caption="LUX roster member statistics"
            />
            {remaining > 0 && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-control-border bg-control px-6 text-[13px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  Load more ({remaining} remaining)
                </button>
              </div>
            )}
          </div>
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
