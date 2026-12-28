"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import WatchamVideoStrip from "./components/WatchamVideoStrip";
import InstallAppBanner from "./components/InstallAppBanner";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;
const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
};

const POPULAR_WATCH_BRANDS = [
  "Hublot",
  "Patek Philippe",
  "RADO",
  "Rolex",
  "Omega",
  "Cartier",
  "Seiko",
  "Tissot",
  "Casio",
  "Naviforce",
  "Curren",
] as const;

type WatchVariant = {
  label: string;
  swatch: string;
  image: string;
  gallery?: string[];
};

type WatchItem = {
  id: string;
  brand: string;
  name: string;
  category: string;
  specs: string;
  details: {
    movement: string;
    glass: string;
    material: string;
    water: string;
    clasp: string;
  };
  description: string;
  price: string;
  badge: string;
  badgeStyle: "gold" | "default";
  image: string;
  gallery?: string[];
  variants?: WatchVariant[];
};

const FEATURED_WATCHES: WatchItem[] = [
  {
    id: "hublot-classic-series",
    brand: "HUBLOT",
    name: "HUBLOT CLASSIC (GÖY / QARA / YAŞIL / TAM QARA)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    details: {
      movement: "Mexanika",
      glass: "Saffir şüşə",
      material: "Paslanmaz polad (rəngi getmir)",
      water: "Su keçirtmir",
      clasp: "Euro kilit",
    },
    description:
      "Parlaq boz və tam qara variantları olan mexaniki model. Rəng nöqtələri ilə fərqli siferblatlara keçid edə bilərsiniz.",
    price: "160 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5296608662648466052%20(1).jpg",
    gallery: [
      "/watches/5296608662648466052%20(1).jpg",
      "/watches/5296608662648466061%20(1).jpg",
      "/watches/5296608662648466049%20(1).jpg",
    ],
    variants: [
      { label: "Göy", swatch: "#1e3a8a", image: "/watches/5296608662648466052%20(1).jpg" },
      { label: "Qara", swatch: "#9ca3af", image: "/watches/5296608662648466062%20(1).jpg" },
      { label: "Yaşıl", swatch: "#14532d", image: "/watches/5296608662648466048%20(1).jpg" },
      { label: "Tam Qara", swatch: "#18181b", image: "/watches/5296608662648466056%20(1).jpg" },
    ],
  },
  {
    id: "patek-philippe-silver-green",
    brand: "PATEK PHILIPPE",
    name: "PATEK PHILIPPE (GÜMÜŞÜ KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Gümüşü korpus + qəhvəyi dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "PP Eurozamok",
    },
    description:
      "Tünd yaşıl siferblatlı və açıq mexanik pəncərəli Patek Philippe modeli.",
    price: "145 AZN",
    badge: "Sifariş et",
    badgeStyle: "gold",
    image: "/watches/5298860462462148568.jpg",
  },
  {
    id: "patek-philippe-gold-green",
    brand: "PATEK PHILIPPE",
    name: "PATEK PHILIPPE (QIZILI KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Qızılı korpus + qəhvəyi dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "PP Eurozamok",
    },
    description:
      "Qızılı korpus, tünd yaşıl siferblat və PP Eurozamok kilidi ilə klassik model.",
    price: "145 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5298856347883483619.jpg",
  },
  {
    id: "rado-automatic-open-heart",
    brand: "RADO",
    name: "RADO AUTOMATIC OPEN HEART",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Paslanmaz polad",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Açıq mexanik pəncərəli klassik RADO modeli.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5296604548069801069.jpg",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HomePage() {
  const [brandFilter, setBrandFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [orderModal, setOrderModal] = useState<{ watchName: string; price: string } | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("Gəncə");
  const [selectedWatch, setSelectedWatch] = useState<{
    images: string[];
    index: number;
    name: string;
    price: string;
    details: WatchItem["details"];
  } | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredWatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_WATCHES.filter((w) => {
      const okBrand =
        brandFilter === "all" ||
        w.brand.toLowerCase().includes(brandFilter.toLowerCase());
      if (!okBrand) return false;
      if (!q) return true;
      return (
        w.name.toLowerCase().includes(q) ||
        w.specs.toLowerCase().includes(q) ||
        w.price.toLowerCase().includes(q)
      );
    });
  }, [brandFilter, searchQuery]);

  useEffect(() => {
    if (!selectedWatch && !orderModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedWatch(null);
        setOrderModal(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedWatch, orderModal]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderModal) return;
    const text = [
      "Salam, WATCHAM sifariş:",
      `Model: ${orderModal.watchName} (${orderModal.price})`,
      customerName ? `Ad: ${customerName}` : null,
      `Şəhər: ${customerCity}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
    setOrderModal(null);
  };

  return (
    <div className="min-h-screen bg-[#0c0b09] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-[#d4af37]/25 bg-[#12100c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src={LOGO_IMAGE}
              alt="WATCHAM"
              className="h-9 w-9 rounded-full border border-[#e8cf7d]/70 bg-white object-cover"
            />
            <span className="font-serif text-lg tracking-[0.2em] text-[#e8cf7d]">
              WATCHAM
            </span>
          </Link>
          <a
            href={getWhatsAppUrl("Salam, WATCHAM saatları barədə məlumat istəyirəm.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-[#e8cf7d]/70 bg-[#d4af37]/15 px-4 py-2 text-xs font-medium text-[#f0d884]"
          >
            SİFARİŞ ET
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl text-zinc-100 sm:text-5xl">
            ZAMAN VƏ DƏQİQLİK <span className="text-[#e8cf7d]">ŞEDEVRLƏRİ</span>
          </h1>
          <p className="mt-4 text-sm text-zinc-300">
            Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="#kolleksiya"
              className="rounded bg-[#e8cf7d] px-5 py-2.5 text-xs font-semibold text-black"
            >
              KOLLEKSİYA
            </Link>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[#d4af37]/50 px-5 py-2.5 text-xs text-[#f0d884]"
            >
              Instagram
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src={HERO_WATCH_IMAGE}
            alt="WATCHAM"
            className="h-56 w-56 rounded-full border border-[#e8cf7d]/60 bg-white p-3 object-contain"
          />
        </div>
      </section>

      <section id="kolleksiya" className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6">
          <WatchamVideoStrip
            onSelectModel={(video) => {
              if (video.modelQuery) setSearchQuery(video.modelQuery);
            }}
          />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setBrandFilter("all")}
              className={`rounded-full px-3 py-1.5 text-xs ${
                brandFilter === "all" ? "bg-[#e8cf7d] text-black" : "bg-[#1a1610] text-zinc-300"
              }`}
            >
              Hamısı
            </button>
            {POPULAR_WATCH_BRANDS.slice(0, 4).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandFilter(b)}
                className={`rounded-full px-3 py-1.5 text-xs ${
                  brandFilter === b ? "bg-[#e8cf7d] text-black" : "bg-[#1a1610] text-zinc-300"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Axtar..."
            className="rounded-lg border border-[#d4af37]/30 bg-[#17140d] px-3 py-2 text-xs text-zinc-100"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {filteredWatches.map((w) => {
            const vIdx = selectedVariants[w.id
