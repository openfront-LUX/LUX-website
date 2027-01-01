import type { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "aside" | "article";
  ariaLabelledBy?: string;
}

export function Panel({
  children,
  className = "",
  as = "div",
  ariaLabelledBy,
}: PanelProps) {
  const Tag = as;
  return (
    <Tag
      aria-labelledby={ariaLabelledBy}
      className={`rounded-[4px] border border-separator bg-surface p-4 md:p-5 ${className}`}
    >
      {children}
    </Tag>
  );
}
