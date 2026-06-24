import { integratedSnapshot, priceRows, stockRows } from "./mock-data";

export const adapterStatus = {
  provider: process.env.DATA_ADAPTER_MODE === "database" ? "supabase-postgres-adapter" : "mock-json-adapter",
  mode: process.env.DATA_ADAPTER_MODE ?? "mock",
  health: "ok",
  lastRefresh: integratedSnapshot.asOf,
  freshnessMinutes: 15,
  notes: "Phase 10 supports mock and database modes. API routes can switch by DATA_ADAPTER_MODE."
};

export function loadIntegratedSnapshot() {
  return integratedSnapshot;
}

export function loadStocks(market = "TW") {
  return stockRows.filter((row) => row.market === market);
}

export function loadDailyPrices(ticker?: string) {
  if (!ticker) return priceRows;
  return priceRows.filter((row) => row.ticker === ticker);
}
