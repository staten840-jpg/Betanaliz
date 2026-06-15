import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BetAnaliz Pro — Premium Futbol Ekspresslari",
  description: "AI tahlil, haftalik ekspress, burchak top, kartochkalar, hakam tahlili",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-bg text-white antialiased">{children}</body>
    </html>
  );
}
