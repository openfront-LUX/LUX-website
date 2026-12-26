# PostgreSQL design

[Review index](../LUX-ARCHITECTURE.md) · [Calculation contract](data.md) · [Auth and jobs](system.md)

This is a logical schema for review. Each phase introduces only the relations it needs. Names in parentheses describe principal columns. Unless a composite key is specified, use a generated UUID primary key. References to named parents are foreign keys. U means unique, I means an additional index. All required fields are non-null unless optional or inapplicable to a stated state. Use timestamptz for instants, UTC dates for reporting days and half-open intervals for eligibility. Store upstream IDs as opaque case-sensitive text, including Discord snowflakes. Keep external IDs out of public URLs when a local ID suffices.

## Relationships at a glance

- One clan has dated tags, source days, memberships and seasons. A tag can appear in many games. A tag does not own any player.
- A user has one Discord identity, many sessions and zero or one active game link. A player can have at most one active owner. Membership attaches to the user. Eligibility intersects membership, link and participation intervals. Record explicit approved history separately if retroactive credit is ever permitted.
- A game has many player results and potentially several tagged sides. Clan-day facts have independent provenance. No join across player results can inflate a clan total.
- Events contain registrations and fixtures. Accepted results or approved runs can support records. Eligible results support contributions, awards, points and queued Discord effects.

## Release 1 · Collection and publication

| Relation and main fields | Keys, constraints and read path |
|---|---|
| clan (slug, display_name), clan_tag (clan_id, tag, valid_from, valid_to?) | U slug. No overlapping periods for the same normalised tag. Validate ownership dates before import. I clan and start. |
| sync_run (source, scope, start_at, end_at?, status, counts, error_code?, contract_version) | I source and start descending. Sanitised operational record, no raw URL or body. |
| sync_window (stream, scope_key, from_at, to_at, cursor?, state, checked_at?, revision, run_id) | U stream/scope/window bounds. End after start. Scope keys internal, erased with subject. I state and checked time. Distinguish pending, partial, complete, gap and invalid. |
| clan_day (tag_id, day, games, wins, losses, observed_at, coverage, run_id, revision) | PK tag/day. Nonnegative, wins + losses ≤ games once semantics confirmed. A missing row never means zero. Latest validated revision replaces prior fact atomically. |
| clan_day_split (tag_id, day, dimension, bucket, games, wins, losses) | Optional. Composite FK to clan_day, PK parent/dimension/bucket. Keep team configuration and number of teams separate. Never add across dimensions. |
| clan_rank_observation (clan_id, observed_bucket, rank?, weighted_value?, run_id) | PK clan/bucket. Positive rank when present. Distinguish absent from failed fetch through sync status. |
| game (provider_game_id, started_at, ended_at?, duration_seconds?, map?, type, mode, ladder?, state, run_id, revision) | U provider_game_id. I start descending and ID, I mode/start. End ≥ start and duration ≥ 0 when supplied. Keep only confirmed fields. |
| clan_game (tag_id, game_id, side_key, outcome, player_count?, run_id) | PK tag/game/side only after stable key semantics confirmed. I game_id. Allow a single game-wide key only when upstream guarantees that unit. No invented side or inferred winner. |
| job (kind, dedupe_key, due_at, lease_until?, lease_owner?, attempts, status, error_code?) | U kind/dedupe_key per logical work unit. Partial I due time for pending work and lease expiry for running work. Claim atomically, verify lease on completion. |
| publication (scope, revision, covered_from, covered_to, published_at, rule_version) | PK scope. Update only after all visible facts for that revision commit. Keep overview and totals consistent in one read snapshot. |

The first release can query daily facts directly. Do not create a permanent leaderboard table for every filter. Editorial clan history, recruitment requirements and the invite URL live in reviewed repository content. Keep published content free of unapproved personal links.

## Release 2 · Identity and members

