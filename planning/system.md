# System design

[Review index](../LUX-ARCHITECTURE.md) · [Data contract](data.md) · [Schema](database.md) · [Threat model](security.md)

## One application, two entry points

| Flow | Path and authority |
|---|---|
| Public read | Browser → HTTPS edge → Next.js page → statistics query → published PostgreSQL facts or aggregates. Return HTML with accessible links, forms and tables. |
| Interactive read | Search, pagination or optional chart → same-origin route handler → same query and projection. No HTTP call from a server component back into its own app. |
| Write | Browser → authenticated handler → request validation → server policy plus resource lookup → domain command → transaction with audit and any outstanding external work → response. |
| Scheduled work | Managed scheduler → bounded command in the same release → provider adapter → validated facts, checkpoint and derived data → publication. No public cron URL. |
| External effects | Committed intent → scheduled delivery → Discord API → durable status and reconciliation. A Discord outage cannot undo a valid result. |

The web and scheduled commands share modules, schema and tests. They have distinct entry points, database grants and secrets. Processes can restart independently. Avoid a second backend, message broker, dedicated cache, search cluster, event streaming, Kubernetes and public developer API. A modular monolith fits cross-feature transactions and keeps AI changes reviewable.

## Technology choices

| Choice | Responsibility and justification | Cost and limit |
|---|---|---|
| Next.js App Router + React on a supported Node.js LTS | Server-render public routes, metadata, navigation, small interactive controls and HTTP handlers in one project. | Framework caching and server/client boundaries need explicit tests. Prefer dynamic data reads and standard HTTP over nested caches. A static generator would still require a backend for later accounts. |
| TypeScript strict + Zod | Types for internal contracts, runtime validation for external JSON, forms, job arguments and configuration. | Types disappear at runtime. Define each boundary once and infer types. Keep rules such as eligibility in domain functions. |
| Tailwind CSS + CSS custom properties | Consistent tokens, compact layouts, responsive states. | Prevent repeated long class lists through focused components. No client theme framework. |
| shadcn/ui selectively, later | Consider copying a specific accessible dialog or combobox when native controls fall short. | Copied code needs ownership, review and upgrades. No full kit, default dashboard theme or dependency bundle. |
| Managed PostgreSQL | Foreign keys, unique constraints, transactional workflows, time ranges, ranking windows, backups. | Requires a migration discipline and limited connection pool. One database is sufficient. |
| Prisma ORM and Migrate | Typed common queries, explicit transactions and versioned migrations. | Generated clients, adapter compatibility and nontrivial SQL. Use reviewed parameterised SQL for ranking and custom migrations for database-only constraints. No generic repository wrapper. See [custom migrations](https://www.prisma.io/docs/orm/prisma-migrate/workflows/customizing-migrations). |
| Better Auth with its PostgreSQL/Prisma integration, from login phase | Discord OAuth, revocable database sessions and a supported path to passkeys. Prefer it for a new project given [Auth.js release guidance](https://authjs.dev/security) and the documented [Discord](https://www.better-auth.com/docs/authentication/discord) and [passkey](https://better-auth.com/docs/plugins/passkey) integrations. | Pin a stable compatible release and check its generated schema, token handling, provider scopes and recovery flows first. Auth.js remains an alternative if a maintained stable combination better meets those tests. Never run two auth systems. |
| Server-side fetch for OpenFront and Discord REST | Small fixed request set, explicit timeouts and rate budgets. | Own the adapter and retry tests. Discord.js is justified only if persistent Gateway events or rich bot interactions become necessary. |
| Native tables and URL parameters | Semantics, deep links, server sorting, filtering and pagination. | Defer TanStack Table until multiple boards require complex column management. Defer TanStack Query until an interactive view needs shared client revalidation or optimistic updates. |
| Native HTML/CSS trend + data table initially | Communicate simple daily values without hydration. | Lazy-load Recharts only for genuinely interactive multi-series trends. Always supply accessible values. |
| Vitest, real disposable PostgreSQL and Playwright | Unit, contract, transaction and browser tests. | Keep most cases below the browser layer. Use CI-provided PostgreSQL, no database emulation. |
| npm lockfile, TypeScript checks, ESLint and one formatter | Reproducible installation, import boundaries and readable changes. | One package manager and one configuration per concern. No workspaces until independent packages exist. |

Use current supported stable releases validated together at implementation time, then pin runtime, package manager and dependency tree. No dependency or release was installed for this review.

## Proposed repository

This is a future directory map. Create entries only as their phase needs them.

    AGENTS.md                          approved project rules
    docs/
      decisions/                       short records of consequential choices
      contracts/                       provider fields, examples invented for tests, metric definitions
      operations/                      deploy, key rotation, deletion, recovery, incident handling
    content/                           reviewed join page, history and editorial updates
    prisma/
      schema.prisma
      migrations/                      ordered, reviewed database changes including custom constraints
    src/
      app/
        (public)/                      overview, rankings, players, records, join
        (member)/                      private profile settings, quests and submissions
        (staff)/                       reviews, roster, events and audit
        api/auth/                      auth library routes only
        api/v1/                        thin handlers where HTTP is needed
      components/
        ui/                            inputs, menus, dialogs, buttons
        data/                          table, filter bar, coverage, trend and pagination
        layout/                        navigation, page title and responsive shell
      modules/
        statistics/                    source facts, coverage and period calculations
        identity/                      sessions, links, consent and access policies
        roster/                        membership intervals and applications
        competition/                   FFA events, speedruns, reviews and results
        progression/                   quests, achievements, seasons and reward ledger
        community/                     news, polls and suggestions
      integrations/
        openfront/                     allowed routes, validation, mapping and limits
        discord/                       OAuth settings, member checks, role and message transport
      server/                          database client, config, request context, logging and limits
      jobs/                            schedule dispatch, ingestion, erasure and external delivery
      styles/                          semantic tokens, typography and global defaults
    tests/
      contracts/                       synthetic upstream examples and drift tests
      integration/                     PostgreSQL, roles, migrations and worker recovery
      e2e/                             browser journeys and visual checks
    .github/workflows/                 proposed CI if hosted on GitHub

Each module owns its writes. Put pure calculations and unit tests together. Introduce queries, commands, policy and presentation files only where useful. Routes compose modules through named exports. Shared UI never imports a database client. Integrations translate transport data and never award points. Jobs invoke the same commands as administrators. Avoid circular imports, generic base services, empty layers and a miscellaneous utilities directory. [Next.js data security guidance](https://nextjs.org/docs/app/guides/data-security) informs the server-only access layer and small, explicit response objects.

## Identity and authorisation

**Anonymous first.** Release 1 can be served without account cookies. Reviewed content changes go through repository review. When login ships, Discord authenticates a person to LUX. A dated local membership grants clan privileges. OpenFront proves control of the playing account. Each fact can expire independently.

- Use [Discord OAuth2](https://docs.discord.com/developers/topics/oauth2) authorisation code flow with server exchange, fixed origin and callback per environment, single-use state tied to the initiating browser, PKCE S256, short expiry and local-only return paths. Validate actual emitted requests and callbacks against [OAuth security practice](https://www.rfc-editor.org/rfc/rfc9700.html).
- Target identify only. Disable default extra scopes and email-based account linking. Use immutable provider subject, no email login or recovery. Verify a supported non-deliverable internal placeholder derived from the subject if the adapter requires an email field, never mark it verified or send to it. Discord can return no email. If the adapter cannot meet this design, revisit the adapter before enabling sign-in. Minimise profile fields, suppress persistent access and refresh tokens via tested hooks, and inspect the database after sign-in. No member list or contact import. See [account linking](https://better-auth.com/docs/concepts/users-accounts).
- Host-only Secure, HttpOnly, SameSite=Lax session cookie over TLS. Use revocable database sessions, rotate on privilege changes, proposed 24-hour idle and 7-day absolute expiry, 15-minute staff idle. Check expiry, suspension, membership and grants server-side on each protected action. No cached permission cookies. Revoke on sign-out, compromise or removal. Staff require enrolled WebAuthn with user verification, independent enrolment approval and fresh session-bound step-up within five minutes for sensitive writes. Require a verified assertion for the same user and action. A passkey login by itself must not bypass staff policy.
- In an authenticated, recently reverified session, accept a pasted OpenFront token only by protected POST. Send the configured site audience server-side, compare expiry and identity, then atomically record unique account and player link plus a short-lived reuse guard. Never log the token. Deny collisions, notify affected parties privately and require an independent review for disputed transfers. Unlinking suspends new competitive credit and triggers privacy handling.
- Default deny and scope data in the query itself. Check the actor, resource, action, membership period, object state and conflict of interest inside the command. A page group, hidden link or middleware redirect is only navigation. Reject supplied actor IDs and client-selected roles. Owners bootstrap through an audited, one-off operator procedure, never first sign-up.

| Principal | Allowed | Specifically withheld |
|---|---|---|
| Guest | Published aggregate reports, opted-in profiles, rules and join page | Hidden profiles, drafts, private evidence and any edits |
| Signed-in applicant | Own application, status, preferences, link or deletion request | Others' applications, member perks |
| Active member | Register, vote and suggest where eligible | Staff actions or competitive credit without a verified link |
| Verified participating member | Own eligible submissions, progress and comparison controls | Editing source scores, reviewing own submissions |
| Recruiter | Assigned applications and proposed roster updates | Unrelated evidence, staff grants |
| Referee | Assigned runs, fixtures, evidence review and reasons | Self-review, unilateral record ratification, grants |
| Organiser or editor | Scoped event operations or publishing rights respectively | Unrelated private material, adjusting personal scores |
| Administrator | Confirm roster, suspend accounts, resolve escalations, inspect scoped audit and request bounded repairs | Minting owner privileges, bypassing review, editing upstream history |
| Custodians | Dual approval for grants, sensitive recovery and rule changes. Protect last owner. | Unlogged overrides and routine unrestricted data export |
| Scheduled principal | Specific provider reads, fact writes, erasure and queued effects under separate operation scopes | Interactive login, role grants to site staff, arbitrary SQL from jobs |

### Discord after login

Use one configured guild. Optional member checks use a scoped bot lookup for the linked subject only, with approved guild and role IDs. A guild signal can restrict a grant, never create elevated access. Fail closed if fresh evidence is required and unavailable. Use a dedicated channel and opt-in for notifications. Disable mentions, embeds of user URLs and unsolicited DMs. Preconfigure a narrow role allowlist. Cosmetic roles must have no permissions and sit below the bot. Privileged roles sit above it. Do not grant Administrator. If Manage Roles is too broad, stay manual.

Queue uniquely keyed effects in the result transaction. Re-read the desired state and membership before applying a role, reconcile drift and reverse rescinded awards. For a channel send with ambiguous timeout, hold for reconciliation rather than blindly duplicate it. Store returned message ID for edits or removal. Respect per-route and global [rate limits](https://docs.discord.com/developers/topics/rate-limits), [guild role operations](https://docs.discord.com/developers/resources/guild#add-guild-member-role), [hierarchy](https://docs.discord.com/developers/topics/permissions#permission-hierarchy) and [developer policy](https://docs.discord.com/developers/policies-and-agreements/developer-policy). No Gateway connection or listening to chat by default.

## HTTP contract

Prefer page navigation for primary reads. This is the proposed route catalogue, created on demand where a consumer exists. Paths below follow /api/v1 except auth. No arbitrary public upstream proxy.

| Method and path | Purpose, controls |
|---|---|
| GET /clan/summary, /clan/games, /records | Approved periods, bounded results, recent sessions when supported, published records only |
| GET /players, /players/{id}, /players/{id}/games | Local visible search, profile projection, cursor history. Limit searchable fields. |
| GET /leaderboards/{metric}, /compare | Allowlisted metric, scope, mode and period. Ranked queries select one ladder from FFA, 1v1 or 2v2. Two visible players maximum for comparison. |
| GET /events, /events/{id}, /runs, /seasons/{id}/standings, /news | Published versions, category and event filters. No pending proof URLs. |
| GET /hall-of-fame, /speedrun-contests/{id}, /clans/{id}/fixtures, /bounties | Published honours, adjudicated standings, reviewed opponent history and current record targets |
| GET /me/rivalries, POST /me/rivalries, PATCH /me/rivalries/{id} | Private invite, accept, decline and end. Enforce recipient, consent and cooldown. Use /compare for authorised head-to-head statistics. |
| GET /polls, GET /me/suggestions, PUT /events/{id}/notifications | Eligible polls, own moderation status and opt-in reminders only |
| GET and POST /api/auth/* | Only required library handlers under the unversioned auth path. Disable undesired sign-in, linking and account-management routes. |
| GET /me, /me/progress, /me/submissions | Private session-bound identity, progress and history |
| POST /me/openfront-link, DELETE /me/openfront-link, PATCH /me/preferences, POST /me/deletion | Fresh proof for sensitive changes, explicit consent, no client public ID substitution |
| POST /applications, GET /me/application, POST /suggestions | Signed-in, constrained text, quotas and moderation |
| PUT or DELETE /events/{id}/registration, PUT /polls/{id}/vote | Self only, eligibility and open window, transactional capacity or uniqueness |
| POST /runs, POST /runs/{id}/appeals | Verified participant, category version, evidence reference, idempotency and deadlines |
| GET /staff/reviews, POST /staff/runs/{id}/decisions, POST /staff/applications/{id}/decisions | Scoped queues, expected revision, actor separation and immutable reason |
| POST /staff/events, PATCH /staff/events/{id}, POST /staff/fixtures/{id}/results, POST /staff/posts | Organiser or editor, state transitions and publication checks |
| POST /staff/speedrun-contests, POST /staff/events/{id}/rounds, POST /staff/seasons/{id}/close | Scoped organiser, validated rules, checked dependencies, versioned decisions and audit |
| POST /staff/polls, PATCH /staff/suggestions/{id}, POST /staff/posts/{id}/announcement | Scoped editor with moderation permission where required. Announcements use published revisions and preconfigured destinations. |
| POST /staff/memberships, POST /staff/grants/requests, POST /staff/grants/{id}/approve | Separate permissions, expiry, no self-promotion, dual control |
| GET /staff/operations, POST /staff/repairs, GET /staff/audit | Administrative scope. Allowlisted bounded jobs only. Redacted audit fields. |

Use canonical URL filters, e.g. period=week, mode=ffa, sort=wins. Default 25 rows, cap 50. Opaque cursor tied to filters, ranking revision, sort key and ID. Reject mismatches, restart on changed revision. Return data plus available scope, rules version, as-of time, coverage, gaps and next cursor. UTC ISO timestamps, explicit units, null for unknown. No unbounded export. Mutations use strict content types, CSRF, idempotency keys scoped to actor and command, request digest and expected version for contested writes. Return 201 for creation, 202 for queued work, 400/422 for malformed or invalid values, 401 unauthenticated, 403 denied, 404 hidden, 409 conflict, 429 with retry time, 503 temporarily unavailable. Stable error code, safe explanation, field errors and request ID only.

## Caching, performance and operations

- Index before caching. Use request-local deduplication and daily rollups. Public immutable assets get long content-addressed caching. Start with uncached HTML and indexed reads. If measured traffic warrants it, cache only anonymous aggregate JSON for 60 seconds, keyed by canonical filters and published revision. Purge after publish or correction. Never share personalised HTML, searchable identities, sessions, staff output or responses setting cookies. No stale personal cache after opt-out.
- Show update time independent of page load. Target clan totals within 30 minutes under healthy upstream conditions. Label member and ladder data with their own [collection schedules](data.md). Show a stale state after two missed cycles. On error show last valid non-sensitive values with timestamp or explicit unavailability. Never fabricate zeros.
- For open statistics pages, propose a conditional check of the local published revision every five minutes while visible and on return after that interval. Use a small same-origin read with the current filters and visibility scope. No upstream fetch. Reload changed rows and charts together, keep keyboard focus, sort and filters, and announce the update quietly. If a paged ranking changed, restart from a consistent snapshot and explain the change. Stop when hidden, back off on errors and keep private responses out of shared caches.
- Structured allowlisted logs record request/run ID, operation, duration, counts, status, provider category and lag. Exclude query strings, identity payloads, credentials, proof, user text and raw bodies. Alert on missed deletions, auth anomalies, schema drift, growing lag, pool exhaustion, failed backups, repeated 429s and role mismatches. External uptime check on minimal readiness with no environment details.
- Retry only transient failures using bounded exponential backoff with jitter and provider Retry-After. Proposed five attempts before manual queue. Stop on 401/403 or incompatible schema and notify the operator. Lease expiry recovers crashes. Limit concurrent jobs, use transaction timeouts and idempotent replays. Audit high-impact commands with actor, reason and result in the write transaction.
- Target initial public HTML p95 server time under 500 ms on a representative warm workload, mobile LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at the 75th percentile. Treat as budgets until measured. Test cold starts separately. Defer charts and third-party assets. No autoplay or embeds.

## Hosting and release

Propose a managed application platform with a regional Node web service, a scheduled command from the same immutable build and managed PostgreSQL on a private network in the same region. Select a vendor after verifying cost, scheduling granularity, restore guarantees, residency, private connectivity and secret isolation. A serverless web host is viable if its connection limits and scheduled runtime support bounded work. Avoid a second host solely for cron. A self-managed VM reduces service fees at the cost of patching and recovery duty.

Separate local, staging and production credentials, origins, bots, databases and callbacks. Use synthetic staging data. CI checks a locked build, tests, migration plan and dependency changes. Require protected review and manual production promotion. Deploy backward-compatible schema, web and jobs, verify readiness and a representative read, then enable flags. Roll back build and pause writers on anomalies. See [database recovery](database.md#change-and-recovery).

Start with one web instance and one scheduled runner. Measure query plans, queue delay, rows per period, active connections and upstream quota before scaling. Tune indexes and precompute hot boards before adding replicas. Add worker concurrency only when persistent lag survives batching and quota permits. Isolate providers with database leases. Partition large time-series tables only after measured maintenance pressure. Add a distributed cache only when indexed reads consistently miss the budget across instances. Keep decisions documented with a rollback path.
