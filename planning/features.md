# LUX feature requirements and acceptance checks

[Architecture overview](../LUX-ARCHITECTURE.md) · [Roadmap](roadmap.md) · [Scoring rules](data.md) · [Access controls](system.md) · [Data model](database.md)

All rows below belong to the requested product. A phase specifies when a feature is proposed for delivery. The first public release covers only part of the list. Use the [offline feature review](../wireframe/review.html) to explore the proposed layouts and record priorities. The prototype uses fictional data. Production functionality and acceptance tests remain pending.

**How to sign off.** For each ID record the release, test evidence and any remaining limitation. A feature with missing permission, insufficient historical evidence or a disabled integration stays open. A limited alternative may be useful while the full requirement remains blocked. Apply the [security checks](security.md) and responsive tests to every phase.

## Statistics and leaderboards

| ID | Feature | Phase | Acceptance check |
|---|---|---|---|
| S1 | Weekly, monthly and all-time clan wins, games and records | 1, 2 | Report team-tag and verified FFA series separately. Select a week, month or lifetime. Show wins, games, decided rate, best day by wins and games, and the dates of tied records. For the lifetime view also show best completed week and month. Reconcile totals to covered days. Verify founding date, tag history and uninterrupted coverage before claiming all-time. Otherwise label the known span and gaps and keep lifetime sign-off open. |
| S2 | Historical statistics and clan records | 1 | Browse earlier periods, compare like periods, open a record's supporting dates and see what counted. A correction rebuilds affected totals and record holders. An incomplete week cannot win a weekly record. |
| S3 | Player profiles, Elo, win rates, match history and personal bests | 2 | A visible profile shows official Elo for the selected ranked ladder with observation date when available, wins and decided games, rate, paginated matches, highest observed rating and best eligible streak. Distinguish official peak from observed peak. Unknown ratings stay unavailable. Incomplete games never become losses. |
| S4 | Mode leaderboards | 2 | Open on FFA. Separate Public FFA, Ranked FFA, 1v1, 2v2 and broader clan team reporting. Test that two LUX teammates winning a 2v2 give one lobby and two winning entries. Test ties, eligibility and pagination. Three eligible members sharing one FFA match produce one lobby and three entries. Excluded modes produce no records, credit or filter options. |
| S5 | Most-improved leaderboard | 2 | Rank comparable changes over a stated interval and show both endpoints and sample sizes. Offer percentage-point change in decided win rate across equal windows when Elo history is insufficient. Keep Elo change on its own board. Exclude missing baselines, ladder resets and undersized samples. |
| S6 | Speedrun leaderboard and record history | 3A | Filter by category, map and rules version. Rank each runner's fastest approved time, preserve ties, show timing precision, and link to the verdict and previous records. A revoked run restores the next valid holder. |
| S7 | Hall of Fame | 3A, 3B, 4 | Publish a dated archive of approved inductions, record holders, tournament winners and season champions as each source launches. Link to supporting results or mark an editorial honour. Correct withdrawn results and respect profile visibility. |

## Competition and progression

| ID | Feature | Phase | Acceptance check |
|---|---|---|---|
| P1 | Daily and weekly quests | 4 | Show target, progress, eligible matches, reset time and reward. One qualifying match can advance both windows once. Test midnight, Monday rollover, duplicate imports and a reversed win. |
| P2 | Challenges, achievements and badges | 4 | Offer a time-limited challenge independent of recurring quests, plus a persistent milestone. Show the criteria, completion date and earned badge in private progress, with optional public display. Recompute after corrections without duplicate awards. |
| P3 | Speedrun competitions, submissions and records | 3A | Open a timed contest tied to versioned category rules. Accept eligible submissions with evidence, support review and appeal, close entries at the deadline, and publish adjudicated contest standings separately from lifetime records. Reject duplicate proof and self-review. |
| P4 | Special Discord roles for speedruns | 3A → 5 | Publish the role eligibility rule before entries open. Grant the configured cosmetic role to qualifying, linked guild members after ratification. Reconcile ties, rescinded records, role expiry and membership changes. Verify grant and removal in a test guild. A site badge alone does not satisfy this item. |
| P5 | Clan tournaments, registration, calendars and results | 3B | Publish rules and a calendar with agenda view, local dates, deadlines, capacity and cancellations. Members register or withdraw. Staff seed entrants into FFA lobbies, schedule rounds, advance verified winners and publish results. A corrected result holds affected later rounds for review. |
| P6 | Player rivalries and head-to-head statistics | 3B | Two verified players can opt into a rivalry, accept or decline it, end it and inspect dated results by mode. Show shared FFA games and each player’s wins. Two defeats give neither player a head-to-head win. Count direct results only for verified opponents with decisive evidence. Respect privacy and prevent repeated unwanted invitations. |
| P7 | Bounties for breaking records | 4 | Publish the baseline record, category, closing time, tie policy and capped reward. Only an eligible approved improvement can win. Resolve simultaneous claims deterministically and reverse invalidated rewards. Target records only. |
| P8 | Seasonal competitions, points, rankings and rewards | 4 | Publish a season with dates, scoring version, eligible competitions, tie rules and rewards. Show standings and itemised credits and reversals. Finalise after review, award once, archive the result and start the next season without carrying points across. |

