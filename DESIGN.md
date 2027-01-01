---
version: alpha
name: Deckle UI
description: Accessible Swiss-paper light-mode design system with WCAG 2.1 contrast-locked tokens, colorblind-safe status marks, and enforced CSS guardrails for data and audit interfaces.
colors:
  primary: "#141414"
  paper: "#f7f5f0"
  sheet: "#fcfbf9"
  inset: "#f1eee6"
  ink: "#141414"
  ink-hover: "#2b2b2b"
  ink2: "#5c584f"
  rule: "rgba(20, 20, 20, 0.12)"
  rule3: "rgba(20, 20, 20, 0.30)"
  rule4: "rgba(20, 20, 20, 0.50)"
  accent: "#f04a00"
  accent-text: "#c23c00"
  critical: "#8f2a00"
  slate: "#4a5874"
  muted-swatch: "#918473"
  wash: "#e4e0d6"
typography:
  sans:
    fontFamily: Deckle Sans
    fontSize: 15px
    lineHeight: 1.5
    fontWeight: 400
  mono:
    fontFamily: ui-monospace
    fontSize: 13px
    lineHeight: 1.55
    fontWeight: 400
  display:
    fontFamily: Deckle Sans
    fontSize: 56px
    lineHeight: 1.08
    fontWeight: 300
    letterSpacing: -0.04em
  heading:
    fontFamily: Deckle Sans
    fontSize: 32px
    lineHeight: 1.15
    fontWeight: 300
    letterSpacing: -0.03em
  subheading:
    fontFamily: Deckle Sans
    fontSize: 18px
    lineHeight: 1.35
    fontWeight: 600
    letterSpacing: -0.01em
rounded:
  card: 8px
  control: 6px
  inner: 4px
spacing:
  base: 8px
  control-gap: 8px
  card-pad: 16px
  section-gap: 56px
  tap-min: 44px
motion:
  press:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  control:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  ledger:
    duration: 260ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
---

## Overview

Deckle UI is a light-mode Swiss-paper design system for data-dense dashboards, audit workbenches, and printable technical reports. It pairs warm off-white paper surfaces and near-black ink with strict WCAG 2.1 contrast locks, shape-plus-letter status encoding, and automated token lint guardrails.

## Colors

- Use `paper` as the page canvas with the subtle SVG noise grain overlay.
- Use `sheet` for elevated cards, tables, modals, and drawers; use `inset` for inputs, segmented tracks, and code headers.
- Reserve `ink` for primary typography and primary CTA fills. Never use `accent` for primary buttons, links, active navigation tabs, or body text.
- Use `accent` only for non-text status marks and graphic indicators on `paper` or `sheet` surfaces.
- Use `accent-text` for accessible vermilion text on `paper` and `inset` surfaces.
- Use `critical` for destructive confirmation buttons with `sheet` text, and for vermilion text placed on `wash` surfaces where `accent-text` drops below AA contrast.
- Use `slate` for uncertain or pending states and `muted-swatch` strictly for secondary chart or category graphic swatches.

## Typography

- Use a single sans-serif family paired with system monospace for code, identifiers, and tabular telemetry.
- Set headings in sentence case with balanced wrapping (`text-wrap: balance`) and light display weight.
- Cap body prose at `60ch` with `text-wrap: pretty`.
- Apply `font-variant-numeric: tabular-nums` on every numeric column, counter, timestamp, and price.

## Layout

- Build layouts on an `8px` spacing base with `100dvh` viewport heights instead of `100vh`.
- Keep all mobile interactive targets at least `44px` tall.
- Preserve zero horizontal overflow across desktop, tablet, and mobile viewports.

## Elevation & Depth

- Use hairline borders (`rule`, `rule3`, `rule4`) for structural separation before adding shadows.
- Reserve the single warm focal shadow for primary elevated cards, popovers, drawers, and dialogs.
- Use the fixed z-index scale (`0` base, `10` sticky, `20` popover, `30` drawer, `40` modal, `50` toast).

## Shapes

- Apply concentric radii so nested controls stay visually aligned inside padded containers (`card` outer, `control` interactive, `inner` nested).
- Encode status marks with distinct geometry (filled square, inset-bordered square, double-ring square, circle, and zero-radius hatched square) plus single-letter glyphs so status remains legible without color, in forced-colors mode, and in print.

## Components

- Build interactive overlays, switches, and alert dialogs on accessible headless primitives (`@base-ui/react`).
- Use warm `wash` structural skeletons for loading states rather than spinning loaders.
- Support `prefers-reduced-motion`, `forced-colors: active`, and `@media print` on every status and report surface.

## Do's and Don'ts

- Do run `@deckle-ui/lint` and Stylelint in CI to reject off-token values automatically.
- Do encode every status indicator with shape and text in addition to color.
- Don't use pure `#ffffff` or `#000000` anywhere in UI CSS or markup.
- Don't add dark mode classes, `prefers-color-scheme: dark`, or a theme switcher.
- Don't use `backdrop-filter`, decorative gradients, neon glows, or `text-transform: uppercase`.
- Don't use `accent` or `accent-text` on `wash` backgrounds; use `critical` instead.
- Don't use `h-screen` or `100vh`; always use `h-dvh` or `100dvh`.
