module.exports = [
"[project]/mocks/data/meta.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMetaSnapshot",
    ()=>getMetaSnapshot
]);
const nowIso = ()=>new Date().toISOString();
const tiers = [
    4,
    5,
    6,
    7,
    8
];
const enchantments = [
    0,
    1,
    2,
    3
];
const cities = [
    {
        id: "bridgewatch",
        name: "Bridgewatch",
        refiningBonusFor: "hide"
    },
    {
        id: "martlock",
        name: "Martlock",
        refiningBonusFor: "rock"
    },
    {
        id: "lymhurst",
        name: "Lymhurst",
        refiningBonusFor: "fiber"
    },
    {
        id: "fortsterling",
        name: "Fort Sterling",
        refiningBonusFor: "ore"
    },
    {
        id: "thetford",
        name: "Thetford",
        refiningBonusFor: "wood"
    },
    {
        id: "caerleon",
        name: "Caerleon"
    }
];
const materials = [
    {
        id: "ore",
        name: "Minério",
        refinedId: "metalbar"
    },
    {
        id: "hide",
        name: "Pele",
        refinedId: "leather"
    },
    {
        id: "fiber",
        name: "Fibra",
        refinedId: "cloth"
    },
    {
        id: "wood",
        name: "Madeira",
        refinedId: "planks"
    },
    {
        id: "rock",
        name: "Rocha",
        refinedId: "stoneblock"
    }
];
function mkItemId(prefix, tier, ench) {
    return `${prefix}_T${tier}_${ench}`;
}
function itemName(base, tier, ench) {
    const e = ench > 0 ? `.${ench}` : "";
    return `T${tier}${e} ${base}`;
}
const itemWeights = {
    ore: 0.25,
    hide: 0.2,
    fiber: 0.15,
    wood: 0.3,
    rock: 0.35,
    metalbar: 0.5,
    leather: 0.45,
    cloth: 0.35,
    planks: 0.55,
    stoneblock: 0.7
};
const refinedNames = {
    metalbar: "Barra de Metal",
    leather: "Couro",
    cloth: "Tecido",
    planks: "Tábuas",
    stoneblock: "Bloco de Pedra"
};
const rawNames = {
    ore: "Minério",
    hide: "Pele",
    fiber: "Fibra",
    wood: "Madeira",
    rock: "Rocha"
};
const items = [];
for (const tier of tiers){
    for (const ench of enchantments){
        for (const m of materials){
            const rawId = mkItemId(m.id, tier, ench);
            items.push({
                id: rawId,
                name: itemName(rawNames[m.id], tier, ench),
                materialId: m.id,
                refined: false,
                tier,
                enchantment: ench,
                weight: itemWeights[m.id]
            });
            const refinedId = mkItemId(m.refinedId, tier, ench);
            items.push({
                id: refinedId,
                name: itemName(refinedNames[m.refinedId], tier, ench),
                materialId: m.id,
                refined: true,
                tier,
                enchantment: ench,
                weight: itemWeights[m.refinedId]
            });
        }
    }
}
const snapshot = {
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
                rock: 4
            },
            baseReturnRate: 0.15,
            focusReturnRateBonus: 0.22,
            cityBonusReturnRate: 0.08,
            premiumPieReturnRateBonus: 0.04
        }
    },
    fees: {
        marketSellFeePercent: 6.5,
        marketBuyFeePercent: 0,
        refiningStationFeePerUnit: {
            ore: 85,
            hide: 80,
            fiber: 75,
            wood: 90,
            rock: 95
        }
    },
    transport: {
        mounts: [
            {
                id: "ox_t2",
                name: "Boi (T2)",
                capacity: 900
            },
            {
                id: "ox_t3",
                name: "Boi (T3)",
                capacity: 1200
            },
            {
                id: "ox_t4",
                name: "Boi (T4)",
                capacity: 1600
            },
            {
                id: "bear_t5",
                name: "Urso (T5)",
                capacity: 1900
            },
            {
                id: "mammoth_t8",
                name: "Mamute (T8)",
                capacity: 4200
            }
        ]
    }
};
function getMetaSnapshot() {
    return snapshot;
}
}),
"[project]/mocks/handlers/v1/meta.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handleMeta",
    ()=>handleMeta
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/interceptors/mock.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/data/meta.ts [app-rsc] (ecmascript)");
;
;
async function handleMeta() {
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["json"])(data, 200, {
        "x-mock-timestamp": new Date().toISOString()
    });
}
}),
"[project]/mocks/utils/body.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "parseJsonBody",
    ()=>parseJsonBody
]);
async function parseJsonBody(init) {
    const raw = init.body;
    if (!raw) {
        throw new Error("Body ausente.");
    }
    if (typeof raw === "string") {
        return JSON.parse(raw);
    }
    if (raw instanceof Uint8Array) {
        const text = new TextDecoder().decode(raw);
        return JSON.parse(text);
    }
    if (raw instanceof ArrayBuffer) {
        const text = new TextDecoder().decode(new Uint8Array(raw));
        return JSON.parse(text);
    }
    if (raw instanceof Blob) {
        const text = await raw.text();
        return JSON.parse(text);
    }
    throw new Error("Tipo de body não suportado no mock.");
}
}),
"[project]/mocks/data/market.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMarketSnapshot",
    ()=>getMarketSnapshot,
    "getQuote",
    ()=>getQuote
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/data/meta.ts [app-rsc] (ecmascript)");
;
function nowIso() {
    return new Date().toISOString();
}
function hashString(input) {
    let h = 2166136261;
    for(let i = 0; i < input.length; i++){
        h ^= input.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}
function mulberry32(seed) {
    return function() {
        let t = seed += 0x6d2b79f5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
}
function round(n) {
    return Math.round(n);
}
const cityMultipliers = {
    bridgewatch: 1.02,
    martlock: 0.99,
    lymhurst: 1.01,
    fortsterling: 1.0,
    thetford: 1.03,
    caerleon: 1.05
};
function basePriceForItem(itemId) {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const item = meta.items.find((i)=>i.id === itemId);
    if (!item) return 1000;
    const tierBase = 1800 * Math.pow(1.55, item.tier - 4);
    const enchMult = 1 + item.enchantment * 0.38;
    const refinedMult = item.refined ? 1.35 : 1.0;
    const materialMult = item.materialId === "rock" ? 1.15 : item.materialId === "fiber" ? 0.92 : item.materialId === "hide" ? 0.98 : item.materialId === "wood" ? 1.05 : 1.08;
    return tierBase * enchMult * refinedMult * materialMult;
}
function maybeMissing(rng) {
    return rng() < 0.06;
}
function updatedAtFor(rng) {
    const minsAgo = Math.floor(rng() * 75);
    const d = new Date(Date.now() - minsAgo * 60_000);
    return d.toISOString();
}
function getMarketSnapshot() {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const quotes = [];
    for (const city of meta.cities){
        for (const item of meta.items){
            const seed = hashString(`${city.id}:${item.id}`);
            const rng = mulberry32(seed);
            if (maybeMissing(rng)) {
                quotes.push({
                    itemId: item.id,
                    cityId: city.id,
                    updatedAt: updatedAtFor(rng),
                    buy: null,
                    sell: null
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
                sell: Math.max(1, sell)
            });
        }
    }
    return {
        generatedAt: nowIso(),
        quotes
    };
}
function getQuote(itemId, cityId) {
    const snapshot = getMarketSnapshot();
    return snapshot.quotes.find((q)=>q.itemId === itemId && q.cityId === cityId);
}
}),
"[project]/features/calculator/services/refining.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateRefining",
    ()=>calculateRefining
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/data/meta.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$market$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/data/market.ts [app-rsc] (ecmascript)");
;
;
function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
}
function round2(n) {
    return Math.round(n * 100) / 100;
}
function pickMount(capacityNeeded) {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const sorted = [
        ...meta.transport.mounts
    ].sort((a, b)=>a.capacity - b.capacity);
    return sorted.find((m)=>m.capacity >= capacityNeeded) ?? null;
}
function itemIdFor(materialId, refined, tier, ench) {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const m = meta.materials.find((x)=>x.id === materialId);
    if (!m) throw new Error("Material inválido.");
    const prefix = refined ? m.refinedId : m.id;
    return `${prefix}_T${tier}_${ench}`;
}
function hasRefiningBonus(cityId, materialId) {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const c = meta.cities.find((x)=>x.id === cityId);
    return Boolean(c?.refiningBonusFor && c.refiningBonusFor === materialId);
}
function calculateRefining(req) {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const quantity = Math.max(1, Math.floor(req.quantity));
    const tier = req.tier;
    const enchantment = req.enchantment;
    const rawItemId = itemIdFor(req.materialId, false, tier, enchantment);
    const refinedItemId = itemIdFor(req.materialId, true, tier, enchantment);
    const baseRawPerUnit = meta.crafting.refining.baseRawPerUnit[req.materialId];
    const rawRequiredGross = quantity * baseRawPerUnit;
    const bonusCity = hasRefiningBonus(req.refineCityId, req.materialId);
    const returnRate = meta.crafting.refining.baseReturnRate + (req.useFocus ? meta.crafting.refining.focusReturnRateBonus : 0) + (req.usePremiumPie ? meta.crafting.refining.premiumPieReturnRateBonus : 0) + (bonusCity ? meta.crafting.refining.cityBonusReturnRate : 0);
    const rawReturnRate = clamp(returnRate, 0, 0.6);
    const rawConsumedNet = Math.ceil(rawRequiredGross * (1 - rawReturnRate));
    const warnings = [];
    const rawQuote = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$market$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuote"])(rawItemId, req.buyCityId);
    const refinedQuote = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$market$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuote"])(refinedItemId, req.sellCityId);
    if (!rawQuote?.sell) warnings.push("Preço de compra ausente em uma cidade (mock).");
    if (!refinedQuote?.buy) warnings.push("Preço de venda ausente em uma cidade (mock).");
    const rawUnitPrice = req.override?.rawUnitPrice ?? rawQuote?.sell ?? Math.round(1200 * Math.pow(1.55, tier - 4));
    const refinedUnitPrice = req.override?.refinedUnitPrice ?? refinedQuote?.buy ?? Math.round(1900 * Math.pow(1.55, tier - 4));
    const stationFeePerUnit = req.override?.stationFeePerUnit ?? meta.fees.refiningStationFeePerUnit[req.materialId];
    const sellFeePercent = req.override?.sellFeePercent ?? meta.fees.marketSellFeePercent;
    const rawCost = req.ownMaterials ? 0 : rawConsumedNet * rawUnitPrice;
    const stationFeeTotal = quantity * stationFeePerUnit;
    const revenueGross = quantity * refinedUnitPrice;
    const revenueNet = revenueGross * (1 - sellFeePercent / 100);
    const totalCost = rawCost + stationFeeTotal;
    const profitValue = revenueNet - totalCost;
    const marginPercent = totalCost <= 0 ? 0 : profitValue / Math.max(1, totalCost) * 100;
    const rawWeightUnit = meta.items.find((i)=>i.id === rawItemId)?.weight ?? 0.25;
    const refinedWeightUnit = meta.items.find((i)=>i.id === refinedItemId)?.weight ?? 0.5;
    const rawWeight = rawConsumedNet * rawWeightUnit;
    const refinedWeight = quantity * refinedWeightUnit;
    const toTransportWeight = refinedWeight;
    const recommendedMount = pickMount(toTransportWeight);
    if (!recommendedMount) {
        warnings.push("Peso acima da capacidade dos mounts do mock.");
    }
    return {
        input: {
            ...req,
            quantity
        },
        meta: {
            rawItemId,
            refinedItemId,
            buyCityBonus: hasRefiningBonus(req.buyCityId, req.materialId),
            refineCityBonus: bonusCity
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
            totalCost
        },
        profit: {
            value: round2(profitValue),
            marginPercent: round2(marginPercent)
        },
        weight: {
            rawWeight: round2(rawWeight),
            refinedWeight: round2(refinedWeight),
            toTransportWeight: round2(toTransportWeight),
            recommendedMount
        },
        warnings
    };
}
}),
"[project]/mocks/handlers/v1/refining.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handleRefiningCalculate",
    ()=>handleRefiningCalculate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/interceptors/mock.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$utils$2f$body$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/utils/body.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$calculator$2f$services$2f$refining$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/calculator/services/refining.ts [app-rsc] (ecmascript)");
