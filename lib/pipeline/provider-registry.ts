import { CsvFallbackProvider } from './providers/csv-fallback-provider';
import { TwseOpenApiProvider } from './providers/twse-openapi-provider';
import type { MarketDataProvider } from './providers/provider-interface';

export function resolveProvider(providerId = process.env.MARKET_DATA_PROVIDER ?? 'csv_fallback'): MarketDataProvider {
  switch (providerId) {
    case 'twse_openapi':
      return new TwseOpenApiProvider();
    case 'csv_fallback':
      return new CsvFallbackProvider();
    default:
      throw new Error(`Unsupported MARKET_DATA_PROVIDER=${providerId}`);
  }
}
