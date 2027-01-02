import { cn } from "./cn";
import { StatusMark, type StatusKind } from "./StatusMark";

export interface MetricItem {
  id: string;
  label: string;
  value: string | null;
  baseline?: string;
  delta?: string;
  attention?: boolean;
  status?: StatusKind;
}

export interface MetricStripProps {
  ariaLabel?: string;
  items: MetricItem[];
  className?: string;
}

export function MetricStrip({
  ariaLabel = "Key metrics",
  items,
  className,
}: MetricStripProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "rounded-card border border-rule3 bg-sheet shadow-[var(--dk-shadow-focal)]",
        className,
      )}
    >
      <dl
        className={cn(
          "grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0",
          items.length === 3 && "lg:grid-cols-3",
          items.length >= 4 && "lg:grid-cols-4",
        )}
      >
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={cn(
              "flex flex-col justify-between gap-2 px-5 py-4",
              idx > 0 && "lg:border-l lg:border-rule",
              idx % 2 === 1 && "sm:border-l sm:border-rule lg:border-l",
              idx >= 2 && "sm:border-t sm:border-rule lg:border-t-0",
            )}
          >
            <dt className="flex items-center justify-between gap-2 text-xs font-medium text-ink2">
              <span>{item.label}</span>
              {item.status ? <StatusMark status={item.status} size={18} /> : null}
            </dt>
            <dd className="m-0 space-y-1 tabular-nums">
              <div
                className={cn(
                  "text-3xl font-light leading-none tracking-[-0.04em]",
                  item.attention ? "text-accent-text" : "text-ink",
                )}
              >
                {item.value ?? "—"}
              </div>
              {item.delta || item.baseline ? (
                <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
                  {item.delta ? (
                    <span
                      className={cn(
                        "font-semibold",
                        item.attention ? "text-accent-text" : "text-ink",
                      )}
                    >
                      {item.delta}
                    </span>
                  ) : null}
                  {item.baseline ? (
                    <span className="text-ink2">{item.baseline}</span>
                  ) : null}
                </div>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
