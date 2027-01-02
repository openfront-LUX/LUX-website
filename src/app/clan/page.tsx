import { Suspense } from "react";
import { ClanNewsClient, type NewsTab } from "@/components/clan/ClanNewsClient";
import { DataStatus } from "@/components/shared/DataStatus";
import { PageHeader } from "@/components/shared/PageHeader";
import { getNews, getPromotions } from "@/lib/data";
import type { NewsCategory } from "@/lib/types";

export const metadata = {
  title: "Clan News",
  description:
    "Official [LUX] announcements, meta dispatches, promotions, and member spotlights.",
};

const VALID_CATEGORIES = new Set<NewsCategory>([
  "announcement",
  "meta",
  "promotion",
  "spotlight",
]);

function firstParam(value: string | string[] | undefined): string | undefined {
  return typeof value === "string"
    ? value
    : Array.isArray(value)
      ? value[0]
      : undefined;
}

interface ClanPageProps {
  searchParams: Promise<{ category?: string | string[] }>;
}

export default async function ClanPage({ searchParams }: ClanPageProps) {
  const params = await searchParams;
  const rawCat = firstParam(params.category);
  const category =
    rawCat && VALID_CATEGORIES.has(rawCat as NewsCategory)
      ? (rawCat as NewsCategory)
      : undefined;
  const activeTab: NewsTab = category ?? "all";

  const [newsRes, allNewsRes, promotionsRes, spotlightRes] = await Promise.all([
    getNews({ category }),
    getNews({}),
    getPromotions(),
    getNews({ category: "spotlight" }),
  ]);

  const pinnedPost = allNewsRes.data.items.find((p) => p.pinned) ?? null;
  const spotlightPost = spotlightRes.data.items[0] ?? null;
  const isStale = newsRes.isStale || promotionsRes.isStale;

  return (
    <div id="heritage" className="space-y-8 md:space-y-12">
      <PageHeader
        title="Clan News"
        headingId="clan-news-heading"
        description="Official [LUX] announcements, patch meta notes, promotion log, and member spotlights."
        meta={
          <DataStatus
            lastUpdated={newsRes.lastUpdated}
            isStale={isStale}
            source={newsRes.source}
          />
        }
      />

      <Suspense
        fallback={
          <div className="rounded-[4px] border border-separator bg-surface p-6 text-[13px] text-secondary">
            Loading clan news…
          </div>
        }
      >
        <ClanNewsClient
          initialPage={newsRes.data}
          activeCategory={activeTab}
          pinnedPost={pinnedPost}
          promotions={promotionsRes.data}
          spotlightPost={spotlightPost}
        />
      </Suspense>
    </div>
  );
}
