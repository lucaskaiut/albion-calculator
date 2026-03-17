import { getMetaSnapshot } from "../../../mocks/data/meta";
import { getMarketSnapshot } from "../../../mocks/data/market";
import type { CityId } from "../../../mocks/data/meta";
import type {
  RadarOpportunitiesRequest,
  RadarOpportunitiesResponse,
  RadarOpportunity,
} from "../types";

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function findOpportunities(
  req: RadarOpportunitiesRequest,
): RadarOpportunitiesResponse {
  const meta = getMetaSnapshot();
  const snapshot = getMarketSnapshot();

  const feePercent = clamp(req.feePercent ?? meta.fees.marketSellFeePercent, 0, 30);
  const minProfitPercent = clamp(req.minProfitPercent ?? 0, -100, 10_000);
  const maxResults = clamp(req.maxResults ?? 30, 1, 200);

  const warnings: string[] = [];

  const quotes = snapshot.quotes.filter((q) => q.itemId === req.itemId);
  if (quotes.length === 0) {
    return {
      input: { ...req, feePercent, minProfitPercent, maxResults },
      bestBuy: null,
      bestSell: null,
      opportunities: [],
      warnings: ["Item não encontrado no snapshot de mercado (mock)."],
    };
  }

  const validBuy = quotes
    .filter((q) => typeof q.sell === "number" && q.sell > 0)
    .map((q) => ({ cityId: q.cityId, price: q.sell!, updatedAt: q.updatedAt }));

  const validSell = quotes
    .filter((q) => typeof q.buy === "number" && q.buy > 0)
    .map((q) => ({ cityId: q.cityId, price: q.buy!, updatedAt: q.updatedAt }));

  const bestBuy = validBuy.sort((a, b) => a.price - b.price)[0] ?? null;
  const bestSell = validSell.sort((a, b) => b.price - a.price)[0] ?? null;

  if (!bestBuy || !bestSell) {
    warnings.push("Dados insuficientes: faltam preços em algumas cidades (mock).");
  }

  const byCity = new Map<CityId, { buy: number | null; sell: number | null; updatedAt: string }>();
  for (const q of quotes) {
    byCity.set(q.cityId, { buy: q.buy, sell: q.sell, updatedAt: q.updatedAt });
  }

  const cities = meta.cities.map((c) => c.id);
  const opps: RadarOpportunity[] = [];

  for (const buyCityId of cities) {
    const buy = byCity.get(buyCityId);
    if (!buy?.sell) continue;

    for (const sellCityId of cities) {
      if (sellCityId === buyCityId) continue;
      const sell = byCity.get(sellCityId);
      if (!sell?.buy) continue;

      const buyPrice = buy.sell;
      const sellPrice = sell.buy;

      const revenueNet = sellPrice * (1 - feePercent / 100);
      const profitValue = revenueNet - buyPrice;
      const profitPercent = (profitValue / Math.max(1, buyPrice)) * 100;

      if (profitPercent < minProfitPercent) continue;

      const flags: string[] = [];
      if (bestBuy && buyCityId === bestBuy.cityId) flags.push("best_buy");
      if (bestSell && sellCityId === bestSell.cityId) flags.push("best_sell");
      if (profitPercent >= minProfitPercent + 15) flags.push("high_profit");

      opps.push({
        buyCityId,
        sellCityId,
        buyPrice,
        sellPrice,
        profitValue: round2(profitValue),
        profitPercent: round2(profitPercent),
        updatedAtBuy: buy.updatedAt,
        updatedAtSell: sell.updatedAt,
        flags,
      });
    }
  }

  opps.sort((a, b) => b.profitPercent - a.profitPercent || b.profitValue - a.profitValue);

  return {
    input: { ...req, feePercent, minProfitPercent, maxResults },
    bestBuy: bestBuy ? { cityId: bestBuy.cityId, price: bestBuy.price } : null,
    bestSell: bestSell ? { cityId: bestSell.cityId, price: bestSell.price } : null,
    opportunities: opps.slice(0, maxResults),
    warnings,
  };
}