;
;
;
async function handleRefiningCalculate(ctx) {
    const body = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$utils$2f$body$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseJsonBody"])(ctx.init);
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$calculator$2f$services$2f$refining$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateRefining"])(body);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["json"])(result);
}
}),
"[project]/features/radar/services/radar.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "findOpportunities",
    ()=>findOpportunities
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/data/meta.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$market$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/data/market.ts [app-rsc] (ecmascript)");
;
;
function round2(n) {
    return Math.round(n * 100) / 100;
}
function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
}
function findOpportunities(req) {
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetaSnapshot"])();
    const snapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$data$2f$market$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMarketSnapshot"])();
    const feePercent = clamp(req.feePercent ?? meta.fees.marketSellFeePercent, 0, 30);
    const minProfitPercent = clamp(req.minProfitPercent ?? 0, -100, 10_000);
    const maxResults = clamp(req.maxResults ?? 30, 1, 200);
    const warnings = [];
    const quotes = snapshot.quotes.filter((q)=>q.itemId === req.itemId);
    if (quotes.length === 0) {
        return {
            input: {
                ...req,
                feePercent,
                minProfitPercent,
                maxResults
            },
            bestBuy: null,
            bestSell: null,
            opportunities: [],
            warnings: [
                "Item não encontrado no snapshot de mercado (mock)."
            ]
        };
    }
    const validBuy = quotes.filter((q)=>typeof q.sell === "number" && q.sell > 0).map((q)=>({
            cityId: q.cityId,
            price: q.sell,
            updatedAt: q.updatedAt
        }));
    const validSell = quotes.filter((q)=>typeof q.buy === "number" && q.buy > 0).map((q)=>({
            cityId: q.cityId,
            price: q.buy,
            updatedAt: q.updatedAt
        }));
    const bestBuy = validBuy.sort((a, b)=>a.price - b.price)[0] ?? null;
    const bestSell = validSell.sort((a, b)=>b.price - a.price)[0] ?? null;
    if (!bestBuy || !bestSell) {
        warnings.push("Dados insuficientes: faltam preços em algumas cidades (mock).");
    }
    const byCity = new Map();
    for (const q of quotes){
        byCity.set(q.cityId, {
            buy: q.buy,
            sell: q.sell,
            updatedAt: q.updatedAt
        });
    }
    const cities = meta.cities.map((c)=>c.id);
    const opps = [];
    for (const buyCityId of cities){
        const buy = byCity.get(buyCityId);
        if (!buy?.sell) continue;
        for (const sellCityId of cities){
            if (sellCityId === buyCityId) continue;
            const sell = byCity.get(sellCityId);
            if (!sell?.buy) continue;
            const buyPrice = buy.sell;
            const sellPrice = sell.buy;
            const revenueNet = sellPrice * (1 - feePercent / 100);
            const profitValue = revenueNet - buyPrice;
            const profitPercent = profitValue / Math.max(1, buyPrice) * 100;
            if (profitPercent < minProfitPercent) continue;
            const flags = [];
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
                flags
            });
        }
    }
    opps.sort((a, b)=>b.profitPercent - a.profitPercent || b.profitValue - a.profitValue);
    return {
        input: {
            ...req,
            feePercent,
            minProfitPercent,
            maxResults
        },
        bestBuy: bestBuy ? {
            cityId: bestBuy.cityId,
            price: bestBuy.price
        } : null,
        bestSell: bestSell ? {
            cityId: bestSell.cityId,
            price: bestSell.price
        } : null,
        opportunities: opps.slice(0, maxResults),
        warnings
    };
}
}),
"[project]/mocks/handlers/v1/radar.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handleRadarOpportunities",
    ()=>handleRadarOpportunities
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/interceptors/mock.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$utils$2f$body$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/utils/body.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$radar$2f$services$2f$radar$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/radar/services/radar.ts [app-rsc] (ecmascript)");
;
;
;
async function handleRadarOpportunities(ctx) {
    const body = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$utils$2f$body$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseJsonBody"])(ctx.init);
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$radar$2f$services$2f$radar$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findOpportunities"])(body);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["json"])(result);
}
}),
"[project]/mocks/handlers/router.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "routeMockRequest",
    ()=>routeMockRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/interceptors/mock.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$v1$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/handlers/v1/meta.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$v1$2f$refining$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/handlers/v1/refining.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$v1$2f$radar$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/handlers/v1/radar.ts [app-rsc] (ecmascript)");
