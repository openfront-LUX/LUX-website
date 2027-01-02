import { ClanWarsSchedule } from "@/components/events/ClanWarsSchedule";
import { NextEventBanner } from "@/components/events/NextEventBanner";
import { PastResultsTable } from "@/components/events/PastResultsTable";
import { TournamentSection } from "@/components/events/TournamentSection";
import { DataStatus } from "@/components/shared/DataStatus";
import { PageHeader } from "@/components/shared/PageHeader";
import { getEventResults, getEvents, getTournament } from "@/lib/data";

export const metadata = {
  title: "Events",
  description:
    "Upcoming [LUX] clan wars, weekly game nights, tournament brackets, and past results.",
};

export default async function EventsPage() {
  const [eventsRes, tournamentRes, resultsRes] = await Promise.all([
    getEvents({ upcoming: true }),
    getTournament(),
    getEventResults(),
  ]);

  const upcomingEvents = eventsRes.data;
  const nextEvent = upcomingEvents[0] ?? null;
  const clanWars = upcomingEvents.filter((ev) => ev.type === "clan_war");
  const gameNights = upcomingEvents.filter((ev) => ev.type === "game_night");
  const tournament = tournamentRes.data;
  const pastResults = resultsRes.data;

  const isStale =
    eventsRes.isStale || tournamentRes.isStale || resultsRes.isStale;

  return (
    <div className="space-y-8 md:space-y-12">
      <PageHeader
        title="Clan Events"
        headingId="events-heading"
        description="Scheduled [LUX] clan wars, weekly game nights, active tournament brackets, and series results."
        meta={
          <DataStatus
            lastUpdated={eventsRes.lastUpdated}
            isStale={isStale}
            source={eventsRes.source}
          />
        }
      />

      <NextEventBanner event={nextEvent} />

      <ClanWarsSchedule clanWars={clanWars} gameNights={gameNights} />

      <TournamentSection tournament={tournament} />

      <section aria-labelledby="past-results-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="past-results-heading" className="font-display text-ivory">
            Past Results
          </h2>
          <span className="text-[12px] text-secondary tabular-nums">
            {pastResults.length}{" "}
            {pastResults.length === 1 ? "series" : "series"}
          </span>
        </div>
        <PastResultsTable results={pastResults} />
      </section>
    </div>
  );
}
