import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import type { Tournament } from "@/lib/types";
import { BracketMatchCard } from "./BracketMatchCard";
import { TournamentRosters } from "./TournamentRosters";

const ROUNDS = [
  { round: 1, short: "QF", label: "Quarterfinals (QF)", placeholderCount: 2 },
  { round: 2, short: "SF", label: "Semifinals (SF)", placeholderCount: 2 },
  { round: 3, short: "Final", label: "Final", placeholderCount: 1 },
] as const;

export function TournamentSection({ tournament }: { tournament: Tournament | null }) {
  if (!tournament) {
    return (
      <section aria-labelledby="tournament-heading" className="space-y-4">
        <h2 id="tournament-heading" className="font-display text-ivory">
          Tournament Bracket
        </h2>
        <EmptyState
          title="No active tournament"
          message="Bracket matchups and team rosters will appear here once the next clan tournament is scheduled."
        />
      </section>
    );
  }

  const matchesByRound = ROUNDS.map((roundMeta) => ({
    ...roundMeta,
    matches: tournament.matches
      .filter((m) => m.round === roundMeta.round)
      .sort((a, b) => a.order - b.order),
  }));

  return (
    <section aria-labelledby="tournament-heading" className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="space-y-1">
          <h2 id="tournament-heading" className="font-display text-ivory">
            {tournament.title}
          </h2>
          <p className="m-0 text-[13px] text-secondary">
            Advancing winners are highlighted in gold.
          </p>
        </div>
        <Pill variant="gold">Bracket</Pill>
      </div>

      {/* >= 768px: QF, SF, Final columns */}
      <Panel className="hidden md:block">
        <div className="grid grid-cols-3 gap-4 lg:gap-6">
          {matchesByRound.map((group) => (
            <div key={group.round} className="flex min-w-0 flex-col gap-3">
              <div className="flex items-center justify-between border-b border-separator pb-2">
                <h3 className="font-display text-[15px] text-pale-gold">
                  {group.label}
                </h3>
                <span className="text-[11px] font-medium tracking-[0.04em] text-secondary uppercase">
                  {group.short}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-around gap-3">
                {group.matches.length > 0
                  ? group.matches.map((match) => (
                      <BracketMatchCard key={match.id} match={match} />
                    ))
                  : Array.from({ length: group.placeholderCount }, (_, idx) => (
                      <BracketMatchCard
                        key={`placeholder-${group.round}-${idx}`}
                        match={null}
                        placeholderIndex={idx}
                      />
                    ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* < 768px: List by round */}
      <div className="space-y-4 md:hidden">
        {matchesByRound.map((group) => (
          <Panel key={group.round} className="space-y-3">
            <div className="flex items-center justify-between border-b border-separator pb-2">
              <h3 className="font-display text-[16px] text-pale-gold">
                {group.label}
              </h3>
              <Pill variant="muted">{group.short}</Pill>
            </div>
            {group.matches.length > 0 ? (
              <div className="space-y-2.5">
                {group.matches.map((match) => (
                  <BracketMatchCard key={match.id} match={match} />
                ))}
              </div>
            ) : (
              <p className="m-0 text-[12px] text-secondary">
                Matchups pending earlier round results.
              </p>
            )}
          </Panel>
        ))}
      </div>

      <TournamentRosters rosters={tournament.rosters} />
    </section>
  );
}
