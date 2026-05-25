import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-gradient-to-r from-muted via-muted/50 to-muted",
        "animate-shimmer bg-[length:200%_100%]",
        className,
      )}
    />
  );
}

export function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-4 space-y-3",
        className,
      )}
    >
      {/* Image area */}
      <Skeleton className="h-40 w-full rounded-xl" />
      {/* Title */}
      <Skeleton className="h-5 w-3/4" />
      {/* Subtitle */}
      <Skeleton className="h-4 w-full" />
      {/* Third line, shorter */}
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}

export function SkeletonText({
  className,
  width,
}: SkeletonProps & { width?: string }) {
  return (
    <div
      className={cn(
        "rounded-md bg-gradient-to-r from-muted via-muted/50 to-muted",
        "animate-shimmer bg-[length:200%_100%] h-4 inline-block",
        className,
      )}
      style={{ width: width ?? "120px" }}
    />
  );
}
