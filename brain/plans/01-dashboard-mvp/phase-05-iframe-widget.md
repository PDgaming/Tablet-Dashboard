---
id: phase-05
status: pending
---

Back to [[plans/01-dashboard-mvp/overview]]

# Phase 5: Iframe widget

## Goal

Embed `http://192.167.31.135` in a framed panel that fills its grid area,
with an honest loading state and a fallback when the target refuses to be
embedded (X-Frame-Options / CSP) or is unreachable.

## Changes

- `src/lib/widgets/iframe/IframeWidget.svelte` (new) — receives the narrowed
  `IframeWidgetConfig`; renders a header strip (title + "open in new tab" link),
  an `<iframe>` with `title`, `src`, `loading`, and `allow` attributes, a
  loading indicator, and a fallback overlay with a retry button and the direct
  link. Detects failure via `load` timeout and `onerror`; browsers do not
  expose embed-refusal reliably, so the fallback is also reachable manually.

## Data structures

- `IframeLoadState` — `'loading' | 'ready' | 'error'`.
- Props: `{ config: IframeWidgetConfig }`.

## Routing

| Phase type | Provider | Model | When |
|------------|----------|-------|------|
| Implementation | `codex` | `gpt-5.4` | Coding against a clear spec |

## Verification

**Static**

- `bun run check` and `bun run lint` pass.

**Runtime**

- Serve the dashboard over HTTP (not HTTPS) and confirm the target loads inside
  the frame.
- Point the config at an unreachable host: the fallback appears within the
  timeout instead of an eternal spinner.
- Point the config at a site that sends `X-Frame-Options: DENY`: confirm the
  "open in new tab" path works and document the behavior.
- Resize from phone to tablet landscape: the frame keeps a usable height and
  never overflows the viewport.
