import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { integratedSnapshot } from "@/lib/mock-data";

export default function BacktestPage() {
  return (
    <AppShell>
      <div className="mono-label">Backtest Lab</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">回測實驗室</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">假說必須驗證。漂亮的想法如果樣本太少或集中在某一年，就不能當成交易系統。</p>
      <div className="mt-8 space-y-4">
        {integratedSnapshot.backtests.map((test) => (
          <GlassCard key={test.id} title={`${test.id} · ${test.name}`} eyebrow={test.verdict}>
            <div className="grid gap-4 md:grid-cols-4">
              <div><div className="mono-label">Win Rate</div><div className="mt-2 text-3xl font-semibold">{test.winRate}%</div></div>
              <div><div className="mono-label">Avg Return</div><div className="mt-2 text-3xl font-semibold">{test.avgReturn}%</div></div>
              <div><div className="mono-label">Samples</div><div className="mt-2 text-3xl font-semibold">{test.samples}</div></div>
              <div><div className="mono-label">Verdict</div><div className="mt-2 text-3xl font-semibold">{test.verdict}</div></div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
