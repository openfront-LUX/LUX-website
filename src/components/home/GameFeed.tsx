"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ApiResponse, GameMode, GameSummary, Page } from "@/lib/types";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { GameRow } from "@/components/shared/GameRow";

interface GameFeedProps {
  initialPage: Page<GameSummary>;
  mode?: GameMode;
  map?: string;
}

export function GameFeed({ initialPage, mode, map }: GameFeedProps) {
  const [items, setItems] = useState<GameSummary[]>(initialPage.items);
  const [nextCursor, setNextCursor] = useState<string | null>(initialPage.nextCursor);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setItems(initialPage.items);
    setNextCursor(initialPage.nextCursor);
    setError(null);
  }, [initialPage]);

  const handleLoadMore = async () => {
    if (!nextCursor || loading) return;
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: "6", cursor: nextCursor });
      if (mode) params.set("mode", mode);
      if (map) params.set("map", map);
      const res = await fetch(`/api/games?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ApiResponse<Page<GameSummary>>;
      setItems((prev) => [...prev, ...json.data.items]);
      setNextCursor(json.data.nextCursor);
    } catch {
      setError("Failed to load more games. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <EmptyState
        title="No matching games"
        message="No [LUX] games match the selected mode and map filters."
        action={
          <Link
            href="/#latest-games"
            scroll={false}
            className="inline-flex min-h-[40px] items-center rounded-[4px] border border-gold bg-selected px-4 text-[13px] font-medium text-gold transition-colors hover:bg-hover hover:text-pale-gold"
          >
            Reset filters
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {items.map((game) => (
          <GameRow key={game.id} game={game} />
        ))}
      </div>

      {error ? <ErrorState message={error} onRetry={() => void handleLoadMore()} /> : null}

      {nextCursor ? (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => void handleLoadMore()}
            disabled={loading}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-control-border bg-control px-6 text-[13px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? "Loading…" : `Load more (${initialPage.total - items.length} remaining)`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
