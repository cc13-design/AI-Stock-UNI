import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { WuxingPanel } from "@/components/dashboard/WuxingPanel";
import { integratedSnapshot } from "@/lib/mock-data";

export default function WuxingPage() {
  return (
    <AppShell>
      <div className="mono-label">Wu Xing Cycle Lab</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">五行週期研究實驗室</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">三元九運、流年流月、五行生剋耗洩，只作為市場假說生成器；最終仍送進回測驗證。</p>
      <GlassCard className="mt-8" title="Cycle Context" eyebrow="Phase 6 Engine">
        <WuxingPanel wuxing={integratedSnapshot.wuxing} />
      </GlassCard>
    </AppShell>
  );
}
