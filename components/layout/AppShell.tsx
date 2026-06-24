import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="page-shell">
      <Sidebar />
      <div className="min-w-0">{children}</div>
    </main>
  );
}
