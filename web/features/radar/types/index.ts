import type { CityId } from "../../../mocks/data/meta";

export type RadarOpportunitiesRequest = {
  itemId: string;
  minProfitPercent: number;
  maxResults: number;
  feePercent?: number;
};

export type RadarOpportunity = {
  buyCityId: CityId;
  sellCityId: CityId;
  buyPrice: number;
  sellPrice: number;
  profitValue: number;
  profitPercent: number;
  updatedAtBuy: string;
  updatedAtSell: string;
  flags: string[];
};

export type RadarOpportunitiesResponse = {
  input: RadarOpportunitiesRequest;
  bestBuy: { cityId: CityId; price: number } | null;
  bestSell: { cityId: CityId; price: number } | null;
  opportunities: RadarOpportunity[];
  warnings: string[];
};

