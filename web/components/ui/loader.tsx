import { cn } from "../../lib/utils/cn";

export function Loader({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-5 w-5 animate-spin rounded-full border-2 border-white/15 border-t-accent",
        className,
      )}
      aria-label="Carregando"
      role="status"
    />
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-white/10",
        className,
      )}
    />
  );
}

