import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Stock Universe v2",
  description: "AI-powered market intelligence, sector rotation, backtest, and Wu Xing cycle research system."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
