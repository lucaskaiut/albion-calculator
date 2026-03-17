"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { cn } from "../../lib/utils/cn";

type Toast = {
  id: string;
  title: string;
  message?: string;
  variant?: "neutral" | "success" | "danger";
};

type ToastContextValue = {
  push: (t: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

function makeId() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = makeId();
    setToasts((prev) => [...prev, { ...t, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3200);
  }, []);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex w-[360px] max-w-[calc(100vw-2rem)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "rounded-2xl border bg-surface/90 backdrop-blur px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.5)]",
              t.variant === "success" && "border-emerald-500/25",
              t.variant === "danger" && "border-rose-500/25",
              (!t.variant || t.variant === "neutral") && "border-white/10",
            )}
          >
            <div className="text-sm font-semibold">{t.title}</div>
            {t.message ? (
              <div className="mt-1 text-xs text-muted">{t.message}</div>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast deve ser usado dentro de ToastProvider.");
  return ctx;
}

