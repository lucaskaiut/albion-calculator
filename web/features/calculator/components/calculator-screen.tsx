import { AppShell } from "../../../components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { getMeta } from "../../../services/api/meta";
import { CalculatorForm } from "./calculator-form";
import { calculateRefiningAction } from "../services/actions";
import { Badge } from "@/components/ui/badge";

export async function CalculatorScreen({
  active = "calculator",
  title = "Calculadora de Refino",
  subtitle = "Server-first • Mock API • Retorno, foco e bônus de cidade",
}: {
  active?: "home" | "calculator" | "radar";
  title?: string;
  subtitle?: string;
}) {
  const meta = await getMeta({ next: { revalidate: 120 } });

  return (
    <AppShell title={title} subtitle={subtitle} active={active}>
      <div className="mb-6 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Regras (mock)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 flex flex-row gap-2 text-sm text-muted">
            <Badge>
              Base RRR:{" "}
              <span className="text-foreground">
                {Math.round(meta.crafting.refining.baseReturnRate * 100)}%
              </span>
            </Badge>
            <Badge>
              Focus:{" "}
              <span className="text-foreground">
                +{Math.round(meta.crafting.refining.focusReturnRateBonus * 100)}%
              </span>
            </Badge>
            <Badge>
              Cidade bônus:{" "}
              <span className="text-foreground">
                +{Math.round(meta.crafting.refining.cityBonusReturnRate * 100)}%
              </span>
            </Badge>
          </CardContent>
        </Card>
      </div>

      <CalculatorForm meta={meta} calculate={calculateRefiningAction} />
    </AppShell>
  );
}

