import Link from "next/link";
import type { GameMode } from "@/lib/types";

interface ModeOption {
  value: GameMode;
  label: string;
}

interface GameFiltersProps {
  modes: ModeOption[];
  maps: string[];
  activeMode?: GameMode;
  activeMap?: string;
}

function buildHref(mode?: string, map?: string): string {
  const params = new URLSearchParams();
  if (mode) params.set("mode", mode);
  if (map) params.set("map", map);
  const qs = params.toString();
  return qs ? `/?${qs}#latest-games` : "/#latest-games";
}

function pillClass(active: boolean): string {
  return `inline-flex min-h-[34px] shrink-0 items-center rounded-[4px] border px-3 text-[12px] font-medium whitespace-nowrap transition-colors ${
    active
      ? "border-gold/60 bg-selected text-gold"
      : "border-separator bg-surface text-secondary hover:border-control-border hover:bg-hover hover:text-ivory"
  }`;
}

export function GameFilters({
  modes,
  maps,
  activeMode,
  activeMap,
}: GameFiltersProps) {
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter games by mode">
        <span className="mr-1 text-[11px] font-medium tracking-[0.04em] text-secondary uppercase">
          Mode
        </span>
        <Link
          href={buildHref(undefined, activeMap)}
          scroll={false}
          aria-current={!activeMode ? "true" : undefined}
          className={pillClass(!activeMode)}
        >
          All
        </Link>
        {modes.map((m) => (
          <Link
            key={m.value}
            href={buildHref(m.value, activeMap)}
            scroll={false}
            aria-current={activeMode === m.value ? "true" : undefined}
            className={pillClass(activeMode === m.value)}
          >
            {m.label}
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter games by map">
        <span className="mr-1 text-[11px] font-medium tracking-[0.04em] text-secondary uppercase">
          Map
        </span>
        <Link
          href={buildHref(activeMode, undefined)}
          scroll={false}
          aria-current={!activeMap ? "true" : undefined}
          className={pillClass(!activeMap)}
        >
          All
        </Link>
        {maps.map((map) => (
          <Link
            key={map}
            href={buildHref(activeMode, map)}
            scroll={false}
            aria-current={activeMap === map ? "true" : undefined}
            className={pillClass(activeMap === map)}
          >
            {map}
          </Link>
        ))}
      </div>
    </div>
  );
}
