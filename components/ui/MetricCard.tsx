export function MetricCard({ label, value, note }: { label: string; value: string | number; note: string }) {
  return (
    <div className="glass-soft p-4">
      <div className="mono-label">{label}</div>
      <div className="metric-value mt-3 text-3xl font-semibold text-white">{value}</div>
      <div className="mt-2 text-sm text-zinc-400">{note}</div>
    </div>
  );
}
