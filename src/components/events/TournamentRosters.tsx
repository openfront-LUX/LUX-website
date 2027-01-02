import { Suspense } from "react";
import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { PlayerName } from "@/components/shared/PlayerName";
import { RegionTag } from "@/components/shared/RegionTag";
import type { Tournament } from "@/lib/types";

export function TournamentRosters({
  rosters,
}: {
  rosters: Tournament["rosters"];
}) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-[18px] text-ivory">Team Rosters</h3>
      {rosters.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rosters.map((roster) => (
            <Panel key={roster.team} as="article" className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-separator pb-2.5">
                <h4 className="m-0 font-display text-[17px] text-ivory">
                  {roster.team}
                </h4>
                <span className="text-[11px] text-secondary tabular-nums">
                  {roster.players.length}{" "}
                  {roster.players.length === 1 ? "player" : "players"}
                </span>
              </div>

              <ul className="m-0 grid list-none gap-2 p-0">
                {roster.players.map((player) => {
                  const isCaptain = player.id === roster.captainId;
                  return (
                    <li
                      key={player.id}
                      className="flex items-center justify-between gap-2 rounded-[3px] border border-separator bg-obsidian px-3 py-2 text-[13px]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Suspense
                          fallback={<span className="text-ivory">{player.name}</span>}
                        >
                          <PlayerName player={player} className="truncate" />
                        </Suspense>
                        <RegionTag region={player.region} />
                      </div>
                      {isCaptain ? <Pill variant="gold">Captain</Pill> : null}
                    </li>
                  );
                })}
              </ul>
            </Panel>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No rosters announced"
          message="Team rosters will be published here once entries are confirmed."
        />
      )}
    </div>
  );
}
