import Link from "next/link";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import type { Recruitment } from "@/lib/types";

interface RecruitmentBandProps {
  recruitment: Recruitment;
}

export function RecruitmentBand({ recruitment }: RecruitmentBandProps) {
  return (
    <Panel
      as="section"
      ariaLabelledBy="recruitment-heading"
      className="border-l-[3px] border-l-gold"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="recruitment-heading" className="font-display text-[22px] text-ivory md:text-[26px]">
              Fly the [LUX] Banner
            </h2>
            <Pill variant={recruitment.open ? "positive" : "muted"}>
              {recruitment.open ? "Recruiting open" : "Applications paused"}
            </Pill>
          </div>
          <p className="m-0 max-w-[60ch] text-[14px] text-secondary">
            Join disciplined team lobbies, scheduled clan wars, and verified [LUX] leaderboards across OpenFront.
          </p>
          <div className="flex flex-wrap gap-2 pt-0.5">
            {recruitment.requirements.slice(0, 3).map((req) => (
              <div
                key={req}
                className="rounded-[4px] border border-separator bg-obsidian px-3 py-2 text-[12px] text-ivory"
              >
                {req}
              </div>
            ))}
          </div>
        </div>

        <div className="shrink-0">
          <Link
            href={recruitment.joinUrl}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-gold bg-gold px-7 text-[14px] font-semibold whitespace-nowrap text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold lg:w-auto"
          >
            Join LUX
          </Link>
        </div>
      </div>
    </Panel>
  );
}
