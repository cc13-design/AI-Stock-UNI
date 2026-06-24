import type { MarketDataProvider } from './provider-interface';
import type { MarketCode, RawProviderResponse } from '../types';

const STOCK_DAY_ALL_URL = 'https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_ALL';
const MI_INDEX_URL = 'https://openapi.twse.com.tw/v1/exchangeReport/MI_INDEX';

export class TwseOpenApiProvider implements MarketDataProvider {
  id = 'twse_openapi';
  label = 'TWSE OpenAPI';

  supportsMarket(market: MarketCode) {
    return market === 'TW';
  }

  async fetchDailyPrices(params: { market: MarketCode; tradeDate?: string }): Promise<RawProviderResponse> {
    if (!this.supportsMarket(params.market)) {
      throw new Error(`TWSE OpenAPI does not support market=${params.market}`);
    }

    const response = await fetch(STOCK_DAY_ALL_URL, {
      headers: {
        accept: 'application/json',
        'user-agent': 'AI-Stock-Universe-v2/phase11'
      },
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`TWSE OpenAPI request failed: ${response.status} ${response.statusText}`);
    }

    const payload = await response.json();
    return {
      providerId: 'twse_openapi',
      market: params.market,
      fetchedAt: new Date().toISOString(),
      sourceUrl: STOCK_DAY_ALL_URL,
      payload
    };
  }

  async fetchMarketIndex(): Promise<RawProviderResponse> {
    const response = await fetch(MI_INDEX_URL, {
      headers: { accept: 'application/json' },
      cache: 'no-store'
    });
    if (!response.ok) {
      throw new Error(`TWSE MI_INDEX request failed: ${response.status} ${response.statusText}`);
    }
    return {
      providerId: 'twse_openapi',
      market: 'TW',
      fetchedAt: new Date().toISOString(),
      sourceUrl: MI_INDEX_URL,
      payload: await response.json()
    };
  }
}
