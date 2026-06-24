import { GlassCard } from "@/components/ui/GlassCard";

export function WuxingPanel({ wuxing, snapshot }: { wuxing?: any; snapshot?: any }) {
  const data = wuxing ?? snapshot?.wuxing ?? {};
  return (
    <GlassCard title="Wu Xing Cycle" eyebrow="Cycle Context">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-zinc-50">{data.cycle ?? "下元九紫離火運"}</h3>
          <p className="mt-2 text-sm text-zinc-400">{data.context ?? "丙午年・乙未月・主氣 火"}</p>
          <p className="mt-4 text-xs leading-6 text-zinc-500">五行週期作為假說生成器，後續交由 Backtest Lab 驗證。</p>
        </div>
        <div className="grid h-28 w-28 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-3xl font-semibold text-zinc-100 shadow-[inset_0_0_50px_rgba(255,255,255,.08)]">火</div>
      </div>
    </GlassCard>
  );
}
