import type { DailyPrice, IntegratedSnapshot, StockMaster } from "./types";

export const integratedSnapshot: IntegratedSnapshot = {
  mode: "Mock Adapter · Phase 11",
  generatedAt: "2026-06-24T09:00:00+08:00",
  market: {
    phase: "重新擴張",
    phaseCode: "EXPANSION",
    trendScore: 75.36,
    pressureScore: 33.93,
    breadthScore: 58.65,
    riskAppetiteScore: 61.16,
    pressure: 33.93,
    breadth: 58.65,
    riskAppetite: 61.16,
    summary: "市場壓力下降，風險偏好回升，主線集中於火性與 AI 相關供應鏈。基調偏多，但不適合無條件追高。"
  },
  sectors: [
    { name: "散熱", score: 83.18, stage: "領漲擴散" },
    { name: "半導體", score: 74.08, stage: "轉強觀察" },
    { name: "光通訊", score: 64.95, stage: "轉強觀察" },
    { name: "金融", score: 49.02, stage: "中性輪動" },
    { name: "生技醫療", score: 46.13, stage: "中性輪動" },
    { name: "營建", score: 32.48, stage: "轉弱修正" },
    { name: "航運", score: 26.7, stage: "資金撤退" }
  ],
  stocks: [
    { ticker: "3017", name: "奇鋐", aiScore: 83.92, status: "核心強勢" },
    { ticker: "2330", name: "台積電", aiScore: 82.13, status: "核心強勢" },
    { ticker: "3665", name: "貿聯-KY", aiScore: 77.81, status: "轉強觀察" },
    { ticker: "2454", name: "聯發科", aiScore: 74.88, status: "轉強觀察" },
    { ticker: "2455", name: "全新", aiScore: 71.8, status: "轉強觀察" }
  ],
  wuxing: {
    cycle: "下元九紫離火運",
    year: "丙午年",
    month: "乙未月",
    mainQi: "火",
    elementScores: [
      { element: "火", score: 92.45, status: "favored" },
      { element: "土", score: 65.35, status: "constructive" },
      { element: "木", score: 58.5, status: "neutral" },
      { element: "水", score: 36.5, status: "stressed" },
      { element: "金", score: 35.45, status: "stressed" }
    ]
  },
  reports: [
    { title: "每日市場晨報", status: "ready", type: "Market Morning", confidence: 78 },
    { title: "個股 AI 研究報告", status: "ready", type: "Stock Research", confidence: 74 },
    { title: "產業輪動報告", status: "ready", type: "Sector Rotation", confidence: 76 }
  ],
  backtests: [
    { id: "H01", title: "火旺月份，火性產業是否強於大盤", name: "火旺產業優勢", verdict: "PROMISING", winRate: 61.4, avgReturn: 3.2, samples: 148 },
    { id: "H02", title: "高檔廣度背離是否預示修正", name: "高檔廣度背離", verdict: "WATCHLIST", winRate: 57.8, avgReturn: 1.6, samples: 92 },
    { id: "H03", title: "產業排名前 3 是否具備延續性", name: "產業強勢延續", verdict: "PROMISING", winRate: 63.1, avgReturn: 2.4, samples: 211 },
    { id: "H04", title: "AI Score 高分股是否有後續優勢", name: "AI Score 因子", verdict: "WATCHLIST", winRate: 59.2, avgReturn: 1.9, samples: 176 }
  ]
};

export const stocks: StockMaster[] = [
  { ticker: "2330", name: "台積電", market: "TW", sector: "半導體" },
  { ticker: "2454", name: "聯發科", market: "TW", sector: "IC 設計" },
  { ticker: "3017", name: "奇鋐", market: "TW", sector: "散熱" },
  { ticker: "4991", name: "環宇-KY", market: "TW", sector: "化合物半導體" }
];

export const dailyPrices: DailyPrice[] = [
  { date: "2026-06-20", ticker: "2330", open: 980, high: 995, low: 975, close: 990, volume: 31200000 },
  { date: "2026-06-21", ticker: "2330", open: 990, high: 1005, low: 985, close: 1000, volume: 33600000 },
  { date: "2026-06-20", ticker: "3017", open: 560, high: 579, low: 552, close: 575, volume: 9800000 },
  { date: "2026-06-21", ticker: "3017", open: 576, high: 588, low: 570, close: 584, volume: 10300000 }
];
