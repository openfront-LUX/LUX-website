"use client";

import { formatDuration, formatMode, formatUtcDate } from "@/lib/format";
import type { GameSummary } from "@/lib/types";
import { Delta } from "./Delta";
import { GameRowActions } from "./GameRowActions";
import { Pill } from "./Pill";
import { PlayerName } from "./PlayerName";

interface GameRowProps {
  game: GameSummary;
  compact?: boolean;
}

export function GameRow({ game, compact = false }: GameRowProps) {
  const isVictory = game.result === "victory";
  const ratio = `${game.luxCount}/${game.playerCount}`;

  return (
    <article
      className={`rounded-[4px] border border-separator border-l-[3px] bg-surface ${
        isVictory ? "border-l-positive" : "border-l-negative"
      } ${compact ? "px-3.5 py-3" : "p-4 md:p-5"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <div className="flex flex-wrap items-center gap-2">
          <Pill variant={isVictory ? "positive" : "negative"}>
            {isVictory ? "Victory" : "Defeat"}
          </Pill>
          <span className="font-medium text-ivory">{formatMode(game.mode)}</span>
          <span aria-hidden="true" className="text-separator">·</span>
          <span className="text-secondary">{game.map}</span>
        </div>
        <div className="flex items-center gap-2 text-secondary tabular-nums">
          <span>{formatDuration(game.durationSec)}</span>
          <span aria-hidden="true" className="text-separator">·</span>
          <time dateTime={game.playedAt}>{formatUtcDate(game.playedAt)}</time>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
          <PlayerName
            player={game.player}
            className={compact ? "text-[16px]" : "text-[18px] md:text-[20px]"}
          />
          <span className="text-[12px] text-secondary tabular-nums">
            {game.playerCount} players
          </span>
          <span className="text-[12px] text-pale-gold tabular-nums">
            [LUX] {ratio}
          </span>
        </div>
        <div className="text-right text-[14px] tabular-nums">
          {game.scoreDelta ? (
            <Delta
              value={game.scoreDelta.value}
              suffix={game.scoreDelta.kind === "elo" ? "Elo" : "win score"}
            />
          ) : (
            <span className="text-secondary">—</span>
          )}
        </div>
      </div>

      {!compact ? <GameRowActions game={game} /> : null}
    </article>
  );
}
