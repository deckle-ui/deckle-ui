import { cn } from "./cn";

export type StatusKind =
  | "pass"
  | "uncertain"
  | "fail"
  | "missing"
  | "critical"
  | "timeout"
  | "skipped";

export interface StatusMeta {
  code: string;
  label: string;
  description: string;
  isFailure: boolean;
}

export const STATUS_META: Record<StatusKind, StatusMeta> = {
  pass: {
    code: "",
    label: "Pass",
    description: "Observed state matches expected baseline.",
    isFailure: false,
  },
  uncertain: {
    code: "U",
    label: "Uncertain",
    description: "System reported an explicit unresolved or pending state.",
    isFailure: false,
  },
  fail: {
    code: "W",
    label: "Wrong",
    description: "Observed value diverged from expected truth.",
    isFailure: true,
  },
  missing: {
    code: "L",
    label: "Lost",
    description: "Expected record or event was dropped.",
    isFailure: true,
  },
  critical: {
    code: "D",
    label: "Duplicate",
    description: "Critical duplicate or irreversible side effect detected.",
    isFailure: true,
  },
  timeout: {
    code: "X",
    label: "No answer",
    description: "Target failed to respond before the deadline.",
    isFailure: true,
  },
  skipped: {
    code: "N",
    label: "Not run",
    description: "Case was skipped or not executed in this run.",
    isFailure: false,
  },
};

export interface StatusMarkProps {
  status: StatusKind;
  size?: number;
  className?: string;
  decorative?: boolean;
}

export function StatusMark({
  status,
  size = 24,
  className,
  decorative = true,
}: StatusMarkProps) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn("dk-mark", `dk-mark-${status}`, className)}
      style={{ ["--dk-mark-size" as string]: `${size}px` }}
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${meta.label}: ${meta.description}`}
      title={decorative ? undefined : `${meta.label}: ${meta.description}`}
    >
      {meta.code ? <span>{meta.code}</span> : null}
    </span>
  );
}
