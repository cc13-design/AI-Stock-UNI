import type { ReactNode } from "react";

type GlassCardProps = {
  children?: ReactNode;
  className?: string;
  title?: string;
  eyebrow?: string;
};

export function GlassCard({ children, className = "", title, eyebrow }: GlassCardProps) {
  return (
    <section className={`rounded-[28px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl ${className}`}>
      {(eyebrow || title) && (
        <div className="mb-4">
          {eyebrow && <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">{eyebrow}</p>}
          {title && <h2 className="mt-1 text-lg font-semibold text-zinc-100">{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}
