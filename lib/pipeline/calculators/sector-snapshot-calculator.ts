import sectorMapping from '../../../data/sector_mapping_tw.json' assert { type: 'json' };
import type { MarketCode, NormalizedDailyPrice, SectorSnapshot } from '../types';

const tickerToSector = new Map<string, string>();
for (const sector of sectorMapping.sectors) {
  for (const ticker of sector.tickers) tickerToSector.set(ticker, sector.name);
}

export function calculateSectorSnapshots(rows: NormalizedDailyPrice[], market: MarketCode): SectorSnapshot[] {
  const groups = new Map<string, NormalizedDailyPrice[]>();

  for (const row of rows) {
    const sector = tickerToSector.get(row.ticker) ?? '未分類';
    if (!groups.has(sector)) groups.set(sector, []);
    groups.get(sector)!.push(row);
  }

  const snapshots: SectorSnapshot[] = [];
  for (const [sectorName, sectorRows] of groups) {
    const valid = sectorRows.filter((row) => row.changePct !== null);
    const avgChangePct = valid.reduce((sum, row) => sum + (row.changePct ?? 0), 0) / Math.max(1, valid.length);
    const strengthScore = Math.max(0, Math.min(100, 50 + avgChangePct * 15));
    const leadingTickers = [...valid]
      .sort((a, b) => (b.changePct ?? 0) - (a.changePct ?? 0))
      .slice(0, 5)
      .map((row) => row.ticker);

    snapshots.push({
      market,
      snapshotDate: rows[0]?.tradeDate ?? new Date().toISOString().slice(0, 10),
      sectorName,
      avgChangePct: Number(avgChangePct.toFixed(4)),
      strengthScore: Number(strengthScore.toFixed(2)),
      constituentCount: sectorRows.length,
      leadingTickers,
      updatedAt: new Date().toISOString()
    });
  }

  return snapshots.sort((a, b) => b.strengthScore - a.strengthScore);
}
