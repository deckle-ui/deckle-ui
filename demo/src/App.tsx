import { useState } from "react";
import {
  STATUS_META,
  StatusMark,
  type StatusKind,
} from "./components/StatusMark";
import { PaperSwitch } from "./components/PaperSwitch";
import { WorkbenchSkeleton } from "./components/PaperSkeleton";
import { PaperButton } from "./components/PaperButton";
import { SegmentedControl } from "./components/SegmentedControl";
import { MetricStrip } from "./components/MetricStrip";
import { CopyCommand } from "./components/CopyCommand";

const STATUS_LIST: StatusKind[] = [
  "pass",
  "uncertain",
  "fail",
  "missing",
  "critical",
  "timeout",
  "skipped",
];

const SWATCHES = [
  { name: "--dk-paper", hex: "#f7f5f0", role: "Canvas", ratio: "Base", bg: "bg-paper", fg: "text-ink" },
  { name: "--dk-sheet", hex: "#fcfbf9", role: "Elevated surface", ratio: "17.81:1 ink", bg: "bg-sheet", fg: "text-ink" },
  { name: "--dk-inset", hex: "#f1eee6", role: "Inputs & tracks", ratio: "4.60:1 accent-text", bg: "bg-inset", fg: "text-ink" },
  { name: "--dk-wash", hex: "#e4e0d6", role: "Tags & skeletons", ratio: "6.38:1 critical", bg: "bg-wash", fg: "text-ink" },
  { name: "--dk-ink", hex: "#141414", role: "Primary text & CTA", ratio: "16.91:1 on paper", bg: "bg-ink", fg: "text-paper" },
  { name: "--dk-ink2", hex: "#5c584f", role: "Secondary text", ratio: "6.50:1 on paper", bg: "bg-ink2", fg: "text-paper" },
  { name: "--dk-accent", hex: "#f04a00", role: "Non-text mark only", ratio: "3.39:1 graphics", bg: "bg-accent", fg: "text-ink" },
  { name: "--dk-accent-text", hex: "#c23c00", role: "AA error text", ratio: "4.89:1 on paper", bg: "bg-accent-text", fg: "text-sheet" },
  { name: "--dk-critical", hex: "#8f2a00", role: "AAA destructive & wash text", ratio: "8.13:1 on sheet", bg: "bg-critical", fg: "text-sheet" },
  { name: "--dk-slate", hex: "#4a5874", role: "Uncertain state", ratio: "6.56:1 on paper", bg: "bg-slate", fg: "text-sheet" },
];

const PRO_PREVIEWS = [
  {
    id: "ledger",
    label: "SplitLedger",
    src: "/img/pro-split-ledger.png",
    alt: "SplitLedger component showing local ledger versus expected truth separated by an animated ink divergence wedge",
    summary:
      "Animated CSS @property clip-path side-by-side comparison card for reconciliation, state sync, and diff audits.",
  },
  {
    id: "matrix",
    label: "StatusMatrix",
    src: "/img/pro-status-matrix.png",
    alt: "StatusMatrix 32-cell verification grid with 7-state status marks and status filter controls",
    summary:
      "Roving-tabindex arrow-key 2D audit grid with live status filters and a 44px mobile group switcher.",
  },
  {
    id: "drawer",
    label: "DetailDrawer",
    src: "/img/pro-detail-drawer.png",
    alt: "DetailDrawer 420px Base UI inspector panel displaying summary, snapshot comparison, rule reference, event timeline, and raw log",
    summary:
      "420px Base UI dialog inspector with focus trapping, side-by-side snapshot, tabular timeline, raw log, and copyable repro command.",
  },
  {
    id: "audit-log",
    label: "AuditLog",
    src: "/img/pro-audit-log.png",
    alt: "AuditLog chronological activity feed with actor search, status filters, and expandable Before/After JSON diff viewer",
    summary:
      "Chronological SOC2 and ops compliance log with actor/action search, StatusMark filters, and inline Before/After JSON diffs.",
  },
  {
    id: "data-table",
    label: "AuditDataTable",
    src: "/img/pro-audit-data-table.png",
    alt: "AuditDataTable sortable verification table with row selection checkboxes, contextual bulk action bar, and tabular metrics",
    summary:
      "Sortable, searchable verification table with row checkboxes, bulk action bar, right-aligned tabular numbers, and failure filtering.",
  },
  {
    id: "billing",
    label: "UsageBillingCard",
    src: "/img/pro-usage-billing-card.png",
    alt: "UsageBillingCard showing plan status, three 3px quota progress meters, and ruled invoice history table",
    summary:
      "SaaS plan summary, goal-beside-number 3px quota meters with automatic contrast shift at 90%+, and ruled invoice history.",
  },
  {
    id: "shell",
    label: "WorkbenchShell",
    src: "/img/pro-workbench-shell.png",
    alt: "WorkbenchShell 100dvh application layout with sticky topbar, hairline paper sidebar, and overview content area",
    summary:
      "Complete 100dvh Swiss-paper app shell with sticky 52px topbar, hairline desktop sidebar, and Base UI mobile navigation drawer.",
  },
] as const;

