"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import type { GameMode } from "@/lib/types";

interface ModeOption {
  value: GameMode;
  label: string;
}

const TIMEFRAMES = ["All time", "Last hour", "Last 24 hours", "Last 7 days", "Last 30 days"] as const;
const PLAYER_BUCKETS = ["Any", "1–7", "8–15", "16–29", "30–49", "50+"] as const;
const OUTCOMES = ["Any", "Wins only", "Losses only"] as const;

interface GameFiltersProps {
  modes: ModeOption[];
  maps?: string[];
  activeMode?: GameMode;
  activeMap?: string;
}

function pillClass(active: boolean): string {
  return `inline-flex min-h-[34px] shrink-0 cursor-pointer items-center rounded-[4px] border px-3 text-[12px] font-medium whitespace-nowrap transition-colors ${
    active
      ? "border-gold/60 bg-selected text-gold"
      : "border-separator bg-surface text-secondary hover:border-control-border hover:bg-hover hover:text-ivory"
  }`;
}

export function GameFilters({ modes, activeMode }: GameFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false);

  const activeTf = sp.get("tf") ?? "All time";
  const regOnly = sp.get("reg") === "1";
  const players = sp.get("players") ?? "Any";
  const outcome = sp.get("outcome") ?? "Any";

  const activeFilterCount = (players !== "Any" ? 1 : 0) + (outcome !== "Any" ? 1 : 0);

  const updateParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(sp.toString());
    if (v) next.set(k, v);
    else next.delete(k);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter games by mode">
          <button
            type="button"
            onClick={() => updateParam("mode", null)}
            aria-pressed={!activeMode}
            className={pillClass(!activeMode)}
          >
            All
          </button>
          {modes.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => updateParam("mode", m.value)}
              aria-pressed={activeMode === m.value}
              className={pillClass(activeMode === m.value)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by timeframe"
            value={activeTf}
            onChange={(e) => updateParam("tf", e.target.value === "All time" ? null : e.target.value)}
            className="min-h-[34px] cursor-pointer rounded-[4px] border border-separator bg-surface px-2.5 text-[12px] font-medium text-ivory transition-colors hover:border-control-border focus:border-gold focus:outline-none"
          >
            {TIMEFRAMES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => updateParam("reg", regOnly ? null : "1")}
            aria-pressed={regOnly}
            title="Show only Discord-verified [LUX] members"
            className={pillClass(regOnly)}
          >
            Registered only
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 text-[12px] font-medium transition-colors ${
              open || activeFilterCount > 0
                ? "border-gold/60 bg-selected text-gold"
                : "border-separator bg-surface text-secondary hover:border-control-border hover:bg-hover hover:text-ivory"
            }`}
          >
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="rounded-[3px] bg-gold px-1.5 py-0.2 text-[10px] font-bold text-[#181204]">
                {activeFilterCount}
              </span>
            )}
            <span aria-hidden="true" className="text-[10px]">{open ? "▲" : "▼"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="grid gap-4 rounded-[4px] border border-separator bg-surface p-3.5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <p className="m-0 text-[11px] font-semibold tracking-wider text-secondary uppercase">Players</p>
            <div className="flex flex-wrap gap-1.5">
              {PLAYER_BUCKETS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => updateParam("players", b === "Any" ? null : b)}
                  className={pillClass(players === b)}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="m-0 text-[11px] font-semibold tracking-wider text-secondary uppercase">Outcome</p>
            <div className="flex flex-wrap gap-1.5">
              {OUTCOMES.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => updateParam("outcome", o === "Any" ? null : o)}
                  className={pillClass(outcome === o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
