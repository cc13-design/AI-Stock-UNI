# Phase 11 Smoke Test

Manual smoke test:

1. `npm run refresh:preview`
2. Confirm `outputs/local_refresh_preview_result.json` is generated.
3. Confirm `qualityReport.errorCount === 0`.
4. Confirm `marketSnapshot.marketPhase` exists.
5. Deploy with `DATA_ADAPTER_MODE=preview` before enabling database mode.
