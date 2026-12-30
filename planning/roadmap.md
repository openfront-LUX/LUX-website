# Implementation roadmap for approval

[Review index](../LUX-ARCHITECTURE.md) · [Risk register](security.md) · [Data dependencies](data.md)

**Current status — planning only.** Every phase below is future work after approval. Phase 0 validates assumptions. Phase 1 prepares a preview. The proposed FFA statistics MVP includes the relevant Phase 2 work, subject to launch approval. Subsequent phases are independently releasable parts of the requested product. No calendar estimate until access, staff availability, cost and sample coverage are known.

Use the [feature acceptance checks](features.md) alongside each phase's exit criteria. Rows spanning phases require evidence at each milestone. Record any missing provider data or permission against the affected ID.

| Phase | Checks introduced or extended |
|---|---|
| 0 | T1 |
| 1 | S1, S2, C1, T1, T3, T4, T5 |
| 2 | S1, S2, S3, S4, S5, C2, T1, T2, T3 |
| 3A | S6, S7, P3, P4 eligibility |
| 3B | S7, P5, P6, C4 agenda, C6, T2 |
| 4 | S7, P1, P2, P7, P8, T3 |
| 5 | P4 delivery, C3, C4 news, C5 |

Repeat T4 and T5 for each new user journey and stored feature.

## 0 · Permission and feasibility

**Objective and dependencies.** Following architecture approval, confirm the operator, tag, domain, storage authority, staffed roles, audience and budget. Obtain separate permission before any external application or communication on the owner's behalf.

**Scope and components.** Document provider decisions. With permitted samples verify the endpoint matrix, clan-day definitions, missing and redacted identifiers, scoring and historical boundaries. Confirm the hosting region, connection limits, scheduling, recovery plan and stable library compatibility. Agree a small set of hand-calculated synthetic examples.

**Security and tests.** No bulk collection during discovery without authority. Test deletion availability, a late page, a split clan game, an incomplete result and boundary timestamps. Review allowed data reuse, attribution, key access and privacy obligations.

**Exit.** Each capability has evidence, owner and an enabled, limited or unavailable decision. A reviewer can reproduce weekly and monthly definitions. Unknown fields remain gated. If storage is pending, the independent editorial holding page may proceed after approval. It cannot count as the statistics MVP.

## 1 · Public preview and clan team reporting

**Objective and dependencies.** Deliver public recruitment and team-tag statistics. Clearly label the scope while verified FFA history is pending. Needs Phase 0 storage clearance, additive clan-day evidence and approved public content.

**Scope and components.**
1. Establish the web shell, responsive data components, reviewed content, deployments, schema, CI, health checks and restore procedure.
2. Add bounded scheduled collection, day coverage, replacement of corrected totals, status reporting, current week, month and continuously tracked history. Add latest verified team sessions only where game identity is established.
3. Publish a daily trend with accessible values, best covered day or week, official clan position when listed, rules, dated history and Join with verified Discord link. Optional manually approved member directory has no implied game ownership.
4. Following the [CYN review](cynclan.md), put “What counts?” beside the headline and link to the covered days. Provide individual result links only with reliable IDs and safe public fields. At phone width verify totals and Join are visible without dismissing an overlay.

**Security and tests.** Anonymous published reads only. Protect key and database. Limit traffic and data egress. Test replayed imports, partial pages, unknown values, 429, schema changes, rolling midnight, mobile layout, keyboard navigation, clean deployment and restore. No player-level archive in this phase.

**Exit.** A visitor finds the latest total, included dates, source definition and application route without signing in. Repeat imports produce identical counts. A correction affects only relevant periods. Missing days visibly interrupt records. Public requests trigger zero provider reads. Monitor at least two scheduled cycles and an intentionally failed rehearsal. Restore and cost checks pass.

## 2 · Accounts, roster and verified player statistics

**Objective and dependencies.** Establish trusted identity and search. Needs Phase 1 plus approved Discord configuration, staff recovery procedure and privacy policy. The verified player portion also needs LUX identity audience and tested player APIs.

**Scope and components.** Add database sessions, staff step-up, grants and audit, applications, effective membership, linking, opt-in, player history, comparison, personal bests and member boards. Implement deletion reconciliation before the first durable individual import. Prioritise verified Public FFA and Ranked FFA totals, record history, profiles and rankings for launch. Add secondary 1v1 and 2v2 boards, profile filters and comparisons. Gate each ladder on independently validated results and show official Elo only where observed. Gate most-improved by comparable observations.

**Security and tests.** Exercise every role and ownership boundary, consent, missing email, concurrent link claims, revoked sessions, staff recovery, removal and rejoin, deleted player after restore, gap recovery and identity-safe logs. Verify rank ties and visibility before pagination.

**Exit.** Two opted-in test users can distinguish equal names, compare the same period and trace outcomes. A third private user is absent from every public representation. Unverified users cannot earn credit. Erasure and restore tests show no resurfacing. No fabricated rating for unlisted players. If registration is unavailable ship only independently approved account functions.

## 3A · Speedrun verification and records

**Objective and dependencies.** Run one credible category. Requires Phase 2 verified accounts, agreed timing policy, evidence hosts and independent reviewers.

