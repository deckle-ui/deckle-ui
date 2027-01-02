import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type PaperButtonVariant = "primary" | "secondary" | "ghost" | "critical";
export type PaperButtonSize = "sm" | "md";

export interface PaperButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PaperButtonVariant;
  size?: PaperButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<PaperButtonVariant, string> = {
  primary:
    "border border-ink bg-ink text-paper hover:bg-ink-hover",
  secondary:
    "border border-rule4 bg-sheet text-ink hover:bg-inset hover:border-ink",
  ghost:
    "border border-transparent bg-transparent text-ink2 hover:bg-inset hover:text-ink",
  critical:
    "border border-critical bg-critical text-sheet hover:opacity-90",
};

const SIZE_CLASSES: Record<PaperButtonSize, string> = {
  sm: "min-h-11 sm:min-h-9 px-3 text-xs",
  md: "min-h-11 px-4 text-sm",
};

export function PaperButton({
  variant = "primary",
  size = "md",
  loading = false,
  loadingLabel,
  disabled,
  className,
  type = "button",
  children,
  ...rest
}: PaperButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "dk-btn-press inline-flex items-center justify-center gap-2 rounded-control font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-45",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      {loading ? (loadingLabel ?? "Working…") : children}
    </button>
  );
}
