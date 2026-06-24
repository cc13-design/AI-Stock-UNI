import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { integratedSnapshot } from "@/lib/mock-data";

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="mono-label">AI Reports</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">AI 報告中心</h1>
      <p className="mt-4 max-w-3xl text-zinc-400">Phase 4 的固定模板報告會接在這裡。AI 不自由發揮，只根據結構化訊號生成。</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {integratedSnapshot.reports.map((report) => (
          <GlassCard key={report.title} title={report.title} eyebrow={report.type}>
            <div className="metric-value text-5xl font-semibold">{report.confidence}</div>
            <div className="mt-2 text-sm text-zinc-500">Confidence · {report.status}</div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
