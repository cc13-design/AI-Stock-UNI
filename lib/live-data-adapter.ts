import { loadDailyPrices, loadStocks } from "@/lib/data-adapter";

export async function loadLiveFreshness() {
  return {
    adapterMode: process.env.DATA_ADAPTER_MODE ?? "mock",
    provider: process.env.MARKET_DATA_PROVIDER ?? "csv_fallback",
    priceData: { status: "mock", latestDate: "2026-06-20", stale: false },
    marketSnapshot: { status: "mock", latestDate: "2026-06-20", stale: false },
    sectorSnapshot: { status: "mock", latestDate: "2026-06-20", stale: false },
    checkedAt: new Date().toISOString()
  };
}

export async function loadLiveDailyPrices(ticker?: string) {
  return loadDailyPrices(ticker);
}

export async function loadLiveStocks(market = "TW") {
  return loadStocks(market);
}
