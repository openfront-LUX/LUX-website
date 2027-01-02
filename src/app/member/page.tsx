"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import * as M from "@/data/mockMember";
import { QuestsPanel } from "@/components/member/QuestsPanel";
import { getQuests } from "@/lib/data";
import type { Quest } from "@/lib/types";

const TABS = [
  { key: "analytics", label: "Member Analytics" },
  { key: "profile", label: "Your LUX Profile" },
  { key: "stats", label: "LUX Stats" },
  { key: "speedruns", label: "Speedruns" },
  { key: "hall", label: "Hall of Fame" },
  { key: "quests", label: "Quests" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export default function MemberPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("analytics");
  const [quests, setQuests] = useState<readonly Quest[]>([]);
  const tabListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    getQuests("preview-member")
      .then((res) => {
        if (isMounted) {
          setQuests(res.data);
        }
      })
      .catch(() => {
        // preserve current state on error
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const goToTab = (key: TabKey) => {
    setActiveTab(key);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key !== "ArrowRight" &&
      event.key !== "ArrowLeft" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }
    event.preventDefault();
    const currentIndex = TABS.findIndex((tab) => tab.key === activeTab);
    let next = currentIndex;
    if (event.key === "ArrowRight") next = (currentIndex + 1) % TABS.length;
    else if (event.key === "ArrowLeft")
      next = (currentIndex - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TABS.length - 1;
    const key = TABS[next].key;
    setActiveTab(key);
    const el = document.getElementById(`member-tab-${key}`);
    el?.focus();
    el?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  };

  return (
    <div className="lux-shell py-6 md:py-10">
      <section aria-labelledby="member-heading" className="grid min-w-0 gap-6">
        {/* Top Verification Notice */}
        <div
          role="status"
          className="flex min-h-[44px] items-center gap-2.5 rounded-[4px] border border-separator bg-selected px-4 py-2.5 text-[13px] font-medium text-pale-gold sm:text-[14px]"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-[1px] bg-gold"
          />
          <span>{M.TOP_VERIFICATION_BANNER}</span>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-separator pb-5 md:pb-6">
          <div className="min-w-0">
            <h1 id="member-heading" className="font-display text-ivory">
              Member Area
            </h1>
            <p className="mt-1.5 mb-0 text-[13px] text-secondary sm:text-[14px]">
              Preview workspace for verified LUX clan members — metrics, roster stats, speedruns, and clan history.
            </p>
          </div>
          <span className="inline-flex min-h-[32px] items-center rounded-[2px] border border-control-border bg-control px-2.5 py-1 text-[12px] font-medium text-pale-gold">
            Sample Data
          </span>
        </div>

        {/* Accessible Horizontal Sub-Navigation Tabs */}
        <div className="min-w-0 border-b border-separator">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Member views"
            onKeyDown={handleTabKeyDown}
            className="-mb-px flex w-full gap-1.5 overflow-x-auto pb-px"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  id={`member-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`member-panel-${tab.key}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => goToTab(tab.key)}
                  className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-t-[4px] border px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:px-4 sm:text-[14px] ${
                    active
                      ? "border-separator border-b-2 border-b-gold bg-selected text-pale-gold"
                      : "border-transparent text-secondary hover:bg-hover hover:text-ivory"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels */}
        <div className="min-w-0">
          {activeTab === "analytics" && <AnalyticsPanel />}
          {activeTab === "profile" && <ProfilePanel />}
          {activeTab === "stats" && <StatsPanel />}
          {activeTab === "speedruns" && <SpeedrunsPanel />}
          {activeTab === "hall" && <HallOfFamePanel />}
          {activeTab === "quests" && <QuestsPanel quests={quests} />}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab 1: Member Analytics                                             */
/* ------------------------------------------------------------------ */

function AnalyticsPanel() {
  const maxRate = 100;

  return (
    <div
      id="member-panel-analytics"
      role="tabpanel"
      aria-labelledby="member-tab-analytics"
      tabIndex={0}
      className="grid min-w-0 gap-6 focus-visible:outline-none"
    >
      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {M.ANALYTICS_STAT_CARDS.map((card) => (
          <div
            key={card.label}
            className="grid gap-1.5 rounded-[4px] border border-separator bg-surface p-4"
          >
            <span className="text-[12px] font-medium tracking-[0.03em] text-secondary uppercase">
              {card.label}
            </span>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-[26px] leading-tight text-ivory tabular-nums">
                {card.value}
              </span>
              {card.delta && (
                <span
                  className={`text-[12px] font-medium tabular-nums ${
                    card.deltaDirection === "up"
                      ? "text-positive"
                      : "text-negative"
                  }`}
                >
                  {card.delta}
                </span>
              )}
            </div>
            <span className="text-[12px] text-secondary">{card.hint}</span>
          </div>
        ))}
      </div>

      {/* 14-Day Performance Trend Bar Chart */}
      <section
        aria-labelledby="trend-heading"
        className="grid min-w-0 gap-4 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 id="trend-heading" className="font-display text-ivory">
              14-Day Performance Trend
            </h2>
            <p className="mt-1 mb-0 text-[12px] text-secondary">
              Daily win rate (%) across decided matches, ending 17 Dec 2026
            </p>
          </div>
          <span className="text-[12px] text-secondary tabular-nums">
            Target baseline: <strong className="text-pale-gold">65.0%</strong>
          </span>
        </div>

        <div className="overflow-x-auto pb-1">
          <div
            role="img"
            aria-label="14-day win rate bar chart ranging from 50.0% to 80.0%"
            className="relative grid min-w-[600px] grid-cols-14 items-end gap-2 pt-6"
          >
            {M.PERFORMANCE_TREND_14D.map((d) => {
              const heightPct = Math.max(12, Math.round((d.winRate / maxRate) * 100));
              const isHigh = d.winRate >= 75;
              return (
                <div
                  key={d.day}
                  title={`${d.day}: ${d.winRate.toFixed(1)}% (${d.wins}/${d.matches} wins)`}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="text-[11px] text-secondary tabular-nums">
                    {d.winRate.toFixed(0)}%
                  </span>
                  <div className="flex h-[140px] w-full items-end rounded-[2px] border border-separator bg-obsidian p-[2px]">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-[1px] transition-colors ${
                        isHigh ? "bg-gold" : "bg-[#8D743B]"
                      }`}
                    />
                  </div>
                  <span className="text-[11px] whitespace-nowrap text-secondary tabular-nums">
                    {d.day.slice(0, 2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6-Row Recent Matches Log Table */}
      <section
        aria-labelledby="recent-matches-heading"
        className="grid min-w-0 gap-3 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="recent-matches-heading" className="font-display text-ivory">
            Recent Matches
          </h2>
          <span className="text-[12px] text-secondary tabular-nums">
            Last {M.RECENT_MATCHES.length} decided matches
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-separator text-[12px] font-medium tracking-[0.03em] text-secondary uppercase">
                <th className="py-2.5 pr-3">Match ID</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Opponent</th>
                <th className="py-2.5 px-3">Map</th>
                <th className="py-2.5 px-3">Result</th>
                <th className="py-2.5 pl-3 text-right">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-separator">
              {M.RECENT_MATCHES.map((row) => (
                <tr key={row.matchId} className="hover:bg-hover">
                  <td className="py-3 pr-3 font-medium text-ivory tabular-nums">
                    {row.matchId}
                  </td>
                  <td className="py-3 px-3 text-secondary tabular-nums">
                    {row.date}
                  </td>
                  <td className="py-3 px-3 text-ivory">{row.opponent}</td>
                  <td className="py-3 px-3 text-secondary">{row.map}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center rounded-[2px] border px-2 py-0.5 text-[11px] font-semibold tracking-[0.02em] uppercase ${
                        row.result === "win"
                          ? "border-[#385443] bg-[#19281F] text-positive"
                          : "border-[#5B3A35] bg-[#281816] text-negative"
                      }`}
                    >
                      {row.result}
                    </span>
                  </td>
                  <td className="py-3 pl-3 text-right text-ivory tabular-nums">
                    {row.duration}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab 2: Your LUX Profile                                             */
/* ------------------------------------------------------------------ */

function ProfilePanel() {
  const p = M.MEMBER_PROFILE;

  return (
    <div
      id="member-panel-profile"
      role="tabpanel"
      aria-labelledby="member-tab-profile"
      tabIndex={0}
      className="grid min-w-0 gap-6 focus-visible:outline-none"
    >
      {/* Profile Card */}
      <section
        aria-labelledby="profile-card-heading"
        className="grid gap-5 rounded-[4px] border border-separator bg-surface p-4 sm:p-6 md:grid-cols-[1fr_auto]"
      >
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-gold bg-selected font-display text-[20px] text-pale-gold"
            >
              {p.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 id="profile-card-heading" className="font-display text-ivory">
                {p.name}
              </h2>
              <p className="mt-0.5 mb-0 text-[13px] font-medium text-gold">
                {p.rank}
              </p>
            </div>
          </div>

          <dl className="m-0 grid grid-cols-1 gap-3 border-t border-separator pt-4 sm:grid-cols-3">
            <div>
              <dt className="text-[12px] text-secondary">Joined LUX</dt>
              <dd className="m-0 mt-0.5 text-[14px] text-ivory">{p.joined}</dd>
            </div>
            <div>
              <dt className="text-[12px] text-secondary">Discord ID</dt>
              <dd className="m-0 mt-0.5 text-[14px] text-ivory tabular-nums">
                {p.discordId}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-secondary">OpenFront ID</dt>
              <dd className="m-0 mt-0.5 text-[14px] text-ivory tabular-nums">
                {p.openfrontId}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-secondary">Favorite Modes:</span>
            {p.favoriteModes.map((mode) => (
              <span
                key={mode}
                className="rounded-[2px] border border-control-border bg-control px-2.5 py-1 text-[12px] font-medium text-pale-gold"
              >
                {mode}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-row gap-3 border-t border-separator pt-4 md:flex-col md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <div className="rounded-[4px] border border-separator bg-obsidian px-4 py-3 text-center">
            <div className="text-[11px] font-medium tracking-[0.03em] text-secondary uppercase">
              Rating
            </div>
            <div className="mt-0.5 font-display text-[24px] text-pale-gold tabular-nums">
              {p.elo}
            </div>
          </div>
          <div className="rounded-[4px] border border-separator bg-obsidian px-4 py-3 text-center">
            <div className="text-[11px] font-medium tracking-[0.03em] text-secondary uppercase">
              Matches
            </div>
            <div className="mt-0.5 font-display text-[24px] text-ivory tabular-nums">
              {p.matchesPlayed}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Personal Milestone Badges */}
      <section aria-labelledby="milestones-heading" className="grid gap-3">
        <h2 id="milestones-heading" className="font-display text-ivory">
          Personal Milestones
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {M.PERSONAL_MILESTONES.map((badge) => (
            <div
              key={badge.title}
              className="grid gap-2 rounded-[4px] border border-separator bg-surface p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-[2px] border border-control-border bg-selected px-2 py-0.5 text-[11px] font-medium text-pale-gold">
                  Badge
                </span>
                <span className="text-[11px] text-secondary tabular-nums">
                  {badge.earned}
                </span>
              </div>
              <h3 className="font-display text-[17px] text-ivory">
                {badge.title}
              </h3>
              <p className="m-0 text-[13px] text-secondary">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Row Submission Status Table */}
      <section
        aria-labelledby="submissions-heading"
        className="grid min-w-0 gap-3 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="submissions-heading" className="font-display text-ivory">
            Submission Status
          </h2>
          <span className="text-[12px] text-secondary tabular-nums">
            {M.PERSONAL_SUBMISSIONS.length} recent submissions
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-separator text-[12px] font-medium tracking-[0.03em] text-secondary uppercase">
                <th className="py-2.5 pr-3">ID</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Map</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Reviewer</th>
                <th className="py-2.5 pl-3 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-separator">
              {M.PERSONAL_SUBMISSIONS.map((row) => (
                <tr key={row.id} className="hover:bg-hover">
                  <td className="py-3 pr-3 font-medium text-ivory tabular-nums">
                    {row.id}
                  </td>
                  <td className="py-3 px-3 text-ivory">{row.category}</td>
                  <td className="py-3 px-3 text-secondary">{row.map}</td>
                  <td className="py-3 px-3 text-secondary tabular-nums">
                    {row.date}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center rounded-[2px] border px-2 py-0.5 text-[11px] font-semibold tracking-[0.02em] ${
                        row.status === "approved"
                          ? "border-[#385443] bg-[#19281F] text-positive"
                          : "border-control-border bg-selected text-pale-gold"
                      }`}
                    >
                      {row.status === "approved" ? "Approved" : "Pending Review"}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-secondary">
                    {row.reviewer ?? "In queue"}
                  </td>
                  <td className="py-3 pl-3 text-right text-ivory tabular-nums">
                    {row.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab 3: LUX Stats                                                    */
/* ------------------------------------------------------------------ */

function StatsPanel() {
  const totals = [
    { label: "Weekly Wins", ...M.CLAN_WIN_TOTALS.weekly },
    { label: "Monthly Wins", ...M.CLAN_WIN_TOTALS.monthly },
    { label: "All-Time Wins", ...M.CLAN_WIN_TOTALS.allTime },
  ];

  return (
    <div
      id="member-panel-stats"
      role="tabpanel"
      aria-labelledby="member-tab-stats"
      tabIndex={0}
      className="grid min-w-0 gap-6 focus-visible:outline-none"
    >
      {/* Internal Clan Performance Summary */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {totals.map((item) => (
          <div
            key={item.label}
            className="grid gap-1 rounded-[4px] border border-separator bg-surface p-4"
          >
            <span className="text-[12px] font-medium tracking-[0.03em] text-secondary uppercase">
              {item.label}
            </span>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-[28px] leading-tight text-ivory tabular-nums">
                {item.wins.toLocaleString("en-US")}
              </span>
              <span className="text-[13px] font-medium text-pale-gold tabular-nums">
                {item.rate.toFixed(1)}% WR
              </span>
            </div>
            <span className="text-[12px] text-secondary tabular-nums">
              {item.decided.toLocaleString("en-US")} decided clan matches
            </span>
          </div>
        ))}
      </div>

      {/* Mode Breakdown & Active Roster */}
      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        {/* Mode-by-Mode Win-Rate Table */}
        <section
          aria-labelledby="mode-breakdown-heading"
          className="grid min-w-0 gap-3 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
        >
          <h2 id="mode-breakdown-heading" className="font-display text-ivory">
            Win Rate by Mode
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[340px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-separator text-[12px] font-medium tracking-[0.03em] text-secondary uppercase">
                  <th className="py-2.5 pr-3">Mode</th>
                  <th className="py-2.5 px-3 text-right">Matches</th>
                  <th className="py-2.5 px-3 text-right">Wins</th>
                  <th className="py-2.5 pl-3 text-right">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-separator">
                {M.MODE_WIN_RATES.map((row) => (
                  <tr key={row.mode} className="hover:bg-hover">
                    <td className="py-3 pr-3 font-medium text-ivory">
                      {row.mode}
                    </td>
                    <td className="py-3 px-3 text-right text-secondary tabular-nums">
                      {row.matches}
                    </td>
                    <td className="py-3 px-3 text-right text-ivory tabular-nums">
                      {row.wins}
                    </td>
                    <td className="py-3 pl-3 text-right font-medium text-pale-gold tabular-nums">
                      {row.rate.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Active Roster Highlights */}
        <section
          aria-labelledby="roster-highlights-heading"
          className="grid min-w-0 gap-3 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
        >
          <h2 id="roster-highlights-heading" className="font-display text-ivory">
            Active Roster Highlights
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {M.ACTIVE_ROSTER.map((member) => (
              <div
                key={member.name}
                className="grid gap-1.5 rounded-[4px] border border-separator bg-obsidian p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-[17px] text-ivory">
                      {member.name}
                    </div>
                    <div className="text-[12px] text-gold">{member.rank}</div>
                  </div>
                  <span className="rounded-[2px] border border-control-border bg-control px-2 py-0.5 text-[11px] font-medium text-secondary">
                    {member.role}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between border-t border-separator pt-2 text-[12px] tabular-nums">
                  <span className="text-secondary">{member.wins} wins</span>
                  <span className="font-medium text-positive">
                    {member.winRate.toFixed(1)}% WR
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 3 Internal Strategy / Tactics Cards Tagged Members Only */}
      <section aria-labelledby="strategy-cards-heading" className="grid gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="strategy-cards-heading" className="font-display text-ivory">
            Internal Strategy &amp; Tactics
          </h2>
          <span className="text-[12px] text-secondary">
            Briefings maintained by clan officers
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {M.STRATEGY_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between gap-3 rounded-[4px] border border-separator bg-surface p-4"
            >
              <div className="grid gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex rounded-[2px] border border-gold bg-selected px-2 py-0.5 text-[11px] font-semibold tracking-[0.02em] text-pale-gold uppercase">
                    {card.tag}
                  </span>
                  <span className="text-[11px] text-secondary">
                    {card.category}
                  </span>
                </div>
                <h3 className="font-display text-[18px] leading-snug text-ivory">
                  {card.title}
                </h3>
                <p className="m-0 text-[13px] leading-relaxed text-secondary">
                  {card.summary}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-separator pt-2.5 text-[12px] text-secondary">
                <span>By {card.author}</span>
                <span className="tabular-nums">Updated {card.updated}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab 4: Speedruns                                                    */
/* ------------------------------------------------------------------ */

function SpeedrunsPanel() {
  const [player, setPlayer] = useState("FaxMachine747");
  const [category, setCategory] = useState("Any% Solo");
  const [mapMode, setMapMode] = useState("Frostwatch");
  const [time, setTime] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedTime = time.trim();
    const cleanedUrl = proofUrl.trim();
    if (!cleanedTime || !cleanedUrl) return;
    setSubmittedNote(
      `Preview submission queued: ${player} · ${category} on ${mapMode} (${cleanedTime}). Backend verification connects with the Discord gate.`
    );
    setTime("");
    setProofUrl("");
  };

  return (
    <div
      id="member-panel-speedruns"
      role="tabpanel"
      aria-labelledby="member-tab-speedruns"
      tabIndex={0}
      className="grid min-w-0 gap-6 focus-visible:outline-none"
    >
      {/* 8-Row Speedrun Leaderboard */}
      <section
        aria-labelledby="speedrun-board-heading"
        className="grid min-w-0 gap-3 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="speedrun-board-heading" className="font-display text-ivory">
            Speedrun Leaderboard
          </h2>
          <span className="text-[12px] text-secondary tabular-nums">
            Top {M.SPEEDRUN_LEADERBOARD.length} verified clan runs
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-separator text-[12px] font-medium tracking-[0.03em] text-secondary uppercase">
                <th className="py-2.5 pr-3">Rank</th>
                <th className="py-2.5 px-3">Player</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Map / Mode</th>
                <th className="py-2.5 px-3 text-right">Time</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 pl-3 text-right">Replay Proof</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-separator">
              {M.SPEEDRUN_LEADERBOARD.map((row) => (
                <tr key={`${row.rank}-${row.player}-${row.mapMode}`} className="hover:bg-hover">
                  <td className="py-3 pr-3 font-medium text-pale-gold tabular-nums">
                    #{row.rank}
                  </td>
                  <td className="py-3 px-3 font-medium text-ivory">
                    {row.player}
                  </td>
                  <td className="py-3 px-3 text-secondary">{row.category}</td>
                  <td className="py-3 px-3 text-secondary">{row.mapMode}</td>
                  <td className="py-3 px-3 text-right font-semibold text-ivory tabular-nums">
                    {row.time}
                  </td>
                  <td className="py-3 px-3 text-secondary tabular-nums">
                    {row.date}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <a
                      href={row.proofLink}
                      className="inline-flex min-h-[32px] items-center rounded-[2px] border border-control-border bg-control px-2.5 py-1 text-[12px] font-medium text-gold transition-colors hover:border-gold hover:bg-selected hover:text-pale-gold"
                    >
                      View Replay
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Preview Submit a Speedrun Form */}
      <section
        aria-labelledby="submit-speedrun-heading"
        className="grid gap-4 rounded-[4px] border border-separator bg-surface p-4 sm:p-5"
      >
        <div>
          <h2 id="submit-speedrun-heading" className="font-display text-ivory">
            Submit a Speedrun
          </h2>
          <p className="mt-1 mb-0 text-[13px] text-secondary">
            Preview form — validates locally before backend submission opens after Discord verification.
          </p>
        </div>

        {submittedNote && (
          <div
            role="status"
            className="rounded-[4px] border border-[#385443] bg-[#19281F] px-3.5 py-2.5 text-[13px] text-positive"
          >
            {submittedNote}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="grid gap-1.5 text-[12px] font-medium text-secondary">
            Player Handle
            <input
              type="text"
              required
              value={player}
              onChange={(e) => setPlayer(e.target.value)}
              className="min-h-[44px] rounded-[4px] border border-control-border bg-obsidian px-3 text-[14px] text-ivory focus-visible:border-gold"
            />
          </label>

          <label className="grid gap-1.5 text-[12px] font-medium text-secondary">
            Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[44px] rounded-[4px] border border-control-border bg-obsidian px-3 text-[14px] text-ivory focus-visible:border-gold"
            >
              <option value="Any% Solo">Any% Solo</option>
              <option value="Team Blitz">Team Blitz</option>
              <option value="1v1">1v1</option>
              <option value="2v2">2v2</option>
            </select>
          </label>

          <label className="grid gap-1.5 text-[12px] font-medium text-secondary">
            Map / Mode
            <select
              value={mapMode}
              onChange={(e) => setMapMode(e.target.value)}
              className="min-h-[44px] rounded-[4px] border border-control-border bg-obsidian px-3 text-[14px] text-ivory focus-visible:border-gold"
            >
              <option value="Frostwatch">Frostwatch</option>
              <option value="Ironridge">Ironridge</option>
              <option value="Ashen Divide">Ashen Divide</option>
              <option value="Verdant Basin">Verdant Basin</option>
              <option value="Cinder Ridge">Cinder Ridge</option>
            </select>
          </label>

          <label className="grid gap-1.5 text-[12px] font-medium text-secondary">
            Completion Time (e.g. 11m 42s)
            <input
              type="text"
              required
              placeholder="11m 42s"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="min-h-[44px] rounded-[4px] border border-control-border bg-obsidian px-3 text-[14px] text-ivory tabular-nums placeholder:text-secondary/60 focus-visible:border-gold"
            />
          </label>

          <label className="grid gap-1.5 text-[12px] font-medium text-secondary sm:col-span-2">
            Replay Proof URL
            <input
              type="url"
              required
              placeholder="https://openfront.io/replay/..."
              value={proofUrl}
              onChange={(e) => setProofUrl(e.target.value)}
              className="min-h-[44px] rounded-[4px] border border-control-border bg-obsidian px-3 text-[14px] text-ivory placeholder:text-secondary/60 focus-visible:border-gold"
            />
          </label>

          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-gold bg-gold px-6 py-2.5 text-[14px] font-semibold tracking-[0.02em] text-[#181204] transition-colors hover:border-pale-gold hover:bg-pale-gold"
            >
              Submit Preview Run
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab 5: Hall of Fame                                                 */
/* ------------------------------------------------------------------ */

function HallOfFamePanel() {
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