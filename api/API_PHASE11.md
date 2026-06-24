# Phase 11 API Routes

## `GET /api/data/refresh-preview`

Runs the pipeline using `csv_fallback` and does not write to database.

## `GET /api/cron/daily-refresh`

Runs the provider configured by `MARKET_DATA_PROVIDER`.

Headers:

```txt
Authorization: Bearer <CRON_SECRET>
```

## `GET /api/system/freshness`

Returns current freshness state for:

- prices_daily
- market_snapshots
- sector_snapshots
- last job status

## Response contract

```ts
interface DailyRefreshResult {
  ok: boolean;
  providerId: string;
  market: string;
  normalizedRows: number;
  upsertedRows: number;
  qualityReport: DataQualityReport;
  marketSnapshot: MarketSnapshot;
  sectorSnapshots: SectorSnapshot[];
}
```
