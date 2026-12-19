---
id: phase-02
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 2: Widget registry

## Goal

Create the single extension point: a registry mapping each widget type to its
component and metadata. The grid will render only through the registry, never
by importing widgets directly.

## Changes

- `src/lib/dashboard/registry.ts` (new) — registry map, widget definition type,
  and a `getWidgetDefinition` lookup helper.
- Two placeholder widget components under `src/lib/widgets/` (minimal stubs
  rendering their type name), so the registry is complete and the shell has
  something to render before the real widgets exist.

## Data structures

- `WidgetDefinition<T>` — `{ component, label, defaultSize }`, where `component`
  accepts exactly that widget's narrowed config as props.
- `widgetRegistry` — mapped type keyed by `WidgetType`, so a missing widget
  implementation is a compile error (exhaustiveness without runtime checks).
- `getWidgetDefinition(widget)` — narrowing helper that returns the definition
  matching the widget's `type`.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Implementation | `codex` | `gpt-5.4` | Coding against a clear spec |

## Verification

**Static**

- `bun run check` passes.
- Deleting one entry from the registry fails type checking (try it, then revert).

**Runtime**

- Not applicable yet: the registry is exercised end-to-end in phase 3.
