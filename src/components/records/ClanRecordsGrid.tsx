import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { PlayerName } from "@/components/shared/PlayerName";
import { formatMilliseconds, formatMode, formatNumber, formatUtcDate } from "@/lib/format";
import type { ClanRecord } from "@/lib/types";

const RECORD_LABELS: Record<ClanRecord["key"], string> = {
  fastest_1v1: "Fastest 1v1 Win",
  fastest_team: "Fastest Team Win",
  elo_peak: "Highest Elo Peak",
  win_streak: "Longest Win Streak",
  most_caps: "Most Caps in a Match",
};

function formatRecordValue(record: ClanRecord): string {
  if (record.unit === "ms") return formatMilliseconds(record.value);
  if (record.unit === "wins") return `${formatNumber(record.value)} wins`;
  if (record.unit === "caps") return `${formatNumber(record.value)} caps`;
  return `${formatNumber(record.value)} Elo`;
}

export function ReplayLink({ url }: { url: string | null }) {
  if (!url) {
    return <span className="text-[12px] text-secondary/75">No replay</span>;
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex rounded-[2px] focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
    >
      <Pill variant="gold" className="transition-colors hover:border-gold hover:text-gold">
        <span>Replay</span>
        <span aria-hidden="true">↗</span>
      </Pill>
    </a>
  );
}

export function ClanRecordsGrid({ clanRecords }: { clanRecords: readonly ClanRecord[] }) {
  return (
    <section
      aria-label="Clan records"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 min-[1100px]:grid-cols-3 md:gap-5"
    >
      {clanRecords.map((rec) => (
        <Panel key={rec.key} as="article" className="flex flex-col justify-between gap-5 p-4 md:p-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-sans text-[12px] font-medium tracking-[0.05em] text-secondary uppercase">
                {RECORD_LABELS[rec.key]}
              </h2>
              <div className="flex flex-wrap justify-end gap-1.5">
                {rec.mode ? <Pill variant="muted">{formatMode(rec.mode)}</Pill> : null}
                {rec.map ? <Pill variant="default">{rec.map}</Pill> : null}
              </div>
            </div>
            <p className="m-0 font-display text-[28px] leading-tight text-gold tabular-nums md:text-[32px]">
              {formatRecordValue(rec)}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]">
              {rec.holders.map((h, i) => (
                <span key={h.id} className="inline-flex items-center gap-2">
                  <PlayerName player={h} />
                  {i < rec.holders.length - 1 ? <span className="text-secondary">&amp;</span> : null}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-separator pt-3">
            <span className="text-[12px] text-secondary tabular-nums">
              {formatUtcDate(rec.date, false)}
            </span>
            <ReplayLink url={rec.replayUrl} />
          </div>
        </Panel>
      ))}
    </section>
  );
}
