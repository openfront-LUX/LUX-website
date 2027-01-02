import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { formatUtcDate } from "@/lib/format";
import type { ClanEvent } from "@/lib/types";
import { GameNightsSidebar } from "./GameNightsSidebar";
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

export function ClanWarsSchedule({
  clanWars,
  gameNights,
}: {
  clanWars: readonly ClanEvent[];
  gameNights: readonly ClanEvent[];
}) {
  return (
    <div
      id="upcoming-schedule"
      className="grid gap-6 scroll-mt-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-8"
    >
      <section aria-labelledby="clan-wars-heading" className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="clan-wars-heading" className="font-display text-ivory">
            Upcoming Clan Wars
          </h2>
          <span className="text-[12px] text-secondary tabular-nums">
            {clanWars.length} {clanWars.length === 1 ? "fixture" : "fixtures"}
          </span>
        </div>

        {clanWars.length > 0 ? (
          <div className="grid gap-4">
            {clanWars.map((war) => {
              const { day, month } = getDatePartsUtc(war.startsAt);
              return (
                <Panel key={war.id} as="article" className="space-y-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex w-[64px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-control-border bg-obsidian py-2 text-center">
                      <span className="font-display text-[26px] leading-none text-gold tabular-nums">
                        {day}
                      </span>
                      <span className="mt-1 text-[11px] font-semibold tracking-[0.06em] text-secondary uppercase">
                        {month}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-[19px] text-ivory">
                          {war.title}
                        </h3>
                        <Pill variant="selected">Clan War</Pill>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-secondary">
                        <span>
                          Opponent:{" "}
                          <strong className="font-medium text-ivory">
                            {war.opponent ?? "TBD"}
                          </strong>
                        </span>
                        <span>Format: {war.format}</span>
                        <time dateTime={war.startsAt} className="tabular-nums">
                          {formatUtcDate(war.startsAt)}
                        </time>
                      </div>
                    </div>
                  </div>

                  {war.slots ? (
                    <SlotsProgressBar
                      filled={war.slots.filled}
                      total={war.slots.total}
                      label={`${war.title} roster slots filled`}
                    />
                  ) : null}
                </Panel>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No upcoming clan wars"
            message="No inter-clan fixtures are currently scheduled. Check weekly Game Nights or past results below."
          />
        )}
      </section>

      <GameNightsSidebar gameNights={gameNights} />
    </div>
  );
}
