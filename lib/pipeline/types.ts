export type MarketCode = 'TW' | 'US' | 'HK' | 'JP';

export type ProviderId = 'twse_openapi' | 'csv_fallback' | 'fubon_marketdata';

export interface RawProviderResponse<T = unknown> {
  providerId: ProviderId;
  market: MarketCode;
  fetchedAt: string;
  sourceUrl?: string;
  payload: T;
}

export interface NormalizedDailyPrice {
  market: MarketCode;
  ticker: string;
  name?: string;
  tradeDate: string;
  open: number | null;
  high: number | null;
  low: number | null;
  close: number | null;
  previousClose: number | null;
  change: number | null;
  changePct: number | null;
  volume: number | null;
  turnover: number | null;
  transactions: number | null;
  sourceProvider: ProviderId;
  sourceUpdatedAt: string;
}

export interface ValidationIssue {
  severity: 'warning' | 'error';
  code: string;
  message: string;
  ticker?: string;
  field?: string;
}

export interface DataQualityReport {
  providerId: ProviderId;
  market: MarketCode;
  checkedAt: string;
  rowCount: number;
  validRowCount: number;
  errorCount: number;
  warningCount: number;
  issues: ValidationIssue[];
}

export interface MarketSnapshot {
  market: MarketCode;
  snapshotDate: string;
  marketPhase: string;
  pressureScore: number;
  breadthScore: number;
  riskAppetiteScore: number;
  trendScore: number;
  advancingCount: number;
  decliningCount: number;
  unchangedCount: number;
  updatedAt: string;
}

export interface SectorSnapshot {
  market: MarketCode;
  snapshotDate: string;
  sectorName: string;
  avgChangePct: number;
  strengthScore: number;
  constituentCount: number;
  leadingTickers: string[];
  updatedAt: string;
}

export interface DailyRefreshResult {
  ok: boolean;
  providerId: ProviderId;
  market: MarketCode;
  startedAt: string;
  finishedAt: string;
  normalizedRows: number;
  upsertedRows: number;
  marketSnapshot?: MarketSnapshot;
  sectorSnapshots?: SectorSnapshot[];
  qualityReport: DataQualityReport;
  mode: 'preview' | 'database';
}
