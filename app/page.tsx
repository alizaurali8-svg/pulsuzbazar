"use client";

import React, { useState } from "react";

type WatchColor = {
  name: string;
  hex: string;
};

type WatchProduct = {
  id: string;
  category: string;
  name: string;
  specs: string;
  description: string;
  price: number;
  badge?: string;
  images: string[];
  colors?: WatchColor[];
};

const WHATSAPP_NUMBER = "994558202244";

const INITIAL_WATCHES: WatchProduct[] = [
  {
    id: "hublot-classic",
    category: "KİŞİ QOL SAATI",
    name: "HUBLOT CLASSIC (QARA (BOZ KORPUS))",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    description:
      "Parlaq boz və tam qara variantları olan mexaniki model. Rəng nöqtələri ilə fərqli siferblatlara keçid edin.",
    price: 160,
    badge: "YENİ",
    images: ["/placeholder.png"],
    colors: [
      { name: "Göy", hex: "#1d4ed8" },
      { name: "Boz", hex: "#9ca3af" },
      { name: "Yaşıl", hex: "#047857" },
    ],
  },
];

export default function HomePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [colorIndexes, setColorIndexes] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyLink = async (item: WatchProduct) => {
    try {
      const shareUrl = `${window.location.origin}/?model=${encodeURIComponent(item.id)}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard icazəsi olmadıqda səssiz keç
    }
  };

  return (
    <main className="min-h-screen bg-[#0c0b09] px-3 py-6 text-zinc-100 sm:px-6">
      <section className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {INITIAL_WATCHES.map((item) => {
            const activeIdx = colorIndexes[item.id] ?? 0;
            const activeImage =
              item.images[activeIdx] || item.images[0] || "/placeholder.png";
            const isSelected = selectedIds.includes(item.id);

            const waMessage = encodeURIComponent(
              `Salam WATCHAM, "${item.name}" (${item.price} AZN) sifariş etmək istəyirəm.`
            );
            const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#d4af37]/30 bg-gradient-to-b from-[#1a1610] to-[#11100d] p-2.5 sm:rounded-xl sm:p-5"
              >
                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-1.5">
                    <span className="truncate text-[9px] font-semibold uppercase tracking-wider text-[#c9a84c] sm:text-[11px]">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSelect(item.id)}
                      className="shrink-0 rounded border border-[#d4af37]/35 bg-black/30 px-1.5 py-0.5 text-[9px] text-zinc-200 sm:px-2.5 sm:py-1 sm:text-xs"
                    >
                      {isSelected ? "✓ Seçildi" : "♡ Seç"}
                    </button>
                  </div>

                  <h2 className="line-clamp-2 text-[11px] font-bold leading-snug text-[#f4e09c] sm:text-lg">
                    {item.name}
                  </h2>

                  <p className="mt-1 line-clamp-2 text-[9.5px] leading-tight text-[#b9a978] sm:text-xs">
                    {item.specs}
                  </p>

                  {item.colors && item.colors.length > 0 && (
                    <div className="mt-2 flex items-center gap-1.5">
                      {item.colors.map((c, idx) => (
                        <button
                          key={`${item.id}-${c.name}`}
                          type="button"
                          aria-label={c.name}
                          onClick={() =>
                            setColorIndexes((prev) => ({
                              ...prev,
                              [item.id]: idx,
                            }))
                          }
                          className={`h-3.5 w-3.5 rounded-full border ${
                            activeIdx === idx
                              ? "border-white ring-1 ring-[#e8cf7d]"
                              : "border-white/30"
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  )}

                  <div className="relative mt-2.5 aspect-[4/3] w-full overflow-hidden rounded-md border border-[#d4af37]/20 bg-black/50">
                    <img
                      src={activeImage}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <p className="mt-2.5 line-clamp-3 text-[10px] leading-[1.38] text-zinc-300 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 border-t border-[#d4af37]/20 pt-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-extrabold text-[#f7e7ad] sm:text-lg">
                      {item.price} AZN
                    </span>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-[#e8cf7d]/60 bg-[#d4af37]/20 px-2 py-1 text-[9.5px] font-semibold text-[#fff0b8] sm:px-3 sm:py-1.5 sm:text-xs"
                    >
                      {item.badge || "SİFARİŞ ET"}
                    </a>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 text-[9.5px] sm:text-xs">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(item)}
                      className="truncate text-zinc-400 hover:text-zinc-100"
                    >
                      {copiedId === item.id ? "Kopyalandı" : "Linki kopyala"}
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-medium text-[#e7cf7d] hover:underline"
                    >
                      Birbaşa WA →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
