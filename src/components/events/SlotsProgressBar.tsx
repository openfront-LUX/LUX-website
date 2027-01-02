export function SlotsProgressBar({
  filled,
  total,
  label,
}: {
  filled: number;
  total: number;
  label: string;
}) {
  const safeTotal = Math.max(1, total);
  const clamped = Math.max(0, Math.min(filled, safeTotal));
  const pct = Math.round((clamped / safeTotal) * 100);
  const isFull = clamped >= safeTotal;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-[12px]">
        <span className="text-secondary">Slots filled</span>
        <span className={`font-medium tabular-nums ${isFull ? "text-pale-gold" : "text-ivory"}`}>
          {filled} / {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={clamped}
        className="h-[6px] w-full overflow-hidden rounded-[2px] bg-[#332F26]"
      >
        <div style={{ width: `${pct}%` }} className="h-full bg-gold" />
      </div>
    </div>
  );
}
