import { GlassCard } from "@/components/ui/GlassCard";

export function StockPanel({ stocks, snapshot }: { stocks?: any[]; snapshot?: any }) {
  const rows = stocks ?? snapshot?.stocks ?? [];
  return (
    <GlassCard title="Stock Lab Watchlist" eyebrow="AI Score Model">
      <div className="space-y-3">
        {rows.slice(0, 8).map((s: any, index: number) => (
          <div key={s.ticker ?? index} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <div>
              <p className="text-sm font-medium text-zinc-100">{s.ticker ?? s.symbol ?? "—"}</p>
              <p className="text-xs text-zinc-500">{s.name ?? s.company ?? "Stock"}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-100">{Number(s.aiScore ?? s.score ?? 0).toFixed(1)}</p>
              <p className="text-xs text-zinc-500">{s.status ?? s.signal ?? "Watch"}</p>
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-zinc-400">No watchlist data available.</p>}
      </div>
    </GlassCard>
  );
}
