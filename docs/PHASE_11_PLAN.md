# Phase 11 Plan - Live Data Ingestion

Phase 11 should connect real ingestion to the deployment skeleton.

## Work items

1. Implement source provider selection.
2. Fetch latest TW market price data.
3. Normalize OHLCV and turnover fields.
4. Validate price rows.
5. Upsert into `prices_daily`.
6. Recalculate `market_snapshots` and `sector_snapshots`.
7. Write job logs into `data_jobs`.
8. Update `/api/system/freshness` to surface stale-data warnings.
9. Refresh AI report context from actual snapshots.

## Non-goals

- Do not add trading recommendations.
- Do not generate buy/sell orders.
- Do not hide low confidence or stale data.
