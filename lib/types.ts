export type MarketSnapshot = {
  phase: string;
  phaseCode: string;
  trendScore: number;
  pressureScore: number;
  breadthScore: number;
  riskAppetiteScore: number;
  pressure: number;
  breadth: number;
  riskAppetite: number;
  summary: string;
};

export type SectorSnapshot = {
  name: string;
  score: number;
  stage: string;
};

export type StockSnapshot = {
  ticker: string;
  name: string;
  aiScore: number;
  status: string;
};

export type WuxingSnapshot = {
  cycle: string;
  year: string;
  month: string;
  mainQi: string;
  elementScores?: Array<{ element: string; score: number; status?: string }>;
};

export type ReportSnapshot = {
  title: string;
  status: string;
  type: string;
  confidence: number | string;
};

export type BacktestSnapshot = {
  id: string;
  title: string;
  name: string;
  verdict: string;
  winRate: number;
  avgReturn: number;
  samples: number;
};

export type IntegratedSnapshot = {
  mode: string;
  generatedAt?: string;
  market: MarketSnapshot;
  sectors: SectorSnapshot[];
  stocks: StockSnapshot[];
  wuxing: WuxingSnapshot;
  reports: ReportSnapshot[];
  backtests: BacktestSnapshot[];
};

export type DailyPrice = {
  date: string;
  ticker: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type StockMaster = {
  ticker: string;
  name: string;
  market: string;
  sector?: string;
};
