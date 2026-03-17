"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import type { MetaSnapshot } from "../../../mocks/data/meta";
import type { CityId, MaterialId } from "../../../mocks/data/meta";
import type { RefiningCalculateResponse } from "../types";
import type { RefiningCalculateRequest } from "../types";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Select } from "../../../components/ui/select";
import { Toggle } from "../../../components/ui/toggle";
import { Badge } from "../../../components/ui/badge";
import { Loader } from "../../../components/ui/loader";
import { useToast } from "../../../components/ui/toast";
import { formatPercent, formatSilver, formatWeight } from "../../../lib/formatters/number";
import { cn } from "../../../lib/utils/cn";

const STORAGE_KEY = "albion_calc_refining_v1";

function defaultRequest(meta: MetaSnapshot): RefiningCalculateRequest {
  return {
    materialId: meta.materials[0]!.id,
    tier: meta.tiers[0]!,
    enchantment: 0,
    quantity: 100,
    buyCityId: meta.cities[0]!.id,
    refineCityId: meta.cities[3]?.id ?? meta.cities[0]!.id,
    sellCityId: meta.cities[5]?.id ?? meta.cities[0]!.id,
    useFocus: false,
    usePremiumPie: true,
    ownMaterials: false,
  };
}

export function CalculatorForm({
  meta,
  calculate,
}: {
  meta: MetaSnapshot;
  calculate: (input: RefiningCalculateRequest) => Promise<RefiningCalculateResponse>;
}) {
  const { push } = useToast();
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<RefiningCalculateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [state, setState] = useState<RefiningCalculateRequest>(() => {
    const base = defaultRequest(meta);
    if (typeof window === "undefined") return base;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw) as Partial<RefiningCalculateRequest>;
      return { ...base, ...parsed };
    } catch {
      return base;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      return;
    }
  }, [state]);

  const material = useMemo(
    () => meta.materials.find((m) => m.id === state.materialId) ?? meta.materials[0]!,
    [meta.materials, state.materialId],
  );

  const cities = meta.cities;

  const submit = () => {
    setError(null);
    startTransition(async () => {
      try {
        const res = await calculate(state);
        setResult(res);
        if (res.profit.value >= 0) {
          push({ title: "Cálculo concluído", message: "Resultado atualizado.", variant: "success" });
        } else {
          push({ title: "Cálculo concluído", message: "Resultado atualizado.", variant: "neutral" });
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Falha ao calcular.";
        setError(msg);
        push({ title: "Erro no cálculo", message: msg, variant: "danger" });
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Configuração</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-3">
              <div className="mb-2 text-xs font-semibold text-muted">Material</div>
              <Select
                value={state.materialId}
                onChange={(e) =>
                  setState((s) => ({
                    ...s,
                    materialId: e.target.value as MaterialId,
                  }))
                }
              >
                {meta.materials.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-2">
              <div className="mb-2 text-xs font-semibold text-muted">Quantidade</div>
              <Input
                type="number"
                min={1}
                value={state.quantity}
                onChange={(e) =>
                  setState((s) => ({ ...s, quantity: Number(e.target.value) }))
                }
              />
            </div>
            <div className="md:col-span-1">
              <div className="mb-2 text-xs font-semibold text-muted">Tier</div>
              <Select
                value={state.tier}
                onChange={(e) =>
                  setState((s) => ({ ...s, tier: Number(e.target.value) }))
                }
              >
                {meta.tiers.map((t) => (
                  <option key={t} value={t}>
                    T{t}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-1">
              <div className="mb-2 text-xs font-semibold text-muted">Encantamento</div>
              <Select
                value={state.enchantment}
                onChange={(e) =>
                  setState((s) => ({ ...s, enchantment: Number(e.target.value) }))
                }
              >
                {meta.enchantments.map((x) => (
                  <option key={x} value={x}>
                    {x === 0 ? "0" : `.${x}`}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-2">
              <div className="mb-2 text-xs font-semibold text-muted">
                Comprar
              </div>
              <Select
                value={state.buyCityId}
                onChange={(e) =>
                  setState((s) => ({
                    ...s,
                    buyCityId: e.target.value as CityId,
                  }))
                }
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-2">
              <div className="mb-2 text-xs font-semibold text-muted">Refinar</div>
              <Select
                value={state.refineCityId}
                onChange={(e) =>
                  setState((s) => ({
                    ...s,
                    refineCityId: e.target.value as CityId,
                  }))
                }
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-1">
              <div className="mb-2 text-xs font-semibold text-muted">Vender</div>
              <Select
                value={state.sellCityId}
                onChange={(e) =>
                  setState((s) => ({
                    ...s,
                    sellCityId: e.target.value as CityId,
                  }))
                }
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-4">
              <Toggle
                checked={state.useFocus}
                onCheckedChange={(v) => setState((s) => ({ ...s, useFocus: v }))}
                label="Usar Focus"
                description="Aumenta o retorno de materiais (simulado)."
              />
            </div>
            <div className="md:col-span-4">
              <Toggle
                checked={state.usePremiumPie}
                onCheckedChange={(v) => setState((s) => ({ ...s, usePremiumPie: v }))}
                label="Usar Pie / Premium"
                description="Bônus leve de retorno (simulado)."
              />
            </div>
            <div className="md:col-span-4">
              <Toggle
                checked={state.ownMaterials}
                onCheckedChange={(v) => setState((s) => ({ ...s, ownMaterials: v }))}
                label="Materiais próprios"
                description="Zera o custo de compra dos insumos."
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Button onClick={submit} disabled={pending}>
              {pending ? <Loader /> : null}
              Calcular
            </Button>
            <div className="text-xs text-muted">
              Resultado usa preços mockados por cidade.
            </div>
          </div>

          {error ? (
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <CardTitle>Resumo</CardTitle>
              {result ? (
                <Badge variant={result.profit.value >= 0 ? "success" : "danger"}>
                  {result.profit.value >= 0 ? "Lucro" : "Prejuízo"}
                </Badge>
              ) : (
                <Badge variant="neutral">Aguardando</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="text-sm text-muted">
                Selecione as opções e clique em <span className="text-foreground">Calcular</span>.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                <Metric
                  label="Lucro"
                  value={`${formatSilver(result.profit.value)} silver`}
                  tone={result.profit.value >= 0 ? "good" : "bad"}
                />
                <Metric
                  label="Margem"
                  value={`${formatPercent(result.profit.marginPercent)}%`}
                  tone={result.profit.marginPercent >= 0 ? "good" : "bad"}
                />
                <Metric
                  label="Retorno (RRR)"
                  value={`${formatPercent(result.costs.rawReturnRate * 100)}%`}
                  tone="neutral"
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detalhamento</CardTitle>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="text-sm text-muted">Nenhum cálculo ainda.</div>
            ) : (
              <div className="grid gap-3">
                <Row
                  label="Item bruto"
                  value={result.meta.rawItemId}
                  mono
                />
                <Row
                  label="Item refinado"
                  value={result.meta.refinedItemId}
                  mono
                />
                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <Panel
                    title="Custos"
                    rows={[
                      ["Insumos (net)", `${formatSilver(result.costs.rawCost)} silver`],
                      ["Taxa estação", `${formatSilver(result.costs.stationFeeTotal)} silver`],
                      ["Total", `${formatSilver(result.costs.totalCost)} silver`],
                    ]}
                  />
                  <Panel
                    title="Receita"
                    rows={[
                      ["Bruta", `${formatSilver(result.costs.revenueGross)} silver`],
                      [`Fee (${formatPercent(result.costs.sellFeePercent)}%)`, `${formatSilver(result.costs.revenueGross - result.costs.revenueNet)} silver`],
                      ["Líquida", `${formatSilver(result.costs.revenueNet)} silver`],
                    ]}
                  />
                </div>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <Panel
                    title="Materiais"
                    rows={[
                      ["Necessário (gross)", `${result.costs.rawRequiredGross}`],
                      [`Retorno`, `${formatPercent(result.costs.rawReturnRate * 100)}%`],
                      ["Consumido (net)", `${result.costs.rawConsumedNet}`],
                    ]}
                  />
                  <Panel
                    title="Peso & Transporte"
                    rows={[
                      ["Peso bruto (net)", `${formatWeight(result.weight.rawWeight)}`],
                      ["Peso refinado", `${formatWeight(result.weight.refinedWeight)}`],
                      [
                        "Mount",
                        result.weight.recommendedMount
                          ? `${result.weight.recommendedMount.name} (${formatWeight(result.weight.recommendedMount.capacity)})`
                          : "—",
                      ],
                    ]}
                  />
                </div>

                {result.warnings.length ? (
                  <div className="mt-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3">
                    <div className="text-sm font-semibold text-amber-200">
                      Avisos
                    </div>
                    <ul className="mt-2 list-disc pl-5 text-xs text-amber-100/90">
                      {result.warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="pt-2 text-xs text-muted">
                  Material: <span className="text-foreground">{material.name}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "good" | "bad" | "neutral";
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
      <div className="text-xs font-semibold text-muted">{label}</div>
      <div
        className={cn(
          "mt-1 text-lg font-black tracking-tight",
          tone === "good" && "text-emerald-200",
          tone === "bad" && "text-rose-200",
        )}
      >
        {value}
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-surface/60 px-4 py-3">
      <div className="text-xs font-semibold text-muted">{label}</div>
      <div className={cn("text-xs text-foreground/90", mono && "font-mono")}>
        {value}
      </div>
    </div>
  );
}

function Panel({
  title,
  rows,
}: {
  title: string;
  rows: Array<[string, string]>;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
      <div className="text-xs font-semibold text-muted">{title}</div>
      <div className="mt-2 grid gap-2">
        {rows.map((r) => (
          <div key={r[0]} className="flex items-center justify-between gap-3">
            <div className="text-xs text-muted">{r[0]}</div>
            <div className="text-xs font-semibold text-foreground/90">{r[1]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