## Community and recruitment

| ID | Feature | Phase | Acceptance check |
|---|---|---|---|
| C1 | Why Join LUX? | 1 | Guests can read approved achievements, clan history, activity expectations, eligibility requirements and application steps. Dated accomplishments link to evidence where available. The invite works on desktop and phone. |
| C2 | Applications and recruitment decisions | 2 | An applicant can submit and privately track one open application. An authorised recruiter can review and record a decision. Acceptance follows the roster approval process. Another applicant cannot read the submission. |
| C3 | Discord roles, announcements and event notifications | 5 | Support allowlisted cosmetic achievements including P4, staff-approved channel announcements and opt-in reminders. Reconcile scheduling edits and cancellation, prevent duplicate sends and suppress obsolete reminders. No automated site permissions. |
| C4 | Clan news and upcoming activities | 3B → 5 | Published events feed the upcoming agenda ordered by start time. Editors draft, publish and withdraw dated news. Cancelled or past events leave the upcoming list. Private drafts never appear in public feeds or Discord. |
| C5 | Member suggestions and polls | 5 | A member submits a suggestion and can follow its moderation status. Staff can acknowledge, decline or adopt it. Eligible members cast one vote per poll. Verify closing time, result visibility, concurrent votes and rejection of invalid options. |
| C6 | Clan-versus-clan competitions and historical rivalries | 3B | Schedule a fixture with an identified opponent, record sides and reviewed results, and browse the opponent history, dates and win/loss totals across seasons. Corrected scores update history. A shared public lobby alone is insufficient. |

## Technical and quality-of-life requirements

| ID | Feature | Phase | Acceptance check |
|---|---|---|---|
| T1 | Automatic OpenFront statistics and leaderboard updates | 0 → 1, 2 | Verify authorisation and source contracts, then import a new result without a user action. Confirm the applicable totals and boards advance together, a repeated import changes nothing and a correction repairs the affected periods. Player boards start in Phase 2. |
| T2 | Search and comparison | 2 | Find consenting players by name, distinguish equal names, and compare two profiles using the same mode, time span, denominators and units. Hidden accounts do not leak through search or shared URLs. Head-to-head evidence follows in P6. |
| T3 | Charts, performance trends and personal progress | 1, 2, 4 | Clan charts show daily performance with a text and table equivalent. Player charts show rates and available Elo observations. Missing days break lines. Members can inspect bests, quest progress, badges and seasonal point history as each source launches. |
| T4 | Responsive design, fast loading and automatic on-screen refresh | 1 onward | Test 320–1440 px, keyboard, zoom and long names. Check the [performance budgets](system.md) under representative load. A visible statistics page picks up a newly published revision without manual reload, retains filters and focus, and shows the age of stale data. Hidden tabs pause. |
| T5 | Persistent historical and website-specific storage | 1 onward | PostgreSQL retains authorised source history, memberships, applications, competitions, achievements, badges, decisions and community content as introduced. Restart and restore a test instance, rebuild derived rankings and verify deleted identities stay removed. |

## Evidence and decisions still needed

- **Domain.** LUX has a URL. Its exact production hostname can be supplied later. Planning, feature review and proposed scoring rules do not require it. Before configuring identity, confirm the canonical HTTPS host, any www redirect, the OpenFront audience, Discord callback and staff passkey domain. No domain transfer or credentials are required for this review.
- **Statistics.** Confirm founding date and tag continuity, OpenFront storage permission, coverage for each ranked ladder and the authorised archive range. See the [provider evidence and limitations](data.md). Never fill a gap with an estimate disguised as a recorded result.
- **Competition.** Proposed defaults are a reviewed solo speedrun category, one initial tournament format, optional mutual rivalry participation and cosmetic rewards or capped LUX points. Approve the exact rules, thresholds, moderators and Discord mappings before enabling each feature.
- **Scope.** CYN-inspired extras such as collectible cards, a shop, shared clan challenges and a ranked activity indicator remain separate ideas. The requested individual challenges, competitions and Discord rewards remain in scope regardless of those decisions.
