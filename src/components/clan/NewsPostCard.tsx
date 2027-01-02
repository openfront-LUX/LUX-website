"use client";

import { useState } from "react";
import { Panel } from "@/components/shared/Panel";
import { Pill, type PillVariant } from "@/components/shared/Pill";
import { formatUtcDate } from "@/lib/format";
import type { NewsCategory, NewsPost } from "@/lib/types";

const CATEGORY_META: Record<
  NewsCategory,
  { label: string; variant: PillVariant }
> = {
  announcement: { label: "Announcement", variant: "gold" },
  meta: { label: "Meta", variant: "selected" },
  promotion: { label: "Promotion", variant: "positive" },
  spotlight: { label: "Spotlight", variant: "default" },
};

export function NewsPostCard({
  post,
  pinnedVariant = false,
}: {
  post: NewsPost;
  pinnedVariant?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const meta = CATEGORY_META[post.category];
  const hasExtraBody = Boolean(post.body && post.body.trim() !== post.excerpt.trim());

  return (
    <Panel
      as="article"
      className={
        pinnedVariant
          ? "space-y-4 border-t-[3px] border-t-gold p-5 md:p-6"
          : "space-y-3"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {pinnedVariant ? <Pill variant="gold">Pinned</Pill> : null}
          <Pill variant={meta.variant}>{meta.label}</Pill>
          {post.category === "meta" && post.patchVersion ? (
            <Pill variant="muted">Patch {post.patchVersion}</Pill>
          ) : null}
        </div>

        <time
          dateTime={post.publishedAt}
          className="text-[12px] text-secondary tabular-nums"
        >
          {formatUtcDate(post.publishedAt, false)}
        </time>
      </div>

      <h3
        className={`font-display leading-snug text-ivory ${
          pinnedVariant ? "text-[22px] md:text-[26px]" : "text-[19px]"
        }`}
      >
        {post.title}
      </h3>

      <p
        className={`m-0 text-[14px] leading-relaxed text-ivory/90 ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {post.excerpt}
      </p>

      {expanded && hasExtraBody ? (
        <div className="border-t border-separator pt-3 text-[14px] leading-relaxed whitespace-pre-line text-secondary">
          {post.body}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-separator pt-3 text-[12px] text-secondary">
        <span>By {post.author}</span>
        {hasExtraBody ? (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-[36px] cursor-pointer items-center rounded-[3px] border border-control-border bg-control px-3 text-[12px] font-medium text-gold transition-colors hover:border-gold hover:bg-selected hover:text-pale-gold"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        ) : null}
      </div>
    </Panel>
  );
}
