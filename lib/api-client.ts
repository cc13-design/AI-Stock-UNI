import type { IntegratedSnapshot } from "./types";

export async function getIntegratedSnapshot(): Promise<IntegratedSnapshot> {
  const response = await fetch("/api/data/health", { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load integrated snapshot");
  const payload = await response.json();
  return payload.snapshot;
}

export async function getStocks(market = "TW") {
  const response = await fetch(`/api/stocks?market=${market}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load stocks");
  return response.json();
}

export async function getDailyPrices(ticker: string) {
  const response = await fetch(`/api/prices/daily?ticker=${ticker}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load prices");
  return response.json();
}
