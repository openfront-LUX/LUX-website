export const revalidate = 60;
import { Suspense } from "react";
import { ClanSidebar } from "@/components/home/ClanSidebar";
import { GameFeed } from "@/components/home/GameFeed";
import { GameFilters } from "@/components/home/GameFilters";
import { HeroActions } from "@/components/home/HeroActions";
import { RecruitmentBand } from "@/components/home/RecruitmentBand";
import { DataStatus } from "@/components/shared/DataStatus";
import {
  getAvailableMaps,
  getClanSummaryStats,
  getClanTotals,
  getEvents,
  getGames,
  getModeOptions,
  getRecruitment,
} from "@/lib/data";
import type { GameMode } from "@/lib/types";

const VALID_MODES = new Set<GameMode>(["1v1_ranked", "2v2", "ffa", "team"]);

function firstParam(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : Array.isArray(value) ? value[0] : undefined;
}

interface HomePageProps {
  searchParams: Promise<{ mode?: string | string[]; map?: string | string[] }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const rawMode = firstParam(params.mode);
  const rawMap = firstParam(params.map);
  const mode = rawMode && VALID_MODES.has(rawMode as GameMode) ? (rawMode as GameMode) : undefined;
  const map = rawMap?.trim() || undefined;

  const [
    gamesRes,
    mapsRes,
    modesRes,
    totalsRes,
    summaryRes,
    eventsRes,
    recruitmentRes,
  ] = await Promise.all([
    getGames({ mode, map, limit: 6 }),
    getAvailableMaps(),
    getModeOptions(),
    getClanTotals(),
    getClanSummaryStats(),
    getEvents({ upcoming: true }),
    getRecruitment(),
  ]);

  const nextEvent = eventsRes.data[0] ?? null;

  return (
    <>
      <section
        aria-labelledby="home-hero-heading"
        className="flex min-h-[calc(100dvh-var(--header-height-mobile)-3rem)] flex-col items-center justify-center overflow-x-clip bg-obsidian px-2 py-8 md:min-h-[calc(100dvh-var(--header-height-desktop)-5rem)] md:py-12"
      >
        <h1 id="home-hero-heading" className="sr-only">
          LUX — OpenFront Clan
        </h1>

        <div className="relative flex w-full max-w-[480px] flex-col items-center justify-center">
          <div className="relative flex w-full items-center justify-center">
            <div
              aria-hidden="true"
              className="lux-hero-glow pointer-events-none absolute -inset-10 sm:-inset-14 md:-inset-16"
            />
            <img
              src="/images/lux.png"
              alt="LUX crest and wordmark"
              width={661}
              height={787}
              decoding="async"
              fetchPriority="high"
              className="lux-hero-logo relative aspect-[661/787] h-auto w-[210px] max-w-full mix-blend-screen select-none sm:w-[250px] md:w-[290px] lg:w-[320px]"
            />
          </div>

          <div className="relative mt-4 flex w-full justify-center md:mt-5">
            <HeroActions />
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 pb-16 sm:px-6 lg:space-y-10 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-8">
          <section
            id="latest-games"
            aria-labelledby="latest-games-heading"
            className="min-w-0 scroll-mt-20 space-y-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="latest-games-heading"
                className="font-display text-[22px] text-ivory md:text-[26px]"
              >
                Latest [LUX] Games
              </h2>
              <DataStatus
                lastUpdated={gamesRes.lastUpdated}
                isStale={gamesRes.isStale}
                source={gamesRes.source}
              />
            </div>

            <Suspense fallback={null}>
              <GameFilters
                modes={modesRes.data}
                maps={mapsRes.data}
                activeMode={mode}
                activeMap={map}
              />
            </Suspense>

            <Suspense
              fallback={
                <div className="rounded-[4px] border border-separator bg-surface p-6 text-center text-[13px] text-secondary">
                  Loading games…
                </div>
              }
            >
              <GameFeed initialPage={gamesRes.data} mode={mode} map={map} />
            </Suspense>
          </section>

          <ClanSidebar
            totals={totalsRes.data}
            summary={summaryRes.data}
            nextEvent={nextEvent}
          />
        </div>

        <RecruitmentBand recruitment={recruitmentRes.data} />
      </div>
    </>
  );
}
