---
id: phase-08
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 8: Unit tests and final verification

## Goal

Cover the two pieces of real logic with tests, then run the full project
verification and settle the build/deployment story for the server.

## Changes

- `src/lib/dashboard/config.test.ts` (new) — widget IDs are unique, every
  configured widget type exists in the registry, and every widget has a
  non-empty ID.
- `src/lib/widgets/clock/clock.test.ts` (new) — formats a fixed `Date` in 12h
  and 24h, respects locale, and pads units correctly (midnight, noon, single
  digit minutes).
- `vite.config.ts` (edit) — replace `adapter-auto` with `adapter-static` (the
  dashboard has no server endpoints) and document the choice in the README.

## Data structures

- No new types; tests consume the existing `dashboardConfig`, registry, and
  clock helpers.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Implementation | `codex` | `gpt-5.4` | Coding against a clear spec |

## Verification

**Static**

- `bun run test` passes all cases.
- `bun run check`, `bun run lint`, and `bun run build` pass.

**Runtime**

- Serve the built output (`bun run preview` or a static file server) over HTTP
  on the LAN, open it on the tablet, and confirm: clock ticks, iframe loads,
  layout reflows on rotation, and a reboot of the tablet brings it back with no
  console errors.
- Edge cases covered by tests: duplicate IDs, unknown widget type, midnight,
  noon, 12h meridiem boundaries.