| Relation and main fields | Integrity and access |
|---|---|
| auth user, account, session, verification and staff passkey | Adopt the pinned adapter's supported schema. Logical U provider/provider_account_id, U user/provider for Discord, U session token, U credential ID, I user/expiry and cleanup expiry. Restrict account fields, protect any bearer material, exclude tokens from logs and routine reads. |
| user_policy (user_id, status, public_profile, participation, consent_version?, consent_at?, generation) | PK/FK user. Default private and inactive. Increment generation on privacy or identity change to fence stale jobs. |
| player (public_id, display_name?, search_name?, refreshed_at) | U public_id. Prefix I normalised search_name with appropriate pattern operator class. Never unique by name. No row for null or redacted identity. |
| player_link (user_id, player_id, verified_at, closed_at?, proof_method) | Partial U active user and active player. Prevent overlapping historical periods on either side. Never retain the proof token. |
| proof_use (token_digest, expires_at) | PK short-lived server-keyed digest, I expiry. Claim atomically at validation, clear after token expiry. |
| membership (clan_id, user_id, starts_at, ends_at?, approved_by, reason_code) | Exclude overlapping intervals per user/clan, I clan/active user. Use separate periods on rejoin. Membership grants no staff authority. |
| participation_period (user_id, starts_at, ends_at?, rules_version) | Non-overlapping, no retroactive rewards by default. Visibility and scoring consent are distinct. |
| grant_request (user_id, permission, scope, requested_by, decided_by?, status, expires_at), staff_grant (request_id, starts_at, revoked_at?) | U request_id on grant. Enforce independent approval, no self-grant, expiring scope and last-owner protection in locked transaction. I user/status and grant expiry via request. |
| player_game (player_id, game_id, tag_at_play?, side?, result, observed_at, run_id, revision) | PK player/game, I game/player. Result in victory, defeat, incomplete. Join game for canonical start, filter by eligibility. Add indexed copied start only if history query plans demand it. |
| rating_observation (player_id, ladder, source, observed_bucket, elo, peak?, rank?, run_id) | PK player/ladder/source/bucket. I ladder/bucket/rating descending. Missing observation is not 0 Elo. |
| player_day (player_id, day, mode_key, scope, rule_version, decided, wins, publication_revision) | Optional rollup when measured. PK player/day/mode/scope/version. I scope/mode/day/player. Use explicit non-null bucket keys. Check 0 ≤ wins ≤ decided. |
| audit_event (actor_ref?, action, object_type, opaque_ref?, reason_code, request_id, occurred_at) | I object/time and actor/time. Append only for runtime. Privacy worker can remove references. No free-text bodies, game data or credentials. |
| command_receipt (actor_id, command, client_key, request_digest, outcome_ref?, expires_at) | U actor/command/key. Reject different content for a used key. Reauthorise on retry. I expiry. |

