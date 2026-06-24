import type { MarketCode, NormalizedDailyPrice, ProviderId, RawProviderResponse } from './types';

function n(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const text = String(value).replace(/,/g, '').replace(/\+/g, '').trim();
  if (text === '' || text === '--' || text === 'X0.00') return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

function s(row: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = row[key];
    if (value !== null && value !== undefined && String(value).trim() !== '') {
      return String(value).trim();
    }
  }
  return undefined;
}

function todayTaipeiIsoDate() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
}

export function normalizeDailyPrices(raw: RawProviderResponse, tradeDate = todayTaipeiIsoDate()): NormalizedDailyPrice[] {
  const rows = Array.isArray(raw.payload) ? raw.payload : [];

  return rows
    .filter((item): item is Record<string, unknown> => item && typeof item === 'object')
    .map((row) => {
      const ticker = s(row, ['Code', 'code', '證券代號', '有價證券代號', '股票代號']) ?? '';
      const name = s(row, ['Name', 'name', '證券名稱', '有價證券名稱', '股票名稱']);
      const close = n(row.ClosingPrice ?? row.close ?? row['收盤價'] ?? row['收盤價(元)']);
      const previousClose = n(row.PreviousClose ?? row.previousClose ?? row['昨收價']);
      const change = n(row.Change ?? row.change ?? row['漲跌價差'] ?? row['漲跌']);
      const changePct = previousClose && change !== null ? Number(((change / previousClose) * 100).toFixed(4)) : null;

      return {
        market: raw.market as MarketCode,
        ticker,
        name,
        tradeDate,
        open: n(row.OpeningPrice ?? row.open ?? row['開盤價']),
        high: n(row.HighestPrice ?? row.high ?? row['最高價']),
        low: n(row.LowestPrice ?? row.low ?? row['最低價']),
        close,
        previousClose,
        change,
        changePct,
        volume: n(row.TradeVolume ?? row.volume ?? row['成交股數'] ?? row['成交量']),
        turnover: n(row.TradeValue ?? row.turnover ?? row['成交金額']),
        transactions: n(row.Transaction ?? row.transactions ?? row['成交筆數']),
        sourceProvider: raw.providerId as ProviderId,
        sourceUpdatedAt: raw.fetchedAt
      } satisfies NormalizedDailyPrice;
    })
    .filter((row) => row.ticker.length > 0);
}
