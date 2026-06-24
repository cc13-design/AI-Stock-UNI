import { resolveProvider } from './provider-registry';
import { normalizeDailyPrices } from './normalize';
import { validateDailyPrices } from './validate';
import { calculateMarketSnapshot } from './calculators/market-snapshot-calculator';
import { calculateSectorSnapshots } from './calculators/sector-snapshot-calculator';
import { upsertDailyPrices, upsertMarketSnapshot, upsertSectorSnapshots, writeDataJob } from '../db/repositories';
import type { DailyRefreshResult, MarketCode } from './types';

export async function runDailyRefresh(params: {
  market?: MarketCode;
  providerId?: string;
  mode?: 'preview' | 'database';
  tradeDate?: string;
} = {}): Promise<DailyRefreshResult> {
  const startedAt = new Date().toISOString();
  const market = params.market ?? 'TW';
  const mode = params.mode ?? (process.env.DATA_ADAPTER_MODE === 'database' ? 'database' : 'preview');
  const provider = resolveProvider(params.providerId);

  const raw = await provider.fetchDailyPrices({ market, tradeDate: params.tradeDate });
  const normalized = normalizeDailyPrices(raw, params.tradeDate);
  const qualityReport = validateDailyPrices(normalized, raw.providerId, market);
  const marketSnapshot = calculateMarketSnapshot(normalized, market);
  const sectorSnapshots = calculateSectorSnapshots(normalized, market);

  let upsertedRows = 0;
  if (mode === 'database') {
    upsertedRows = await upsertDailyPrices(normalized);
    await upsertMarketSnapshot(marketSnapshot);
    await upsertSectorSnapshots(sectorSnapshots);
  }

  const result: DailyRefreshResult = {
    ok: qualityReport.errorCount === 0,
    providerId: raw.providerId,
    market,
    startedAt,
    finishedAt: new Date().toISOString(),
    normalizedRows: normalized.length,
    upsertedRows,
    marketSnapshot,
    sectorSnapshots,
    qualityReport,
    mode
  };

  if (mode === 'database') {
    await writeDataJob(result, qualityReport);
  }

  return result;
}
