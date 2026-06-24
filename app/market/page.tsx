import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { MetricCard } from "@/components/ui/MetricCard";
import { integratedSnapshot } from "@/lib/mock-data";

const phases = ["Risk-On 擴張", "過熱加速", "高檔鈍化", "壓力累積", "急跌釋放", "止跌修復", "重新擴張"];

export default function MarketPage() {
  const market = integratedSnapshot.market;
  return (
    <AppShell>
      <div className="mono-label">Market Intelligence</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">市場七階段分類器</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">{market.summary}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <MetricCard label="Current Phase" value={market.phase} note={market.phaseCode} />
        <MetricCard label="Trend" value={market.trendScore} note="趨勢結構" />
        <MetricCard label="Pressure" value={market.pressureScore} note="市場壓力" />
        <MetricCard label="Breadth" value={market.breadthScore} note="市場廣度" />
      </div>
      <GlassCard className="mt-5" title="Phase Map" eyebrow="State Machine">
        <div className="grid gap-3 md:grid-cols-7">
          {phases.map((phase) => (
            <div key={phase} className={`glass-soft p-4 text-center text-sm ${phase === market.phase ? "bg-white/15 text-white" : "text-zinc-500"}`}>{phase}</div>
          ))}
        </div>
      </GlassCard>
    </AppShell>
  );
}
