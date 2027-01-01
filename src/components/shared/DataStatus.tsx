import { formatUtcTimestamp } from "@/lib/format";
import { Pill } from "./Pill";

interface DataStatusProps {
  lastUpdated: string;
  isStale: boolean;
  source: "mock" | "live";
  className?: string;
}

export function DataStatus({
  lastUpdated,
  isStale,
  source,
  className = "",
}: DataStatusProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 text-[12px] text-secondary ${className}`}
    >
      <span className="tabular-nums">
        Updated {formatUtcTimestamp(lastUpdated)}
      </span>
      {isStale ? <Pill variant="negative">Stale</Pill> : null}
      {source === "mock" ? <Pill variant="gold">Sample data</Pill> : null}
    </div>
  );
}
