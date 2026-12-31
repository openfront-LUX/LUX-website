"use client";

import Link from "next/link";

export function HeroActions() {
  return (
    <div className="flex w-full max-w-[360px] flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
      <Link
        href="/join"
        className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold bg-gold px-7 py-2.5 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold"
      >
        Join LUX
      </Link>

      <Link
        href="/member"
        aria-label="Go to Member Area"
        className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[4px] border border-control-border bg-surface px-6 py-2.5 text-[14px] font-medium whitespace-nowrap text-ivory transition-colors hover:border-gold hover:bg-hover hover:text-pale-gold"
      >
        <span>Member Area</span>
        <span className="rounded-[2px] border border-control-border bg-selected px-2 py-0.5 text-[12px] leading-[1.2] font-medium text-pale-gold">
          Preview
        </span>
      </Link>
    </div>
  );
}
