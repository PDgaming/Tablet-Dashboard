---
id: phase-03
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 3: Dashboard shell and responsive grid

## Goal

Render the configured widget list through the registry inside a responsive,
tablet-first grid, wrapped in a minimal page shell. With placeholder widgets,
the dashboard should already look like a dashboard at every width.

## Changes

- `src/lib/dashboard/DashboardGrid.svelte` (new) — iterates
  `dashboardConfig.widgets`, resolves each through the registry, renders the
  component with its config, and maps size tiers to literal Tailwind col-span
  classes per breakpoint.
- `src/routes/+page.svelte` (edit) — page shell: app title, the grid, and a
  full-height layout (`100dvh`) that works as a wall display.
- `src/routes/layout.css` (edit) — base layer: dark canvas color, body font, no
  scrollbars on the shell, sensible touch defaults.

## Data structures

- `sizeClasses` — a `Record<WidgetSize, string>` of complete literal Tailwind
  class strings (e.g. one column on phones, wider spans from `sm`/`lg` up).
  `col-span-full` for `full`, so the iframe always takes the row on small
  screens.
- The grid: one column on phones, 2 on small, 4 on medium, 6 on large, with
  `auto-rows` and a gap scale that feels right on a 10-inch tablet.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Implementation | `codex` | `gpt-5.4` | Coding against a clear spec |

## Verification

**Static**

- `bun run check` and `bun run lint` pass.

**Runtime**

- `bun run dev`, then check at 1024×768 (tablet portrait), 1280×800 (landscape),
  and 390×844 (phone): placeholder widgets stack on the phone and share rows on
  wider screens.
- Swap the order of two widgets in the config and confirm the rendered order
  changes without touching any component.
