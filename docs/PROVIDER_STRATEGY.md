# Provider Strategy

## Provider layers

1. `twse_openapi`: primary public Taiwan listed-stock daily data provider.
2. `csv_fallback`: local fallback and development fixture.
3. `fubon_marketdata`: optional future provider for intraday/snapshot/historical paid data.

## Why this structure

The frontend and analysis engine should not know where the data came from. They should only consume normalized contracts.

```txt
Provider-specific payload → NormalizedDailyPrice[] → Analysis Engine
```

## Data quality rules

- Ticker must exist.
- OHLC must be positive when present.
- High must be greater than or equal to low.
- Volume cannot be negative.
- Any provider failure must produce a visible job status.
