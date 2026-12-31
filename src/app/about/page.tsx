import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About LUX — Coming Soon",
};

export default function AboutPage() {
  return (
    <section aria-labelledby="about-heading" className="grid gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-separator pb-5">
        <h1 id="about-heading" className="font-display text-ivory">
          About LUX — Coming Soon
        </h1>
        <span className="rounded-[2px] border border-control-border bg-selected px-2.5 py-1 text-[12px] font-medium text-pale-gold">
          Placeholder page
        </span>
      </div>

      <div className="rounded-[4px] border border-separator bg-surface p-5 md:p-7">
        <div className="grid max-w-[65ch] gap-3">
          <h2 className="font-display text-gold">
            Clan history &amp; mission
          </h2>
          <p className="m-0 text-[14px] leading-[1.65] text-secondary">
            This page is a placeholder inside the Obsidian &amp; Gold layout
            shell. Verified LUX history, competitive rules, and clan
            information will be added in upcoming steps.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-control-border bg-control px-4 py-2 text-[13px] font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <span aria-hidden="true">←</span>
              <span>Back to shell home</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
