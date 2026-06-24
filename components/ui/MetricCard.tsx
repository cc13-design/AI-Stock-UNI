import type { ReactNode } from "react";

type MetricCardProps = {
  label: string;
  value: string | number;
  note?: string;
  children?: ReactNode;
};

export function MetricCard({ label, value, note, children }: MetricCardProps) {
  return (
    <div className="glass-card metric-card rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-2xl backdrop-blur-xl">
      <div className="mono-label text-xs uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50">{value}</div>
      {note ? <div className="mt-2 text-sm leading-6 text-zinc-400">{note}</div> : null}
      {children}
    </div>
  );
}
