"use client";

import { AppShell } from "../../../components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <AppShell title="Calculadora de Refino" active="calculator">
      <Card>
        <CardHeader>
          <CardTitle>Erro</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm text-muted">
            Ocorreu um erro ao carregar a página.
          </div>
          <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 font-mono text-xs text-foreground/80">
            {error.message}
          </div>
          <Button onClick={reset}>Tentar novamente</Button>
        </CardContent>
      </Card>
    </AppShell>
  );
}

