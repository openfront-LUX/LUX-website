import type { BracketMatch } from "@/lib/types";

function getMatchWinner(match: BracketMatch): "A" | "B" | null {
  if (match.scoreA === null || match.scoreB === null) return null;
  if (match.scoreA > match.scoreB) return "A";
  if (match.scoreB > match.scoreA) return "B";
  return null;
}

export function BracketMatchCard({
  match,
  placeholderIndex,
}: {
  match: BracketMatch | null;
  placeholderIndex?: number;
}) {
  if (!match) {
    return (
      <div className="rounded-[4px] border border-dashed border-separator bg-obsidian/70 px-3.5 py-3 text-[12px] text-secondary">
        <div className="flex items-center justify-between gap-2 py-1">
          <span>TBD</span>
          <span className="tabular-nums">—</span>
        </div>
        <div className="my-1 border-t border-separator/70" />
        <div className="flex items-center justify-between gap-2 py-1">
          <span>TBD</span>
          <span className="tabular-nums">—</span>
        </div>
        {typeof placeholderIndex === "number" ? (
          <span className="sr-only">Awaiting match {placeholderIndex + 1}</span>
        ) : null}
      </div>
    );
  }

  const winner = getMatchWinner(match);

  const renderSlot = (team: string | null, score: number | null, isWinner: boolean) => (
    <div
      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 ${
        isWinner ? "border-l-2 border-l-gold bg-selected/60 text-gold" : "text-ivory"
      }`}
    >
      <span
        className={`min-w-0 truncate ${
          isWinner
            ? "font-semibold text-gold"
            : team
              ? "font-medium text-ivory"
              : "text-secondary"
        }`}
      >
        {team ?? "TBD"}
      </span>
      <span
        className={`shrink-0 tabular-nums ${
          isWinner ? "font-semibold text-pale-gold" : "text-secondary"
        }`}
      >
        {score !== null ? score : "—"}
      </span>
    </div>
  );

  return (
    <div className="overflow-hidden rounded-[4px] border border-separator bg-obsidian text-[13px]">
      {renderSlot(match.teamA, match.scoreA, winner === "A")}
      <div className="border-t border-separator" />
      {renderSlot(match.teamB, match.scoreB, winner === "B")}
    </div>
  );
}
