# Failure Modes

## Provider unavailable

Action:
- Record failed provider run.
- Keep previous good data.
- Show freshness as stale/expired.
- Do not rewrite snapshots.

## Schema drift

Action:
- Normalizer should reject unknown destructive changes.
- Quality report should flag missing ticker / missing close.
- Add adapter patch before enabling DB writes.

## Partial data

Action:
- Accept if error count is zero and row count is above minimum threshold.
- Flag warning if row count drops by more than 30% from prior run.

## Cron misconfiguration

Action:
- `/api/system/freshness` should reveal stale status.
- Manual trigger can be tested through `/api/data/refresh-preview`.
