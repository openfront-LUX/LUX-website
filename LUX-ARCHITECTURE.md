# LUX | Architecture for review

**28 December 2026 · Proposed only · Approval required before implementation**

Build one statistics site for one clan. The first useful release should answer three questions within a few seconds. How did LUX do this week? Which results counted? How do I join? Add personal competition once LUX can reliably prove who played.

**LUX focuses on Free For All (FFA).** Public FFA and Ranked FFA are the primary competitive views. Support 1v1 and 2v2 as secondary ranked modes. Give each its own results, standings, Elo and player comparisons. Never pool ladder ratings. Keep speedruns, wider clan team reporting and clan-versus-clan competitions.

[Open the offline prototype](wireframe/index.html) · [Statistics overview](wireframe/overview.html) · [Feature review](wireframe/review.html)

The wireframe uses a fictional snapshot from 20 December 2026. The 12 local pages include nine visitor pages, one member preview, one staff preview and a feature review tool. The preview includes no live account, game or Discord connections. A domain is unnecessary until hosting, callback and identity registration decisions.

## Review map

| Decision | Detail |
|---|---|
| How will we verify every requested feature? | [Feature requirements, delivery phases and acceptance checks](planning/features.md) |
| What can we actually import and calculate? | [OpenFront evidence, permissions, collection and scoring](planning/data.md) |
| Where does each responsibility belong? | [Stack, repository, access, endpoints and operations](planning/system.md) |
| What gets stored and constrained? | [Relational design, lifecycle and recovery dependencies](planning/database.md) |
| What can go wrong? | [Risk register, controls and verification](planning/security.md) |
| What should the site look and feel like? | [Reference study and design system](planning/design.md) |
| What can LUX learn from a comparable OpenFront clan? | [CYN desktop, mobile and feature review](planning/cynclan.md) |
| What ships when? | [Phased roadmap and acceptance gates](planning/roadmap.md) |
| What should future AI contributors follow? | [Proposed AGENTS.md text](planning/AGENTS.proposed.md) |

## Recommended shape

**Full scope.** All four requested feature groups are part of the planned product. The [feature checklist](planning/features.md) specifies the outcome for each. Phasing controls delivery order. A blocked requirement stays visible through review, especially lifetime coverage, official Elo and Discord awards.

A single TypeScript repository and release, with a Next.js web process and a scheduled command from the same build. Use managed PostgreSQL for durable facts, sessions when needed, and the few jobs that must survive restarts. The web process reads local data. Visitors cannot trigger game imports. Start with native tables and server-rendered pages. Add interactive libraries only when the feature demands them.

**Two separate sources.** Lead with verified members' FFA performance when available. Report distinct matches, player entries and wins separately. Use the OpenFront clan feed for a separately labelled team report. Its game counts cannot establish FFA participation. Never combine the two into a single win rate.

**Launch depends on access.** [OpenFront's terms, §§13–14](https://openfront.io/terms-of-service.html) restrict compiling game datasets. [Its API guide](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/API.md) describes approved keys and separate site registration for linking. The reviewed documentation establishes capabilities. Direct sample requests did not produce usable JSON here, so live field mapping and LUX coverage remain release gates.

| Access in hand | Honest release |
|---|---|
| Neither approval | Recruitment, editorial history, manually authored events and links to external stats. No retained game dataset or verified player claims. This is a holding release while the statistics MVP is blocked. |
| Storage permission only | Team reporting preview with dates and gaps, recent sessions if identifiable, methodology and recruitment. An optional editorial directory requires explicit permission from each person listed. |
| Site registration only | Optional Discord sign-in and proof of account control if permitted. Keep historical ingestion off. No need to build login just for the holding release. |
| Both | Enable verified profiles, comparisons, personal boards and later rewards as the corresponding data checks pass. |

**Launch proposal.** Phase 1 can preview recruitment, clan history and clearly labelled team reports. Recommend including the FFA portions of Phase 2 in the public statistics launch so visitors see LUX's main mode immediately. This requires authorised history, verified members and privacy controls. If approvals are pending, label the limited preview clearly. Keep other member, community and reward features phased.

**After reviewing CYN.** Keep headline statistics and recruitment public. Let a visitor trace each total to covered days and, where reliable, individual results. Reserve personal progress and participation for members. The [CYN comparison](planning/cynclan.md) proposes a cooperative goal and a possible ranked activity summary for later review. Both remain optional.

## Decisions for Luke

These are recommendations for review. No choice below has been enacted. The first four determine the launch scope. Later choices can remain open until their phase.

| # | Approval or missing fact | Recommended working assumption | Consequence of a different answer |
|---|---|---|---|
| 1 | Which clan, tag history, Discord server, domain and operator? | One LUX organisation, exact tag LUX pending confirmation. LUX already has a URL. Confirm its production hostname before integration setup. Also confirm ownership, former tags, founding date, official invite and site contact. | A reused tag needs dated boundaries. Multiple clans require separate role and data scopes. |
| 2 | Who holds an OpenFront key and can the domain be listed? | A designated operator seeks explicit storage rights and separate linking approval. Confirm permitted deployment, attribution, retention after revocation and provider of backups. Never send credentials in chat. | Without permission use the reduced scope above. No scraping or guessed profile claims. |
| 3 | Which FFA view should open first and what counts as all-time? | Propose Public FFA first, Ranked FFA alongside it. Use verified, participating members and show coverage. Monday weeks, calendar months, UTC by game start. | A tag-only filter narrows the eligible set. Lifetime claims need complete history for the chosen scope. |
| 4 | Combine Phase 1 and verified FFA reporting for launch? | Next.js, TypeScript, PostgreSQL, Prisma, Tailwind, Zod. Include Better Auth with Discord when verified FFA reporting launches. Managed regional hosting with scheduled execution. | FFA at launch brings forward account security, moderation, recovery and testing. Confirm budget, residency, uptime needs and approximate roster size. |
| 5 | Who may appear and who administers membership? | Public player stats require opt-in, verified ownership and a dated staff roster. No public Discord mapping. Confirm age policy, territories served, privacy contact and deletion handling. | An opt-out directory, youth audience or public opponents need a separate privacy decision before collection. |
| 6 | Who can review, appeal, recover and grant access? | Name two trusted custodians, separate staff scopes and an independent second reviewer for records. Staff use strong step-up authentication. | If only one reviewer is available, hold record awards or label them provisional. No automatic promotion. |
| 7 | Which FFA competition rules and rewards matter? | Use observed official Elo for each ladder independently. Approve event scoring, activity thresholds, late-result windows and corrections. | Complete official Elo history and finishing positions cannot be assumed. |
| 8 | Which runs and competitions are eligible? | One category first. Agree map, patch, timer, proof hosts, adjudication, team rules and appeal window. Cosmetic rewards only. | Unsupported evidence or insufficient staff keeps that category closed. Bounties mean capped achievement points for breaking records. |
| 9 | Which Discord channels, notification policies and roles are approved? | Invite link first, then approved announcements, opt-in notices and isolated cosmetic roles including speedrun rewards. Approve channel and role IDs and hierarchy. | Without safe role separation keep awards on-site temporarily and mark Discord roles as blocked. |
| 10 | Which brand, accessibility and cost targets? | Supplied LUX crest, obsidian, antique gold, compact data tables, WCAG 2.2 AA. Confirm rights to any supplied crest, house colours, launch language and cost ceiling. | Change tokens and priorities before visual implementation. |

The retention periods, operating targets, limits and scoring constants throughout are proposals. They need validation against observed volume, provider terms, budget and the community's decisions. No accounts, key applications, external messages, deployments or application files are part of this review.
