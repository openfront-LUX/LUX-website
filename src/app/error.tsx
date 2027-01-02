"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="lux-shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="w-full max-w-md rounded-[4px] border border-[#332F26] bg-[#141310] p-6 md:p-8">
        <p className="text-[12px] font-semibold tracking-widest text-[#E7988B] uppercase">
          Connection Interrupted
        </p>
        <h1 className="mt-2 font-display text-2xl text-[#F2EDE0] md:text-3xl">
          Unable to Load Intel
        </h1>
        <p className="mt-2 text-sm text-[#B4AD9E]">
          Something went wrong while loading this page. Try refreshing the feed or return to the clan hub.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#DBB664] bg-[#DBB664] px-5 text-[13px] font-bold text-[#181204] transition-colors hover:bg-[#F3DC9A]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#433C2B] bg-[#201E19] px-5 text-[13px] font-medium text-[#F2EDE0] transition-colors hover:border-[#DBB664] hover:text-[#DBB664]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
