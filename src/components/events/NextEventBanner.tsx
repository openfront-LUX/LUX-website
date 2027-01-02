import Link from "next/link";
import { CountdownText } from "@/components/shared/CountdownText";
import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { formatEventType, formatUtcDate } from "@/lib/format";
import type { ClanEvent } from "@/lib/types";

function getEventCtaHref(event: ClanEvent): string {
  if (!event.signupUrl || event.signupUrl === "/events") {
    return "#upcoming-schedule";
  }
  return event.signupUrl;
}

export function NextEventBanner({ event }: { event: ClanEvent | null }) {
  if (!event) {
    return (
      <section aria-label="Next event">
        <EmptyState
          title="No upcoming events"
          message="There are no clan wars, game nights, or tournaments scheduled right now. Check back soon for the next fixture."
        />
      </section>
    );
  }

  const ctaHref = getEventCtaHref(event);
  const isExternal = ctaHref.startsWith("http");

  return (
    <section aria-labelledby="next-event-banner-heading">
      <Panel className="border-t-[3px] border-t-gold p-5 md:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Pill variant="gold">{formatEventType(event.type)}</Pill>
              <span className="text-[12px] font-medium tracking-[0.04em] text-secondary uppercase">
                Next Scheduled Event
              </span>
            </div>

            <h2
              id="next-event-banner-heading"
              className="font-display text-[24px] leading-tight text-ivory md:text-[32px]"
            >
              {event.title}
            </h2>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-secondary">
              <div className="flex items-center gap-1.5">
                <span>UTC Time:</span>
                <time
                  dateTime={event.startsAt}
                  className="font-medium text-ivory tabular-nums"
                >
                  {formatUtcDate(event.startsAt)}
                </time>
              </div>
              <span aria-hidden="true" className="text-separator">
                |
              </span>
              <span>{event.format}</span>
              {event.opponent ? (
                <>
                  <span aria-hidden="true" className="text-separator">
                    |
                  </span>
                  <span className="text-ivory">vs. {event.opponent}</span>
                </>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-separator pt-4 sm:flex-row sm:items-center sm:justify-between lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="space-y-0.5">
              <span className="block text-[11px] font-medium tracking-[0.05em] text-secondary uppercase">
                Starts In
              </span>
              <div className="font-display text-[28px] leading-none text-pale-gold md:text-[34px]">
                <CountdownText targetIso={event.startsAt} />
              </div>
            </div>

            {isExternal ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold bg-gold px-6 text-[14px] font-semibold whitespace-nowrap text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold"
              >
                Sign up
              </a>
            ) : (
              <Link
                href={ctaHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold bg-gold px-6 text-[14px] font-semibold whitespace-nowrap text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold"
              >
                Sign up
              </Link>
            )}
          </div>
        </div>
      </Panel>
    </section>
  );
}
