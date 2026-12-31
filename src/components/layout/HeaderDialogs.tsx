"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export interface NavItem {
  readonly href: string;
  readonly label: string;
}

interface MobileMenuDialogProps {
  open: boolean;
  items: readonly NavItem[];
  isActive: (href: string) => boolean;
  onClose: () => void;
}

export function MobileMenuDialog({
  open,
  items,
  isActive,
  onClose,
}: MobileMenuDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-nav-title"
      className="fixed inset-0 z-40 flex items-start justify-center bg-[#060502]/80 p-4 pt-16 lg:hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[420px] overflow-hidden rounded-[4px] border border-separator bg-surface">
        <div className="flex min-h-[56px] items-center justify-between border-b border-separator px-5 py-3">
          <h2 id="mobile-nav-title" className="font-display text-[20px] text-ivory">
            Explore LUX
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] text-secondary transition-colors hover:text-gold"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile primary" className="grid divide-y divide-separator">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={onClose}
                className={`flex min-h-[48px] items-center justify-between px-5 py-3 text-[14px] font-medium transition-colors ${
                  active
                    ? "bg-selected text-pale-gold"
                    : "text-ivory hover:bg-hover hover:text-gold"
                }`}
              >
                <span>{item.label}</span>
                {active ? (
                  <span className="text-[12px] text-gold">Current</span>
                ) : null}
              </Link>
            );
          })}
          <Link
            href="/join"
            onClick={onClose}
            className="flex min-h-[48px] items-center justify-between px-5 py-3 text-[14px] font-semibold text-gold transition-colors hover:bg-hover"
          >
            <span>Join LUX</span>
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}

interface SearchPlaceholderDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchPlaceholderDialog({
  open,
  onClose,
}: SearchPlaceholderDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="player-search-title"
      className="fixed inset-0 z-40 flex items-start justify-center bg-[#060502]/80 p-4 pt-20"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[430px] overflow-hidden rounded-[4px] border border-separator bg-surface">
        <div className="flex min-h-[56px] items-center justify-between border-b border-separator px-5 py-3">
          <h2 id="player-search-title" className="font-display text-[20px] text-ivory">
            Find a player
          </h2>
          <button
            type="button"
            aria-label="Close player search"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] text-secondary transition-colors hover:text-gold"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        <div className="grid gap-3 p-5">
          <label htmlFor="header-player-finder" className="sr-only">
            Player name
          </label>
          <input
            ref={inputRef}
            id="header-player-finder"
            type="search"
            placeholder="Player search coming soon"
            autoComplete="off"
            className="min-h-[40px] w-full rounded-[4px] border border-control-border bg-control px-3 py-2 text-[14px] text-ivory placeholder:text-secondary"
          />
          <p className="m-0 text-[12px] text-secondary">
            Roster directory and verified player profiles will appear here in a
            later step.
          </p>
        </div>
      </div>
    </div>
  );
}
