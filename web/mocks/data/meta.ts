export type CityId =
  | "bridgewatch"
  | "martlock"
  | "lymhurst"
  | "fortsterling"
  | "thetford"
  | "caerleon";

export type MaterialId = "ore" | "hide" | "fiber" | "wood" | "rock";

export type RefinedId = "metalbar" | "leather" | "cloth" | "planks" | "stoneblock";

export type MetaSnapshot = {
  version: string;
  generatedAt: string;
  tiers: number[];
  enchantments: number[];
  cities: { id: CityId; name: string; refiningBonusFor?: MaterialId }[];
  materials: { id: MaterialId; name: string; refinedId: RefinedId }[];
  items: {
    id: string;
    name: string;
    materialId: MaterialId;
    refined: boolean;
    tier: number;
    enchantment: number;
    weight: number;
  }[];
  crafting: {
    refining: {
      baseRawPerUnit: Record<MaterialId, number>;
      baseReturnRate: number;
      focusReturnRateBonus: number;
      cityBonusReturnRate: number;
      premiumPieReturnRateBonus: number;
    };
  };
  fees: {
    marketSellFeePercent: number;
    marketBuyFeePercent: number;
    refiningStationFeePerUnit: Record<MaterialId, number>;
  };
  transport: {
    mounts: { id: string; name: string; capacity: number }[];
  };
};

const nowIso = () => new Date().toISOString();

const tiers = [4, 5, 6, 7, 8];
const enchantments = [0, 1, 2, 3];

const cities: MetaSnapshot["cities"] = [
  { id: "bridgewatch", name: "Bridgewatch", refiningBonusFor: "hide" },
  { id: "martlock", name: "Martlock", refiningBonusFor: "rock" },
  { id: "lymhurst", name: "Lymhurst", refiningBonusFor: "fiber" },
  { id: "fortsterling", name: "Fort Sterling", refiningBonusFor: "ore" },
  { id: "thetford", name: "Thetford", refiningBonusFor: "wood" },
  { id: "caerleon", name: "Caerleon" },
];

const materials: MetaSnapshot["materials"] = [
  { id: "ore", name: "Minério", refinedId: "metalbar" },
  { id: "hide", name: "Pele", refinedId: "leather" },
  { id: "fiber", name: "Fibra", refinedId: "cloth" },
  { id: "wood", name: "Madeira", refinedId: "planks" },
  { id: "rock", name: "Rocha", refinedId: "stoneblock" },
];

function mkItemId(prefix: string, tier: number, ench: number) {
  return `${prefix}_T${tier}_${ench}`;
}

function itemName(base: string, tier: number, ench: number) {
  const e = ench > 0 ? `.${ench}` : "";
  return `T${tier}${e} ${base}`;
}

const itemWeights: Record<MaterialId | RefinedId, number> = {
  ore: 0.25,
  hide: 0.2,
  fiber: 0.15,
  wood: 0.3,
  rock: 0.35,
  metalbar: 0.5,
  leather: 0.45,
  cloth: 0.35,
  planks: 0.55,
  stoneblock: 0.7,
};

const refinedNames: Record<RefinedId, string> = {
  metalbar: "Barra de Metal",
  leather: "Couro",
  cloth: "Tecido",
  planks: "Tábuas",
  stoneblock: "Bloco de Pedra",
};

const rawNames: Record<MaterialId, string> = {
  ore: "Minério",
  hide: "Pele",
  fiber: "Fibra",
  wood: "Madeira",
  rock: "Rocha",
};

const items: MetaSnapshot["items"] = [];

for (const tier of tiers) {
  for (const ench of enchantments) {
    for (const m of materials) {
      const rawId = mkItemId(m.id, tier, ench);
      items.push({
        id: rawId,
        name: itemName(rawNames[m.id], tier, ench),
        materialId: m.id,
        refined: false,
        tier,
        enchantment: ench,
        weight: itemWeights[m.id],
      });

      const refinedId = mkItemId(m.refinedId, tier, ench);
      items.push({
        id: refinedId,
        name: itemName(refinedNames[m.refinedId], tier, ench),
        materialId: m.id,
        refined: true,
        tier,
        enchantment: ench,
        weight: itemWeights[m.refinedId],
      });
    }
  }
}

const snapshot: MetaSnapshot = {
  version: "v1-mock",
  generatedAt: nowIso(),
  tiers,
  enchantments,
  cities,
  materials,
  items,
  crafting: {
    refining: {
      baseRawPerUnit: {
        ore: 2,
        hide: 2,
        fiber: 3,
        wood: 2,
        rock: 4,
      },
      baseReturnRate: 0.15,
      focusReturnRateBonus: 0.22,
      cityBonusReturnRate: 0.08,
      premiumPieReturnRateBonus: 0.04,
    },
  },
  fees: {
    marketSellFeePercent: 6.5,
    marketBuyFeePercent: 0,
    refiningStationFeePerUnit: {
      ore: 85,
      hide: 80,
      fiber: 75,
      wood: 90,
      rock: 95,
    },
  },
  transport: {
    mounts: [
      { id: "ox_t2", name: "Boi (T2)", capacity: 900 },
      { id: "ox_t3", name: "Boi (T3)", capacity: 1200 },
      { id: "ox_t4", name: "Boi (T4)", capacity: 1600 },
      { id: "bear_t5", name: "Urso (T5)", capacity: 1900 },
      { id: "mammoth_t8", name: "Mamute (T8)", capacity: 4200 },
    ],
  },
};

export function getMetaSnapshot(): MetaSnapshot {
  return snapshot;
}

