import { cn } from "../../lib/utils/cn";

export function Toggle({
  checked,
  onCheckedChange,
  label,
  description,
  disabled,
}: {
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-left transition hover:bg-surface/70 disabled:opacity-50",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-foreground">{label}</div>
          {description ? (
            <div className="mt-1 text-xs text-muted">{description}</div>
          ) : null}
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition",
            checked
              ? "bg-accent/25 border-accent/30"
              : "bg-black/20 border-white/10",
          )}
        >
          <span
            className={cn(
              "h-5 w-5 rounded-full transition shadow-[0_6px_18px_rgba(0,0,0,0.35)]",
              checked ? "translate-x-5 bg-accent" : "translate-x-1 bg-white/70",
            )}
          />
        </span>
      </div>
    </button>
  );
}

