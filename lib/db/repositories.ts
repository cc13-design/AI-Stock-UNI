import { getSupabaseServerClient } from './supabase-server';
import type { MarketSnapshot, NormalizedDailyPrice, SectorSnapshot, DataQualityReport, DailyRefreshResult } from '../pipeline/types';

export async function upsertDailyPrices(rows: NormalizedDailyPrice[]) {
  const supabase = getSupabaseServerClient();
  const records = rows.map((row) => ({
    market: row.market,
    ticker: row.ticker,
    name: row.name ?? null,
    trade_date: row.tradeDate,
    open: row.open,
    high: row.high,
    low: row.low,
    close: row.close,
    previous_close: row.previousClose,
    change: row.change,
    change_pct: row.changePct,
    volume: row.volume,
    turnover: row.turnover,
    transactions: row.transactions,
    source_provider: row.sourceProvider,
    source_updated_at: row.sourceUpdatedAt
  }));

  const { error } = await supabase.from('prices_daily').upsert(records, { onConflict: 'market,ticker,trade_date' });
  if (error) throw error;
  return records.length;
}

export async function upsertMarketSnapshot(snapshot: MarketSnapshot) {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from('market_snapshots').upsert({
    market: snapshot.market,
    snapshot_date: snapshot.snapshotDate,
    market_phase: snapshot.marketPhase,
    pressure_score: snapshot.pressureScore,
    breadth_score: snapshot.breadthScore,
    risk_appetite_score: snapshot.riskAppetiteScore,
    trend_score: snapshot.trendScore,
    advancing_count: snapshot.advancingCount,
    declining_count: snapshot.decliningCount,
    unchanged_count: snapshot.unchangedCount,
    updated_at: snapshot.updatedAt
  }, { onConflict: 'market,snapshot_date' });
  if (error) throw error;
}

export async function upsertSectorSnapshots(snapshots: SectorSnapshot[]) {
  const supabase = getSupabaseServerClient();
  const records = snapshots.map((snapshot) => ({
    market: snapshot.market,
    snapshot_date: snapshot.snapshotDate,
    sector_name: snapshot.sectorName,
    avg_change_pct: snapshot.avgChangePct,
    strength_score: snapshot.strengthScore,
    constituent_count: snapshot.constituentCount,
    leading_tickers: snapshot.leadingTickers,
    updated_at: snapshot.updatedAt
  }));

  const { error } = await supabase.from('sector_snapshots').upsert(records, { onConflict: 'market,snapshot_date,sector_name' });
  if (error) throw error;
  return records.length;
}

export async function writeDataJob(result: DailyRefreshResult, qualityReport: DataQualityReport) {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from('data_jobs').insert({
    job_type: 'daily_market_refresh',
    provider_id: result.providerId,
    market: result.market,
    status: result.ok ? 'success' : 'failed',
    started_at: result.startedAt,
    finished_at: result.finishedAt,
    row_count: result.normalizedRows,
    upserted_rows: result.upsertedRows,
    quality_report: qualityReport,
    result_payload: result
  });
  if (error) throw error;
}
