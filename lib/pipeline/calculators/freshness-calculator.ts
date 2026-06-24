export function minutesSince(iso: string) {
  const time = new Date(iso).getTime();
  if (!Number.isFinite(time)) return Infinity;
  return Math.round((Date.now() - time) / 60000);
}

export function freshnessStatus(updatedAt: string, thresholdMinutes: number) {
  const ageMinutes = minutesSince(updatedAt);
  if (ageMinutes === Infinity) return 'unknown';
  if (ageMinutes <= thresholdMinutes) return 'fresh';
  if (ageMinutes <= thresholdMinutes * 2) return 'stale';
  return 'expired';
}
