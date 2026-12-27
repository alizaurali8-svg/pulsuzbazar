import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WATCHAM — Lüks Saat Kolleksiyası",
  description:
    "Kişi qol saatları: RADO Automatic mexaniki modellər, polad korpus, mineral şüşə. Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#0a0a0c] font-sans text-zinc-100 antialiased selection:bg-[#d4af37]/30 selection:text-[#f5e1a4]">
        {children}
      </body>
    </html>
  );
}
