import type { StockSnapshot } from "@/lib/types";

export function StockPanel({ stocks }: { stocks: StockSnapshot[] }) {
  return (
    <div className="space-y-3">
      {stocks.map((stock) => (
        <div key={stock.ticker} className="glass-soft grid gap-3 p-4 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">{stock.name}</span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs text-zinc-400">{stock.ticker}</span>
            </div>
            <div className="mt-1 text-xs text-zinc-500">{stock.sector} · {stock.signal}</div>
          </div>
          <div className="text-right">
            <div className="metric-value text-xl font-semibold text-white">{stock.aiScore.toFixed(2)}</div>
            <div className="text-xs text-zinc-500">AI Score</div>
          </div>
        </div>
      ))}
    </div>
  );
}
