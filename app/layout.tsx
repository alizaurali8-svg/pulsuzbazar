import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://watcham.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "WATCHAM — Kişi və Qadın Qol Saatları",
    template: "%s | WATCHAM",
  },
  description:
    "WATCHAM — Hublot, Patek Philippe və RADO qol saatları. Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.",
  openGraph: {
    title: "WATCHAM — Qol Saatları",
    description:
      "Saffir və mineral şüşə, paslanmaz polad və mexaniki saatlar. WhatsApp sifariş: +994558202244.",
    url: SITE_URL,
    siteName: "WATCHAM",
    locale: "az_AZ",
    type: "website",
    images: [
      {
        url: "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png",
        alt: "WATCHAM loqo",
      },
    ],
  },
  verification: {
    google: "8xhfdo9Yq8Vj7y3J68Dj2GMNJ1QHZoqf1rqxEDIJ9Rs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className="bg-[#0c0b09] text-zinc-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "WATCHAM",
              alternateName: "watcham.az",
              url: SITE_URL,
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
