---
id: phase-01
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 1: Foundation types and dashboard config

## Goal

Define the widget contract as types and create the single dashboard config
file. After this phase, adding a widget is a type-level operation: the config
union says what widgets exist and what each one needs.

## Changes

- `src/lib/dashboard/types.ts` (new) — the widget config types and size tiers.
- `src/lib/dashboard/config.ts` (new) — the actual dashboard instance config:
  page metadata, the iframe URL (`http://192.167.31.135`), and the widget list.

## Data structures

- `WidgetSize` — string union: `compact`, `standard`, `wide`, `full`.
- `WidgetBase` — shared fields every widget has: `id` (unique key) and optional
  `size` override.
- `ClockWidgetConfig` — `type: 'clock'` plus optional time format (`12h`/`24h`)
  and optional locale.
- `IframeWidgetConfig` — `type: 'iframe'` plus `url` and `title`.
- `WidgetConfig` — discriminated union of the above, narrowed by `type`.
- `WidgetType` — derived from `WidgetConfig['type']`, never hand-listed.
- `DashboardConfig` — `title` plus `widgets: WidgetConfig[]`.

The config file exports one `dashboardConfig` constant with a clock widget and
a full-size iframe widget. IDs are unique, human-readable slugs.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Scaffolding | `codex` | `gpt-5.4` | Boilerplate, mechanical transforms |

## Verification

**Static**

- `bun run check` passes; no `any`.
- Adding a bogus widget `type` to the config is a type error (try it, then revert).

**Runtime**

- A temporary `console.log` of `dashboardConfig` during `bun run dev` shows the
  expected object. Remove it afterwards.
