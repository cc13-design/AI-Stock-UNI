import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";

const steps = [
  "Provider Adapter",
  "Normalize & Validate",
  "Database / Cache",
  "Analysis Engine",
  "AI Report Generator",
  "Backtest Lab",
  "Next.js Frontend"
];

export default function SystemPage() {
  return (
    <AppShell>
      <div className="mono-label">System Pipeline</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">系統資料流</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">Phase 9 將前面各階段收斂成正式 App 結構。下一階段可接資料庫、排程與部署。</p>
      <GlassCard className="mt-8" title="Architecture Flow" eyebrow="Frontend to Engine">
        <div className="grid gap-3 md:grid-cols-7">
          {steps.map((step, index) => (
            <div key={step} className="glass-soft p-4 text-center">
              <div className="mx-auto mb-3 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-sm">{index + 1}</div>
              <div className="text-sm text-zinc-300">{step}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </AppShell>
  );
}
