"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiResponse, PlayerProfile } from "@/lib/types";
import { ErrorState } from "./ErrorState";
import { Pill } from "./Pill";
import { PlayerDrawerContent } from "./PlayerDrawerContent";
import { restorePlayerTriggerFocus } from "./playerFocusRegistry";
import { RegionTag } from "./RegionTag";
import { Skeleton } from "./Skeleton";

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function PlayerQuickViewDrawer() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const playerId = sp.get("player");

  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    const next = new URLSearchParams(sp.toString());
    next.delete("player");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    requestAnimationFrame(restorePlayerTriggerFocus);
  }, [pathname, router, sp]);

  const load = useCallback(async (id: string, signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/players/${encodeURIComponent(id)}`, { signal });
      if (res.status === 404) {
        setProfile(null);
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ApiResponse<PlayerProfile | null>;
      setProfile(json.data);
    } catch (e) {
      if ((e as Error).name !== "AbortError") setError("Could not load player profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!playerId) {
      setProfile(null);
      setError(null);
      return;
    }
    const ctrl = new AbortController();
    void load(playerId, ctrl.signal);
    return () => ctrl.abort();
  }, [playerId, load]);

  useEffect(() => {
    if (!playerId) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [playerId, close]);

  if (!playerId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#060502]/85"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="player-drawer-title"
        className="flex h-full w-full flex-col overflow-hidden border-l border-separator bg-surface sm:w-[400px]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-separator p-4 md:p-5">
          <div className="min-w-0">
            <h2 id="player-drawer-title" className="truncate font-display text-[22px] text-ivory">
              {loading ? "Loading player…" : (profile?.player.name ?? "Player not found")}
            </h2>
            {profile ? (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <RegionTag region={profile.player.region} full />
                <Pill variant={profile.isActive ? "positive" : "muted"}>
                  {profile.isActive ? "Active" : "Inactive"}
                </Pill>
              </div>
            ) : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close player quick view"
            onClick={close}
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-transparent text-secondary hover:border-control-border hover:bg-control hover:text-gold"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-5">
          {loading ? (
            <div className="space-y-4">
              <Skeleton label="Loading player profile" className="h-6 w-40" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={() => void load(playerId)} />
          ) : !profile ? (
            <p className="m-0 text-[13px] text-secondary">No [LUX] clan record matched this player ID.</p>
          ) : (
            <PlayerDrawerContent profile={profile} />
          )}
        </div>
      </div>
    </div>
  );
}
