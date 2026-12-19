---
id: 01-dashboard-mvp
created: 2026-12-20
status: active
---

# Tablet dashboard MVP

## Context

A wall/tablet dashboard for a home server. The device shows a live clock and a
calendar-style date, plus an embedded view of a self-hosted service at
`http://192.167.31.135`. The dashboard must be modular: adding a widget should
mean writing one component and registering it, and rearranging widgets should
mean editing one config file. It runs on a tablet, so it must be touch-friendly
and reflow cleanly across portrait, landscape, and desktop widths.

The project is already scaffolded: SvelteKit 3 (Svelte 5 runes), Tailwind CSS 4,
TypeScript, ESLint, and Prettier, with bun as the package manager.

## Scope

**In scope**

- Widget contract (typed config + registry) and repo-level dashboard config.
- Responsive dashboard shell and CSS grid layout.
- Clock widget (time + date, live).
- Iframe widget pointing at the configured URL, with graceful fallback.
- Light theme with token-driven styling.
- A small unit test harness for non-UI logic.

**Out of scope**

- Drag-and-drop layout editing, in-browser settings UI, persistence.
- Backend APIs, auth, server metrics (listed as future widgets below).
- PWA / kiosk mode, deployment adapter choice (noted in phase 8).

## Constraints

- Svelte 5 runes mode is forced by the Vite config; use runes (`$state`, `$derived`,
  `$effect`, `$props`) throughout.
- The iframe target is plain HTTP on the LAN. If the dashboard is ever served over
  HTTPS, the browser will block the iframe as mixed content. Serve the dashboard
  over HTTP on the LAN, or put the target behind an HTTPS reverse proxy.
- The target service may send `X-Frame-Options` / CSP `frame-ancestors` that refuse
  embedding. The widget always offers an "open in new tab" escape hatch and shows
  a fallback message instead of a blank frame.
- Tailwind class names must appear as complete literal strings (no dynamic
  concatenation) so the compiler can see them.
- bun is the package manager (`bun.lock`).

### Alternatives considered

- **Layout:** drag-and-drop grid vs. fixed presets vs. responsive grid driven by a
  config file. Chosen: **responsive grid + config file**. It is reliable on a
  touch device, needs no persistence layer, and swapping widgets is a one-line
  edit. Drag-and-drop can be added later behind the same config model.
- **Config storage:** repo config file vs. localStorage vs. both. Chosen: **repo
  config file**. Versioned, visible, and easy to change from the server. A
  localStorage override layer can be added without changing the widget contract.

## Design decisions

- Widgets are described by a **discriminated union** config (`type` field narrows
  props), so each widget component receives exactly its own props and adding a
  widget is a compile-time-checked operation (see [[principles/foundational-thinking]]).
- A **registry map** from widget type to component + metadata is the single
  extension point. The grid renders from config through the registry; it never
  imports widget components directly (see [[principles/exhaust-the-design-space]]).
- Layout is a **12-column CSS grid** where each widget declares a size tier
  (`compact`, `standard`, `wide`, `full`) that maps to literal Tailwind span
  classes per breakpoint. One column on phones, more as width grows.
- Every phase ends with **provable checks**, not just "it compiles"
  (see [[principles/prove-it-works]]).

## Applicable skills

Invoke during implementation:

- `frontend-design` — for the dashboard's visual design.
- `make-interfaces-feel-better` — for polish, spacing, motion, touch targets.
- `ts-best-practices` — discriminated unions, exhaustiveness, no `any`.

## Phases

1. [[plans/01-dashboard-mvp/phase-01-foundation-types-config]]
2. [[plans/01-dashboard-mvp/phase-02-widget-registry]]
3. [[plans/01-dashboard-mvp/phase-03-shell-grid]]
4. [[plans/01-dashboard-mvp/phase-04-clock-widget]]
5. [[plans/01-dashboard-mvp/phase-05-iframe-widget]]
6. [[plans/01-dashboard-mvp/phase-06-theme-tablet-polish]]
7. [[plans/01-dashboard-mvp/phase-07-test-harness]]
8. [[plans/01-dashboard-mvp/phase-08-unit-tests-and-verification]]

## Verification

Project-level commands:

- `bun run check` — svelte-check / TypeScript.
- `bun run lint` — Prettier + ESLint.
- `bun run build` — production build.
- `bun run test` — unit tests (added in phase 7).
- Manual: `bun run dev`, open at tablet widths (portrait + landscape), verify clock
  ticks, iframe loads or falls back, and widgets reflow.
