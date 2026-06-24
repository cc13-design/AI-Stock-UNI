export function ScoreBar({ label, value, detail }: { label: string; value: number; detail?: string }) {
  const width = `${Math.max(0, Math.min(100, value))}%`;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="text-zinc-300">{label}</span>
        <span className="metric-value text-zinc-100">{value.toFixed(1)}</span>
      </div>
      <div className="bar-track h-2"><div className="bar-fill" style={{ width }} /></div>
      {detail && <div className="text-xs text-zinc-500">{detail}</div>}
    </div>
  );
}
