import type { ReactNode } from "react";

export type PillVariant =
  | "default"
  | "selected"
  | "gold"
  | "positive"
  | "negative"
  | "muted";

const VARIANT_CLASSES: Record<PillVariant, string> = {
  default: "border-control-border bg-control text-ivory",
  selected: "border-gold/60 bg-selected text-gold",
  gold: "border-control-border bg-selected text-pale-gold",
  positive: "border-positive/40 bg-[#142019] text-positive",
  negative: "border-negative/40 bg-[#231513] text-negative",
  muted: "border-separator bg-obsidian text-secondary",
};

interface PillProps {
  children: ReactNode;
  variant?: PillVariant;
  className?: string;
}

export function Pill({
  children,
  variant = "default",
  className = "",
}: PillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[11px] leading-[1.35] font-medium whitespace-nowrap ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
