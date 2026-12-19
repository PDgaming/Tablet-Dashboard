---
id: phase-04
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 4: Clock widget

## Goal

Replace the clock placeholder with a real clock widget: live time and date,
ticking every second, large and legible from across a room, with clean cleanup
when the component unmounts.

## Changes

- `src/lib/widgets/clock/clock.ts` (new) — pure helpers: format a `Date` into
  time and date strings using `Intl.DateTimeFormat`, honoring the widget's
  locale and 12h/24h setting; returns a structured object, not concatenated
  strings.
- `src/lib/widgets/clock/ClockWidget.svelte` (new) — receives the narrowed
  `ClockWidgetConfig`, holds the current time in `$state`, updates it in an
  `$effect` with an interval aligned to the next second, and cleans up on
  destroy. Renders a hero time and a secondary date line.

## Data structures

- `FormattedClock` — `{ time: string, date: string, meridiem?: string }`.
- The widget's props: `{ config: ClockWidgetConfig }`, matching the registry's
  `WidgetDefinition` contract.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Implementation | `codex` | `gpt-5.4` | Coding against a clear spec |

## Verification

**Static**

- `bun run check` and `bun run lint` pass.

**Runtime**

- Time matches the system clock and ticks once per second; date is correct.
- Switch the config to `12h` and to a different locale; the display changes.
- Navigate away and back (or hot-reload); no duplicate intervals (watch the
  console log count for a few seconds).
- Tabular numbers: the time does not jitter horizontally as digits change.
