export type AdapterMode = "mock" | "database";

export interface DataHealthResponse {
  ok: boolean;
  mode: AdapterMode;
  adapter?: {
    provider: string;
    mode: string;
    health: string;
    lastRefresh?: string;
    freshnessMinutes?: number;
    notes?: string;
  };
  freshness?: unknown;
  error?: string;
}

export interface FreshnessResponse {
  ok: boolean;
  mode: AdapterMode;
  thresholds: {
    marketSnapshotMinutes: number;
    priceDataMinutes: number;
  };
  latest: unknown;
  stale: Record<string, boolean>;
  error?: string;
}

export interface CronRefreshResponse {
  ok: boolean;
  mode: AdapterMode;
  job: "daily-market-refresh";
  startedAt: string;
  finishedAt: string;
  next?: string;
  error?: string;
}
