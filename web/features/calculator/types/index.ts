import type { CityId, MaterialId } from "../../../mocks/data/meta";

export type RefiningCalculateRequest = {
  materialId: MaterialId;
  tier: number;
  enchantment: number;
  quantity: number;
  buyCityId: CityId;
  refineCityId: CityId;
  sellCityId: CityId;
  useFocus: boolean;
  usePremiumPie: boolean;
  ownMaterials: boolean;
  override?: {
    rawUnitPrice?: number;
    refinedUnitPrice?: number;
    stationFeePerUnit?: number;
    sellFeePercent?: number;
  };
};

export type RefiningCostBreakdown = {
  rawRequiredGross: number;
  rawReturnRate: number;
  rawConsumedNet: number;
  rawUnitPrice: number;
  rawCost: number;
  stationFeePerUnit: number;
  stationFeeTotal: number;
  sellFeePercent: number;
  refinedUnitPrice: number;
  revenueGross: number;
  revenueNet: number;
  totalCost: number;
};

export type WeightBreakdown = {
  rawWeight: number;
  refinedWeight: number;
  toTransportWeight: number;
  recommendedMount: { id: string; name: string; capacity: number } | null;
};

export type RefiningCalculateResponse = {
  input: RefiningCalculateRequest;
  meta: {
    rawItemId: string;
    refinedItemId: string;
    buyCityBonus: boolean;
    refineCityBonus: boolean;
  };
  costs: RefiningCostBreakdown;
  profit: {
    value: number;
    marginPercent: number;
  };
  weight: WeightBreakdown;
  warnings: string[];
};

