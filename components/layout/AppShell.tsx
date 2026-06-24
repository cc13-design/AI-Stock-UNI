import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  ["/", "Integrated Dashboard"],
  ["/market", "Market Intelligence"],
  ["/sectors", "Sector Universe"],
  ["/stocks", "Stock Lab"],
  ["/reports", "AI Reports"],
  ["/backtest", "Backtest Lab"],
  ["/wuxing", "Wu Xing Cycle Lab"],
  ["/system", "System Pipeline"]
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_25%_10%,rgba(255,255,255,0.13),transparent_28%),radial-gradient(circle_at_80%_25%,rgba(209,196,170,0.12),transparent_24%),linear-gradient(135deg,#050505,#121212_50%,#050505)]" />
      <div className="pointer-events-none fixed inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="relative mx-auto flex min-h-screen max-w-[1500px] gap-5 px-4 py-5 lg:px-8">
        <aside className="hidden w-[280px] shrink-0 rounded-[34px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_24px_80px_rgba(0,0,0,.45)] backdrop-blur-2xl lg:block">
          <div className="mb-8 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-sm font-semibold">AS</div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">AI Stock</p>
              <h1 className="text-lg font-semibold">Universe v2</h1>
            </div>
          </div>
          <nav className="space-y-2">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className="block rounded-2xl border border-white/5 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/15 hover:bg-white/10 hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-3xl border border-white/10 bg-black/25 p-4 text-xs leading-5 text-zinc-400">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-zinc-500">Data Mode</p>
            Phase 11 pipeline-ready. Mock adapter first, database adapter after Supabase migration.
          </div>
        </aside>
        <section className="w-full min-w-0 pb-24">
          <header className="sticky top-4 z-20 mb-5 rounded-full border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-zinc-500">AI-Powered Market Intelligence</p>
                <p className="text-sm font-medium text-zinc-200">AI Stock Universe v2</p>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-zinc-400">Phase 11</span>
            </div>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
