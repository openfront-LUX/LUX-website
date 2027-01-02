"use client";

import type { ReactNode } from "react";

interface FilterBarProps {
  children: ReactNode;
  trailing?: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function FilterBar({
  children,
  trailing,
  ariaLabel = "Filters",
  className = "",
}: FilterBarProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`rounded-[4px] border border-separator bg-surface p-4 md:p-5 ${className}`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5 md:gap-3">
          {children}
        </div>
        {trailing ? (
          <div className="flex shrink-0 items-center justify-end gap-2">
            {trailing}
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface FilterSearchInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  className?: string;
}

export function FilterSearchInput({
  id,
  value,
  onChange,
  placeholder,
  ariaLabel,
  className = "",
}: FilterSearchInputProps) {
  return (
    <div className={`relative min-w-[200px] flex-1 basis-[240px] ${className}`}>
      <label htmlFor={id} className="sr-only">
        {ariaLabel}
      </label>
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-secondary"
      >
        <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M10.5 10.5L13.75 13.75"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[38px] w-full rounded-[3px] border border-control-border bg-obsidian py-2 pr-9 pl-9 text-[13px] text-ivory placeholder:text-secondary/75 focus-visible:border-gold focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-2 flex h-[24px] w-[24px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border-0 bg-transparent text-secondary transition-colors hover:bg-hover hover:text-ivory focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-1"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : null}
    </div>
  );
}

interface FilterTogglePillProps {
  active: boolean;
  onClick: () => void;
  label: string;
  className?: string;
}

export function FilterTogglePill({
  active,
  onClick,
  label,
  className = "",
}: FilterTogglePillProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[3px] border px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 ${
        active
          ? "border-gold/60 bg-selected text-gold"
          : "border-control-border bg-control text-secondary hover:bg-hover hover:text-ivory"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-[6px] w-[6px] rounded-[1px] ${
          active ? "bg-gold" : "bg-secondary/50"
        }`}
      />
      <span>{label}</span>
    </button>
  );
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  allLabel?: string;
  className?: string;
}

export function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  allLabel,
  className = "",
}: FilterSelectProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label
        htmlFor={id}
        className="text-[12px] font-medium whitespace-nowrap text-secondary"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[38px] cursor-pointer rounded-[3px] border border-control-border bg-obsidian px-3 py-1.5 text-[13px] text-ivory focus-visible:border-gold focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
      >
        {allLabel ? <option value="">{allLabel}</option> : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-surface text-ivory">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
