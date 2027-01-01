"use client";

import { useState } from "react";
import type { GameSummary } from "@/lib/types";

interface GameRowActionsProps {
  game: GameSummary;
}

export function GameRowActions({ game }: GameRowActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const target =
      game.replayUrl ??
      `${window.location.origin}/?game=${encodeURIComponent(game.id)}`;
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-separator pt-2.5 text-[12px]">
      <button
        type="button"
        disabled
        title="Member sign-in required"
        aria-label={`Like game (Member sign-in required). ${game.likes} likes`}
        className="inline-flex min-h-[32px] cursor-not-allowed items-center gap-1.5 rounded-[2px] border-0 bg-transparent px-1 text-secondary/70"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20.5s-7.5-4.7-9.2-9.2A5.1 5.1 0 0 1 12 6.8a5.1 5.1 0 0 1 9.2 4.5c-1.7 4.5-9.2 9.2-9.2 9.2Z" />
        </svg>
        <span>Like</span>
        <span className="tabular-nums">({game.likes})</span>
      </button>

      <button
        type="button"
        disabled
        title="Member sign-in required"
        aria-label={`Comment on game (Member sign-in required). ${game.comments} comments`}
        className="inline-flex min-h-[32px] cursor-not-allowed items-center gap-1.5 rounded-[2px] border-0 bg-transparent px-1 text-secondary/70"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span>Comment</span>
        <span className="tabular-nums">({game.comments})</span>
      </button>

      <button
        type="button"
        disabled
        title="Member sign-in required"
        aria-label="Save game (Member sign-in required)"
        className="inline-flex min-h-[32px] cursor-not-allowed items-center gap-1.5 rounded-[2px] border-0 bg-transparent px-1 text-secondary/70"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
        <span>Save game</span>
      </button>

      <span className="hidden text-[11px] text-secondary/70 sm:inline">
        Member sign-in required
      </span>

      <button
        type="button"
        onClick={() => void handleShare()}
        aria-label={game.replayUrl ? "Copy replay link" : "Copy game link"}
        className="ml-auto inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-transparent bg-transparent px-2 text-secondary transition-colors hover:border-control-border hover:bg-control hover:text-gold"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        <span className={copied ? "text-positive" : undefined}>
          {copied ? "Copied link" : "Share"}
        </span>
      </button>
    </div>
  );
}
