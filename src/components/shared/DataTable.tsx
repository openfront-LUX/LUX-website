"use client";

import type { ReactNode } from "react";

export type SortDirection = "asc" | "desc";

export interface DataTableColumn<T> {
  id: string;
  label: string;
  align?: "left" | "center" | "right";
  sortable?: boolean;
  stickyLeft?: number;
  stickyDivider?: boolean;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T, index: number) => ReactNode;
}

interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T, index: number) => string;
  getRankAccent?: (row: T, index: number) => number | null | undefined;
  getRowDimmed?: (row: T, index: number) => boolean;
  sort?: string;
  dir?: SortDirection;
  onSort?: (columnId: string) => void;
  caption?: string;
  className?: string;
}

const ACCENT: Record<number, string> = {
  1: "border-l-[3px] border-l-gold",
  2: "border-l-[3px] border-l-silver",
  3: "border-l-[3px] border-l-bronze",
};

const ALIGN = { left: "text-left", center: "text-center", right: "text-right" } as const;

function SortGlyph({ active, dir }: { active: boolean; dir?: SortDirection }) {
  return (
    <span aria-hidden="true" className={active ? "text-gold" : "text-secondary/50"}>
      <svg width="8" height="10" viewBox="0 0 8 10" fill="none">
        <path d="M4 1L7 4H1L4 1Z" fill="currentColor" opacity={active ? (dir === "asc" ? 1 : 0.25) : 0.45} />
        <path d="M4 9L1 6H7L4 9Z" fill="currentColor" opacity={active ? (dir === "desc" ? 1 : 0.25) : 0.45} />
      </svg>
    </span>
  );
}

export function DataTable<T>({
  columns, rows, rowKey, getRankAccent, getRowDimmed,
  sort, dir = "desc", onSort, caption, className = "",
}: DataTableProps<T>) {
  return (
    <div className={`overflow-x-auto rounded-[4px] border border-separator bg-surface ${className}`}>
      <table className="w-full min-w-max border-separate border-spacing-0 text-left text-[13px] text-ivory">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((col, ci) => {
              const sortable = Boolean(col.sortable && onSort);
              const active = sortable && sort === col.id;
              const ariaSort = sortable ? (active ? (dir === "asc" ? "ascending" : "descending") : "none") : undefined;
              const sticky = typeof col.stickyLeft === "number";
              const stickyCls = sticky
                ? `sticky z-20 bg-surface ${col.stickyDivider ? "border-r border-r-separator" : ""}`
                : "bg-obsidian";
              const spacer = ci === 0 && getRankAccent ? "border-l-[3px] border-l-transparent" : "";
              const alignBtn = col.align === "right" ? "ml-auto flex-row-reverse" : col.align === "center" ? "mx-auto" : "";

              return (
                <th
                  key={col.id}
                  scope="col"
                  aria-sort={ariaSort}
                  style={sticky ? { left: col.stickyLeft } : undefined}
                  className={`border-b border-b-separator py-3 px-4 align-middle text-[12px] font-medium tracking-[0.04em] text-secondary uppercase whitespace-nowrap ${ALIGN[col.align ?? "left"]} ${stickyCls} ${spacer} ${col.headerClassName ?? ""}`}
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => onSort?.(col.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-0 bg-transparent px-1 py-0.5 text-[12px] font-medium tracking-[0.04em] uppercase transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 ${active ? "text-gold" : "text-secondary"} ${alignBtn}`}
                    >
                      <span>{col.label}</span>
                      <SortGlyph active={active} dir={active ? dir : undefined} />
                    </button>
                  ) : col.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => {
            const rankNum = getRankAccent ? getRankAccent(row, ri) : null;
            const accentCls = rankNum && ACCENT[rankNum] ? ACCENT[rankNum] : "border-l-[3px] border-l-transparent";
            const dimmed = Boolean(getRowDimmed?.(row, ri));
            const borderB = ri === rows.length - 1 ? "" : "border-b border-b-separator";

            return (
              <tr key={rowKey(row, ri)} className="group transition-colors hover:bg-hover">
                {columns.map((col, ci) => {
                  const sticky = typeof col.stickyLeft === "number";
                  const stickyCls = sticky
                    ? `sticky z-10 bg-surface group-hover:bg-hover ${col.stickyDivider ? "border-r border-r-separator" : ""}`
                    : "";
                  const firstAccent = ci === 0 && getRankAccent ? accentCls : "";

                  return (
                    <td
                      key={col.id}
                      style={sticky ? { left: col.stickyLeft } : undefined}
                      className={`h-[44px] py-3 px-4 align-middle ${borderB} ${ALIGN[col.align ?? "left"]} ${stickyCls} ${firstAccent} ${col.cellClassName ?? ""}`}
                    >
                      <div className={dimmed ? "opacity-55" : undefined}>
                        {col.render(row, ri)}
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
