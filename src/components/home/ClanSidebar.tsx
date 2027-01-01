import Link from "next/link";
import { CountdownText } from "@/components/shared/CountdownText";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { StatTile } from "@/components/shared/StatTile";
import { WinRateBar } from "@/components/shared/WinRateBar";
import { formatEventType, formatNumber, formatUtcDate } from "@/lib/format";
import type { ClanEvent, ClanSummaryStats, ClanTotals } from "@/lib/types";

interface ClanSidebarProps {
  totals: ClanTotals;
  summary: ClanSummaryStats;
  nextEvent: ClanEvent | null;
}

export function ClanSidebar({ totals, summary, nextEvent }: ClanSidebarProps) {
  return (
    <aside aria-label="Clan summary and next event" className="space-y-4 md:space-y-5">
      <Panel as="section" ariaLabelledBy="clan-summary-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="clan-summary-heading" className="font-display text-[19px] text-ivory">
            Clan Summary
          </h2>
          <Link
            href="/overview"
            className="text-[12px] font-medium text-gold transition-colors hover:text-pale-gold"
          >
            Overview →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatTile label="Members" value={formatNumber(totals.members)} />
          <StatTile label="Clan Elo" value={formatNumber(totals.clanElo)} tone="gold" />
          <StatTile label="All Wins" value={formatNumber(totals.winsAll)} />
          <StatTile
            label="Rank"
            value={totals.clanRank !== null ? `#${totals.clanRank}` : "—"}
          />
        </div>

        <div className="space-y-1.5 border-t border-separator pt-3">
          <span className="block text-[11px] font-medium tracking-[0.04em] text-secondary uppercase">
            Team Win Rate
          </span>
          <WinRateBar winRate={summary.teamWinRate} />
        </div>
      </Panel>

      <Panel as="section" ariaLabelledBy="next-event-heading" className="space-y-3">
        <h2 id="next-event-heading" className="font-display text-[19px] text-ivory">
          Next Event
        </h2>

        {nextEvent ? (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Pill variant="gold">{formatEventType(nextEvent.type)}</Pill>
              <h3 className="font-display text-[18px] leading-snug text-ivory">
                {nextEvent.title}
              </h3>
            </div>

            <div className="grid gap-1.5 rounded-[4px] border border-separator bg-obsidian p-3 text-[12px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-secondary">Starts (UTC)</span>
                <time dateTime={nextEvent.startsAt} className="text-ivory tabular-nums">
                  {formatUtcDate(nextEvent.startsAt)}
                </time>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-secondary">Countdown</span>
                <CountdownText targetIso={nextEvent.startsAt} className="font-medium text-pale-gold" />
              </div>
            </div>

            <Link
              href={nextEvent.signupUrl ?? "/events"}
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[4px] border border-gold bg-gold px-4 text-[13px] font-semibold text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold"
            >
              View event details
            </Link>
          </div>
        ) : (
          <p className="m-0 rounded-[4px] border border-dashed border-separator p-3 text-[13px] text-secondary">
            No upcoming events scheduled.
          </p>
        )}
      </Panel>
    </aside>
  );
}
