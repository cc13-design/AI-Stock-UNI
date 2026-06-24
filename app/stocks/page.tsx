import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { StockPanel } from "@/components/dashboard/StockPanel";
import { integratedSnapshot } from "@/lib/mock-data";

export default function StocksPage() {
  return (
    <AppShell>
      <div className="mono-label">Stock Lab</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">個股研究室</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">整合趨勢分數、風險分數、產業位置、五行組成與 AI 研究報告入口。</p>
      <GlassCard className="mt-8" title="Core Watchlist" eyebrow="AI Score Model">
        <StockPanel stocks={integratedSnapshot.stocks} />
      </GlassCard>
    </AppShell>
  );
}
