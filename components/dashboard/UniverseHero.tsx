import type { IntegratedSnapshot } from "@/lib/types";

export function UniverseHero({ snapshot }: { snapshot: IntegratedSnapshot }) {
  return (
    <section className="glass relative min-h-[420px] overflow-hidden p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.15),transparent_33%)]" />
      <div className="relative z-10 flex h-full flex-col justify-between gap-10">
        <div>
          <div className="mono-label">AI-Powered Market Intelligence</div>
          <h1 className="mt-4 max-w-2xl text-5xl font-semibold tracking-[-0.06em] text-white md:text-6xl">AI Stock Universe</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">{snapshot.market.summary}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <div className="glass-soft p-4"><div className="mono-label">Market Phase</div><div className="mt-2 text-xl font-semibold">{snapshot.market.phase}</div></div>
          <div className="glass-soft p-4"><div className="mono-label">Pressure</div><div className="mt-2 text-xl font-semibold">{snapshot.market.pressureScore}</div></div>
          <div className="glass-soft p-4"><div className="mono-label">Breadth</div><div className="mt-2 text-xl font-semibold">{snapshot.market.breadthScore}</div></div>
          <div className="glass-soft p-4"><div className="mono-label">Risk Appetite</div><div className="mt-2 text-xl font-semibold">{snapshot.market.riskAppetiteScore}</div></div>
        </div>
      </div>
      <div className="pointer-events-none absolute right-10 top-20 h-60 w-60 orb-core rounded-full opacity-80" />
      <div className="orbit right-0 top-24 h-72 w-72" />
      <div className="orbit right-10 top-8 h-96 w-96" />
      <div className="orbit -right-4 top-4 h-[520px] w-[520px]" />
    </section>
  );
}
