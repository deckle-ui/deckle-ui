# @deckle-ui/lint

Stylelint rules and CLI guardrail linter (`deckle-lint`) for Deckle UI Swiss-paper light-mode and WCAG 2.1 contrast invariants.

- **Docs & Live Showcase:** https://deckle-ui.pages.dev
- **Repository:** https://github.com/deckle-ui/deckle-ui
- **AI Agent Skill:** `npx skills add deckle-ui/deckle-ui`

## Install

```bash
npm install -D @deckle-ui/lint stylelint
```

## Usage

Run the token guardrail CLI across your source directory:

```bash
npx deckle-lint src/
```

Checks enforced:
- Zero pure `#ffffff` / `#000000`
- Zero `backdrop-filter` / `backdrop-blur`
- Zero `text-transform: uppercase` or Tailwind `uppercase`
- Zero `h-screen` / `100vh` (enforces `dvh`)
- Zero `dark:` or `prefers-color-scheme: dark`
- Zero non-text graphic accent tokens (`--dk-accent`, `--dk-muted-swatch`) on text or buttons
- Zero `--dk-accent-text` (`4.04:1`) or `--dk-accent` (`2.80:1`) on `--dk-wash` (`#e4e0d6`); enforces `--dk-critical` (`#8f2a00`, `6.38:1`)

## License

MIT
