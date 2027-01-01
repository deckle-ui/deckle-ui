import { cn } from "./cn";

export interface PaperSkeletonProps {
  className?: string;
}

export function PaperSkeleton({ className }: PaperSkeletonProps) {
  return <div className={cn("dk-skeleton", className)} aria-hidden="true" />;
}

export function WorkbenchSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("space-y-4 p-4", className)}
      aria-busy="true"
      aria-label="Loading workspace…"
    >
      <PaperSkeleton className="h-12 w-full" />
      <div className="grid gap-4 lg:grid-cols-[312px_minmax(0,1fr)]">
        <div className="space-y-3 rounded-card border border-rule bg-sheet p-4">
          <PaperSkeleton className="h-5 w-32" />
          <PaperSkeleton className="h-9 w-full" />
          <PaperSkeleton className="h-9 w-full" />
          <PaperSkeleton className="h-9 w-full" />
        </div>
        <div className="space-y-4">
          <PaperSkeleton className="h-36 w-full rounded-card" />
          <PaperSkeleton className="h-56 w-full rounded-card" />
        </div>
      </div>
    </div>
  );
}
