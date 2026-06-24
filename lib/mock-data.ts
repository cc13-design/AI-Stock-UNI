import snapshot from "@/data/integrated_snapshot.json";
import prices from "@/data/prices_daily.json";
import stocks from "@/data/stocks.json";
import type { IntegratedSnapshot } from "./types";

export const integratedSnapshot = snapshot as IntegratedSnapshot;
export const priceRows = prices;
export const stockRows = stocks;
