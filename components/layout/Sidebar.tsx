const navItems = [
  ["/", "Integrated Dashboard"],
  ["/market", "Market Intelligence"],
  ["/sectors", "Sector Universe"],
  ["/stocks", "Stock Lab"],
  ["/reports", "AI Reports"],
  ["/backtest", "Backtest Lab"],
  ["/wuxing", "Wu Xing Cycle Lab"],
  ["/system", "System Pipeline"]
];

export function Sidebar() {
  return (
    <aside className="sidebar glass sticky top-6 h-[calc(100vh-48px)] p-5">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-lg font-semibold">AS</div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.24em]">AI Stock</div>
          <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">Universe v2</div>
        </div>
      </div>
      <nav className="space-y-2">
        {navItems.map(([href, label]) => (
          <a key={href} href={href} className="block rounded-2xl border border-white/0 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/15 hover:bg-white/10 hover:text-white">
            {label}
          </a>
        ))}
      </nav>
      <div className="mt-8 glass-soft p-4">
        <div className="mono-label">Data Mode</div>
        <div className="mt-3 text-sm text-zinc-200">Mock Adapter</div>
        <div className="mt-2 text-xs leading-5 text-zinc-500">Phase 9 已具備 Next.js API Routes；Phase 10 可接真實資料庫與排程。</div>
      </div>
    </aside>
  );
}