Use PostgreSQL [partial indexes](https://www.postgresql.org/docs/current/indexes-partial.html) and [exclusion constraints](https://www.postgresql.org/docs/current/sql-createtable.html) where supported. For range exclusion with scalar identity columns verify managed support for btree_gist. Otherwise lock the parent, check overlap and insert in one transaction with concurrency tests. Add indexes on frequently joined foreign keys, avoid repeating indexes implied by keys. Enforce state-specific nullability and checked statuses. Keep SQL-only constraints in reviewed migrations with drift tests.

## Feature relations for later phases

| Area | Relations and critical constraints |
|---|---|
| Seasons and fixtures | season (clan_id, slug, start, end, rules_version, state), event (season_id?, slug, starts_at, deadline, capacity, state), registration (event_id, user_id, state), fixture (event_id, round, slot, starts_at, state), fixture_side (fixture_id, side, clan_id?, label), competitor (fixture_id, side, player_id), fixture_result (fixture_id, revision, game_id?, winner_side?, outcome, approved_by, status). U clan/season slug, event slug, event/user, event/round/slot, fixture/side, fixture/player and fixture/revision respectively. Winner must reference a side of that fixture. One active result per fixture, one credited fixture per game. Lock event row for capacity. I event/state/time. |
| Speedruns | run_category (slug, version, map, timing_method, allowed_precision, rules, active_from), run (category_id, player_id, game_id?, evidence_host, evidence_id, claimed_ms, verified_ms?, state, revision, submitted_at), review (run_id, revision, reviewer_id, verdict, reason, at), appeal (run_id, revision, author_id, state, at). U category slug/version. Positive durations matching timer precision. U active game/category and canonical evidence/category for the proposed solo rules. Flag cross-category reuse. U run/revision/reviewer and run/revision/appeal. I pending/time, partial approved category/time/player. Lock revision for transitions and disallow interested reviewers. |
| Quests and achievements | rule (slug, version, kind, typed_parameters, target, reward, effective_from), rule_window (rule_id, starts_at, ends_at?, season_id?), contribution (window_id, player_id, game_id or result_id or run_id, value, revision), award (window_id, player_id, state, granted_at, revision). U slug/version, rule/start, window/player on awards. Exactly one contribution source via checked nullable FKs and per-source partial unique indexes on window/player/source. I player/window. Store only allowlisted, validated parameters. |
| Points and bounties | points_entry (season_id, player_id, award_id, change_number, signed_points, reason, at), bounty (category_id, baseline_run_id, deadline, rule_id, state, winning_run_id?). U award/change_number. I season/player. Require a single winner or explicit approved tie policy and an eligible distinct new run. Lock bounty before awarding. Reversals are compensating entries. |
| Records and Hall of Fame | Compute best approved result per category/player. record_entry (category_id, run_id, valid_from, superseded_at?, rule_version), induction (season_id?, player_id?, supporting_record_id?, rationale, approved_by, state). U category/run, allow shared times. Source references and publication approval required. Hide orphaned or withdrawn entries. |
| Community | application (user_id, status, limited_answers, reviewer_id?, closed_at?), suggestion (author_id, body, state), post (slug, author_id, body, published_at?), poll (closes_at, state), poll_option (poll_id, position, label), vote (poll_id, option_id, user_id). Partial U one open application/user, U post slug, poll/position and poll/user. Composite FK ensures option belongs to poll. I moderation state/time. No claim of anonymous voting. |
| Delivery | effect (kind, business_key, desired_revision, target_ref, status, attempts, due_at, provider_message_id?). U kind/key/revision. I pending/due. Store a reference to approved content, resolve destination from configuration at send time. Use the job runner for delivery. |

### Additional constraints for the [feature checklist](features.md)

These extend the relations above as their phases arrive. Keep computed ranks, head-to-head totals and record summaries reproducible from the facts.

| Checks | Model and invariants |
|---|---|
| S1, S2, S7 | Derive clan records from complete clan_day ranges. Record verified founding date, tag coverage and evidence for lifetime claims on the clan. Add optional induction references to a verified fixture_result or closed season as well as record_entry. Require one supporting source for competitive honours. |
| P3, P4 | speedrun_contest (category_id, opens_at, closes_at, rules_version, reward_key?, state), contest_entry (contest_id, run_id, entered_at). PK contest/run. Require matching category versions and eligible submission and performance times. Add performed_at to run with reviewer confirmation. Persist the original submission time independently of verdict time. Rank approved entries by player. The same run can support the category record without duplicating the underlying evidence. |
| P5, C4, C6 | Add event kind, title, end time, timezone, revision and format. Add registration seed unique per tournament when assigned. For FFA, model a round as a multi-entrant fixture with one side per entrant. Use the reviewed winner and preserve unknown placements. Advance qualifiers under the published event rules. Lock and hold dependent fixtures on a changed winner. Use a stable clan ID on each clan side, with an opponent name history where needed. Opponents do not acquire LUX administration privileges. |
| P6 | rivalry (player_low_id, player_high_id, invited_by, status, invited_at, responded_at?, ended_at?, retry_after?). Canonically ordered distinct pair, unique pending or active pair, inviter must be one participant. Only the recipient can accept. Index each participant and status. Keep invitations private and allow opt-out. Compute shared FFA results by joining eligible player_game rows on game_id. Keep reviewed opposing-side fixture results separate and deduplicate linked games. Remove personal links on erasure. |
| P1, P2, P7, P8 | Add challenge and milestone kinds to rule. Store a stable badge key and display label in the versioned reward definition. Derive badge ownership from valid awards. Tie event and rule windows to seasons explicitly. A seasonal placement award uses the closed standings revision and cannot add points back into that season. Save final publication revision and closure time. |
| C3, P4 | notification_preference (user_id, event_id, enabled, changed_at), PK user/event. Track the desired role from a ratified run or award and the configured reward key. Reuse effect with a stable key per recipient, purpose and source, plus the source revision. Recheck current eligibility across all valid sources before removing a shared role. Expire subscriptions after the event. |
| C4, C5 | Give posts a publication state and revision, suggestions a public-to-author status and separate private review notes, and polls opening time and results visibility. Index published posts by date and upcoming events by state and start. Bound moderation text and apply the documented retention policy. |

Use explicit foreign keys in transactional data. Generic audit references and job keys carry no authority. Scope-sensitive references such as category and baseline must agree via composite keys or checked transitions under locks. Restrict deletion of referenced rules and competitive facts in normal operation. Use explicit privacy transactions for removal and recomputation. Cascade dependent sessions, links and disposable projections. No general soft-delete flag as a substitute for erasure.

## Retention proposal

| Class | Default and disposal |
|---|---|
| Raw responses, personal tokens, gameplay turns, unrelated opponents | Process in memory only. Never archive. Short-lived OAuth state expires after the callback window. |
| Non-personal daily aggregates | Retain while authorised and useful for clan history. Reassess small groups for reidentification. |
| Linked games, ratings, member history | Retain during authorised participation, review annually. On withdrawal hide immediately, delete linked detail and derived traces through the erasure job. Retaining an identified Hall of Fame entry needs separate valid permission. |
| Submissions and evidence | Store approved host and video ID only. Review rejected evidence for deletion after 30 days following appeal closure. Recheck published proof rights yearly. |
| Rejected applications and suggestions | Delete private contents 90 days after closure or earlier on valid request. Retain only minimal membership decisions. |
| Sessions, receipts, jobs, logs and audit | Purge expired sessions daily, command receipts after 24 hours where business uniqueness persists, completed jobs and redacted logs after 30 days, minimised staff audit after 180 days. Business keys prevent repeated effects after job expiry. |
| Backups | Proposed 14-day encrypted rolling restore window. Isolate from serving systems. Expire automatically. Reapply erasures before any restored instance is reachable. |

## Change and recovery

1. Review generated SQL, locks, loss risk, index cost and database-specific constraints. Test from empty and previous release using synthetic representative volumes. One restricted migration identity per environment, separate from runtime. No production schema push.
2. Expand, deploy compatible readers and writers, backfill in resumable chunks, compare old and new results, switch reads, then remove obsolete columns in a later release. Use a single migration runner. Prefer roll-forward repairs and previous compatible application builds over destructive rollback.
3. Proposed recovery point objective 15 minutes and recovery time objective four hours. Verify against the hosting plan, [PostgreSQL point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html) and restore drills. Require automated encrypted backups, continuous recovery coverage, separate recovery permissions and monitored failures. Verify provider terms before copying data between services.
4. During incident pause writers and sends, isolate traffic, restore to a clean private database before the fault, verify migrations, grants, constraints, counts and sample calculations. Invalidate sessions and pending proof, rotate compromised secrets. Replay erasures from a separately protected, expiring deletion journal using opaque local IDs through the backup horizon. Reconcile upstream deletions, opt-outs, access revocations and already-sent effects against trusted post-backup records. If uncertain, keep affected identities, privileges and deliveries disabled. Resume reads, then writers, then reconciled jobs.
5. Test restore before launch and quarterly. Record actual recovery time, loss window, mismatches, sign-off and corrective work. Provider backups without a tested recovery procedure are insufficient.
