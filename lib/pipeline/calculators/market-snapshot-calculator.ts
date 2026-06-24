import type { MarketCode, MarketSnapshot, NormalizedDailyPrice } from '../types';

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

export function calculateMarketSnapshot(rows: NormalizedDailyPrice[], market: MarketCode): MarketSnapshot {
  const priced = rows.filter((row) => row.changePct !== null);
  const advancingCount = priced.filter((row) => (row.changePct ?? 0) > 0).length;
  const decliningCount = priced.filter((row) => (row.changePct ?? 0) < 0).length;
  const unchangedCount = Math.max(0, priced.length - advancingCount - decliningCount);
  const breadthScore = priced.length ? (advancingCount / priced.length) * 100 : 50;
  const avgChangePct = priced.reduce((sum, row) => sum + (row.changePct ?? 0), 0) / Math.max(1, priced.length);
  const pressureScore = clamp(50 - avgChangePct * 15 + Math.max(0, 50 - breadthScore) * 0.4);
  const riskAppetiteScore = clamp(50 + avgChangePct * 18 + Math.max(0, breadthScore - 50) * 0.35);
  const trendScore = clamp(50 + avgChangePct * 20 + Math.max(0, breadthScore - 50) * 0.5);

  let marketPhase = '中性輪動';
  if (trendScore >= 68 && pressureScore <= 40) marketPhase = '重新擴張';
  else if (trendScore >= 65 && pressureScore > 40) marketPhase = '過熱加速';
  else if (trendScore >= 55 && breadthScore < 48) marketPhase = '高檔鈍化';
  else if (pressureScore >= 65) marketPhase = '壓力累積';
  else if (trendScore <= 38 && pressureScore >= 70) marketPhase = '急跌釋放';
  else if (trendScore >= 45 && pressureScore <= 55) marketPhase = '止跌修復';

  return {
    market,
    snapshotDate: rows[0]?.tradeDate ?? new Date().toISOString().slice(0, 10),
    marketPhase,
    pressureScore: Number(pressureScore.toFixed(2)),
    breadthScore: Number(breadthScore.toFixed(2)),
    riskAppetiteScore: Number(riskAppetiteScore.toFixed(2)),
    trendScore: Number(trendScore.toFixed(2)),
    advancingCount,
    decliningCount,
    unchangedCount,
    updatedAt: new Date().toISOString()
  };
}
