import { AppShell } from "../../../components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Skeleton } from "../../../components/ui/loader";

export default function Loading() {
  return (
    <AppShell
      title="Calculadora de Refino"
      subtitle="Carregando metadados..."
      active="calculator"
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Configuração</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 md:grid-cols-12">
              <Skeleton className="h-11 w-full md:col-span-3" />
              <Skeleton className="h-11 w-full md:col-span-2" />
              <Skeleton className="h-11 w-full md:col-span-1" />
              <Skeleton className="h-11 w-full md:col-span-1" />
              <Skeleton className="h-11 w-full md:col-span-2" />
              <Skeleton className="h-11 w-full md:col-span-2" />
              <Skeleton className="h-11 w-full md:col-span-1" />
            </div>
            <div className="grid gap-3 md:grid-cols-12">
              <Skeleton className="h-20 w-full md:col-span-4" />
              <Skeleton className="h-20 w-full md:col-span-4" />
              <Skeleton className="h-20 w-full md:col-span-4" />
            </div>
            <Skeleton className="h-11 w-40" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resumo</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Detalhamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-40 w-full" />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

