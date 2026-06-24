import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const samplePath = path.join(root, 'data', 'sample_twse_stock_day_all.json');
const sectorPath = path.join(root, 'data', 'sector_mapping_tw.json');
const rows = JSON.parse(await fs.readFile(samplePath, 'utf8'));
const sectorMapping = JSON.parse(await fs.readFile(sectorPath, 'utf8'));

const toNumber = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(String(value).replace(/,/g, '').replace(/\+/g, ''));
  return Number.isFinite(parsed) ? parsed : null;
};

const normalized = rows.map((row) => {
  const previousClose = toNumber(row.PreviousClose);
  const change = toNumber(row.Change);
  return {
    market: 'TW',
    ticker: row.Code,
    name: row.Name,
    tradeDate: '2026-06-23',
    open: toNumber(row.OpeningPrice),
    high: toNumber(row.HighestPrice),
    low: toNumber(row.LowestPrice),
    close: toNumber(row.ClosingPrice),
    previousClose,
    change,
    changePct: previousClose && change !== null ? Number(((change / previousClose) * 100).toFixed(4)) : null,
    volume: toNumber(row.TradeVolume),
    turnover: toNumber(row.TradeValue),
    transactions: toNumber(row.Transaction),
    sourceProvider: 'csv_fallback',
    sourceUpdatedAt: new Date().toISOString()
  };
});

const priced = normalized.filter((row) => row.changePct !== null);
const adv = priced.filter((row) => row.changePct > 0).length;
const dec = priced.filter((row) => row.changePct < 0).length;
const breadth = (adv / priced.length) * 100;
const avg = priced.reduce((sum, row) => sum + row.changePct, 0) / priced.length;
const clamp = (v) => Math.max(0, Math.min(100, v));
const pressure = clamp(50 - avg * 15 + Math.max(0, 50 - breadth) * 0.4);
const risk = clamp(50 + avg * 18 + Math.max(0, breadth - 50) * 0.35);
const trend = clamp(50 + avg * 20 + Math.max(0, breadth - 50) * 0.5);
const marketPhase = trend >= 68 && pressure <= 40 ? '重新擴張' : '中性輪動';

const tickerToSector = new Map();
for (const sector of sectorMapping.sectors) {
  for (const ticker of sector.tickers) tickerToSector.set(ticker, sector.name);
}

const sectors = new Map();
for (const row of normalized) {
  const sector = tickerToSector.get(row.ticker) ?? '未分類';
  if (!sectors.has(sector)) sectors.set(sector, []);
  sectors.get(sector).push(row);
}

const sectorSnapshots = [...sectors.entries()].map(([sectorName, sectorRows]) => {
  const sectorAvg = sectorRows.reduce((sum, row) => sum + (row.changePct ?? 0), 0) / sectorRows.length;
  return {
    sectorName,
    avgChangePct: Number(sectorAvg.toFixed(4)),
    strengthScore: Number(clamp(50 + sectorAvg * 15).toFixed(2)),
    constituentCount: sectorRows.length,
    leadingTickers: sectorRows.sort((a, b) => (b.changePct ?? 0) - (a.changePct ?? 0)).slice(0, 5).map((row) => row.ticker)
  };
}).sort((a, b) => b.strengthScore - a.strengthScore);

const result = {
  ok: true,
  providerId: 'csv_fallback',
  market: 'TW',
  startedAt: new Date().toISOString(),
  finishedAt: new Date().toISOString(),
  normalizedRows: normalized.length,
  upsertedRows: 0,
  mode: 'preview',
  marketSnapshot: {
    market: 'TW',
    snapshotDate: '2026-06-23',
    marketPhase,
    pressureScore: Number(pressure.toFixed(2)),
    breadthScore: Number(breadth.toFixed(2)),
    riskAppetiteScore: Number(risk.toFixed(2)),
    trendScore: Number(trend.toFixed(2)),
    advancingCount: adv,
    decliningCount: dec,
    unchangedCount: priced.length - adv - dec
  },
  sectorSnapshots,
  qualityReport: {
    providerId: 'csv_fallback',
    market: 'TW',
    checkedAt: new Date().toISOString(),
    rowCount: normalized.length,
    validRowCount: normalized.length,
    errorCount: 0,
    warningCount: 0,
    issues: []
  }
};

await fs.mkdir(path.join(root, 'outputs'), { recursive: true });
await fs.writeFile(path.join(root, 'outputs', 'local_refresh_preview_result.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
