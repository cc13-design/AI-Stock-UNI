import { fetchDailyPricesFromDatabase, fetchStocksFromDatabase } from "./repositories/stock-repository";
import { fetchLatestMarketSnapshot } from "./repositories/market-repository";
import { fetchDataFreshness } from "./repositories/freshness-repository";

export const liveAdapterStatus = {
  provider: "supabase-postgres-adapter",
  mode: "database",
  health: "configured",
  notes: "Phase 10 adapter. Requires Supabase/PostgreSQL environment variables and migration_phase10.sql."
};

export async function loadLiveStocks(market = "TW") {
  return fetchStocksFromDatabase(market);
}

export async function loadLiveDailyPrices(ticker?: string) {
  return fetchDailyPricesFromDatabase(ticker);
}

export async function loadLiveMarketSnapshot(market = "TW") {
  return fetchLatestMarketSnapshot(market);
}

export async function loadLiveFreshness() {
  return fetchDataFreshness();
}
