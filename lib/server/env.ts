export type AdapterMode = "mock" | "database";

export function getAdapterMode(): AdapterMode {
  const mode = process.env.DATA_ADAPTER_MODE ?? "mock";
  return mode === "database" ? "database" : "mock";
}

export function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getOptionalEnv(name: string, fallback = ""): string {
  return process.env[name] ?? fallback;
}

export function getFreshnessThresholds() {
  return {
    marketSnapshotMinutes: Number(process.env.MARKET_SNAPSHOT_STALE_MINUTES ?? 1440),
    priceDataMinutes: Number(process.env.PRICE_DATA_STALE_MINUTES ?? 1440)
  };
}
