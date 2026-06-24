export type MarketPhaseCode =
  | "RISK_ON"
  | "OVERHEATED"
  | "TOP_DIVERGENCE"
  | "PRESSURE_BUILDING"
  | "SELL_OFF"
  | "REPAIR"
  | "RE_EXPANSION";

export type SectorSnapshot = {
  name: string;
  element: string;
  score: number;
  flow: number;
  stage: string;
  change: number;
};

export type StockSnapshot = {
  ticker: string;
  name: string;
  sector: string;
  price: number;
  change: number;
  aiScore: number;
  riskScore: number;
  signal: string;
  elementMix: Record<string, number>;
};

export type BacktestSnapshot = {
  id: string;
  name: string;
  winRate: number;
  avgReturn: number;
  samples: number;
  verdict: string;
};

export type IntegratedSnapshot = {
  asOf: string;
  mode: string;
  market: {
    phase: string;
    phaseCode: MarketPhaseCode;
    pressureScore: number;
    breadthScore: number;
    riskAppetiteScore: number;
    trendScore: number;
    summary: string;
  };
  sectors: SectorSnapshot[];
  stocks: StockSnapshot[];
  wuxing: {
    cycle: string;
    year: string;
    month: string;
    dominantQi: string;
    elementScores: { element: string; score: number; state: string }[];
  };
  reports: { type: string; title: string; confidence: number; status: string }[];
  backtests: BacktestSnapshot[];
};
