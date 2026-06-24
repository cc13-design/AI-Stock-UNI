import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectorPanel } from "@/components/dashboard/SectorPanel";
import { integratedSnapshot } from "@/lib/mock-data";

export default function SectorsPage() {
  return (
    <AppShell>
      <div className="mono-label">Sector Universe</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">產業宇宙</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">以產業強度、資金流、階段與五行組成形成輪動雷達。</p>
      <GlassCard className="mt-8" title="Sector Rotation Ranking" eyebrow="Phase 3 Engine">
        <SectorPanel sectors={integratedSnapshot.sectors} />
      </GlassCard>
    </AppShell>
  );
}
