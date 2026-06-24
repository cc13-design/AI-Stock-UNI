export function UniverseHero({ snapshot }: { snapshot?: any }) {
  return (
    <section className="relative overflow-hidden rounded-[38px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,.10),rgba(255,255,255,.035))] p-6 shadow-[0_35px_110px_rgba(0,0,0,.55)] backdrop-blur-2xl lg:p-8">
      <div className="absolute right-[-80px] top-[-80px] h-72 w-72 rounded-full border border-white/10 bg-white/[0.06] blur-sm" />
      <div className="absolute bottom-[-130px] right-[18%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(220,210,190,.18),transparent_66%)]" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <p className="text-[10px] uppercase tracking-[0.36em] text-zinc-500">Integrated Dashboard</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-white lg:text-7xl">AI Stock Universe</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-300">
            {snapshot?.market?.summary ?? "市場壓力下降，風險偏好回升，主線集中於火性與 AI 相關供應鏈。基調偏多，但不適合無條件追高。"}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs text-zinc-200">Explore Market Insights</span>
            <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-zinc-400">Mock Adapter · Pipeline Ready</span>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[360px] rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.28),rgba(255,255,255,.06)_28%,rgba(0,0,0,.2)_62%,transparent_70%)] shadow-[inset_0_0_60px_rgba(255,255,255,.08),0_0_70px_rgba(255,255,255,.06)]">
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <div className="absolute inset-16 rounded-full border border-white/10" />
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-100 shadow-[0_0_30px_rgba(255,255,255,.8)]" />
        </div>
      </div>
    </section>
  );
}
