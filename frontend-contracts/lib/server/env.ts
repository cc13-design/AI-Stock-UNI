export type DataAdapterMode = "mock" | "database";

export function getOptionalEnv(key: string, fallback = "") {
  return process.env[key] ?? fallback;
}

export function getRequiredEnv(key: string) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function getAdapterMode(): DataAdapterMode {
  const mode = process.env.DATA_ADAPTER_MODE;
  return mode === "database" ? "database" : "mock";
}

export function getMarketDataProvider() {
  return process.env.MARKET_DATA_PROVIDER ?? "csv_fallback";
}
