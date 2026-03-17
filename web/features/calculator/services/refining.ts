import { getMetaSnapshot } from "../../../mocks/data/meta";
import { getQuote } from "../../../mocks/data/market";
import type { CityId } from "../../../mocks/data/meta";
import type {
  RefiningCalculateRequest,
  RefiningCalculateResponse,
} from "../types";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

function pickMount(capacityNeeded: number) {
  const meta = getMetaSnapshot();
  const sorted = [...meta.transport.mounts].sort((a, b) => a.capacity - b.capacity);
  return sorted.find((m) => m.capacity >= capacityNeeded) ?? null;
}

function itemIdFor(materialId: string, refined: boolean, tier: number, ench: number) {
  const meta = getMetaSnapshot();
  const m = meta.materials.find((x) => x.id === materialId);
  if (!m) throw new Error("Material inválido.");
  const prefix = refined ? m.refinedId : m.id;
  return `${prefix}_T${tier}_${ench}`;
}

function hasRefiningBonus(cityId: CityId, materialId: string) {
  const meta = getMetaSnapshot();
  const c = meta.cities.find((x) => x.id === cityId);
  return Boolean(c?.refiningBonusFor && c.refiningBonusFor === materialId);
}

export function calculateRefining(
  req: RefiningCalculateRequest,
): RefiningCalculateResponse {
  const meta = getMetaSnapshot();

  const quantity = Math.max(1, Math.floor(req.quantity));
  const tier = req.tier;
  const enchantment = req.enchantment;

  const rawItemId = itemIdFor(req.materialId, false, tier, enchantment);
  const refinedItemId = itemIdFor(req.materialId, true, tier, enchantment);

  const baseRawPerUnit = meta.crafting.refining.baseRawPerUnit[req.materialId];
  const rawRequiredGross = quantity * baseRawPerUnit;

  const bonusCity = hasRefiningBonus(req.refineCityId, req.materialId);
  const returnRate =
    meta.crafting.refining.baseReturnRate +
    (req.useFocus ? meta.crafting.refining.focusReturnRateBonus : 0) +
    (req.usePremiumPie ? meta.crafting.refining.premiumPieReturnRateBonus : 0) +
    (bonusCity ? meta.crafting.refining.cityBonusReturnRate : 0);

  const rawReturnRate = clamp(returnRate, 0, 0.6);
  const rawConsumedNet = Math.ceil(rawRequiredGross * (1 - rawReturnRate));

  const warnings: string[] = [];

  const rawQuote = getQuote(rawItemId, req.buyCityId);
  const refinedQuote = getQuote(refinedItemId, req.sellCityId);

  if (!rawQuote?.sell) warnings.push("Preço de compra ausente em uma cidade (mock).");
  if (!refinedQuote?.buy) warnings.push("Preço de venda ausente em uma cidade (mock).");

  const rawUnitPrice =
    req.override?.rawUnitPrice ??
    rawQuote?.sell ??
    Math.round(1200 * Math.pow(1.55, tier - 4));

  const refinedUnitPrice =
    req.override?.refinedUnitPrice ??
    refinedQuote?.buy ??
    Math.round(1900 * Math.pow(1.55, tier - 4));

  const stationFeePerUnit =
    req.override?.stationFeePerUnit ??
    meta.fees.refiningStationFeePerUnit[req.materialId];

  const sellFeePercent =
    req.override?.sellFeePercent ?? meta.fees.marketSellFeePercent;

  const rawCost = req.ownMaterials ? 0 : rawConsumedNet * rawUnitPrice;
  const stationFeeTotal = quantity * stationFeePerUnit;

  const revenueGross = quantity * refinedUnitPrice;
  const revenueNet = revenueGross * (1 - sellFeePercent / 100);

  const totalCost = rawCost + stationFeeTotal;
  const profitValue = revenueNet - totalCost;
  const marginPercent =
    totalCost <= 0 ? 0 : (profitValue / Math.max(1, totalCost)) * 100;

  const rawWeightUnit =
    meta.items.find((i) => i.id === rawItemId)?.weight ?? 0.25;
  const refinedWeightUnit =
    meta.items.find((i) => i.id === refinedItemId)?.weight ?? 0.5;

  const rawWeight = rawConsumedNet * rawWeightUnit;
  const refinedWeight = quantity * refinedWeightUnit;
  const toTransportWeight = refinedWeight;
  const recommendedMount = pickMount(toTransportWeight);

  if (!recommendedMount) {
    warnings.push("Peso acima da capacidade dos mounts do mock.");
  }

  return {
    input: { ...req, quantity },
    meta: {
      rawItemId,
      refinedItemId,
      buyCityBonus: hasRefiningBonus(req.buyCityId, req.materialId),
      refineCityBonus: bonusCity,
    },
    costs: {
      rawRequiredGross,
      rawReturnRate: round2(rawReturnRate),
      rawConsumedNet,
      rawUnitPrice,
      rawCost,
      stationFeePerUnit,
      stationFeeTotal,
      sellFeePercent,
      refinedUnitPrice,
      revenueGross,
      revenueNet: round2(revenueNet),
      totalCost,
    },
    profit: {
      value: round2(profitValue),
      marginPercent: round2(marginPercent),
    },
    weight: {
      rawWeight: round2(rawWeight),
      refinedWeight: round2(refinedWeight),
      toTransportWeight: round2(toTransportWeight),
      recommendedMount,
    },
    warnings,
  };
}

