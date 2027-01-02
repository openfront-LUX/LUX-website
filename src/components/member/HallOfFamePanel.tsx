import * as M from "@/data/mockMember";

export function HallOfFamePanel() {
  return (
    <div
      id="member-panel-hall"
      role="tabpanel"
      aria-labelledby="member-tab-hall"
      tabIndex={0}
      className="grid min-w-0 gap-4 focus-visible:outline-none"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {M.HALL_OF_FAME.map((plaque) => (
          <article
            key={plaque.title}
            className="grid gap-4 rounded-[4px] border border-separator bg-surface p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-separator pb-3">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.06em] text-gold uppercase">
                  Legendary Plaque
                </span>
                <h2 className="mt-1 font-display text-ivory">{plaque.title}</h2>
              </div>
              <span className="rounded-[2px] border border-control-border bg-selected px-2.5 py-1 text-[12px] font-medium text-pale-gold tabular-nums">
                {plaque.earnedDate}
              </span>
            </div>

            <p className="m-0 rounded-[4px] border border-separator bg-obsidian px-4 py-3 text-[14px] font-medium text-pale-gold tabular-nums">
              {plaque.statCallout}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] text-secondary">Roster:</span>
              {plaque.rosterNames.map((name) => (
                <span
                  key={name}
                  className="rounded-[2px] border border-control-border bg-control px-2.5 py-1 text-[12px] text-ivory"
                >
                  {name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
