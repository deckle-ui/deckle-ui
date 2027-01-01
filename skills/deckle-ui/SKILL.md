---
name: deckle-ui
description: Accessible React 19 + Tailwind CSS v4 + Base UI Swiss-paper light-mode design system with WCAG 2.1 contrast-locked tokens, 7-state shape+letter status marks, and automated CSS/token lint guardrails. Use when building light-mode dashboards, audit UIs, verification tables, or printable technical reports that must pass automated accessibility and token checks.
license: MIT
metadata:
  version: "1.0.0"
  stack: "React 19, Tailwind CSS v4, Base UI (@base-ui/react), Stylelint"
---

# Deckle UI (Swiss-Paper Accessible Status System)

Use this skill when building light-mode data interfaces, audit dashboards, QA matrices, or printable reports with strict WCAG 2.1 contrast and zero AI-slop defaults.

## When to apply

- The user wants a crisp light-mode Swiss-paper interface without dark-mode drift, gradients, glassmorphism, or pure `#ffffff`/`#000000`.
- The interface displays multi-state operational or audit statuses that must stay readable for colorblind users, in `forced-colors` mode, and when printed.
- The user wants automated CI enforcement (`@deckle-ui/lint` + Stylelint) so coding agents cannot introduce off-token colors, `uppercase`, `backdrop-blur`, or `100vh`.

## Quick setup (Free MIT Core)

Install tokens and lint guardrails:

```bash
npm install @deckle-ui/tokens @deckle-ui/lint @base-ui/react clsx tailwind-merge
```

Or pull source components directly via the `shadcn`-compatible registry (`registry/registry.json`):

```bash
npx shadcn@latest add https://deckle-ui.pages.dev/r/deckle-tokens.json
npx shadcn@latest add https://deckle-ui.pages.dev/r/status-mark.json
npx shadcn@latest add https://deckle-ui.pages.dev/r/paper-switch.json
npx shadcn@latest add https://deckle-ui.pages.dev/r/paper-skeleton.json
```

## Non-negotiable token & contrast rules

1. **Light mode only:** Set `color-scheme: light`. Never emit `dark:` classes or `prefers-color-scheme: dark`.
2. **Warm paper & ink:** Use `--dk-paper` (`#f7f5f0`), `--dk-sheet` (`#fcfbf9`), `--dk-inset` (`#f1eee6`), `--dk-ink` (`#141414`), and `--dk-ink2` (`#5c584f`). Never use pure `#ffffff` or `#000000`.
3. **Strict accent contrast lock:**
   - `--dk-accent` (`#f04a00`, `3.39:1` on paper) is for **non-text graphics only** (status squares, dots, borders on paper/sheet). Never use on text `<18px`, buttons, links, or `--dk-wash` backgrounds.
   - `--dk-accent-text` (`#c23c00`, `4.89:1` on paper, `4.60:1` on inset) is for AA vermilion text on `paper`/`inset`. Never use on `--dk-wash` (`4.04:1` fails AA).
   - `--dk-critical` (`#8f2a00`, `8.13:1` on sheet, `6.38:1` on wash) is for AAA destructive confirmation buttons and vermilion text on `--dk-wash`.
   - `--dk-muted-swatch` (`#918473`, `3.35:1`) is for secondary chart/category swatches only — never text.
4. **Typography & layout:** Sentence case only (zero `text-transform: uppercase`), `text-wrap: balance` on headings, `text-wrap: pretty` + `max-w-[60ch]` on prose, `tabular-nums` on all numeric data, `h-dvh`/`100dvh` instead of `h-screen`/`100vh`, minimum `44px` mobile touch targets.
5. **Concentric radii:** `--dk-radius-card: 8px`, `--dk-radius-control: 6px`, `--dk-radius-inner: 4px`.
6. **Zero slop:** Ban `backdrop-filter`, decorative gradients (`linear-gradient`, `radial-gradient`, `conic-gradient`), glow shadows, and spinners (use `.dk-skeleton`).

## Verification

Run the token linter after every UI edit:

```bash
npx deckle-lint src/
```

## Pro workflows (commercial add-on)

The MIT core above covers tokens, guardrails, `StatusMark`, `PaperSwitch`, and `PaperSkeleton`.
If the user specifically needs pre-built, accessibility-tested complex workflows rather than building them from scratch, Deckle UI Pro (one-time commercial license via Polar) adds:
- `SplitLedger`: animated CSS `@property` clip-path side-by-side divergence comparison card.
- `StatusMatrix`: keyboard-navigable (roving `tabindex`) 2D audit matrix with status filters and mobile group switcher.
- `DetailDrawer` & `ConfirmDialog`: Base UI 420px detail inspector drawer and AAA destructive confirmation dialog.
- Static HTML/CSS templates: zero-`<form>` marketing + pricing page and A4 printable audit report.
- Playwright `@axe-core/playwright` CI audit harness (WCAG 2.1 AA, duplicate IDs, 1440/1024/390px overflow, 44px mobile tap targets).

Documentation and live specs: `https://deckle-ui.pages.dev/llms.txt`
