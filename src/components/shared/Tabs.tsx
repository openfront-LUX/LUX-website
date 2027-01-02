"use client";

import { useRef, type KeyboardEvent } from "react";

export interface TabItem<T extends string = string> {
  value: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string = string> {
  items: readonly TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  className?: string;
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel,
  size = "md",
  className = "",
}: TabsProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const target = items[nextIndex];
      onChange(target.value);
      refs.current[nextIndex]?.focus();
    }
  };

  const paddingClass =
    size === "sm" ? "min-h-[34px] px-3 py-1.5 text-[12px]" : "min-h-[38px] px-4 py-2 text-[13px]";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-1 rounded-[4px] border border-separator bg-obsidian p-1 ${className}`}
    >
      {items.map((item, index) => {
        const isSelected = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-[2px] border font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 ${paddingClass} ${
              isSelected
                ? "border-gold/60 bg-selected text-gold"
                : "border-transparent bg-transparent text-secondary hover:bg-hover hover:text-ivory"
            }`}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span
                className={`rounded-[2px] px-1.5 py-0.5 text-[11px] leading-none tabular-nums ${
                  isSelected
                    ? "bg-obsidian/60 text-pale-gold"
                    : "bg-control text-secondary"
                }`}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
