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
const BRANDS = ["Hublot", "Patek Philippe", "RADO", "Rolex", "Casio"] as const;

type WatchItem = {
  id: string;
  brand: string;
  name: string;
  specs: string;
  price: string;
  image: string;
  variants?: { label: string; swatch: string; image: string }[];
};

const WATCHES: WatchItem[] = [
  {
    id: "hublot",
    brand: "Hublot",
    name: "HUBLOT CLASSIC",
    specs: "Mexanika · Saffir şüşə · Polad",
    price: "160 AZN",
    image: "/watches/5296608662648466052%20(1).jpg",
    variants: [
      { label: "Göy", swatch: "#1e3a8a", image: "/watches/5296608662648466052%20(1).jpg" },
      { label: "Qara", swatch: "#18181b", image: "/watches/5296608662648466056%20(1).jpg" },
    ],
  },
  {
    id: "patek",
    brand: "Patek Philippe",
    name: "PATEK PHILIPPE",
    specs: "Mexanika · Dəri kəmər · PP Eurozamok",
    price: "145 AZN",
    image: "/watches/5298860462462148568.jpg",
  },
  {
    id: "rado",
    brand: "RADO",
    name: "RADO AUTOMATIC",
    specs: "Polad · Mineral şüşə · Rəngi getmir",
    price: "95 AZN",
    image: "/watches/5296604548069801069.jpg",
  },
];

const wa = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;export default function HomePage() {
  const [brand, setBrand] = useState("all");
  const [q, setQ] = useState("");
  const [varMap, setVarMap] = useState<Record<string, number>>({});
  const [order, setOrder] = useState<{ name: string; price: string } | null>(null);
  const [name, setName] = useState("");
  const touchX = useRef<number | null>(null);

  const list = useMemo(
    () =>
      WATCHES.filter(
        (w) =>
          (brand === "all" || w.brand === brand) &&
          (!q.trim() || w.name.toLowerCase().includes(q.trim().toLowerCase()))
      ),
    [brand, q]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOrder(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#0c0b09] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-[#d4af37]/25 bg-[#12100c]/95 px-4 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src={LOGO_IMAGE} alt="WATCHAM" className="h-8 w-8 rounded-full bg-white object-cover" />
            <span className="font-serif tracking-[0.2em] text-[#e8cf7d]">WATCHAM</span>
          </Link>
          <a href={wa("Salam, WATCHAM sifariş")} target="_blank" rel="noreferrer" className="rounded border border-[#e8cf7d]/60 px-3 py-1.5 text-xs text-[#f0d884]">
            WhatsApp
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl">ZAMAN VƏ DƏQİQLİK <span className="text-[#e8cf7d]">WATCHAM</span></h1>
          <p className="mt-3 text-sm text-zinc-300">Gəncə, Bakı və bölgələrə çatdırılma.</p>
        </div>
        <img src={HERO_WATCH_IMAGE} alt="WATCHAM" className="mx-auto h-44 w-44 rounded-full bg-white p-3 object-contain" />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <WatchamVideoStrip onSelectModel={(v) => v.modelQuery && setQ(v.modelQuery)} />
        <div className="my-5 flex flex-wrap gap-2">
          <button onClick={() => setBrand("all")} className={`rounded-full px-3 py-1 text-xs ${brand === "all" ? "bg-[#e8cf7d] text-black" : "bg-[#191610]"}`}>Hamısı</button>
          {BRANDS.map((b) => (
            <button key={b} onClick={() => setBrand(b)} className={`rounded-full px-3 py-1 text-xs ${brand === b ? "bg-[#e8cf7d] text-black" : "bg-[#191610]"}`}>{b}</button>
          ))}
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Axtar..." className="ml-auto rounded border border-[#d4af37]/30 bg-[#14120d] px-3 py-1 text-xs" />
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {list.map((w) => {
            const idx = varMap[w.id] ?? 0;
            const img = w.variants?.[idx]?.image ?? w.image;
            return (
              <div key={w.id} className="rounded-xl border border-[#d4af37]/25 bg-[#17140d] p-3">
                <img src={img} alt={w.name} className="h-40 w-full rounded-lg bg-black object-cover" />
                <h2 className="mt-2 font-serif text-sm">{w.name}</h2>
                <p className="text-[11px] text-zinc-400">{w.specs}</p>
                {w.variants && (
                  <div className="mt-2 flex gap-1.5">
                    {w.variants.map((v, i) => (
                      <button key={v.label} onClick={() => setVarMap((p) => ({ ...p, [w.id]: i }))} className="h-4 w-4 rounded-full border border-white/50" style={{ background: v.swatch }} />
                    ))}
                  </div>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#f0d884]">{w.price}</span>
                  <button onClick={() => setOrder({ name: w.name, price: w.price })} className="rounded bg-[#e8cf7d] px-3 py-1 text-xs font-semibold text-black">Sifariş</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#d4af37]/20 py-6 text-center text-xs text-zinc-400">
        WATCHAM · © {CURRENT_YEAR} · <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer" className="text-[#e8cf7d]">TikTok</a>
      </footer>

      {order && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setOrder(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              window.open(wa(`Salam, ${order.name} (${order.price}) — ${name}`), "_blank", "noreferrer");
              setOrder(null);
            }}
            className="w-full max-w-sm space-y-3 rounded-xl border border-[#e8cf7d]/40 bg-[#14120d] p-4"
          >
            <p className="font-serif text-[#f5df8e]">{order.name} — {order.price}</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad və şəhər" className="w-full rounded border border-[#d4af37]/30 bg-black px-3 py-2 text-xs" />
            <button type="submit" className="w-full rounded bg-[#e8cf7d] py-2 text-xs font-semibold text-black">WhatsApp-a göndər</button>
          </form>
        </div>
      )}

      <InstallAppBanner />
    </div>
  );
}
