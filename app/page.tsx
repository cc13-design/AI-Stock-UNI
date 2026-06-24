import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { MetricCard } from "@/components/ui/MetricCard";
import { UniverseHero } from "@/components/dashboard/UniverseHero";
import { SectorPanel } from "@/components/dashboard/SectorPanel";
import { StockPanel } from "@/components/dashboard/StockPanel";
import { WuxingPanel } from "@/components/dashboard/WuxingPanel";
import { integratedSnapshot } from "@/lib/mock-data";

export default function HomePage() {
  const snapshot = integratedSnapshot;
  return (
    <AppShell>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mono-label">Phase 9 · Next.js Integrated App</div>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">Integrated Dashboard</h1>
        </div>
        <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-300">{snapshot.mode}</div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.55fr_0.9fr]">
        <UniverseHero snapshot={snapshot} />
        <GlassCard title="Sector Strength" eyebrow="Rotation Engine">
          <SectorPanel sectors={snapshot.sectors.slice(0, 5)} />
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-4">
        <MetricCard label="Trend Score" value={snapshot.market.trendScore} note="中期趨勢仍偏強" />
        <MetricCard label="Pressure Score" value={snapshot.market.pressureScore} note="壓力偏低，不代表無風險" />
        <MetricCard label="Breadth Score" value={snapshot.market.breadthScore} note="廣度回升但未全面擴散" />
        <MetricCard label="Risk Appetite" value={snapshot.market.riskAppetiteScore} note="資金風險偏好改善" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_0.82fr]">
        <GlassCard title="Stock Lab Watchlist" eyebrow="AI Score">
          <StockPanel stocks={snapshot.stocks} />
        </GlassCard>
        <GlassCard title="Wu Xing Cycle" eyebrow="Cycle Research">
          <WuxingPanel wuxing={snapshot.wuxing} />
        </GlassCard>
      </div>
    </AppShell>
  );
}
