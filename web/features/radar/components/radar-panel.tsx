"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import type { MetaSnapshot } from "../../../mocks/data/meta";
import type { RadarOpportunitiesRequest, RadarOpportunitiesResponse } from "../types";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Select } from "../../../components/ui/select";
import { Badge } from "../../../components/ui/badge";
import { Loader } from "../../../components/ui/loader";
import { useToast } from "../../../components/ui/toast";
import { formatPercent, formatSilver } from "../../../lib/formatters/number";
import { cn } from "../../../lib/utils/cn";

const STORAGE_KEY = "albion_radar_v1";

function defaultRequest(meta: MetaSnapshot): RadarOpportunitiesRequest {
  const firstRefined = meta.items.find((i) => i.refined) ?? meta.items[0]!;
  return {
    itemId: firstRefined.id,
    minProfitPercent: 6,
    maxResults: 25,
  };
}

export function RadarPanel({
  meta,
  search,
}: {
  meta: MetaSnapshot;
  search: (input: RadarOpportunitiesRequest) => Promise<RadarOpportunitiesResponse>;
}) {
  const { push } = useToast();
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState<RadarOpportunitiesRequest>(() => {
    const base = defaultRequest(meta);
    if (typeof window === "undefined") return base;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw) as Partial<RadarOpportunitiesRequest>;
      return { ...base, ...parsed };
    } catch {
      return base;
    }
  });
  const [result, setResult] = useState<RadarOpportunitiesResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      return;
    }
  }, [state]);

  const refinedItems = useMemo(
    () => meta.items.filter((i) => i.refined).slice(0, 120),
    [meta.items],
  );

  const itemLabel = useMemo(() => {
    const it = meta.items.find((i) => i.id === state.itemId);
    return it?.name ?? state.itemId;
  }, [meta.items, state.itemId]);

  const submit = () => {
    setError(null);
    startTransition(async () => {
      try {
        const res = await search(state);
        setResult(res);
        push({ title: "Radar atualizado", message: "Oportunidades recalculadas.", variant: "success" });
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Falha ao buscar oportunidades.";
        setError(msg);
        push({ title: "Erro no radar", message: msg, variant: "danger" });
      }
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Filtro</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="mb-2 text-xs font-semibold text-muted">Item (refinado)</div>
            <Select
              value={state.itemId}
              onChange={(e) => setState((s) => ({ ...s, itemId: e.target.value }))}
            >
              {refinedItems.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-xs font-semibold text-muted">Min % lucro</div>
              <Input
                type="number"
                min={-100}
                value={state.minProfitPercent}
                onChange={(e) =>
                  setState((s) => ({ ...s, minProfitPercent: Number(e.target.value) }))
                }
              />
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold text-muted">Máx resultados</div>
              <Input
                type="number"
                min={1}
                max={200}
                value={state.maxResults}
                onChange={(e) =>
                  setState((s) => ({ ...s, maxResults: Number(e.target.value) }))
                }
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button onClick={submit} disabled={pending}>
              {pending ? <Loader /> : null}
              Buscar
            </Button>
            <div className="text-xs text-muted">Dados com casos faltantes (mock).</div>
          </div>

          {error ? (
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <div className="lg:col-span-3 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>Oportunidades</CardTitle>
              <Badge variant="neutral">{itemLabel}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="text-sm text-muted">
                Selecione um item e clique em <span className="text-foreground">Buscar</span>.
              </div>
            ) : result.opportunities.length === 0 ? (
              <div className="text-sm text-muted">
                Nenhuma oportunidade acima de {formatPercent(result.input.minProfitPercent)}%.
              </div>
            ) : (
              <div className="grid gap-3">
                {result.opportunities.map((o, idx) => (
                  <div
                    key={`${o.buyCityId}_${o.sellCityId}_${idx}`}
                    className={cn(
                      "rounded-2xl border bg-black/20 px-4 py-3",
                      o.flags.includes("high_profit")
                        ? "border-accent/25 shadow-[0_0_30px_rgba(122,92,255,0.18)]"
                        : "border-white/10",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">
                          {cityName(meta, o.buyCityId)} → {cityName(meta, o.sellCityId)}
                        </div>
                        <div className="mt-1 text-xs text-muted">
                          Comprar: {formatSilver(o.buyPrice)} | Vender: {formatSilver(o.sellPrice)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-black text-emerald-200">
                          +{formatPercent(o.profitPercent)}%
                        </div>
                        <div className="mt-1 text-xs text-muted">
                          {formatSilver(o.profitValue)} lucro
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {o.flags.includes("best_buy") ? (
                        <Badge variant="accent">Melhor compra</Badge>
                      ) : null}
                      {o.flags.includes("best_sell") ? (
                        <Badge variant="accent">Melhor venda</Badge>
                      ) : null}
                      {o.flags.includes("high_profit") ? (
                        <Badge variant="success">Destaque</Badge>
                      ) : null}
                      <Badge variant="neutral">
                        {new Date(o.updatedAtBuy).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })} /{" "}
                        {new Date(o.updatedAtSell).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {result?.warnings?.length ? (
              <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3">
                <div className="text-sm font-semibold text-amber-200">Avisos</div>
                <ul className="mt-2 list-disc pl-5 text-xs text-amber-100/90">
                  {result.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cityName(meta: MetaSnapshot, id: string) {
  return meta.cities.find((c) => c.id === id)?.name ?? id;
}

