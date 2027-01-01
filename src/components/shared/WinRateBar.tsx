import { formatWinRate } from "@/lib/format";

interface WinRateBarProps {
  /** Win rate in range 0–1, or null if no games have been played. */
  winRate: number | null;
  label?: string;
  className?: string;
}

export function WinRateBar({
  winRate,
  label,
  className = "",
}: WinRateBarProps) {
  const hasGames = winRate !== null && !Number.isNaN(winRate);
  const clamped = hasGames ? Math.max(0, Math.min(1, winRate)) : 0;
  const winPct = clamped * 100;
  const lossPct = 100 - winPct;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {label ? (
        <span className="w-16 shrink-0 text-[12px] text-secondary">{label}</span>
      ) : null}

      <div
        role={hasGames ? "meter" : undefined}
        aria-label={label ? `${label} win rate` : "Win rate"}
        aria-valuemin={hasGames ? 0 : undefined}
        aria-valuemax={hasGames ? 100 : undefined}
        aria-valuenow={hasGames ? Math.round(winPct) : undefined}
        className="flex h-[6px] min-w-0 flex-1 overflow-hidden rounded-[2px] bg-separator"
      >
        {hasGames ? (
          <>
            <span
              style={{ width: `${winPct}%` }}
              className="h-full bg-positive"
            />
            <span
              style={{ width: `${lossPct}%` }}
              className="h-full bg-negative"
            />
          </>
        ) : null}
      </div>

      <span className="w-[46px] shrink-0 text-right text-[12px] font-medium text-ivory tabular-nums">
        {hasGames ? formatWinRate(clamped) : "—"}
      </span>
    </div>
  );
}
