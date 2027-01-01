import type { ReactNode } from "react";

interface StatTileProps {
  label: string;
  value: string | number;
  context?: ReactNode;
  tone?: "default" | "gold";
  className?: string;
}

export function StatTile({
  label,
  value,
  context,
  tone = "default",
  className = "",
}: StatTileProps) {
  return (
    <div
      className={`flex min-w-0 flex-col gap-1 rounded-[4px] border border-separator bg-obsidian p-3.5 md:p-4 ${className}`}
    >
      <span className="truncate text-[11px] font-medium tracking-[0.04em] text-secondary uppercase">
        {label}
      </span>
      <span
        className={`text-right font-display text-[22px] leading-tight tabular-nums md:text-[26px] ${
          tone === "gold" ? "text-pale-gold" : "text-ivory"
        }`}
      >
        {value}
      </span>
      {context ? (
        <span className="text-[12px] leading-snug text-secondary">{context}</span>
      ) : null}
    </div>
  );
}
