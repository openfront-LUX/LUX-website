import { CountdownText } from "@/components/shared/CountdownText";
import { EmptyState } from "@/components/shared/EmptyState";
import { Pill } from "@/components/shared/Pill";
import type { Quest } from "@/lib/types";

function getEarliestReset(quests: readonly Quest[]): string | null {
  if (quests.length === 0) return null;
  return quests
    .map((q) => q.resetsAt)
    .sort((a, b) => a.localeCompare(b))[0];
}

function QuestRow({ quest }: { quest: Quest }) {
  const safeTarget = Math.max(1, quest.target);
  const clampedProgress = Math.max(0, Math.min(quest.progress, safeTarget));
  const pct = Math.round((clampedProgress / safeTarget) * 100);
  const isComplete = quest.progress >= quest.target;

  return (
    <div className="grid gap-3 rounded-[4px] border border-separator bg-obsidian p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <h3 className="font-display text-[17px] leading-snug text-ivory">
            {quest.title}
          </h3>
          {quest.reward ? (
            <p className="m-0 text-[12px] text-secondary">
              Reward: <span className="text-pale-gold">{quest.reward}</span>
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="text-[13px] font-medium text-ivory tabular-nums">
            {quest.progress} / {quest.target}
          </span>
          {isComplete ? <Pill variant="positive">Done</Pill> : null}
        </div>
      </div>

      <div
        role="progressbar"
        aria-label={quest.title}
        aria-valuemin={0}
        aria-valuemax={safeTarget}
        aria-valuenow={clampedProgress}
        className="h-[8px] w-full overflow-hidden rounded-[2px] bg-[#332F26]"
      >
        <div
          style={{ width: `${pct}%` }}
          className="h-full bg-gold transition-[width]"
        />
      </div>
    </div>
  );
}

function QuestCadenceSection({
  headingId,
  title,
  quests,
  emptyTitle,
  emptyMessage,
}: {
  headingId: string;
  title: string;
  quests: readonly Quest[];
  emptyTitle: string;
  emptyMessage: string;
}) {
  const resetsAt = getEarliestReset(quests);

  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 gap-4 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-separator pb-3">
        <h2 id={headingId} className="font-display text-ivory">
          {title}
        </h2>
        {resetsAt ? (
          <div className="text-[12px] text-secondary">
            Resets in{" "}
            <CountdownText
              targetIso={resetsAt}
              className="font-medium text-pale-gold"
            />
          </div>
        ) : null}
      </div>

      {quests.length > 0 ? (
        <div className="grid gap-3">
          {quests.map((quest) => (
            <QuestRow key={quest.id} quest={quest} />
          ))}
        </div>
      ) : (
        <EmptyState title={emptyTitle} message={emptyMessage} />
      )}
    </section>
  );
}

export function QuestsPanel({ quests }: { quests: readonly Quest[] }) {
  const dailyQuests = quests.filter((q) => q.cadence === "daily");
  const weeklyQuests = quests.filter((q) => q.cadence === "weekly");

  return (
    <div
      id="member-panel-quests"
      role="tabpanel"
      aria-labelledby="member-tab-quests"
      tabIndex={0}
      className="grid min-w-0 gap-6 focus-visible:outline-none"
    >
      {quests.length === 0 ? (
        <EmptyState
          title="No active quests"
          message="Daily and weekly [LUX] member quests will appear here once the next rotation begins."
        />
      ) : (
        <>
          <QuestCadenceSection
            headingId="daily-quests-heading"
            title="Daily Quests"
            quests={dailyQuests}
            emptyTitle="No daily quests active"
            emptyMessage="Check back after the next daily reset for new objectives."
          />
          <QuestCadenceSection
            headingId="weekly-quests-heading"
            title="Weekly Quests"
            quests={weeklyQuests}
            emptyTitle="No weekly quests active"
            emptyMessage="Check back after the weekly reset for new objectives."
          />
        </>
      )}
    </div>
  );
}
