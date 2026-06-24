import type { MarketCode, RawProviderResponse } from '../types';

export interface MarketDataProvider {
  id: string;
  label: string;
  supportsMarket(market: MarketCode): boolean;
  fetchDailyPrices(params: { market: MarketCode; tradeDate?: string }): Promise<RawProviderResponse>;
}