export function App() {
  const [strictLint, setStrictLint] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<StatusKind>("critical");
  const [demoRange, setDemoRange] = useState<"7d" | "30d" | "90d">("30d");
  const [activePreview, setActivePreview] = useState<(typeof PRO_PREVIEWS)[number]["id"]>("ledger");
  const [licenseMode, setLicenseMode] = useState<"individual" | "team">("individual");
  const preview = PRO_PREVIEWS.find((p) => p.id === activePreview) ?? PRO_PREVIEWS[0];

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-[var(--dk-z-sticky)] border-b border-rule bg-paper/95">
        <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2">
          <a
            href="#main-content"
            data-tap-target="true"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink no-underline"
          >
            <span className="dk-dot-active" aria-hidden="true" />
            <span>Deckle UI</span>
          </a>
          <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-4 text-sm">
            <a href="#tokens" data-tap-target="true" className="inline-flex min-h-11 items-center text-ink2 no-underline hover:text-ink">
              Tokens
            </a>
            <a href="#primitives" data-tap-target="true" className="inline-flex min-h-11 items-center text-ink2 no-underline hover:text-ink">
              Primitives
            </a>
            <a href="#pro-previews" data-tap-target="true" className="inline-flex min-h-11 items-center text-ink2 no-underline hover:text-ink">
              Workflows
            </a>
            <a href="#pricing" data-tap-target="true" className="inline-flex min-h-11 items-center text-ink2 no-underline hover:text-ink">
              Pro Kit
            </a>
            <a href="/llms.txt" data-tap-target="true" className="inline-flex min-h-11 items-center font-mono text-xs text-ink2 no-underline hover:text-ink">
              llms.txt
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl space-y-14 px-4 py-12">
        {/* Hero */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="text-4xl font-light tracking-[-0.04em] leading-[1.08] text-ink sm:text-5xl">
              Accessible React status UI with enforced design rules.
            </h1>
            <p className="max-w-[60ch] text-base text-ink2">
              Deckle UI pairs warm Swiss-paper light-mode tokens with WCAG 2.1 contrast locks,
              7-state colorblind-safe status marks, and automated lint guardrails built for humans
              and AI coding agents.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                data-tap-target="true"
                className="dk-btn-press inline-flex min-h-11 items-center rounded-control bg-ink px-5 text-sm font-semibold text-paper no-underline hover:bg-ink-hover"
              >
                Get Pro Kit
              </a>
              <a
                href="/DESIGN.md"
                data-tap-target="true"
                className="dk-btn-press inline-flex min-h-11 items-center rounded-control border border-rule4 bg-sheet px-4 text-sm font-semibold text-ink no-underline hover:bg-inset"
              >
                Read DESIGN.md
              </a>
            </div>
          </div>

          <div className="rounded-card border border-rule3 bg-sheet p-4 shadow-[var(--dk-shadow-focal)] lg:col-span-5">
            <h2 className="text-sm font-semibold text-ink">Agent &amp; CLI install (MIT Free Core)</h2>
            <pre
              tabIndex={0}
              aria-label="Install commands"
              className="mt-3 overflow-x-auto rounded-control border border-rule bg-inset p-3 text-xs leading-relaxed text-ink"
            >
              <code>{`npm install @deckle-ui/tokens @deckle-ui/lint
npx deckle-lint src/
npx skills add deckle-ui/deckle-ui`}</code>
            </pre>
            <p className="mt-3 text-xs text-ink2">
              Machine-readable index:{" "}
              <a href="/llms.txt" className="font-mono text-ink underline">
                /llms.txt
              </a>{" "}
              ·{" "}
              <a href="/r/registry.json" className="font-mono text-ink underline">
                /r/registry.json
              </a>
            </p>
          </div>
        </section>

        {/* Tokens */}
        <section id="tokens" className="space-y-4 border-t border-rule pt-10">
          <h2 className="text-2xl font-light tracking-[-0.03em] text-ink">
            Contrast-locked warm paper palette
          </h2>
          <p className="max-w-[60ch] text-sm text-ink2">
            Every surface and ink pairing is checked mathematically. Pure white, pure black, dark
            mode, gradients, glassmorphism, and uppercase labels are rejected automatically by{" "}
            <code className="font-mono text-ink">@deckle-ui/lint</code>.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SWATCHES.map((s) => (
              <div
                key={s.name}
                className="overflow-hidden rounded-card border border-rule3 bg-sheet"
              >
                <div className={`flex h-16 items-end justify-between p-2.5 ${s.bg} ${s.fg}`}>
                  <span className="font-mono text-xs font-semibold">{s.hex}</span>
                </div>
                <div className="space-y-0.5 p-2.5 text-xs">
                  <div className="font-mono font-semibold text-ink">{s.name}</div>
                  <div className="text-ink2">{s.role}</div>
                  <div className="font-mono text-ink2 tabular-nums">{s.ratio}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Free Primitives */}
        <section id="primitives" className="space-y-5 border-t border-rule pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-light tracking-[-0.03em] text-ink">
                7-state status marks &amp; Base UI primitives
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm text-ink2">
                Each status combines distinct geometry, letter, and contrast-verified color so
                reports remain legible without color, in forced-colors mode, and in print.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <label className="inline-flex min-h-11 items-center gap-2 text-ink">
                <PaperSwitch
                  checked={strictLint}
                  onCheckedChange={setStrictLint}
                  ariaLabel="Toggle strict contrast guardrails"
                />
                <span>Strict lint {strictLint ? "on" : "off"}</span>
              </label>
              <label className="inline-flex min-h-11 items-center gap-2 text-ink">
                <PaperSwitch
                  checked={showSkeleton}
                  onCheckedChange={setShowSkeleton}
                  ariaLabel="Preview structural loading skeleton"
                />
                <span>Skeleton state</span>
              </label>
            </div>
          </div>

          {showSkeleton ? (
            <div className="rounded-card border border-rule3 bg-sheet">
              <WorkbenchSkeleton />
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-card border border-rule3 bg-sheet p-4 lg:col-span-7">
                <div role="group" aria-label="Select status mark" className="flex flex-wrap gap-2">
                  {STATUS_LIST.map((kind) => {
                    const active = selectedStatus === kind;
                    return (
                      <button
                        key={kind}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedStatus(kind)}
                        className={`dk-btn-press inline-flex min-h-11 items-center gap-2 rounded-control border px-3 text-xs font-semibold ${
                          active
                            ? "border-ink bg-ink text-paper"
                            : "border-rule3 bg-paper text-ink hover:bg-inset"
                        }`}
                      >
                        <StatusMark status={kind} size={20} />
                        <span>{STATUS_META[kind].label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-control border border-rule bg-paper p-3.5">
                  <StatusMark status={selectedStatus} size={32} decorative={false} />
                  <div className="text-sm">
                    <div className="font-semibold text-ink">
                      {STATUS_META[selectedStatus].label}
                    </div>
                    <p className="mt-0.5 text-xs text-ink2">
                      {STATUS_META[selectedStatus].description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-card border border-rule3 bg-sheet p-4 lg:col-span-5">
                <h3 className="text-sm font-semibold text-ink">Wash surface contrast rule</h3>
                <p className="mt-1 text-xs text-ink2">
                  Standard vermilion text fails AA contrast on <code className="font-mono text-ink">--dk-wash</code>{" "}
                  (4.04:1). Deckle UI enforces <code className="font-mono text-ink">--dk-critical</code>{" "}
                  (6.38:1) on wash tags automatically.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-inner bg-wash px-2.5 py-1 text-xs font-semibold text-ink">
                    13.98:1 ink on wash
                  </span>
                  <span className="inline-flex items-center rounded-inner bg-wash px-2.5 py-1 text-xs font-semibold text-critical">
                    6.38:1 critical on wash
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* New MIT Core Primitives: MetricStrip, PaperButton, SegmentedControl, CopyCommand */}
          <MetricStrip
            ariaLabel="Example verification metrics"
            items={[
              { id: "m1", label: "Passed checks", value: "1,284", delta: "+42", baseline: `last ${demoRange}`, status: "pass" },
              { id: "m2", label: "Divergences", value: "3", delta: "+2", baseline: "above 0 target", attention: true, status: "fail" },
              { id: "m3", label: "P95 settle", value: "148 ms", delta: "-12 ms", baseline: "vs 200 ms SLO" },
              { id: "m4", label: "Pending queue", value: null, baseline: "Idle", status: "uncertain" },
            ]}
          />

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-3 rounded-card border border-rule3 bg-sheet p-4 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">PaperButton &amp; SegmentedControl</h3>
                <SegmentedControl
                  label="Select metric range"
                  value={demoRange}
                  onValueChange={setDemoRange}
                  options={[
                    { value: "7d", label: "7d" },
                    { value: "30d", label: "30d" },
                    { value: "90d", label: "90d" },
                  ]}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <PaperButton variant="primary" size="sm">Primary</PaperButton>
                <PaperButton variant="secondary" size="sm">Secondary</PaperButton>
                <PaperButton variant="ghost" size="sm">Ghost</PaperButton>
                <PaperButton variant="critical" size="sm">Critical AAA</PaperButton>
                <PaperButton variant="primary" size="sm" loading loadingLabel="Saving…">Save</PaperButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CopyCommand
                label="Install any component via official @deckle-ui shadcn registry"
                command="npx shadcn@latest add @deckle-ui/metric-strip @deckle-ui/paper-button"
                tone="ink"
              />
            </div>
          </div>
        </section>

        {/* Pro Workflows Visual Preview */}
        <section id="pro-previews" className="space-y-5 border-t border-rule pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-light tracking-[-0.03em] text-ink">
                Tested Pro workflows
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm text-ink2">
                Real rendered snapshots from Deckle UI Pro: reconciliation ledgers, keyboard-navigable
                status matrices, Base UI inspector drawers, A4 printable reports, and Playwright axe-core CI checks.
              </p>
            </div>
            <div
              role="group"
              aria-label="Select Pro workflow preview"
              className="inline-flex flex-wrap gap-1 rounded-card border border-rule3 bg-inset p-1"
            >
              {PRO_PREVIEWS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={activePreview === item.id}
                  onClick={() => setActivePreview(item.id)}
                  className={`min-h-11 rounded-inner px-3 text-xs font-semibold ${
                    activePreview === item.id
                      ? "bg-ink text-paper"
                      : "text-ink2 hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <figure className="overflow-hidden rounded-card border border-rule3 bg-sheet shadow-[var(--dk-shadow-focal)]">
            <img
              src={preview.src}
              alt={preview.alt}
              className="block h-auto w-full border-b border-rule bg-paper"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-ink2">
              <span className="max-w-[60ch]">{preview.summary}</span>
              <a
                href="#pricing"
                data-tap-target="true"
                className="inline-flex min-h-11 items-center font-semibold text-ink underline"
              >
                Included in Pro Kit
              </a>
            </figcaption>
          </figure>
        </section>

        {/* Pricing */}
        <section id="pricing" className="space-y-6 border-t border-rule pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-light tracking-[-0.03em] text-ink">
                Free Core vs. Deckle UI Pro
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm text-ink2">
                MIT core stays free forever. One-time Pro licenses unlock tested interactive audit
                workflows, static HTML templates, and the Playwright axe-core CI gate.
              </p>
            </div>
            <div
              role="radiogroup"
              aria-label="Select Pro seat tier"
              className="inline-flex gap-1 rounded-card border border-rule3 bg-inset p-1"
            >
              <button
                type="button"
                role="radio"
                aria-checked={licenseMode === "individual"}
                onClick={() => setLicenseMode("individual")}
                className={`min-h-11 rounded-inner px-3 text-xs font-semibold ${
                  licenseMode === "individual"
                    ? "bg-ink text-paper"
                    : "text-ink2 hover:text-ink"
                }`}
              >
                Individual
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={licenseMode === "team"}
                onClick={() => setLicenseMode("team")}
                className={`min-h-11 rounded-inner px-3 text-xs font-semibold ${
                  licenseMode === "team" ? "bg-ink text-paper" : "text-ink2 hover:text-ink"
                }`}
              >
                Team (5 seats)
              </button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <article className="flex flex-col rounded-card border border-rule3 bg-sheet p-5">
              <h3 className="text-base font-semibold text-ink">Free Core</h3>
              <p className="mt-1 text-xs text-ink2">MIT tokens, guardrails, and core primitives.</p>
              <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
                <span className="text-4xl font-light tracking-[-0.04em] text-ink">$0</span>
                <span className="text-xs text-ink2">MIT</span>
              </div>
              <ul className="my-5 space-y-2 border-t border-rule pt-4 text-xs text-ink2">
                <li>Swiss-paper CSS tokens &amp; Tailwind v4 theme</li>
                <li>Stylelint + deckle-lint guardrail CLI</li>
                <li>7 MIT primitives (StatusMark, PaperButton, SegmentedControl, MetricStrip, CopyCommand, PaperSwitch, PaperSkeleton)</li>
                <li>DESIGN.md, SKILL.md, official @deckle-ui shadcn registry</li>
              </ul>
              <a
                href="#primitives"
                data-tap-target="true"
                className="dk-btn-press mt-auto inline-flex min-h-11 items-center justify-center rounded-control border border-rule4 bg-paper px-4 text-sm font-semibold text-ink no-underline hover:bg-inset"
              >
                Install Free Core
              </a>
            </article>

            <article className="flex flex-col rounded-card border border-rule3 border-t-2 border-t-ink bg-sheet p-5 shadow-[var(--dk-shadow-focal)]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-ink">
                  {licenseMode === "individual" ? "Pro Individual" : "Pro Team"}
                </h3>
                <span className="rounded-inner bg-wash px-2 py-0.5 text-xs font-semibold text-ink">
                  Most common
                </span>
              </div>
              <p className="mt-1 text-xs text-ink2">
                {licenseMode === "individual"
                  ? "1 developer. Perpetual use, 12 months of releases."
                  : "Up to 5 developers. Perpetual use, 12 months of releases."}
              </p>
              <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
                <span className="text-4xl font-light tracking-[-0.04em] text-ink">
                  {licenseMode === "individual" ? "$99" : "$249"}
                </span>
                <span className="text-xs text-ink2">one-time</span>
              </div>
              <ul className="my-5 space-y-2 border-t border-rule pt-4 text-xs text-ink2">
                <li>SplitLedger, StatusMatrix, DetailDrawer &amp; ConfirmDialog</li>
                <li>AuditLog (JSON diffs) &amp; sortable AuditDataTable</li>
                <li>UsageBillingCard (3px quota meters + invoices)</li>
                <li>WorkbenchShell (100dvh sidebar + mobile drawer)</li>
                <li>Static pricing &amp; A4 printable report + Playwright axe-core CI</li>
              </ul>
              <a
                href={
                  licenseMode === "individual"
                    ? "https://buy.polar.sh/polar_cl_DCyIjnRGhOzatR5pvUrttCv7eEzd8dM8DZgiz40lyf1"
                    : "https://buy.polar.sh/polar_cl_hizVXBy8vlNJVxDX46VBR6MxhPZ2DEKqyGjE24FLmWj"
                }
                data-tap-target="true"
                className="dk-btn-press mt-auto inline-flex min-h-11 items-center justify-center rounded-control bg-ink px-4 text-sm font-semibold text-paper no-underline hover:bg-ink-hover"
              >
                Buy {licenseMode === "individual" ? "Pro ($99)" : "Team ($249)"}
              </a>
            </article>

            <article className="flex flex-col rounded-card border border-rule3 bg-sheet p-5">
              <h3 className="text-base font-semibold text-ink">Pro Agency</h3>
              <p className="mt-1 text-xs text-ink2">
                Up to 10 developers. Unlimited client products.
              </p>
              <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
                <span className="text-4xl font-light tracking-[-0.04em] text-ink">$499</span>
                <span className="text-xs text-ink2">one-time</span>
              </div>
              <ul className="my-5 space-y-2 border-t border-rule pt-4 text-xs text-ink2">
                <li>Everything in Pro Team</li>
                <li>Unlimited client end-product deliveries</li>
                <li>Versioned ZIP archive via Polar.sh MoR</li>
                <li>Global VAT/GST invoices included</li>
              </ul>
              <a
                href="https://buy.polar.sh/polar_cl_qjmebLFkKP4YF0E6lXdAzbwxZSQAsSbiLzL5Y2kXjwh"
                data-tap-target="true"
                className="dk-btn-press mt-auto inline-flex min-h-11 items-center justify-center rounded-control border border-rule4 bg-paper px-4 text-sm font-semibold text-ink no-underline hover:bg-inset"
              >
                Buy Agency ($499)
              </a>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule bg-ink px-4 py-8 text-xs text-paper/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span>Deckle UI · MIT Free Core · Bundled Deckle Sans under SIL OFL 1.1</span>
          <span>Checkout &amp; global VAT handled by Polar.sh</span>
        </div>
      </footer>
    </div>
  );
}
