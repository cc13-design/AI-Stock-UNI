import type { IntegratedSnapshot } from "@/lib/types";
import { ScoreBar } from "@/components/ui/ScoreBar";

export function WuxingPanel({ wuxing }: { wuxing: IntegratedSnapshot["wuxing"] }) {
  return (
    <div>
      <div className="glass-soft mb-5 p-4">
        <div className="mono-label">Cycle Context</div>
        <div className="mt-3 text-lg font-semibold text-white">{wuxing.cycle}</div>
        <div className="mt-1 text-sm text-zinc-500">{wuxing.year} · {wuxing.month} · 主氣 {wuxing.dominantQi}</div>
      </div>
      <div className="space-y-4">
        {wuxing.elementScores.map((row) => (
          <ScoreBar key={row.element} label={`${row.element} · ${row.state}`} value={row.score} />
        ))}
      </div>
    </div>
  );
}
