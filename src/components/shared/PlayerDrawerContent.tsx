"use client";

import { formatDuration, formatMode, formatNumber, formatUtcDate } from "@/lib/format";
import type { PlayerProfile } from "@/lib/types";
import { Delta } from "./Delta";
import { Pill } from "./Pill";
import { StatTile } from "./StatTile";
import { WinRateBar } from "./WinRateBar";

interface PlayerDrawerContentProps {
  profile: PlayerProfile;
}

export function PlayerDrawerContent({ profile }: PlayerDrawerContentProps) {
  return (
    <>
      {profile.badges.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {profile.badges.map((b) => (
            <Pill key={b.id} variant="gold">
              {b.label}
            </Pill>
          ))}
        </div>
      ) : null}

      <StatTile
        label="Ranked Elo"
        value={profile.elo !== null ? formatNumber(profile.elo) : "Unranked"}
        tone={profile.elo !== null ? "gold" : "default"}
        context={
          profile.elo !== null
            ? "Verified [LUX] ranked rating"
            : "Complete ranked placements to calibrate"
        }
      />

      <section aria-labelledby="drawer-modes-heading" className="space-y-2.5">
        <h3
          id="drawer-modes-heading"
          className="font-sans text-[11px] font-medium tracking-[0.04em] text-secondary uppercase"
        >
          Win Rate by Mode
        </h3>
        <div className="space-y-2.5 rounded-[4px] border border-separator bg-obsidian p-3.5">
          {profile.modes.map((m) => (
            <WinRateBar
              key={m.mode}
              label={formatMode(m.mode)}
              winRate={m.winRate}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="drawer-games-heading" className="space-y-2.5">
        <h3
          id="drawer-games-heading"
          className="font-sans text-[11px] font-medium tracking-[0.04em] text-secondary uppercase"
        >
          Recent Games ({profile.recentGames.length})
        </h3>
        {profile.recentGames.length === 0 ? (
          <p className="m-0 rounded-[4px] border border-dashed border-separator p-3 text-[12px] text-secondary">
            No recent [LUX] matches logged yet.
          </p>
        ) : (
          <ul className="m-0 list-none space-y-2 p-0">
            {profile.recentGames.map((g) => (
              <li
                key={g.id}
                className={`rounded-[3px] border border-separator border-l-[3px] bg-obsidian p-3 ${
                  g.result === "victory"
                    ? "border-l-positive"
                    : "border-l-negative"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-medium text-ivory">
                    {formatMode(g.mode)} · {g.map}
                  </span>
                  <span className="text-secondary tabular-nums">
                    {formatDuration(g.durationSec)}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 text-[12px]">
                  <span className="text-secondary tabular-nums">
                    {formatUtcDate(g.playedAt)}
                  </span>
                  {g.scoreDelta ? (
                    <Delta
                      value={g.scoreDelta.value}
                      suffix={g.scoreDelta.kind === "elo" ? "Elo" : "pts"}
                    />
                  ) : (
                    <span className="text-secondary">—</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
