import Link from "next/link";

const CLAN_LINKS = [
  { href: "/about", label: "About" },
  { href: "/clan", label: "News" },
  { href: "/clan#heritage", label: "Clan history" },
  { href: "/join", label: "Join LUX" },
] as const;

export function Footer() {
  return (
    <footer className="lux-shell mt-8 border-t border-separator py-5 text-[12px] text-secondary">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <p className="m-0 text-[12px] text-secondary">
            Unofficial LUX clan site · Independent of OpenFront
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {CLAN_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-[12px] font-medium text-secondary transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <details className="text-left md:text-right">
          <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center text-[12px] text-secondary transition-colors hover:text-pale-gold">
            Shell &amp; credits
          </summary>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-secondary md:justify-end">
            <span>Obsidian &amp; Gold layout shell</span>
            <span aria-hidden="true">·</span>
            <span>Typography: Marcellus &amp; Inter (OFL)</span>
          </div>
        </details>
      </div>
    </footer>
  );
}
