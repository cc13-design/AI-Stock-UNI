import type { SectorSnapshot } from "@/lib/types";
import { ScoreBar } from "@/components/ui/ScoreBar";

export function SectorPanel({ sectors }: { sectors: SectorSnapshot[] }) {
  return (
    <div className="space-y-4">
      {sectors.map((sector) => (
        <div key={sector.name} className="glass-soft p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-white">{sector.name}</div>
              <div className="text-xs text-zinc-500">{sector.element} · {sector.stage}</div>
            </div>
            <div className="metric-value text-sm text-zinc-200">{sector.change > 0 ? "+" : ""}{sector.change}%</div>
          </div>
          <ScoreBar label="Strength" value={sector.score} />
        </div>
      ))}
    </div>
  );
}
