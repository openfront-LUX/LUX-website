import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  headingId?: string;
  description?: string;
  meta?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  headingId,
  description,
  meta,
  className = "",
}: PageHeaderProps) {
  return (
    <header
      className={`flex flex-wrap items-end justify-between gap-3 border-b border-separator pb-4 md:pb-5 ${className}`}
    >
      <div className="min-w-0">
        <h1 id={headingId} className="font-display text-ivory">
          {title}
        </h1>
        {description ? (
          <p className="mt-1.5 mb-0 text-[13px] text-secondary md:text-[14px]">
            {description}
          </p>
        ) : null}
      </div>
      {meta ? <div className="flex shrink-0 items-center gap-2">{meta}</div> : null}
    </header>
  );
}