**Scope and components.** Timed speedrun contests, versioned rules, proof references, review queue, verdicts, appeals, personal bests, category and contest leaderboards, record timeline and Hall of Fame. Define the qualifying speedrun role and its expiry here. Test actual Discord delivery and removal in Phase 5.

**Security and tests.** Check wrong category, precision, cut video, duplicate game and proof, self-review, competing approvals, revoked winner and reviewer disagreement. No uploads or server-side evidence retrieval.

**Exit.** A submitted run reaches a public board only after the required independent approvals. A contested record can be held, reversed and replaced without losing verdict history or double credit.

## 3B · Events and clan competition

**Objective and dependencies.** Organise events without depending on speedruns. Requires Phase 2 staff scopes and roster. Public schedules can appear earlier as editorial content.

**Scope and components.** Agenda, calendar, deadlines, registration and capacity, tournament seeding, round advancement, fixtures, results, clan opponents, historical clan rivalries, mutual player rivalries and verified head-to-head summaries. Start with multi-player FFA heats and a final. Use confirmed winners to advance when full placements are unavailable.

**Security and tests.** Race for the last slot, late registrations, incorrect opposing side, duplicate game, appeal and invalidated result. Test timezone and daylight-saving presentation, deterministic replay and shared FFA lobbies with missing placements.

**Exit.** Organiser can publish an event through to a reviewed final result. Capacity holds under concurrent registration. Rebuilding from the same evidence produces identical standings. Unsupported head-to-head claims remain absent.

## 4 · Progression and seasons

**Objective and dependencies.** Reward verified activity. Needs Phase 2 and each applicable evidence source from 3A or 3B. Basic team quests can proceed without either extension.

**Scope and components.** Start with one daily and one weekly quest, then time-limited challenges, achievements, cosmetic badges, seasonal competitions, points ledger, season rankings, archived rewards and capped record bounties. Reuse the Phase 2 improvement board. Add rewards incrementally after reviewing farming and moderation cost.

**Security and tests.** Verify UTC resets, late results, concurrent workers, edits after publication, rule changes, duplicate contributions, caps, disqualification and reversal. Review incentives for harassment and collusion.

**Exit.** Every award explains which approved results counted. Reprocessing has zero net effect. A withdrawn result corrects progress and points. Season closure preserves the rule version and supports audited reopening.

**Optional cooperative pilot.** If approved, test one shared team goal using [the CYN comparison criteria](cynclan.md). Require proven same-side participation and deduplicate by game before counting. A corrected result must reverse shared and personal credit. Leave this disabled if side evidence is unavailable.

## 5 · Community and Discord automation

**Objective and dependencies.** Deliver community publishing and Discord automation. News, suggestions and polls need Phase 2 moderation. Notifications require their corresponding event or post. Role rewards require reviewed awards and safe Discord permissions. Phase 3A speedrun roles can ship independently of Phase 4 seasonal rewards.

**Scope and components.** Moderated news and suggestions, one-member votes, staff-approved Discord announcements, opt-in event reminders and cancellations, delivery queue, reconciliation and cosmetic roles including speedrun records. Each feature has a separate disable switch. No general chat bot.

**Security and tests.** Test vote races, staff scope, unsolicited mentions, opt-out, removed member, wrong guild, role ordering, 403, 429, ambiguous send, duplicated work and provider outage.

**Exit.** Posts and polls can be moderated, consent is respected, duplicate effects are prevented or held for review, role removal follows reversal, and the website remains usable while Discord is unavailable. No automated privilege-bearing role.

## Shared verification and release discipline

| Layer | Required evidence |
|---|---|
| Change review | Explain scope, affected roles, data origin, decision changes, migration and rollback. Check type safety, formatting, imports, locked dependencies and security advisories. |
| Vitest | Pure functions for time ranges, validation, deduplication, percentages, eligibility, tie rules, correction, FFA eligibility, missing ratings and rewards. Include invariants such as import order independence where appropriate. |
| Contract tests | Synthetic provider fixtures for success, null, new enum, deleted ID, duplicate page, expired cursor, throttling and incompatible data. Real permitted smoke checks isolated from normal CI. |
| PostgreSQL integration | Fresh install and upgrade from previous schema, unique and range constraints, grants, concurrent requests, rollback, job lease expiry, outbox and correction replay. Use production-like synthetic cardinalities. |
| Playwright | Mobile and desktop guest paths, signed-in roles when applicable, direct forbidden requests, keyboard access, stale/error states, deep links, browser history and representative visual regression. Mock providers locally. |
| Operational rehearsal | Load, provider outage, key rotation, privacy reconciliation, monitoring, deploy rollback and isolated restore. Measure the proposed budgets in [system design](system.md). |
| Release | Record passing evidence and remaining limitations. Review high-impact changes with a human. Enable one feature at a time, verify, then monitor. Disable, roll back the compatible build or repair forward on regression. |

**Intentionally deferred indefinitely unless justified** — global OpenFront mirror, automatic replay simulation, monetised rewards, custom anti-cheat engine, general upload service, chat ingestion, multi-clan tenancy, native app and live streaming infrastructure. The project can meet its core purpose without these.
