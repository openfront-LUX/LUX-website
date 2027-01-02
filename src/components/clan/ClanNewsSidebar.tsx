import { Suspense } from "react";
import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { PlayerName } from "@/components/shared/PlayerName";
import { RegionTag } from "@/components/shared/RegionTag";
import { formatUtcDate } from "@/lib/format";
import type { NewsPost, Promotion } from "@/lib/types";

export function ClanNewsSidebar({
  promotions,
  spotlightPost,
}: {
  promotions: readonly Promotion[];
  spotlightPost: NewsPost | null;
}) {
  return (
    <aside aria-label="Clan promotions and spotlight" className="min-w-0 space-y-5">
      {/* Promotion Log */}
      <Panel as="section" ariaLabelledBy="promotion-log-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-separator pb-3">
          <h2 id="promotion-log-heading" className="font-display text-[19px] text-ivory">
            Promotion Log
          </h2>
          <Pill variant="gold">Roster</Pill>
        </div>

        {promotions.length > 0 ? (
          <ol className="relative m-0 list-none space-y-4 border-l border-separator pl-4">
            {promotions.map((promo, index) => (
              <li key={promo.id} className="relative space-y-1">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[21px] h-2.5 w-2.5 rounded-full border border-obsidian ${
                    index === 0 ? "bg-gold" : "bg-control-border"
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Suspense fallback={<span className="font-medium text-ivory">{promo.player.name}</span>}>
                    <PlayerName player={promo.player} className="text-[14px]" />
                  </Suspense>
                  <time
                    dateTime={promo.date}
                    className="text-[11px] text-secondary tabular-nums"
                  >
                    {formatUtcDate(promo.date, false)}
                  </time>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
                  <span className="text-secondary">{promo.from}</span>
                  <span aria-hidden="true" className="text-gold">
                    →
                  </span>
                  <span className="font-semibold text-pale-gold">{promo.to}</span>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState
            title="No recent promotions"
            message="Rank advancements will appear here as officers update the roster."
          />
        )}
      </Panel>

      {/* Member Spotlight Card */}
      <Panel as="section" ariaLabelledBy="member-spotlight-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-separator pb-3">
          <h2 id="member-spotlight-heading" className="font-display text-[19px] text-ivory">
            Member Spotlight
          </h2>
          <Pill variant="selected">Featured</Pill>
        </div>

        {spotlightPost ? (
          <div className="space-y-3">
            {spotlightPost.featuredPlayer ? (
              <div className="flex items-center justify-between gap-2 rounded-[4px] border border-separator bg-obsidian px-3 py-2.5">
                <Suspense
                  fallback={
                    <span className="font-medium text-ivory">
                      {spotlightPost.featuredPlayer.name}
                    </span>
                  }
                >
                  <PlayerName player={spotlightPost.featuredPlayer} />
                </Suspense>
                <RegionTag region={spotlightPost.featuredPlayer.region} />
              </div>
            ) : null}

            <h3 className="font-display text-[16px] leading-snug text-ivory">
              {spotlightPost.title}
            </h3>

            <p className="m-0 text-[13px] leading-relaxed text-secondary">
              {spotlightPost.excerpt}
            </p>

            <div className="flex items-center justify-between border-t border-separator pt-2.5 text-[11px] text-secondary">
              <span>By {spotlightPost.author}</span>
              <time dateTime={spotlightPost.publishedAt} className="tabular-nums">
                {formatUtcDate(spotlightPost.publishedAt, false)}
              </time>
            </div>
          </div>
        ) : (
          <EmptyState
            title="No spotlight yet"
            message="Featured member dispatches will appear here once published."
          />
        )}
      </Panel>
    </aside>
  );
}
