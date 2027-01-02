# Deckle UI

![Deckle UI — Accessible React status UI with enforced design rules](https://deckle-ui.pages.dev/img/og.png)

Accessible React 19 + Tailwind CSS v4 + Base UI Swiss-paper light-mode design system with WCAG 2.1 contrast-locked tokens, 7-state shape+letter status marks, printable report templates, and automated CSS/token lint guardrails for accessible React dashboards and light-mode SaaS interfaces.

## Pro workflow previews

| SplitLedger (Divergence comparison) | StatusMatrix (Roving-tabindex 2D grid) |
| --- | --- |
| ![SplitLedger preview](https://deckle-ui.pages.dev/img/pro-split-ledger.png) | ![StatusMatrix preview](https://deckle-ui.pages.dev/img/pro-status-matrix.png) |

## Why Deckle UI

- **Contrast-locked warm paper palette:** Zero pure `#ffffff` or `#000000`. Every text and graphic pairing is verified against WCAG 2.1 AA/AAA ratios, including explicit guardrails on tinted `--dk-wash` surfaces.
- **Shape + letter + color status encoding:** 7 distinct status geometries (`pass`, `uncertain`, `fail`, `missing`, `critical`, `timeout`, `skipped`) remain legible for colorblind users, in `forced-colors` mode, and in print.
- **Automated AI-agent guardrails:** Ships `DESIGN.md` (`@google/design.md` validated), `SKILL.md` (`skills.sh` and `ui-skills.com` ready), `registry.json` (`shadcn`-compatible), `Stylelint` rules, and `deckle-lint` CLI so coding agents cannot drift into gradients, glassmorphism, dark mode, or off-token colors.

## Quick start (MIT Free Core)

```bash
npm install @deckle-ui/tokens @deckle-ui/lint @base-ui/react clsx tailwind-merge
```

Import tokens and theme in your Tailwind v4 entry stylesheet:

```css
@import "@deckle-ui/tokens/tailwind-theme.css";
@import "tailwindcss";
```

Run token guardrails in CI:

```bash
npx deckle-lint src/
```

## AI agent installation

- **Skills CLI (`skills.sh`):** `npx skills add deckle-ui/deckle-ui`
- **DESIGN.md:** Copy `DESIGN.md` to your repository root.
- **shadcn Registry / MCP:** Point `components.json` at `https://deckle-ui.pages.dev/r/{name}.json`.

## Free Core vs. Pro Kit

| Capability | Free Core (MIT) | Pro Kit (One-Time License) |
| --- | --- | --- |
| Swiss-paper tokens, Tailwind v4 `@theme`, OFL font subset | Included | Included |
| `DESIGN.md`, `SKILL.md`, `llms.txt`, official `@deckle-ui` shadcn registry | Included | Included |
| Stylelint rules + `deckle-lint` token guardrail CLI | Included | Included |
| 7 Free Primitives (`StatusMark`, `PaperButton`, `SegmentedControl`, `MetricStrip`, `CopyCommand`, `PaperSwitch`, `PaperSkeleton`) | Included | Included |
| `SplitLedger` (animated `@property` clip-path comparison card) | — | Included |
| `StatusMatrix` (roving-tabindex 2D grid + filters + mobile switcher) | — | Included |
| `DetailDrawer` (420px Base UI inspector) & `ConfirmDialog` (AAA) | — | Included |
| `AuditLog` (searchable activity log + inline Before/After JSON diffs) | — | Included |
| `AuditDataTable` (sortable, searchable, bulk-selectable verification table) | — | Included |
| `UsageBillingCard` (plan summary, 3px quota meters, invoice history) | — | Included |
| `WorkbenchShell` (100dvh topbar, hairline sidebar, Base UI mobile drawer) | — | Included |
| Zero-form Marketing/Pricing & A4 Printable Report HTML/CSS templates | — | Included |
| Playwright `@axe-core/playwright` 3-viewport WCAG + 44px tap CI harness | — | Included |

Commercial Pro licenses (perpetual use, 12 months of versioned releases, fulfilled via Polar.sh Merchant of Record):
- [Individual ($99)](https://buy.polar.sh/polar_cl_DCyIjnRGhOzatR5pvUrttCv7eEzd8dM8DZgiz40lyf1)
- [Team, up to 5 seats ($249)](https://buy.polar.sh/polar_cl_hizVXBy8vlNJVxDX46VBR6MxhPZ2DEKqyGjE24FLmWj)
- [Agency, unlimited client projects ($499)](https://buy.polar.sh/polar_cl_qjmebLFkKP4YF0E6lXdAzbwxZSQAsSbiLzL5Y2kXjwh)

Live showcase and machine-readable docs: `https://deckle-ui.pages.dev` (`https://deckle-ui.pages.dev/llms.txt`).

## License

- Core code, tokens, and linters: [MIT](./LICENSE).
- Bundled font subset (`Deckle Sans`): SIL Open Font License 1.1 (see [NOTICE](./NOTICE) and `packages/tokens/fonts/OFL.txt`).
