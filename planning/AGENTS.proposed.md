# LUX contributor instructions

Proposed text for a future root AGENTS.md. This document is inactive until approved. Apply the following rules to approved implementation work.

## Start with the existing behaviour

- Read the task, relevant architecture decisions, data contracts, nearby implementation and tests. Identify the smallest change that satisfies the request. Preserve unrelated edits.
- State any change to a public contract, eligibility, data rights, permissions, scoring, retention or visual language before making it. Get an explicit decision for consequential changes outside the approved scope. Do not silently reinterpret product rules.
- Fix defects at the source, add a failing regression test when practical and avoid unrelated refactoring. Do not replace working behaviour to make a test pass. Avoid mass reformatting or renaming.

## Keep one implementation of each rule

- Keep Next.js pages and handlers thin. Use shared server queries and commands. Server components call queries directly. Client components receive explicitly projected data and contain only necessary interaction.
- Feature modules own their writes, rules and tests. Integrations own transport, validation, mapping and provider limits. Jobs orchestrate the same commands used by authorised staff. No provider calls in render paths and no database client in the browser.
- Prefer a small domain function to a new abstraction. Reuse established components, predicates, error handling and adapters. Do not add speculative extension points, generic repositories or duplicate calculation paths.
- Centralise typed configuration, domain constants, design tokens, endpoints and approved policy values. Version eligibility and score rules. Never hardcode credentials, guild IDs, thresholds or date windows in components.

## Naming and organisation

- Strict TypeScript. Use unknown at trust boundaries, narrow explicitly, validate with Zod and avoid unchecked casts or unexplained type suppressions.
- Use PascalCase for React components and types, camelCase for values and functions, descriptive verb phrases for commands and is/has/can for predicates. Use kebab-case file and folder names except framework-required names. Follow established project formatting and named exports except where the framework requires defaults.
- Name measurements with units and distinguish local IDs from provider IDs. Use UTC instants internally. Represent missing values explicitly. A display name is never a key.
- Colocate single-feature components and unit tests with the feature. Move shared primitives into components/ui, repeated statistical patterns into components/data and navigation into components/layout. Avoid one universal page or table component.
- Use semantic HTML, visible focus, labelled controls, accessible table sorting, text equivalents for charts and approved spacing and colour tokens. Design empty, stale, private, partial and error states. Test narrow layouts and long names.

## Storage and integrations

- Use singular snake_case SQL names mapped to idiomatic Prisma names. Include foreign keys, unique business keys, checks and justified indexes. Keep timestamps timezone-aware and provider IDs opaque. Use explicit transactions for related writes, no external calls while holding locks.
- Add a reviewed migration for every persistent schema change. Preserve existing migrations once shared. Test clean install and upgrade. Document backfill, lock cost, rollback and data loss. Do not apply destructive changes or reset production as routine development.
- Use parameterised database operations and allowlist dynamic identifiers. Bound queries and pagination. Protect against concurrent submissions with database constraints and transactional state checks.
- Separate source facts, staff decisions, website content and calculated statistics. Keep provenance, coverage and version. Never treat partial data as zero or mix official Elo across FFA, 1v1, 2v2 or LUX points. Add a deterministic correction path before awarding anything.
- Confirm the current upstream contract and permission for new usage. Honour rate limits, deletions and withdrawal. Never scrape game clients, bulk export game data or supply production data to AI tools. Use invented fixtures.
- Make jobs bounded, resumable and idempotent. Recheck consent and the current revision before committing. Queue external effects in the business transaction. Handle duplicate and ambiguous delivery explicitly.

## Security and failures

- Default deny. Authenticate and authorise each server operation for the current actor, resource, state and scope. Enforce staff step-up, conflict rules and audit requirements. Never trust browser-provided roles, actor IDs, points, verdicts or external URLs.
- Validate size, content type, fields, origin and CSRF protections. Respect OAuth state, exact redirect and PKCE. Never implement custom cryptography. Do not cache personal or privileged responses publicly.
- Minimise collection and exposure, including metadata, logs and test artifacts. Keep secrets in server-side secret storage, separated by environment and process. No tokens in client code, URLs, screenshots, commits or prompts.
- Map expected errors to stable codes and safe explanations. Report unexpected failures with a correlation ID and redacted structured context. Never swallow exceptions, disclose stacks or substitute fabricated data. Retry only transient failures within the approved budget.
- Keep privileged grants, identity changes, moderation outcomes and corrections auditable. Reassess the threat model whenever introducing a new trust boundary or external side effect.

## Dependencies and verification

- Use the repository's pinned runtime, package manager and lockfile. Reuse existing platform capabilities first. Explain a new dependency's purpose, maintenance, licence, security, bundle cost and simpler alternatives. Keep upgrades focused. Never install packages merely to investigate a planning request.
- Read actual project scripts before running checks. Run applicable type, lint, unit, integration, browser and build checks. Cover the changed behaviour, an error path and a permission denial where relevant. Test database invariants against PostgreSQL.
- For statistics, test boundary times, duplicate events, missing values, correction and deterministic rebuilds. For jobs, test partial failure, resumption and repeated delivery. For UI, verify keyboard, narrow and wide layouts, and accessibility. Never exercise production accounts, providers or user data in automated tests.
- Update API, metric, data lifecycle and operational documentation with relevant changes. Record consequential decisions with context, alternatives, trade-offs and rollback. Avoid duplicating implementation details in prose.
- Finish with the changes, tests actually run, skipped checks and reasons, known limitations, migrations and any decision still needed. Never claim a deployment, approval, verified external contract or passing test without evidence.
