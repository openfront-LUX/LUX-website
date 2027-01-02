"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Tabs, type TabItem } from "@/components/shared/Tabs";
import type {
  ApiResponse,
  NewsCategory,
  NewsPost,
  Page,
  Promotion,
} from "@/lib/types";
import { ClanNewsSidebar } from "./ClanNewsSidebar";
import { NewsPostCard } from "./NewsPostCard";

export type NewsTab = "all" | NewsCategory;

const NEWS_TABS: readonly TabItem<NewsTab>[] = [
  { value: "all", label: "All" },
  { value: "announcement", label: "Announcements" },
  { value: "meta", label: "Meta" },
  { value: "promotion", label: "Promotions" },
  { value: "spotlight", label: "Spotlight" },
];

interface ClanNewsClientProps {
  initialPage: Page<NewsPost>;
  activeCategory: NewsTab;
  pinnedPost: NewsPost | null;
  promotions: readonly Promotion[];
  spotlightPost: NewsPost | null;
}

export function ClanNewsClient({
  initialPage,
  activeCategory,
  pinnedPost,
  promotions,
  spotlightPost,
}: ClanNewsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [items, setItems] = useState<NewsPost[]>(initialPage.items);
  const [nextCursor, setNextCursor] = useState<string | null>(
    initialPage.nextCursor
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setItems(initialPage.items);
    setNextCursor(initialPage.nextCursor);
    setError(null);
  }, [initialPage]);

  const handleTabChange = (tab: NewsTab) => {
    const next = new URLSearchParams(searchParams.toString());
    if (tab === "all") next.delete("category");
    else next.set("category", tab);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleLoadMore = async () => {
    if (!nextCursor || loading) return;
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ cursor: nextCursor });
      if (activeCategory !== "all") params.set("category", activeCategory);
      const res = await fetch(`/api/news?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ApiResponse<Page<NewsPost>>;
      setItems((prev) => [...prev, ...json.data.items]);
      setNextCursor(json.data.nextCursor);
    } catch {
      setError("Failed to load more posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const visiblePinned =
    pinnedPost &&
    (activeCategory === "all" || pinnedPost.category === activeCategory)
      ? pinnedPost
      : null;

  const feedPosts = visiblePinned
    ? items.filter((p) => p.id !== visiblePinned.id)
    : items;

  return (
    <div className="space-y-6 md:space-y-8">
      <Tabs
        items={NEWS_TABS}
        value={activeCategory}
        onChange={handleTabChange}
        ariaLabel="Clan news categories"
      />

      {visiblePinned ? (
        <section aria-label="Pinned announcement">
          <NewsPostCard post={visiblePinned} pinnedVariant />
        </section>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-8">
        <section aria-label="News feed" className="min-w-0 space-y-4">
          {feedPosts.length > 0 ? (
            <div className="space-y-4">
              {feedPosts.map((post) => (
                <NewsPostCard key={post.id} post={post} />
              ))}
            </div>
          ) : !visiblePinned ? (
            <EmptyState
              title="No posts in this category"
              message="No dispatches match the selected category yet. Switch to All to view every clan update."
              action={
                activeCategory !== "all" ? (
                  <button
                    type="button"
                    onClick={() => handleTabChange("all")}
                    className="min-h-[38px] cursor-pointer rounded-[3px] border border-gold/60 bg-selected px-4 py-2 text-[12px] font-medium text-gold hover:bg-hover"
                  >
                    Show all news
                  </button>
                ) : undefined
              }
            />
          ) : null}

          {error ? (
            <ErrorState message={error} onRetry={() => void handleLoadMore()} />
          ) : null}

          {nextCursor ? (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => void handleLoadMore()}
                disabled={loading}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-control-border bg-control px-6 text-[13px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold disabled:cursor-wait disabled:opacity-60"
              >
                {loading
                  ? "Loading…"
                  : `Load more (${Math.max(0, initialPage.total - items.length)} remaining)`}
              </button>
            </div>
          ) : null}
        </section>

        <ClanNewsSidebar
          promotions={promotions}
          spotlightPost={spotlightPost}
        />
      </div>
    </div>
  );
}
