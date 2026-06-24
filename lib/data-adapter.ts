import { dailyPrices, integratedSnapshot, stocks } from "@/lib/mock-data";

export function adapterStatus() {
  return {
    mode: process.env.DATA_ADAPTER_MODE ?? "mock",
    provider: process.env.MARKET_DATA_PROVIDER ?? "csv_fallback",
    status: "ok",
    updatedAt: new Date().toISOString()
  };
}

export async function loadIntegratedSnapshot() {
  return integratedSnapshot;
}

export async function loadStocks(market = "TW") {
  return stocks.filter((stock) => !market || stock.market === market);
}

export async function loadDailyPrices(ticker?: string) {
  return ticker ? dailyPrices.filter((row) => row.ticker === ticker) : dailyPrices;
}
