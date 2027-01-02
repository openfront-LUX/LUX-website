import { JoinChecklist } from "@/components/join/JoinChecklist";
import { DataStatus } from "@/components/shared/DataStatus";
import { PageHeader } from "@/components/shared/PageHeader";
import { Panel } from "@/components/shared/Panel";
import { Pill } from "@/components/shared/Pill";
import { getDiscordWidget, getJoinInfo } from "@/lib/data";

export const metadata = {
  title: "Join LUX",
  description:
    "Membership requirements checklist, Discord server access, and the 3-step guide to joining [LUX].",
};

const STEP_HEADINGS = ["Join Discord", "Apply", "Trial games"] as const;

export default async function JoinPage() {
  const [joinRes, discordRes] = await Promise.all([
    getJoinInfo(),
    getDiscordWidget(),
  ]);

  const joinInfo = joinRes.data;
  const discord = discordRes.data;
  const isExternalInvite = discord.inviteUrl.startsWith("http");

  return (
    <div className="space-y-8 md:space-y-12">
      <PageHeader
        title="Join LUX"
        headingId="join-heading"
        description="Fly the [LUX] tag across OpenFront team lobbies, ranked ladders, and scheduled clan nights."
        meta={
          <div className="flex flex-wrap items-center gap-3">
            <Pill variant={joinInfo.open ? "positive" : "muted"}>
              {joinInfo.open ? "Recruiting Open" : "Applications Paused"}
            </Pill>
            <DataStatus
              lastUpdated={joinRes.lastUpdated}
              isStale={joinRes.isStale || discordRes.isStale}
              source={joinRes.source}
            />
          </div>
        }
      />

      {/* Two-column layout: Checklist (minmax(0,1fr)) + Discord CTA Sidebar (300px) */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-8">
        <div className="min-w-0">
          <JoinChecklist items={joinInfo.checklist} />
        </div>

        <aside aria-labelledby="join-discord-heading" className="min-w-0">
          <Panel as="section" className="space-y-4 border-t-[3px] border-t-gold">
            <div className="flex items-center justify-between gap-2 border-b border-separator pb-3">
              <h2 id="join-discord-heading" className="font-display text-[19px] text-ivory">
                LUX Discord
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-positive tabular-nums">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-positive"
                />
                {discord.onlineCount} online
              </span>
            </div>

            <p className="m-0 text-[13px] leading-relaxed text-secondary">
              All clan coordination, lobby check-ins, and trial games run through the [LUX] Discord server.
            </p>

            {discord.channels.length > 0 ? (
              <ul className="m-0 grid list-none gap-2 p-0 text-[12px]">
                {discord.channels.map((ch) => (
                  <li
                    key={ch.id}
                    className="flex items-center justify-between rounded-[3px] border border-separator bg-obsidian px-3 py-2"
                  >
                    <span className="truncate font-medium text-ivory">
                      {ch.kind === "voice" ? "VC · " : "# "}
                      {ch.name}
                    </span>
                    {typeof ch.connected === "number" ? (
                      <span className="shrink-0 text-secondary tabular-nums">
                        {ch.connected} active
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}

            <a
              href={discord.inviteUrl}
              target={isExternalInvite ? "_blank" : undefined}
              rel={isExternalInvite ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-gold bg-gold px-5 text-[14px] font-semibold text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold"
            >
              Join Server
            </a>
          </Panel>
        </aside>
      </div>

      {/* 3-Step Guide */}
      <section aria-labelledby="how-to-join-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="how-to-join-heading" className="font-display text-ivory">
            How Joining Works
          </h2>
          <p className="m-0 text-[13px] text-secondary">
            Three straightforward steps from entering Discord to earning your full [LUX] tag.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {joinInfo.steps.slice(0, 3).map((stepText, idx) => {
            const stepNum = String(idx + 1).padStart(2, "0");
            const stepTitle = STEP_HEADINGS[idx] ?? `Step ${idx + 1}`;
            return (
              <Panel key={stepText} as="article" className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-separator pb-2.5">
                  <span className="font-display text-[26px] leading-none text-gold tabular-nums">
                    {stepNum}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.04em] text-secondary uppercase">
                    Step {idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-[18px] text-ivory">{stepTitle}</h3>
                <p className="m-0 text-[13px] leading-relaxed text-secondary">
                  {stepText}
                </p>
              </Panel>
            );
          })}
        </div>
      </section>
    </div>
  );
}
