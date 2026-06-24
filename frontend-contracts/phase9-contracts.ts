export type Phase9ApiHealthResponse = {
  ok: boolean;
  adapter: {
    provider: string;
    mode: string;
    health: "ok" | "warning" | "error";
    lastRefresh: string;
    freshnessMinutes: number;
    notes: string;
  };
  snapshot: unknown;
};

export type Phase9StocksResponse = {
  market: string;
  rows: Array<{
    ticker: string;
    name: string;
    market: string;
    sector: string;
    element: string;
  }>;
};

export type Phase9DailyPricesResponse = {
  ticker: string;
  rows: Array<{
    date: string;
    ticker: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }>;
};
