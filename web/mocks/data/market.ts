import type { CityId } from "./meta";
import { getMetaSnapshot } from "./meta";

export type MarketQuote = {
  itemId: string;
  cityId: CityId;
  updatedAt: string;
  buy: number | null;
  sell: number | null;
};

export type MarketSnapshot = {
  generatedAt: string;
  quotes: MarketQuote[];
};

function nowIso() {
  return new Date().toISOString();
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function round(n: number) {
  return Math.round(n);
}

const cityMultipliers: Record<CityId, number> = {
  bridgewatch: 1.02,
  martlock: 0.99,
  lymhurst: 1.01,
  fortsterling: 1.0,
  thetford: 1.03,
  caerleon: 1.05,
};

function basePriceForItem(itemId: string): number {
  const meta = getMetaSnapshot();
  const item = meta.items.find((i) => i.id === itemId);
  if (!item) return 1000;

  const tierBase = 1800 * Math.pow(1.55, item.tier - 4);
  const enchMult = 1 + item.enchantment * 0.38;
  const refinedMult = item.refined ? 1.35 : 1.0;
  const materialMult =
    item.materialId === "rock"
      ? 1.15
      : item.materialId === "fiber"
        ? 0.92
        : item.materialId === "hide"
          ? 0.98
          : item.materialId === "wood"
            ? 1.05
            : 1.08;

  return tierBase * enchMult * refinedMult * materialMult;
}

function maybeMissing(rng: () => number): boolean {
  return rng() < 0.06;
}

function updatedAtFor(rng: () => number): string {
  const minsAgo = Math.floor(rng() * 75);
  const d = new Date(Date.now() - minsAgo * 60_000);
  return d.toISOString();
}

export function getMarketSnapshot(): MarketSnapshot {
  const meta = getMetaSnapshot();
  const quotes: MarketQuote[] = [];

  for (const city of meta.cities) {
    for (const item of meta.items) {
      const seed = hashString(`${city.id}:${item.id}`);
      const rng = mulberry32(seed);

      if (maybeMissing(rng)) {
        quotes.push({
          itemId: item.id,
          cityId: city.id,
          updatedAt: updatedAtFor(rng),
          buy: null,
          sell: null,
        });
        continue;
      }

      const base = basePriceForItem(item.id) * cityMultipliers[city.id];
      const spread = clamp(0.03 + rng() * 0.05, 0.03, 0.08);
      const volatility = 1 + (rng() - 0.5) * 0.14;

      const mid = base * volatility;
      const buy = round(mid * (1 - spread));
      const sell = round(mid * (1 + spread));

      quotes.push({
        itemId: item.id,
        cityId: city.id,
        updatedAt: updatedAtFor(rng),
        buy: Math.max(1, buy),
        sell: Math.max(1, sell),
      });
    }
  }

  return { generatedAt: nowIso(), quotes };
}

export function getQuote(itemId: string, cityId: CityId): MarketQuote | undefined {
  const snapshot = getMarketSnapshot();
  return snapshot.quotes.find((q) => q.itemId === itemId && q.cityId === cityId);
}

