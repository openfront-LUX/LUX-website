# Visual direction and reference study

[Review index](../LUX-ARCHITECTURE.md) · Design proposal only, no implemented UI

## What was inspected

On 26 December 2026 I attempted public Chrome renders of the original five references at 1366 × 900 and a narrow 390 × 900 window. OFstats additionally received 1280 and 540 px checks. Testing used desktop Chrome at different widths. The 390 capture was partially clipped and some data was still loading. The 540 clan page clearly showed the narrow navigation and filter layout. The other four sites presented human-verification screens at both widths. I used accessible indexed content and first-party descriptions to study their structure. No exact fonts, colours, spacing or breakpoints are inferred from text-only pages.

The sixth reference, [CYN](https://cynclan.com/), is the closest match to LUX's purpose. Its public pages and feature tour were accessible. See the [dedicated review](cynclan.md) for desktop and emulated phone observations and the distinction between public and advertised features.

| Reference and evidence | Patterns observed | LUX decision |
|---|---|---|
| [CYN ranked activity](https://cynclan.com/queue) and overview · direct desktop and mobile emulation | Strong crest and serif heading, nine navigation destinations, two match columns, replay and profile links. At 390 px navigation scrolls sideways and one activity status loses its text. | Keep related result links together. Show public results before sign-in prompts, keep status words at phone width, and use a compact menu with local filters. |
| [OFstats home](https://ofstats.io/), [games](https://ofstats.io/games), [clans](https://ofstats.io/clans) · direct desktop and narrow views | Short navy header, small symbol alongside type, compact horizontal destinations, bright blue-green links, warm winner labels, condensed uppercase display and readable sans body. Home pairs a broad search and freshness line with a narrower highlights column. Bordered lists use thin separators, consistent baselines and small aligned numbers. Games puts segmented mode, map, period and secondary filters above a full-width table with active sort direction. At 540 the clan header retains search, sign-in and a menu. Local search and view toggles move below the title. | Keep the visible data timestamp, local controls and strong column rhythm. Give the clan result first position. Reduce icons, keep a single accent and avoid stacked podium panels pushing results down the phone screen. |
| [OFstats rating explanation](https://ofstats.io/leaderboard/how-it-works) · indexed documentation | Explains eligible lobbies, uncertainty and activity conditions near the ranking experience. | Every board links to methodology, coverage and eligibility. Never imply this third-party score is official Elo. |
| [TrackerFront](https://trackerfront.com/) and [ranked profile](https://trackerfront.com/profile/f3b01a21) · indexed content | Short profile, leaderboard and feed navigation. Player search and distribution set context. Profile groups name, compare action, level, position in field and scored-game count above progression and dense recent results. [Unranked example](https://trackerfront.com/profile/6b73eac1) explains remaining matches. | Put Compare beside a player name. Show sample size, eligible games remaining and the range represented by a graph. Skip borrowed tiers, crest artwork and reward terminology. |
| [Liquipedia tournament portal](https://liquipedia.net/counterstrike/Portal%3ATournaments), [theme guide](https://liquipedia.net/commons/Support/Themes) · indexed content | Tier tabs and chronological rows align event, date, field and finalists. A common hue family supports light and dark themes. The [mobile app design account](https://liquipedia.net/commons/Liquipedia%3AApp/App_Blog_1) discusses changing match information with status. This is app evidence only. | Reuse a predictable event index and anchored sections for rules, entrants and results. Before play lead with registration, afterwards lead with winner and result. Use an agenda as the phone default. |
| [Tracker.gg Valorant](https://tracker.gg/valorant) · indexed page | Prominent game-specific search, season horizon, historical charts and a profile visibility notice. Product descriptions connect performance timelines with match drill-down. Some refer to its companion app. | Keep identity search and mode/season scope visible. A trend point should lead to the matching games where supported. Separate privacy choices from login. Omit companion-app promotion and overlays. |
| [Speedrun.com Minecraft leaderboard](https://www.speedrun.com/mc) · accessible page structure | Game-level destinations, category, seed and version controls precede history and submission. Dense ranked rows distinguish game time, real time, date and rules metadata. Player and time have distinct destinations. | Category rules and timer method stay beside the board and prefill submission. Player opens profile, time opens evidence and verdict. Collapse metadata on small screens, retain timer precision. |

A visual audit of the four gated sites remains incomplete. If screenshots become available, recheck their mobile table behaviour, navigation depth, typography and focus states before visual sign-off. Do not treat a loading frame as evidence of normal performance. No reference branding, CSS or assets are needed.

## LUX identity

The supplied compass and wordmark sit over an original North Atlantic chart. Match thumbnails, player banners and event artwork use the same geographic vocabulary. The coastline outlines come from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), a public-domain dataset. They illustrate geography only. Routes and markers are decorative. Avoid presenting them as evidence of a match or player location.

Use small individual shields beside player names in standings, bylines and match reports. Retain names as text. Use fine rules and aligned columns to separate results, with gold reserved for the club, actions, active controls and achievements. Prefer dated posts and upcoming games to general claims about the community. The local preview uses fictional players, posts, artwork for player identities and a draft leader welcome. Seek member approval for attribution and replace placeholders before launch. Verify the supplied growth claim before publishing.

| Token group | Proposed values and purpose |
|---|---|
| Surface | Obsidian #0B0A08, surface #141310, selected controls #42361C, 1 px separators #332F26. |
| Type and emphasis | Ivory #F2EDE0, secondary #B4AD9E, gold #DBB664, pale gold #F3DC9A. Pair positive #87C79D and negative #E7988B with labels or signs. Focus outline #FFF3D2. |
| Typography | Locally hosted Marcellus for titles and ranks, Inter with tabular numerals for controls and results. Use 36 px desktop headings, 14 px data and a 12 px minimum for labels. Keep the bundled OFL licences. |
| Geometry | 4 px base. 8–12 px cell padding, 16–24 px section gaps, 24–32 px desktop gutters, 12–16 px mobile gutters. 0–4 px radius, no routine shadows, gradients or decorative motion. 72 px desktop masthead and 64 px on phones. Maximum working width 1240 px. |
| Tables | 36–40 px desktop rows, 48 px touch rows, left-aligned identity, right-aligned numbers with matching heading alignment. Rank has fixed width, show ties. Stable decimals and units. Hover, keyboard focus and selection are distinct. |
| Charts | One quantitative axis per unit, sparse grid, direct labels and keyboard/touch equivalents to hover. Gaps break lines. Zero baseline for bars. Use one highlighted series and one dashed comparator. A table and short textual takeaway accompany the chart. |

### Navigation and page plans

The wireframe combines related tasks into 12 documents. Secondary navigation opens a section in place where possible. Keep the selected mode, player pair, period and event visible when moving between related views.

| Destination | Contents |
|---|---|
| Home | Clan identity, stats, competitive highlights and recruitment |
| Overview | Summary, trends, match history, historical totals |
| Rankings | Searchable roster, sortable standings, improvement and seasons |
| Profile and Compare | One document per task. Include rivalries directly below the comparison |
| Records | Clan records, speedruns, submission, Hall of Fame and bounties |
| Events | Agenda alongside the calendar, selected event, registration, results and clan fixtures |
| Clan | News, history, polls and suggestions |
| Join | Requirements, fair play, FAQ, application and status |
| Member preview | Quests, achievements, rewards, privacy and notifications |
| Staff preview | Decisions, roster, publishing and operational status. Enforce independent permissions for each action at launch |
| Feature review | Local design tool only |

Use Home, Overview, Rankings, Records, Events, Clan News, search and Join LUX. Group players and comparisons under Rankings. Keep a news link in the footer too. On phones retain the crest, search, Join and a menu. Preserve mode, period and comparison pair in the URL. Leave member, staff and design review previews available in the local footer. Omit prototype tools entirely from production and enforce server permissions before rendering member or staff data.

| Page | Desktop reading order | Narrow screen |
|---|---|---|
| Home | Crest and identity, Discord and Learn More actions, dated stats, next event, member posts, monthly leaders and recent wins, recruitment. | Group four stats into two rows. Stack event, news, leaders and results. |
| Overview | Title, UTC scope and freshness. Lead with FFA wins, distinct lobbies, decided entries and member win rate once verified. Label team totals separately. Main column around two thirds for daily trend and recent games. Right column for standing, next event and a dated record. | Scope → totals → recent results → trend → next activity. Avoid a large hero. If only day-level data exists, use a date-by-date ledger instead of invented matches. |
| Rankings | Public FFA by default, plus Ranked FFA, 1v1 and 2v2 views, eligibility link and period controls, then full-width table. Rank, player, selected metric, decided, wins, rate and change. Default sort explicit. Personal rank anchor only for eligible signed-in users. | Keep rank, name, metric and sample. Stack secondary values below the ranked metric. Put uncommon filters in a labelled sheet with Apply and Reset. |
| Directory and profile | Search inside the standings. A player's shield, name, role and join month precede the filters, totals, win trend, results by map and recent games. Distinguish ranked ratings and personal bests. | Identity and mode first, then metric line and match list. Keep every graph's data table accessible. |
| Comparison | Two aligned columns sharing period, mode, denominator and units. Show shared FFA lobbies and each player’s wins. Label outcomes with unknown relative placing. | One row per metric with two aligned values and persistent short player labels. Avoid swapping between separate pages or radar charts. |
| Records and speedruns | Category and rule version, current holder and time, submit action, precise times table, history and evidence detail. Separate curated Hall of Fame timeline. | Time and player first. Expand for settings, reviewer verdict and proof. Submission is a dedicated form with an evidence checklist. |
| Events and rivalries | Agenda grouped by date, optional calendar. Fixture page shows status, scheduled time, opponent, format and registration or result. Brackets only for formats that need them. | Chronological agenda, local time with timezone, one active action. Provide round-by-round lists equivalent to any bracket. |
| Clan and recruitment | Short history with dated accomplishments and links to evidence, activity expectations, requirements, application steps and verified Discord invite. News uses readable articles. | Single editorial column, 65-character maximum line length. Requirements before application. No fabricated achievements or testimonials. |
| Member progress | Active quests grouped by reset time with numerator, target and eligible games. Season points history and pending rewards follow. | Next achievable objective first. Expand to see credited games, caps and reversal explanations. |
| Staff | Queue with filters, selected evidence, change history, reasons and decision actions. Separate roster and operations screens. | List to detail navigation. No swipe approvals. Confirm high-impact decisions with subject and consequence. |

**Example hierarchy with fictional data.** The overview might read “LUX · Public team games” followed by “This week · 3 of 7 days elapsed · Updated 8 min ago”, then “18 wins / 30 decided · 60.0%”. The next row opens the daily breakdown. If one elapsed day is missing, display “2 of 3 elapsed days received” and mark the partial total. Do not show a comparative improvement arrow until both periods have equivalent coverage.

### Components, states and acceptance

- Reuse SiteHeader, SectionNav, PlayerSearch, PeriodSelector, FilterBar, CoverageNote, MetricLine, ResultsTable, SortHeading, PlayerLink, Pagination, TrendFigure, EvidenceLink, StatusMessage and DecisionForm where responsibilities recur. Keep profile, event, review and board compositions distinct.
- At approximately 1100 px allow two working columns, at 760–1099 remove side content first, below 760 prioritise one column. Test real content at 320, 390, 540, 768, 1024 and 1440 px. Allow contained horizontal scrolling only for genuinely two-dimensional content. Support long names, large counts, local date formats and 200% zoom.
- Distinguish no games, unknown, provisional, hidden, stale, permission pending, filtered empty and provider failure. Show last valid aggregate with time when safe. Never expose a hidden identity in page titles, metadata, tooltips or search suggestions.
- Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Verify contrast across all states, 4.5:1 for ordinary text, 3:1 for large text and essential UI boundaries. Aim for 44 px touch targets, visible focus, working skip links, labelled inputs, table captions and headers, announced sort and error changes, keyboard-operable dialogs with restored focus, reduced motion and no colour-only meaning. Test screen reader paths and field errors manually as well as in automation.
