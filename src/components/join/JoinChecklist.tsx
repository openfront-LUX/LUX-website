"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/EmptyState";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";

interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export function JoinChecklist({
  items,
}: {
  items: readonly ChecklistItem[];
}) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = items.filter((item) => checkedIds[item.id]).length;
  const allReady = items.length > 0 && completedCount === items.length;

  return (
    <Panel as="section" ariaLabelledBy="checklist-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-separator pb-3.5">
        <div className="space-y-1">
          <h2 id="checklist-heading" className="font-display text-ivory">
            Requirements Checklist
          </h2>
          <p className="m-0 text-[13px] text-secondary">
            Self-check your readiness before joining Discord — nothing on this page is submitted.
          </p>
        </div>

        <Pill variant={allReady ? "positive" : "gold"}>
          <span className="tabular-nums">
            {completedCount} / {items.length} checked
          </span>
        </Pill>
      </div>

      {items.length > 0 ? (
        <ul className="m-0 grid list-none gap-3 p-0">
          {items.map((item) => {
            const isChecked = Boolean(checkedIds[item.id]);
            return (
              <li key={item.id}>
                <label
                  className={`flex min-h-[56px] cursor-pointer items-start gap-4 rounded-[4px] border p-4 transition-colors ${
                    isChecked
                      ? "border-gold/60 bg-selected/40"
                      : "border-separator bg-obsidian hover:bg-hover"
                  }`}
                >
                  <span className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggle(item.id)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 items-center justify-center rounded-[3px] border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus ${
                        isChecked
                          ? "border-gold bg-gold text-[#181204]"
                          : "border-control-border bg-surface text-transparent"
                      }`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3.2 8.4L6.4 11.6L12.8 4.8" />
                      </svg>
                    </span>
                  </span>

                  <span className="min-w-0 flex-1 space-y-1">
                    <span className="block text-[15px] font-medium text-ivory">
                      {item.label}
                    </span>
                    <span className="block text-[13px] leading-relaxed text-secondary">
                      {item.detail}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState
          title="No requirements listed"
          message="Membership checklist details will appear here shortly."
        />
      )}
    </Panel>
  );
}
