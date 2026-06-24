export interface FreshnessDatasetStatus {
  status: 'fresh' | 'stale' | 'expired' | 'unknown';
  latestTradeDate?: string;
  snapshotDate?: string;
  latestUpdatedAt?: string;
  ageMinutes: number;
  thresholdMinutes: number;
}

export interface Phase11FreshnessPayload {
  ok: boolean;
  market: 'TW';
  priceData: FreshnessDatasetStatus;
  marketSnapshot: FreshnessDatasetStatus;
  sectorSnapshot: FreshnessDatasetStatus;
  lastJob: {
    status: 'success' | 'failed' | 'partial';
    providerId: string;
    rowCount: number;
    finishedAt: string;
  };
  servedAt?: string;
  adapterMode?: string;
}
