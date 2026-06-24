# Phase 11 — Real Data Source Pipeline

## Objective

Phase 11 turns AI Stock Universe v2 from a deployment-ready shell into a system that can ingest market data, normalize it, validate it, persist it, and expose freshness status to the frontend.

## Pipeline

```txt
/api/cron/daily-refresh
  → resolveProvider()
  → fetchDailyPrices()
  → normalizeDailyPrices()
  → validateDailyPrices()
  → upsertDailyPrices()
  → calculateMarketSnapshot()
  → calculateSectorSnapshots()
  → writeDataJob()
  → /api/system/freshness
```

## Provider strategy

The first production provider is `twse_openapi`. A `csv_fallback` provider remains available for development and incident recovery.

The provider interface is intentionally small:

```ts
fetchDailyPrices({ market, tradeDate? })
```

This allows the app to swap providers without rewriting analysis, reports, or frontend code.

## Normalized daily price schema

```ts
{
  market: 'TW',
  ticker: '2330',
  tradeDate: '2026-06-23',
  open: 1115,
  high: 1135,
  low: 1110,
  close: 1120,
  previousClose: 1105,
  change: 15,
  changePct: 1.3575,
  volume: 45281000,
  turnover: 50713920000,
  sourceProvider: 'twse_openapi'
}
```

## Failure posture

Do not silently overwrite good data with bad data. Phase 11 validates price fields before DB writes and records every refresh attempt in `provider_runs` / `data_jobs`.
