"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  MobileMenuDialog,
  type NavItem,
  SearchPlaceholderDialog,
} from "./HeaderDialogs";
import { LuxBrand } from "./LuxBrand";

const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/overview", label: "Overview" },
  { href: "/rankings", label: "Rankings" },
  { href: "/records", label: "Records" },
  { href: "/events", label: "Events" },
  { href: "/clan", label: "Clan News" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (searchOpen) {
          setSearchOpen(false);
          searchButtonRef.current?.focus();
        } else if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
        return;
      }

      if (
        event.key === "/" &&
        !searchOpen &&
        !mobileMenuOpen &&
        !new URLSearchParams(window.location.search).has("player") &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target instanceof HTMLSelectElement)
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, mobileMenuOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-separator bg-header">
      <div className="lux-shell flex h-[64px] items-center gap-2 md:h-[72px] md:gap-7 xl:gap-10">
        <Link
          href="/"
          aria-label="LUX home"
          className="inline-flex min-h-[44px] shrink-0 items-center transition-colors hover:text-gold"
        >
          <LuxBrand />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden h-full items-center gap-4 lg:flex xl:gap-6"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative grid h-full shrink-0 items-center text-[13px] font-medium whitespace-nowrap transition-colors xl:text-[14px] ${
                  active
                    ? "text-gold after:absolute after:right-0 after:bottom-[-1px] after:left-0 after:h-[2px] after:bg-gold"
                    : "text-[#CFC8B8] hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 md:gap-3">
          <button
            ref={searchButtonRef}
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Find player"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border-0 bg-transparent px-2 text-[13px] text-secondary transition-colors hover:text-gold md:min-h-[40px] md:border md:border-control-border md:bg-[#100F0B] md:px-2.5 xl:w-[178px] xl:justify-start"
          >
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <path d="M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" />
            </svg>
            <span className="hidden xl:inline">Find player</span>
            <kbd className="ml-auto hidden rounded-[4px] border border-[#544A31] px-1.5 font-mono text-[12px] leading-[18px] text-secondary xl:inline-block">
              /
            </kbd>
          </button>

          <Link
            href="/join"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold bg-gold px-3.5 text-[13px] font-bold whitespace-nowrap text-[#181204] transition-colors hover:bg-pale-gold md:min-h-[40px] md:px-5"
          >
            Join LUX
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] text-ivory transition-colors hover:text-gold lg:hidden"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 5h18M3 12h18M3 19h18" />
            </svg>
          </button>
        </div>
      </div>

      <MobileMenuDialog
        open={mobileMenuOpen}
        items={PRIMARY_NAV_ITEMS}
        isActive={isActive}
        onClose={() => {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
      />

      <SearchPlaceholderDialog
        open={searchOpen}
        onClose={() => {
          setSearchOpen(false);
          searchButtonRef.current?.focus();
        }}
      />
    </header>
  );
}
