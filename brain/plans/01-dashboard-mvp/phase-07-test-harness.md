---
id: phase-07
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 7: Test harness

## Goal

Add a minimal, fast unit-test setup for non-UI logic (config validation and
clock formatting), so later widget additions get a cheap safety net.

## Changes

- `package.json` (edit) — add `vitest` as a dev dependency and a `test`
  script (`vitest run`); keep the existing scripts untouched.
- `vitest.config.ts` (new) — plain Vitest config for the `src/lib` logic
  (no browser environment needed yet); uses the Vite/Svelte plugin only if a
  component test is added later.

## Data structures

- No new production types. Test files live next to the code they test
  (`*.test.ts`).

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Scaffolding | `codex` | `gpt-5.4` | Boilerplate, mechanical transforms |

## Verification

**Static**

- `bun run test` runs and reports zero tests collected without error.
- `bun run check` and `bun run lint` still pass.

**Runtime**

- Add a throwaway `expect(true).toBe(true)` test, run it, confirm it passes,
  then delete it.
