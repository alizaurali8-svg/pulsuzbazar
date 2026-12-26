import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PulsuzBazar — 0 AZN Elan Platforması",
  description:
    "Azərbaycanda hər şeyin pulsuz paylaşıldığı elan saytı. Ehtiyacı olan gəlib götürsün.",
};google: "8xhfdo9Yq8Vj7y3J68Dj2GMNJ1QHZoqf1rqxEDIJ9Rs",
  },keywords: ["pulsuzbazar", "pulsuz elanlar", "azərbaycan", "pulsuz əşyalar"]

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
