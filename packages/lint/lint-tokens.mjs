#!/usr/bin/env node
/**
 * Deckle UI Token & Visual Guardrail Linter
 * Enforces Swiss-paper design system and WCAG 2.1 contrast invariants across CSS and TSX:
 * - Zero pure #ffffff / #fff / #000000 / #000
 * - Zero backdrop-filter / backdrop-blur
 * - Zero text-transform: uppercase or Tailwind `uppercase`
 * - Zero h-screen / min-h-screen / 100vh (use dvh)
 * - Zero dark: Tailwind classes or prefers-color-scheme: dark
 * - Zero --dk-accent (#f04a00) used on text, buttons, or links
 * - Zero --dk-muted-swatch (#918473) used on text
 * - Zero --dk-accent-text (#c23c00) or --dk-accent (#f04a00) paired directly with bg-wash (#e4e0d6);
 *   use text-critical (#8f2a00, 6.38:1) on bg-wash instead.
 */
import fs from "node:fs";
import path from "node:path";

const ALLOWED_EXTS = new Set([".css", ".ts", ".tsx", ".jsx", ".html"]);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  const stat = fs.statSync(dir);
  if (stat.isFile()) {
    if (ALLOWED_EXTS.has(path.extname(dir))) out.push(dir);
    return out;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (ALLOWED_EXTS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

const targets = process.argv.slice(2);
const scanRoots = targets.length > 0 ? targets.map((t) => path.resolve(t)) : [process.cwd()];
const files = [...new Set(scanRoots.flatMap((root) => walk(root)))];
const violations = [];

const RULES = [
  {
    id: "no-pure-white-black",
    regex: /#(?:ffffff|fff|000000|000)\b/gi,
    message: "Pure #ffffff/#000000 is forbidden; use --dk-sheet, --dk-paper, or --dk-ink.",
  },
  {
    id: "no-backdrop-blur",
    regex: /\b(?:backdrop-filter|backdrop-blur(?:-[a-z0-9]+)?)\b/gi,
    message: "Glassmorphism / backdrop-filter is forbidden.",
  },
  {
    id: "no-uppercase",
    regex: /(?:text-transform\s*:\s*uppercase|\bclassName=[^\n>]*\buppercase\b|\bclass=[^\n>]*\buppercase\b)/g,
    message: "ALL-CAPS / text-transform: uppercase is forbidden; use sentence case.",
  },
  {
    id: "no-h-screen",
    regex: /\b(?:min-h-screen|h-screen|100vh)\b/g,
    message: "Use h-dvh / min-h-dvh / 100dvh instead of h-screen / 100vh.",
  },
  {
    id: "no-dark-mode",
    regex: /(?:\bdark:|prefers-color-scheme\s*:\s*dark)/g,
    message: "Light mode ONLY; dark mode classes and media queries are forbidden.",
  },
  {
    id: "no-accent-on-text-or-buttons",
    regex: /\btext-accent\b(?!-text)|\bhover:bg-accent\b/g,
    message: "--dk-accent (#f04a00) is for non-text graphics ONLY; use text-accent-text for AA text and bg-ink for primary buttons.",
  },
  {
    id: "no-muted-swatch-on-text",
    regex: /\btext-muted-swatch\b/g,
    message: "--dk-muted-swatch (#918473) is for chart/category graphics ONLY; never use on body/label text.",
  },
  {
    id: "no-accent-on-wash",
    regex: /(?:\bbg-wash\b[^\n"']*\b(?:text-accent-text|text-accent|border-accent)\b|\b(?:text-accent-text|text-accent|border-accent)\b[^\n"']*\bbg-wash\b)/g,
    message: "Accent tokens fail WCAG contrast on --dk-wash (#e4e0d6: 4.04:1 text, 2.80:1 graphic). Use text-critical (#8f2a00, 6.38:1) on bg-wash.",
  },
];

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const rel = path.relative(process.cwd(), file);
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("*") || trimmed.startsWith("//") || trimmed.startsWith("/*")) {
      return;
    }
    for (const rule of RULES) {
      rule.regex.lastIndex = 0;
      if (rule.regex.test(line)) {
        violations.push(`${rel}:${idx + 1} [${rule.id}] ${rule.message}\n  ${trimmed}`);
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`Deckle token guardrail failed with ${violations.length} violation(s):\n`);
  for (const v of violations) {
    console.error(v);
  }
  process.exit(1);
}

console.log(`deckle-lint passed across ${files.length} files (0 violations).`);
