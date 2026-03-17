import { cn } from "../../lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export function Button({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition outline-none disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-accent/60";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_24px_rgba(122,92,255,0.25)]",
    secondary:
      "bg-surface text-foreground hover:bg-surface/70 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
    ghost: "bg-transparent text-foreground hover:bg-surface/60",
    danger:
      "bg-red-500/15 text-red-200 hover:bg-red-500/25 shadow-[0_0_0_1px_rgba(255,0,90,0.25)]",
  };

  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  );
}

