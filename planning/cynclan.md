# Cynosure [CYN] | Direct clan comparison

[Architecture overview](../LUX-ARCHITECTURE.md) · [Visual proposal](design.md) · [Roadmap](roadmap.md) · Reviewed 26 December 2026

**Competitive context supplied by LUX.** CYN focuses on 1v1. LUX focuses on FFA. Use CYN for navigation and member workflows. LUX's competitive pages should foreground FFA wins, samples and shared-lobby outcomes.

**Recommendation.** Keep LUX's public statistics and recruitment page. Borrow CYN's idea of making a result useful to the next decision a member faces. For LUX that means opening a result to see why it counted, finding the next team event, or seeing exactly how far a member is from a goal. None requires a change of stack.

## Evidence and limits

I inspected [CYN's homepage](https://cynclan.com/) and [ranked activity page](https://cynclan.com/queue) in Chrome at 1366 × 1050 and an emulated 390 × 844 viewport, with additional 540 px captures. I went through the nine slides of the public November feature tour, checked [registration](https://cynclan.com/register) and the [shop](https://cynclan.com/shop), and checked the signed-out views for [history](https://cynclan.com/history), [events](https://cynclan.com/events), [speedruns](https://cynclan.com/speedrun) and [quests](https://cynclan.com/quests).

The last four views showed the membership prompt. I did not create an account, connect Discord, test notifications or submit anything. The tour illustrates member features, but it cannot establish current member layouts, chart behaviour, enforcement, scoring correctness, anti-cheat measures, API permissions or backend architecture. Public availability of a feature at CYN gives LUX no additional data rights.

## What a visitor can use

| Public observation | Implication for LUX |
|---|---|
| The overview leads with Discord registration, asks for game identity and timezone, and offers a separate server invite. A Discord panel shows online and voice-channel activity. The footer states a tag rule. | Keep Join Discord distinct from linking an account. Lead with public results, requirements and upcoming activities. Show which games count beside the totals. Offer local-time display without requiring a stored timezone. Omit public voice presence. A typed game ID alone cannot establish ownership. |
| A single navigation row contains nine destinations. Monthly and Ranked have dropdown indicators. Events gets a small active marker. The feature tour opens over the first visit and can be dismissed. | Put a dated event link in the overview when an event is open. Use period and mode filters within Rankings, avoid a destination per filter, and put release notes behind an optional link. |
| The ranked page shows a refresh time, activity over five and fifteen minutes, a status based on a longer sample, and optional browser alerts. Its game listings link to player profiles and replays. | Store the sample window separately from last refresh. Keep game context, outcome and an evidence link together. Do not infer current presence, wait time or queue size. A stale feed should say unavailable. |
| The shop lists clan cosmetics and credits creators. Purchase links lead to OpenFront. Some items are event prizes. | A future editorial gallery could recognise designers if LUX has approved assets. Keep purchases external. There is no case here for adding payments, inventory or a second currency to LUX. |

## What the public tour advertises

The [homepage tour](https://cynclan.com/) dated 1 November 2026 is the source for these member-facing ideas. The rows describe possible LUX choices for review.

| CYN preview | Recommendation and reason |
|---|---|
| Profile search, role-based frames, editable profiles, social links, animated images and a profile reporting option | Start with searchable consenting players, meaningful accomplishments and a correction/report path. Custom media and profile walls add moderation, link safety and privacy obligations. |
| Team placements, clan score changes, game reactions, threaded comments, saved games and sharing | Prioritise a stable result link with a factual explanation. Make it safe to share by rechecking visibility on every request. Add private bookmarks only if requested. Defer comments until there is moderation capacity. |
| Monthly team points planner, short leaderboards, coloured win rates and Elo displays | Show the distance to a published goal and the eligible sample size. Use exact arithmetic for LUX-defined points. Avoid forecasting official rank, weighted score or Elo from unknown future games. |
| A team-play competition, donation quests, notifications, collectible cards and daily packs | A small cooperative milestone aligns better with clan play. Count each eligible shared win once, give participants proper credit and make the evidence visible. Avoid donation-linked advancement, random rewards and daily collection chores. |
| A seven-day tagged-win access condition and a tag timing requirement for speedruns | Restrict earned rewards to eligible activity while preserving account access, privacy controls and appeals. If timing matters, publish the precise evidence and review standard. A tag on a record may not prove when it was applied. |

## Visual and interaction review

**Desktop.** The almost-black purple background, gold name, glowing crest and serif display headings give CYN a strong clan identity. A sans-serif face carries controls and numbers. The stacked wordmark, actions, crest and outlined navigation occupy roughly the first 265 px. A centred registration panel sits beside Discord on the overview. Ranked activity puts Discord on the right, with 1v1 and 2v2 results side by side beneath settings and counters. Accent borders distinguish formats, while repeated nested boxes and a floating donation control compete with match details.

**Phone.** The crest and name condense to one line, action labels shorten, the main navigation scrolls horizontally and Discord moves below the registration prompt. The ranked counters stay three across. In the 390 px capture the activity label disappeared, leaving only coloured lights in that cell. The first match heading reached the bottom of the initial screen. A floating donation control overlapped part of the heading.

**LUX acceptance checks.** At 390 px, a signed-out visitor should see the current period, the result or honest availability state, and a route to Join without dismissing a dialog. All primary sections must be discoverable without horizontal scrolling. Preserve status words alongside colour at every width. Keep controls clear of results and render at least the first result or daily row before optional notices when content is available. Give each figure a label, denominator where appropriate and observation time. Test with long names and enlarged type.

## Why the queue distinction matters

[CYN's queue explanation](https://cynclan.com/queue) describes recently completed matches involving a selected population. Its activity status uses distinct top-100 finishers over 30 minutes. A quiet interval can also occur while games are still being played. The page distinguishes rating changes covering multiple matches. That distinction is worth keeping.

The [OpenFront API guide](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/API.md#list-game-metadata) documents archived game metadata, ranked filters and player histories. I found no documented public waiting-player count or matchmaking ETA. The [ranked leaderboard guide](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/API.md#ranked-leaderboard) describes roughly 15-minute top-board refreshes, while CYN's explanatory text cites a longer interval. The page refresh, game archive delay and rating update are three different clocks. Measure them separately.

For a later **Recent ranked activity** experiment, use only approved data already collected. Count distinct completed Ranked FFA game IDs by finish time within a labelled period. Show the covered population and last successful import. If the normal hourly player sync cannot support a short window, use a longer historical summary or omit the widget. Avoid tracking individuals in real time. A rating change between observations belongs to the interval unless the provider supplies reliable per-game evidence. Do not divide the change across games.

## Impact on the proposed plan

| Stage | Proposed refinement | Verification |
|---|---|---|
| MVP | Add a short “What counts?” explanation and a stable link to a day or supported result. Keep recruitment public. | A visitor can trace a total without login. If game details lack reliable IDs the date breakdown still works. |
| Verified profiles | Show the member's eligible results and reasons for exclusion privately, with a correction route. | Incomplete games and games outside membership have distinct explanations. Private data stays inaccessible through shared URLs. |
| Progression | Pilot one cooperative goal before expanding reward types. For example, win five distinct team games together this week. | Require at least two participating verified members on the same winning side per game. Two teammates in one game add one to the clan goal. An unproven side contributes nothing. Corrections reverse the credit. |
| Optional follow-up | Recent ranked activity, saved matches and a cosmetic gallery each require separate demand and permission checks. | Keep each independently disabled. No extra service, public presence feed or higher polling rate is approved by this review. |

The cooperative goal would need a clan-level evaluation in addition to the proposed per-player contribution model. Derive it from qualifying games grouped by game and side first. Count distinct games across qualifying groups. If permanent clan awards become necessary, review a separate clan/window key before adding storage. Avoid summing personal quest counters.
