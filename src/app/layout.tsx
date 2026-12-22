import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "RP Tattoo Studio", description: "Custom tattoo studio. Every design drawn from scratch." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500;600;700;900&family=Archivo:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
