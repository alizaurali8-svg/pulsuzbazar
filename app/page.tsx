"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import WatchamVideoStrip from "./components/WatchamVideoStrip";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;
const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
};

const BRANDS = [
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

const WATCHES: WatchItem[] = [
  {
    id: "hublot-classic",
    brand: "Hublot",
    name: "HUBLOT CLASSIC",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Euro kilit",
    details: {
      movement: "Mexanika",
      glass: "Saffir şüşə",
      material: "Paslanmaz polad (rəngi getmir)",
      water: "Su keçirtmir",
      clasp: "Euro kilit",
    },
    description:
      "Göy, qara, yaşıl və tam qara variantları olan mexaniki model. Rəng nöqtələri ilə dəyişə bilərsiniz.",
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
    id: "patek-silver",
    brand: "Patek Philippe",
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
      "Tünd yaşıl siferblatlı və açıq mexanik pəncərəli klassik model.",
    price: "145 AZN",
    badge: "Sifariş et",
    badgeStyle: "gold",
    image: "/watches/5298860462462148568.jpg",
  },
  {
    id: "patek-gold",
    brand: "Patek Philippe",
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
      "Qızılı korpus, tünd yaşıl siferblat və PP Eurozamok kilidi ilə.",
    price: "145 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5298856347883483619.jpg",
  },
  {
    id: "rado-open-heart",
    brand: "RADO",
    name: "RADO AUTOMATIC OPEN HEART",
    category: "Kişi qol saatı",
    specs: "Paslanmaz polad · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Paslanmaz polad",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Açıq mexanik pəncərəli, gündəlik və rəsmi kombinlər üçün ideal model.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5296604548069801069.jpg",
  },
];

const FAQ_ITEMS = [
  {
    q: "Rəngi gedirmi?",
    a: "Polad korpus gündəlik istifadəyə uyğundur; kimyəvi maddələrlə birbaşa təmasdan qoruyun.",
  },
  {
    q: "Çatdırılma necədir?",
    a: "Gəncə, Bakı və bölgələrə sürətli çatdırılma; sifariş WhatsApp-da təsdiqlənir.",
  },
  {
    q: "Sifariş necə verilir?",
    a: "Modeldə Sifariş et düyməsinə basın və ya birbaşa +994558202244 nömrəsinə yazın.",
  },
];

const wa = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

function InlineInstallBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 mx-auto flex max-w-md items-center justify-between gap-2 rounded-xl border border-[#e8cf7d]/55 bg-[#16130d]/95 px-3.5 py-2.5 text-xs text-zinc-200 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md">
      <div className="min-w-0">
        <p className="font-semibold text-[#f5df8e]">WATCHAM</p>
        <p className="truncate text-[11px] text-zinc-300">
          Sürətli sifariş və əlaqə üçün yazın
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <a
          href={wa("Salam, WATCHAM saatları barədə məlumat almaq istəyirəm.")}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-3 py-1.5 text-[11px] font-bold text-black"
        >
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Bağla"
          className="rounded-lg border border-zinc-700 px-2 py-1.5 text-[11px] text-zinc-300"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [brand, setBrand] = useState("all");
  const [q, setQ] = useState("");
  const [varMap, setVarMap] = useState<Record<string, number>>({});
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [wristCm, setWristCm] = useState("18");
  const [order, setOrder] = useState<{ name: string; price: string } | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [city, setCity] = useState("Gəncə");
  const [preview, setPreview] = useState<{
    images: string[];
    index: number;
    name: string;
    price: string;
    details: WatchItem["details"];
  } | null>(null);
  const touchX = useRef<number | null>(null);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return WATCHES.filter((w) => {
      const okBrand = brand === "all" || w.brand.toLowerCase() === brand.toLowerCase();
      if (!okBrand) return false;
      if (!query) return true;
      return (
        w.name.toLowerCase().includes(query) ||
        w.specs.toLowerCase().includes(query) ||
        w.price.toLowerCase().includes(query)
      );
    });
  }, [brand, q]);

  const wristAdvice = useMemo(() => {
    const v = Number(wristCm);
    if (!v || Number.isNaN(v)) return "Bilək ölçünüzü (sm) daxil edin.";
    if (v < 16.5) return "İncə bilək: dəri kəmərli Patek modelləri daha rahat oturur.";
    if (v <= 19.5) return "Standart bilək: bütün modellər uyğundur.";
    return "Geniş bilək: əlavə bənd üçün WhatsApp-da qeyd edin.";
  }, [wristCm]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOrder(null);
        setPreview(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleSave = (id: string) =>
    setSavedIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0c0b09] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-[#d4af37]/25 bg-[#12100c]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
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

          <nav className="hidden items-center gap-6 text-xs tracking-[0.18em] text-zinc-300 md:flex">
            <a href="#kolleksiya" className="hover:text-[#e8cf7d]">KOLLEKSİYA</a>
            <a href="#olcu" className="hover:text-[#e8cf7d]">ÖLÇÜ</a>
            <a href="#faq" className="hover:text-[#e8cf7d]">SUALLAR</a>
          </nav>

          <div className="flex items-center gap-2">
            {savedIds.length > 0 && (
              <span className="rounded border border-[#e8cf7d]/50 bg-[#d4af37]/15 px-2.5 py-1.5 text-[11px] text-[#f5df8e]">
                ♥ {savedIds.length}
              </span>
            )}
            <a
              href={wa("Salam, WATCHAM saatları barədə məlumat istəyirəm.")}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-[#e8cf7d]/70 bg-[#d4af37]/15 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#f0d884] transition hover:bg-[#d4af37] hover:text-black"
            >
              SİFARİŞ ET
            </a>
          </div>
        </div>
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e8cf7d]/80 to-transparent" />
      </header>

      <section className="border-b border-[#d4af37]/20 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.16),transparent_65%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div className="text-center lg:text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] tracking-[0.22em] text-[#e8cf7d]">
              ✦ SAATÇILIQ SƏNƏTİ ✦
            </div>
            <h1 className="font-serif text-3xl leading-tight sm:text-5xl">
              ZAMAN VƏ DƏQİQLİK{" "}
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f5df8e] to-[#c79a2b] bg-clip-text text-transparent">
                ŞEDEVRLƏRİ
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 lg:mx-0">
              Saffir və mineral şüşə, paslanmaz polad və mexaniki dəqiqlik.
              Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#kolleksiya"
                className="rounded bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-6 py-2.5 text-xs font-semibold tracking-[0.15em] text-black"
              >
                KOLLEKSİYA
              </a>
              <a
                href={wa("Salam, saat seçimi üçün kömək istəyirəm.")}
                target="_blank"
                rel="noreferrer"
                className="rounded border border-[#d4af37]/50 bg-[#18140d] px-6 py-2.5 text-xs font-medium tracking-[0.15em] text-[#f0d884]"
              >
                WHATSAPP
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#e8cf7d]/60 bg-gradient-to-b from-[#d4af37]/25 to-transparent p-3 shadow-[0_0_60px_rgba(212,175,55,0.25)] sm:h-64 sm:w-64">
              <div className="h-full w-full overflow-hidden rounded-full border border-[#d4af37]/40 bg-white p-3">
                <img src={HERO_WATCH_IMAGE} alt="WATCHAM" className="h-full w-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kolleksiya" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <WatchamVideoStrip
            onSelectModel={(v) => {
              if (v.modelQuery) setQ(v.modelQuery);
            }}
          />
        </div>

        <div className="mb-6 flex flex-col gap-3 border-b border-[#d4af37]/20 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setBrand("all")}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                brand === "all"
                  ? "border-[#e8cf7d] bg-[#d4af37] font-semibold text-black"
                  : "border-[#d4af37]/30 bg-[#17140d] text-zinc-300"
              }`}
            >
              Hamısı
            </button>
            <select
              value={brand === "all" ? "" : brand}
              onChange={(e) => setBrand(e.target.value || "all")}
              className="rounded-full border border-[#d4af37]/40 bg-[#17140d] px-3.5 py-1.5 text-xs text-[#f0d884]"
            >
              <option value="">Marka seç ({BRANDS.length})</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Axtar: Hublot, Rado, 95..."
            className="w-full rounded-lg border border-[#d4af37]/30 bg-[#17140d] px-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 sm:w-64"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {filtered.map((w) => {
            const vIdx = varMap[w.id] ?? 0;
            const variant = w.variants?.[vIdx];
            const img = variant?.image ?? w.image;
            const title = variant ? `${w.name} (${variant.label.toUpperCase()})` : w.name;
            const saved = savedIds.includes(w.id);

            return (
              <div
                key={w.id}
                className="flex flex-col justify-between rounded-xl border border-[#d4af37]/25 bg-gradient-to-b from-[#1a1610] to-[#12110e] p-3 transition hover:border-[#e8cf7d]/60 sm:p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#d4af37]">{w.category}</span>
                    <button
                      type="button"
                      onClick={() => toggleSave(w.id)}
                      className={`rounded px-1.5 py-0.5 text-[10px] ${
                        saved ? "bg-[#e8cf7d] font-semibold text-black" : "border border-[#d4af37]/30 text-zinc-300"
                      }`}
                    >
                      {saved ? "♥" : "♡"}
                    </button>
                  </div>

                  <h2 className="mt-1 line-clamp-2 font-serif text-xs text-zinc-100 sm:text-sm">{title}</h2>
                  <p className="mt-1 line-clamp-2 text-[10px] text-zinc-400">{w.specs}</p>

                  {w.variants && (
                    <div className="mt-2 flex gap-1.5">
                      {w.variants.map((v, i) => (
                        <button
                          key={v.label}
                          type="button"
                          onClick={() => setVarMap((p) => ({ ...p, [w.id]: i }))}
                          title={v.label}
                          className={`h-4 w-4 rounded-full border ${
                            i === vIdx ? "scale-110 border-[#f5df8e] ring-2 ring-[#e8cf7d]/50" : "border-white/30"
                          }`}
                          style={{ backgroundColor: v.swatch }}
                        />
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setPreview({
                        images: w.gallery?.length ? w.gallery : [img],
                        index: 0,
                        name: title,
                        price: w.price,
                        details: w.details,
                      })
                    }
                    className="mt-3 block aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#d4af37]/20 bg-black"
                  >
                    <img src={img} alt={title} className="h-full w-full object-cover transition hover:scale-105" />
                  </button>

                  <p className="mt-2.5 line-clamp-2 text-[11px] text-zinc-300/85">{w.description}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#d4af37]/20 pt-3">
                  <span className="text-sm font-semibold text-[#f0d884]">{w.price}</span>
                  <button
                    type="button"
                    onClick={() => setOrder({ name: title, price: w.price })}
                    className={`rounded px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                      w.badgeStyle === "gold"
                        ? "bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] text-black"
                        : "border border-[#d4af37]/40 bg-[#1c1811] text-[#f0d884]"
                    }`}
                  >
                    {w.badge}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="olcu" className="border-t border-[#d4af37]/20 bg-[#13110d] py-12">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#d4af37]/25 bg-[#18150f] p-5">
            <p className="text-[10px] tracking-[0.2em] text-[#d4af37]">ÖLÇÜ BƏLƏDÇİSİ</p>
            <h2 className="mt-1 font-serif text-xl text-zinc-100">Bilək Ölçüsü</h2>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                value={wristCm}
                onChange={(e) => setWristCm(e.target.value)}
                className="w-24 rounded-lg border border-[#d4af37]/40 bg-[#0d0b08] px-3 py-2 text-sm text-[#f5df8e]"
              />
              <span className="text-xs text-zinc-400">sm</span>
            </div>
            <p className="mt-3 text-xs text-zinc-300">{wristAdvice}</p>
          </div>

          <div id="faq" className="space-y-2.5">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="rounded-xl border border-[#d4af37]/25 bg-[#17140e] p-4">
                <summary className="cursor-pointer list-none text-sm font-medium text-[#f0d884]">{item.q}</summary>
                <p className="mt-2 text-xs text-zinc-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#d4af37]/25 bg-[#0b0a08] py-7 text-center text-xs text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
          <span className="font-serif tracking-[0.2em] text-[#e8cf7d]">WATCHAM · © {CURRENT_YEAR}</span>
          <div className="flex gap-4">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-[#e8cf7d]">Instagram</a>
            <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer" className="hover:text-[#e8cf7d]">TikTok</a>
            <a href={wa("Salam, WATCHAM")} target="_blank" rel="noreferrer" className="text-[#f0d884]">WhatsApp</a>
          </div>
        </div>
      </footer>

      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setPreview(null)}>
          <div
            className="w-full max-w-xl rounded-2xl border border-[#e8cf7d]/40 bg-[#14120d] p-4"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const diff = touchX.current - (e.changedTouches[0]?.clientX ?? 0);
              if (Math.abs(diff) > 40) {
                setPreview((p) => p ? { ...p, index: (p.index + 1) % p.images.length } : null);
              }
              touchX.current = null;
            }}
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-serif text-base text-[#f5df8e]">{preview.name} — {preview.price}</h3>
              <button type="button" onClick={() => setPreview(null)} className="text-xs text-zinc-300">✕</button>
            </div>
            <img src={preview.images[preview.index]} alt={preview.name} className="h-72 w-full rounded-xl bg-black object-contain" />
            <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] text-zinc-300">
              <div className="rounded bg-[#1b1710] p-2">{preview.details.movement}</div>
              <div className="rounded bg-[#1b1710] p-2">{preview.details.glass}</div>
              <div className="rounded bg-[#1b1710] p-2">{preview.details.clasp}</div>
            </div>
          </div>
        </div>
      )}

      {order && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setOrder(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              window.open(wa(`Salam, WATCHAM sifariş: ${order.name} (${order.price}) | Ad: ${customerName} | Şəhər: ${city} | Bilək: ${wristCm} sm`), "_blank", "noreferrer");
              setOrder(null);
            }}
            className="w-full max-w-md space-y-3 rounded-2xl border border-[#e8cf7d]/40 bg-[#14120d] p-5"
          >
            <h3 className="font-serif text-lg text-[#f5df8e]">{order.name} — {order.price}</h3>
            <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Adınız" className="w-full rounded-lg border border-[#d4af37]/30 bg-[#0d0b08] px-3 py-2 text-xs" />
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Şəhər" className="w-full rounded-lg border border-[#d4af37]/30 bg-[#0d0b08] px-3 py-2 text-xs" />
            <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] py-2.5 text-xs font-semibold text-black">
              WhatsApp-a Göndər
            </button>
          </form>
        </div>
      )}

      <InlineInstallBanner />
    </div>
  );
}
