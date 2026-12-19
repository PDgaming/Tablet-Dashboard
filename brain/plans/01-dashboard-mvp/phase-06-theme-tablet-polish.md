---
id: phase-06
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 6: Dark theme and tablet polish

## Goal

Commit to the dark instrument-panel aesthetic and make the dashboard feel
intentional and comfortable on a wall tablet: tokens, typography, texture,
touch targets, focus states, and motion that respects `prefers-reduced-motion`.

Invoke `frontend-design` and `make-interfaces-feel-better` during this phase.

## Changes

- `src/routes/layout.css` (edit) — design tokens via Tailwind 4 `@theme`:
  warm near-black surfaces (canvas, panel, elevated), muted text ramp, one
  signal accent, radii, and shadow tokens. Fonts: a tabular monospace for the
  clock and a distinctive grotesque for UI text (loaded locally or via a
  self-hosted font file; no Inter/Arial fallback as the primary face).
- `src/lib/dashboard/DashboardGrid.svelte` (edit) — spacing rhythm, staggered
  entrance for widgets on first paint (CSS only, disabled under reduced
  motion), and a subtle background treatment (fine grid texture or gradient
  wash) behind the panels.
- `src/lib/widgets/iframe/IframeWidget.svelte` (edit) for panel chrome: the
  grid wraps every widget in a shared panel shell (1px border, soft shadow,
  generous padding), and the iframe's inner header strip matches it. Minimum
  touch target of 44px for interactive elements, visible focus rings.

## Data structures

- Theme tokens as CSS custom properties (`--color-surface`, `--color-panel`,
  `--color-accent`, `--font-clock`, `--font-ui`, …), consumed by Tailwind
  utilities. No hard-coded hex values in components.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Architecture / judgment | `claude` | `claude-opus-4-6` | Design decisions, complex refactoring |

## Verification

**Static**

- `bun run check` and `bun run lint` pass.
- Grep the components for raw hex colors: only the token file may contain them.

**Runtime**

- Screenshot at 1024×768, 1280×800, and 390×844. The dark theme is cohesive, the
  clock is the visual anchor, and nothing looks like a generic card grid.
- Check contrast with browser devtools: body text ≥ 4.5:1, large clock text ≥ 3:1.
- Toggle `prefers-reduced-motion` in devtools: entrance animations disappear.
- Tap every interactive element with a finger (or emulated touch): targets are
  comfortable and focus is visible.
