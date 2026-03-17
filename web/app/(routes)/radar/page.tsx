import { AppShell } from "../../../components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { getMeta } from "../../../services/api/meta";
import { RadarPanel } from "../../../features/radar/components/radar-panel";
import { radarOpportunitiesAction } from "../../../features/radar/services/actions";

export default async function RadarPage() {
  const meta = await getMeta({ next: { revalidate: 120 } });

  return (
    <AppShell
      title="Market Radar"
      subtitle="Arbitragem entre cidades com filtro e sorting"
      active="radar"
    >
      <div className="mb-6 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Notas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted">
            <div>
              Usa preços <span className="text-foreground">buy/sell</span> por cidade
              com <span className="text-foreground">spread</span> e <span className="text-foreground">volatilidade</span>.
            </div>
            <div>
              Inclui <span className="text-foreground">dados ausentes</span> em ~6% dos
              casos.
            </div>
          </CardContent>
        </Card>
      </div>

      <RadarPanel meta={meta} search={radarOpportunitiesAction} />
    </AppShell>
  );
}

