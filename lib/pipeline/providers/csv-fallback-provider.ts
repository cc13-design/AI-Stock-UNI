import fs from 'node:fs/promises';
import path from 'node:path';
import type { MarketDataProvider } from './provider-interface';
import type { MarketCode, RawProviderResponse } from '../types';

export class CsvFallbackProvider implements MarketDataProvider {
  id = 'csv_fallback';
  label = 'CSV Fallback Provider';

  supportsMarket(market: MarketCode) {
    return market === 'TW';
  }

  async fetchDailyPrices(params: { market: MarketCode; tradeDate?: string }): Promise<RawProviderResponse> {
    const filePath = path.join(process.cwd(), 'data', 'sample_twse_stock_day_all.json');
    const raw = await fs.readFile(filePath, 'utf8');
    return {
      providerId: 'csv_fallback',
      market: params.market,
      fetchedAt: new Date().toISOString(),
      sourceUrl: filePath,
      payload: JSON.parse(raw)
    };
  }
}
