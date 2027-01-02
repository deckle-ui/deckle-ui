import { useRef, type KeyboardEvent } from "react";
import { cn } from "./cn";

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  badge?: string;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  label: string;
  options: Array<SegmentedOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  label,
  options,
  value,
  onValueChange,
  fullWidth = false,
  className,
}: SegmentedControlProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const enabled = options
      .map((opt, i) => ({ opt, i }))
      .filter(({ opt }) => !opt.disabled);
    if (enabled.length === 0) return;

    const currentPos = enabled.findIndex((x) => x.i === idx);
    let nextPos = currentPos;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextPos = (currentPos + 1) % enabled.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextPos = (currentPos - 1 + enabled.length) % enabled.length;
    } else if (e.key === "Home") {
      nextPos = 0;
    } else if (e.key === "End") {
      nextPos = enabled.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const target = enabled[nextPos];
    onValueChange(target.opt.value);
    refs.current[target.i]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "gap-1 rounded-card border border-rule3 bg-inset p-1",
        fullWidth ? "grid w-full" : "inline-flex flex-wrap items-center",
        className,
      )}
      style={
        fullWidth
          ? { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }
          : undefined
      }
    >
      {options.map((opt, idx) => {
        const checked = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            disabled={opt.disabled}
            onClick={() => onValueChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "inline-flex min-h-11 sm:min-h-9 items-center justify-center gap-1.5 rounded-inner px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45",
              checked
                ? "bg-ink text-paper"
                : "bg-transparent text-ink2 hover:bg-sheet hover:text-ink",
            )}
          >
            <span>{opt.label}</span>
            {opt.badge ? (
              <span
                className={cn(
                  "rounded-inner px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                  checked ? "bg-paper/15 text-paper" : "bg-wash text-ink",
                )}
              >
                {opt.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
