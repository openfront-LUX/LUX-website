import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clan Overview | [LUX]",
  description: "Live [LUX] clan totals, Discord voice activity, upcoming game nights, and community tools.",
};

export const revalidate = 60;
import { Suspense } from "react";
import Link from "next/link";
import { DataStatus } from "@/components/shared/DataStatus";
import { GameRow } from "@/components/shared/GameRow";
import { StatTile } from "@/components/shared/StatTile";
import {
  getClanTotals,
  getDiscordWidget,
  getEvents,
  getGames,
  getHighlights,
  getLinks,
} from "@/lib/data";

export default async function OverviewPage() {
  const [
    totalsRes,
    discordRes,
    eventsRes,
    highlightsRes,
    gamesRes,
    linksRes,
  ] = await Promise.all([
    getClanTotals(),
    getDiscordWidget(),
    getEvents({ upcoming: true }),
    getHighlights(),
    getGames({ limit: 5 }),
    getLinks(),
  ]);

  const totals = totalsRes.data;
  const discord = discordRes.data;
  const events = eventsRes.data;
  const highlights = highlightsRes.data.slice(0, 3);
  const games = gamesRes.data.items;
  const links = linksRes.data;

  return (
    <div className="lux-overview-grid mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Head */}
      <header className="lux-area-head flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            [LUX] Clan Overview
          </h1>
          <DataStatus
            lastUpdated={gamesRes.lastUpdated}
            isStale={gamesRes.isStale}
            source={gamesRes.source}
          />
        </div>
        <div className="border-l-4 border-[#d4af37] bg-white/[0.03] px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-200 uppercase">
          ONLY GAMES PLAYED WITH THE [LUX] TAG ARE COUNTED
        </div>
      </header>

      {/* Discord */}
      <section
        aria-labelledby="discord-heading"
        className="lux-area-discord flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 id="discord-heading" className="text-sm font-semibold tracking-wider text-zinc-200 uppercase">
              Discord
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {discord.onlineCount} online
            </span>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            {discord.channels.map((ch) => (
              <div
                key={ch.id}
                className="flex flex-col gap-1 rounded-lg border border-white/5 bg-black/30 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold tracking-wide text-zinc-200 uppercase">
                    <span className="text-zinc-500" aria-hidden="true">
                      {ch.kind === "voice" ? "🔊" : "#"}
                    </span>
                    {ch.name}
                  </span>
                  <span className="font-medium text-zinc-400">
                    {ch.connected !== undefined ? `${ch.connected} in VC` : ch.kind.toUpperCase()}
                  </span>
                </div>
                {ch.members && ch.members.length > 0 && (
                  <p className="m-0 pl-5 text-[11px] leading-snug text-[#B4AD9E]">
                    {ch.members.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <a
          href={discord.inviteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-lg bg-[#d4af37] px-4 py-2.5 text-center text-sm font-bold text-black transition hover:bg-[#e5c158]"
        >
          Join Server
        </a>
      </section>

      {/* Game Nights */}
      <section
        aria-labelledby="nights-heading"
        className="lux-area-nights flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="nights-heading" className="text-sm font-semibold tracking-wider text-zinc-200 uppercase">
            Game Nights
          </h2>
          {events.length > 0 && (
            <span className="rounded bg-[#d4af37]/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#d4af37] uppercase">
              Next UTC
            </span>
          )}
        </div>
        {events.length > 0 ? (
          <div className="flex flex-col gap-2">
            {events.map((ev) => {
              const utcTime = new Date(ev.startsAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
                timeZone: "UTC",
              });
              return (
                <div key={ev.id} className="rounded-lg border border-white/5 bg-black/30 p-3">
                  <div className="text-sm font-semibold text-white">{ev.title}</div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-xs text-zinc-400">
                    <span>{utcTime} UTC</span>
                    <span>{ev.format}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-zinc-400">No upcoming game nights scheduled.</p>
        )}
      </section>

      {/* Clan Totals */}
      <section
        aria-labelledby="totals-heading"
        className="lux-area-totals flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
      >
        <h2 id="totals-heading" className="text-sm font-semibold tracking-wider text-zinc-200 uppercase">
          Clan Totals
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          <StatTile label="Members" value={totals.members} />
          <StatTile label="Clan Elo" value={totals.clanElo} />
          <StatTile label="1v1 Wins" value={totals.wins1v1} />
          <StatTile label="2v2 Wins" value={totals.wins2v2} />
          <StatTile label="Team Wins" value={totals.winsTeam} />
          <StatTile label="All Wins" value={totals.winsAll} />
          <StatTile label="Caps" value={totals.caps} />
          <StatTile label="Plutonium" value={totals.plutonium} />
        </div>
      </section>

      {/* Center: Highlights + Recent Games */}
      <section
        aria-labelledby="center-heading"
        className="lux-area-center flex flex-col gap-4"
      >
        <h2 id="center-heading" className="sr-only">
          Highlights and Recent Games
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.id}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
                {h.label}
              </div>
              <div className="mt-1 text-lg font-bold text-white">{h.value}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-200 uppercase">
              Recent Games
            </h3>
            <Link
              href="/"
              className="text-xs font-medium text-[#d4af37] transition hover:underline"
            >
              View all -&gt;
            </Link>
          </div>
          <Suspense fallback={<div className="py-6 text-center text-xs text-zinc-500">Loading games...</div>}>
            <div className="flex flex-col divide-y divide-white/5">
              {games.map((game) => (
                <GameRow key={game.id} game={game} compact />
              ))}
            </div>
          </Suspense>
        </div>
      </section>

      {/* Useful Links */}
      <section
        aria-labelledby="links-heading"
        className="lux-area-links rounded-[4px] border border-[#332F26] bg-[#141310]"
      >
        <div className="border-b border-[#332F26] px-4 py-3.5">
          <h2 id="links-heading" className="text-[12px] font-semibold tracking-wider text-[#DBB664] uppercase">
            Useful Links
          </h2>
        </div>
        {links.length > 0 ? (
          <ul className="divide-y divide-[#332F26]">
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block px-4 py-3 transition-colors hover:bg-[#241F15] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FFF3D2]"
                >
                  <div className="flex items-center gap-1.5 text-[14px] font-medium text-[#F2EDE0] group-hover:text-[#DBB664]">
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="text-[12px] text-[#B4AD9E] group-hover:text-[#DBB664]">
                      ↗
                    </span>
                  </div>
                  {link.description && (
                    <p className="mt-0.5 text-[12px] leading-snug text-[#B4AD9E]">
                      {link.description}
                    </p>
                  )}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-4">
            <div className="flex min-h-[100px] items-center justify-center rounded-[4px] border border-dashed border-[#332F26] px-3 py-6 text-center text-xs text-[#B4AD9E]">
              Links coming soon
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
