import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  message: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  message,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-[4px] border border-dashed border-separator bg-surface px-5 py-10 text-center ${className}`}
    >
      <h3 className="font-display text-[19px] text-ivory">{title}</h3>
      <p className="m-0 max-w-[42ch] text-[13px] text-secondary">{message}</p>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