;
;
;
;
async function routeMockRequest(ctx) {
    const { url, method } = ctx;
    if (url.pathname === "/api/v1/meta" && method === "GET") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$v1$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["handleMeta"])();
    }
    if (url.pathname === "/api/v1/refining/calculate" && method === "POST") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$v1$2f$refining$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["handleRefiningCalculate"])(ctx);
    }
    if (url.pathname === "/api/v1/radar/opportunities" && method === "POST") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$v1$2f$radar$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["handleRadarOpportunities"])(ctx);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$interceptors$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["json"])({
        message: "Rota não encontrada (mock).",
        code: "MOCK_NOT_FOUND"
    }, 404);
}
}),
"[project]/services/interceptors/mock.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "json",
    ()=>json,
    "mockFetch",
    ()=>mockFetch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$router$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mocks/handlers/router.ts [app-rsc] (ecmascript)");
;
function sleep(ms) {
    return new Promise((resolve)=>setTimeout(resolve, ms));
}
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function shouldFailRandomly() {
    return Math.random() < 0.04;
}
function getMockMode() {
    const mode = process.env.NEXT_PUBLIC_MOCK_MODE ?? "always";
    return mode === "auto" ? "auto" : "always";
}
async function mockFetch(input, init) {
    const url = input.startsWith("http") ? new URL(input) : new URL(input, "http://local.mock");
    const method = (init.method ?? "GET").toUpperCase();
    const mode = getMockMode();
    const isApi = url.pathname.startsWith("/api/");
    if (mode === "auto" && !isApi) {
        return fetch(input, init);
    }
    const latency = randomInt(100, 400);
    await sleep(latency);
    const headers = new Headers(init.headers);
    const forcedError = headers.get("x-mock-error");
    if (forcedError) {
        const status = Number(headers.get("x-mock-error-status") ?? "500");
        return json({
            message: forcedError,
            code: "MOCK_FORCED_ERROR"
        }, status);
    }
    if (shouldFailRandomly()) {
        return json({
            message: "Serviço temporariamente indisponível (mock).",
            code: "MOCK_TRANSIENT"
        }, 503);
    }
    try {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$mocks$2f$handlers$2f$router$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["routeMockRequest"])({
            url,
            method,
            init
        });
    } catch (err) {
        return json({
            message: "Erro interno no mock router.",
            code: "MOCK_ROUTER_ERROR",
            detail: err instanceof Error ? err.message : String(err)
        }, 500);
    }
}
function json(data, status = 200, extraHeaders) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            "content-type": "application/json; charset=utf-8",
            ...extraHeaders ?? {}
        }
    });
}
}),
];

//# sourceMappingURL=_1d1b98e5._.js.map