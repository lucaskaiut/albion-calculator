import Link from "next/link";
import { cn } from "../../lib/utils/cn";

export function AppShell({
  title,
  subtitle,
  children,
  active,
}: {
  title: string;
  subtitle?: string;
  active: "home" | "calculator" | "radar";
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-app text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute bottom-[-260px] left-[-220px] h-[520px] w-[520px] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute top-[40%] right-[-240px] h-[560px] w-[560px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-accent/15 border border-accent/25 shadow-[0_0_24px_rgba(122,92,255,0.25)]">
              <span className="text-sm font-black tracking-wider text-accent">
                AO
              </span>
            </div>
            <div>
              <div className="text-sm font-semibold">{title}</div>
              {subtitle ? (
                <div className="text-xs text-muted">{subtitle}</div>
              ) : (
                <div className="text-xs text-muted">
                  Calculadora • Radar
                </div>
              )}
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <NavLink href="/" active={active === "home"}>
              Início
            </NavLink>
            <NavLink href="/calculator" active={active === "calculator"}>
              Calculadora
            </NavLink>
            <NavLink href="/radar" active={active === "radar"}>
              Radar
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-xl px-3 py-2 text-sm font-semibold transition border",
        active
          ? "bg-accent/15 text-foreground border-accent/25 shadow-[0_0_24px_rgba(122,92,255,0.18)]"
          : "bg-transparent text-muted border-transparent hover:text-foreground hover:bg-white/5 hover:border-white/10",
      )}
    >
      {children}
    </Link>
  );
}

