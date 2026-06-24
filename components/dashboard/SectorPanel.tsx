import { GlassCard } from "@/components/ui/GlassCard";

export function SectorPanel({ sectors, snapshot }: { sectors?: any[]; snapshot?: any }) {
  const rows = sectors ?? snapshot?.sectors ?? [];
  return (
    <GlassCard title="Sector Strength" eyebrow="Rotation Engine">
      <div className="space-y-3">
        {rows.slice(0, 7).map((s: any, index: number) => {
          const score = Number(s.score ?? s.strength ?? s.value ?? 50);
          return (
            <div key={s.name ?? index}>
              <div className="mb-1 flex justify-between text-xs text-zinc-400"><span>{s.name ?? s.sector ?? "Sector"}</span><span>{score.toFixed(1)}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-zinc-200/70" style={{ width: `${Math.max(6, Math.min(100, score))}%` }} /></div>
            </div>
          );
        })}
        {rows.length === 0 && <p className="text-sm text-zinc-400">No sector snapshot available.</p>}
      </div>
    </GlassCard>
  );
}
