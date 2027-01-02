import { useState } from "react";
import { cn } from "./cn";

export interface CopyCommandProps {
  label?: string;
  command: string;
  tone?: "ink" | "inset";
  className?: string;
}

export function CopyCommand({
  label,
  command,
  tone = "inset",
  className,
}: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(command);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const isInk = tone === "ink";

  return (
    <div
      className={cn(
        "rounded-card border",
        isInk ? "border-ink bg-ink text-paper" : "border-rule3 bg-sheet text-ink",
        className,
      )}
    >
      {label ? (
        <div
          className={cn(
            "border-b px-3.5 py-2 text-xs font-semibold",
            isInk ? "border-paper/15 text-paper/80" : "border-rule bg-inset text-ink2",
          )}
        >
          {label}
        </div>
      ) : null}
      <div className="flex items-center justify-between gap-2 p-2.5 pl-3.5">
        <pre
          tabIndex={0}
          aria-label={label ?? "Command"}
          className="m-0 flex-1 overflow-x-auto font-mono text-xs leading-relaxed"
        >
          <code>{command}</code>
        </pre>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied command" : `Copy ${label ?? "command"}`}
          className={cn(
            "dk-btn-press inline-flex min-h-11 sm:min-h-8 shrink-0 items-center rounded-control border px-3 text-xs font-semibold transition-colors",
            isInk
              ? "border-paper/30 bg-paper/10 text-paper hover:bg-paper/20"
              : "border-rule3 bg-paper text-ink hover:bg-inset",
          )}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Copied to clipboard." : ""}
      </span>
    </div>
  );
}
