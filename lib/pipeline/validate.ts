import type { DataQualityReport, NormalizedDailyPrice, ProviderId, MarketCode, ValidationIssue } from './types';

export function validateDailyPrices(rows: NormalizedDailyPrice[], providerId: ProviderId, market: MarketCode): DataQualityReport {
  const issues: ValidationIssue[] = [];

  for (const row of rows) {
    if (!row.ticker) {
      issues.push({ severity: 'error', code: 'MISSING_TICKER', message: 'Ticker is required' });
    }

    for (const field of ['open', 'high', 'low', 'close'] as const) {
      const value = row[field];
      if (value === null || value === undefined) {
        issues.push({ severity: 'warning', code: 'MISSING_PRICE', message: `${field} is missing`, ticker: row.ticker, field });
      } else if (value <= 0) {
        issues.push({ severity: 'error', code: 'INVALID_PRICE', message: `${field} must be positive`, ticker: row.ticker, field });
      }
    }

    if (row.high !== null && row.low !== null && row.high < row.low) {
      issues.push({ severity: 'error', code: 'HIGH_LOW_INVERSION', message: 'High price is lower than low price', ticker: row.ticker });
    }

    if (row.open !== null && row.high !== null && row.open > row.high) {
      issues.push({ severity: 'warning', code: 'OPEN_ABOVE_HIGH', message: 'Open is above high', ticker: row.ticker });
    }

    if (row.close !== null && row.low !== null && row.close < row.low) {
      issues.push({ severity: 'warning', code: 'CLOSE_BELOW_LOW', message: 'Close is below low', ticker: row.ticker });
    }

    if (row.volume !== null && row.volume < 0) {
      issues.push({ severity: 'error', code: 'NEGATIVE_VOLUME', message: 'Volume cannot be negative', ticker: row.ticker });
    }
  }

  const errorCount = issues.filter((issue) => issue.severity === 'error').length;
  const warningCount = issues.filter((issue) => issue.severity === 'warning').length;

  return {
    providerId,
    market,
    checkedAt: new Date().toISOString(),
    rowCount: rows.length,
    validRowCount: Math.max(0, rows.length - errorCount),
    errorCount,
    warningCount,
    issues
  };
}
