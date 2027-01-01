import { formatRegionShort } from "@/lib/format";
import type { Region } from "@/lib/types";

interface RegionTagProps {
  region: Region;
  full?: boolean;
  className?: string;
}

export function RegionTag({
  region,
  full = false,
  className = "",
}: RegionTagProps) {
  return (
    <span
      title={region}
      className={`inline-flex items-center rounded-[2px] border border-separator bg-obsidian px-1.5 py-0.5 text-[11px] leading-[1.2] font-medium tracking-[0.03em] text-secondary uppercase ${className}`}
    >
      {full ? region : formatRegionShort(region)}
    </span>
  );
}
