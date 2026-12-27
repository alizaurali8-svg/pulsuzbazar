import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WATCHAM — Saat Kolleksiyası",
  description:
    "Saffir və mineral şüşə, paslanmaz polad və mexaniki qol saatları. Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "WATCHAM",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0b09",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az">
      <body className="bg-[#0c0b09] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
