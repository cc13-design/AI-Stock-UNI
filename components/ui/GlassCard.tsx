import type { ReactNode } from "react";

type GlassCardProps = {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
};

export function GlassCard({ title, eyebrow, children, className = "" }: GlassCardProps) {
  return (
    <section className={`glass p-6 ${className}`}>
      {(title || eyebrow) && (
        <header className="mb-5 flex items-start justify-between gap-4">
          <div>
            {eyebrow && <div className="mono-label mb-2">{eyebrow}</div>}
            {title && <h2 className="text-xl font-semibold tracking-[-0.03em] text-white">{title}</h2>}
          </div>
        </header>
      )}
      {children}
    </section>
  );
}
