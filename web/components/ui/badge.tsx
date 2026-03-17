import { cn } from "../../lib/utils/cn";

type BadgeVariant = "neutral" | "success" | "warning" | "danger" | "accent";

export function Badge({
  variant = "neutral",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  const variants: Record<BadgeVariant, string> = {
    neutral: "bg-white/8 text-foreground border-white/10",
    success: "bg-emerald-500/15 text-emerald-200 border-emerald-500/25",
    warning: "bg-amber-500/15 text-amber-200 border-amber-500/25",
    danger: "bg-rose-500/15 text-rose-200 border-rose-500/25",
    accent: "bg-accent/15 text-accent border-accent/25",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

