import type { Metadata } from "next";
import "./globals.css";

const LOGO_URL = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

export const metadata: Metadata = {
  title: "WATCHAM — Kişi və Qadın Qol Saatları",
  description:
    "Polad material, mineral şüşə və mexaniki işləmə ilə seçilmiş kişi və qadın qol saatları. Rəngi getmir. WhatsApp sifariş: +994558202244.",
  keywords: [
    "WATCHAM",
    "RADO saat",
    "kişi qol saatı",
    "qadın qol saatı",
    "mexaniki saat",
    "Gəncə saat",
    "Bakı saat",
    "Azərbaycan saat satışı",
  ],
  icons: {
    icon: LOGO_URL,
    apple: LOGO_URL,
  },
  openGraph: {
    title: "WATCHAM — Kişi və Qadın Qol Saatları",
    description:
      "Polad material, mineral şüşə və mexaniki işləmə ilə seçilmiş kişi və qadın qol saatları. WhatsApp: +994558202244.",
    siteName: "WATCHAM",
    locale: "az_AZ",
    type: "website",
    images: [
      {
        url: LOGO_URL,
        width: 800,
        height: 800,
        alt: "WATCHAM loqo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" className="scroll-smooth">
      <body className="bg-[#0a0a0c] text-zinc-100 antialiased selection:bg-[#d4af37]/30 selection:text-[#e8cf7d]">
        {children}
      </body>
    </html>
  );
}
