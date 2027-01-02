import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { formatUtcDate } from "@/lib/format";
import type { ClanEvent } from "@/lib/types";
import { SlotsProgressBar } from "./SlotsProgressBar";

function getDatePartsUtc(iso: string): { day: string; month: string } {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { day: "—", month: "UTC" };
  const months = [
    "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
  ];
  return {
    day: String(d.getUTCDate()).padStart(2, "0"),
    month: months[d.getUTCMonth()],
  };
}

export function GameNightsSidebar({
  gameNights,
}: {
  gameNights: readonly ClanEvent[];
}) {
  return (
    <aside aria-labelledby="game-nights-heading" className="min-w-0">
      <Panel as="section" className="space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-separator pb-3">
          <h2 id="game-nights-heading" className="font-display text-[19px] text-ivory">
            Weekly Game Nights
          </h2>
          <Pill variant="gold">UTC</Pill>
        </div>

        {gameNights.length > 0 ? (
          <div className="space-y-3">
            {gameNights.map((night) => {
              const { day, month } = getDatePartsUtc(night.startsAt);
              return (
                <div
                  key={night.id}
                  className="space-y-2.5 rounded-[4px] border border-separator bg-obsidian p-3.5"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex w-[44px] shrink-0 flex-col items-center rounded-[3px] border border-control-border bg-surface py-1.5 text-center">
                      <span className="font-display text-[18px] leading-none text-gold tabular-nums">
                        {day}
                      </span>
                      <span className="mt-0.5 text-[10px] font-medium text-secondary uppercase">
                        {month}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="font-medium text-ivory">{night.title}</div>
                      <div className="text-[12px] text-secondary">{night.format}</div>
                      <time
                        dateTime={night.startsAt}
                        className="block text-[12px] text-pale-gold tabular-nums"
                      >
                        {formatUtcDate(night.startsAt)}
                      </time>
                    </div>
                  </div>

                  {night.slots ? (
                    <SlotsProgressBar
                      filled={night.slots.filled}
                      total={night.slots.total}
                      label={`${night.title} slots filled`}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No game nights listed"
            message="Weekly custom lobbies will appear here once posted."
          />
        )}
      </Panel>
    </aside>
  );
}
