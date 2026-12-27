"use client";

import React, { useMemo, useState } from "react";
import WatchamVideoStrip, {
  type WatchVideoItem,
} from "./components/WatchamVideoStrip";

type WatchColor = {
  name: string;
  hex: string;
  image?: string;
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
    name: "HUBLOT CLASSIC (QARA / BOZ KORPUS)",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    description:
      "Parlaq boz və tam qara variantları olan mexaniki model. Rəng nöqtələri ilə fərqli siferblatlara keçid edin.",
    price: 160,
    badge: "YENİ",
    images: ["/watches/hublot-1.jpg"],
    colors: [
      { name: "Göy", hex: "#1d4ed8" },
      { name: "Boz", hex: "#9ca3af" },
      { name: "Yaşıl", hex: "#047857" },
    ],
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [colorIndexes, setColorIndexes] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{
    item: WatchProduct;
    index: number;
  } | null>(null);

  const filteredWatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INITIAL_WATCHES;
    return INITIAL_WATCHES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyLink = async (item: WatchProduct) => {
    try {
      const shareUrl = `${window.location.origin}/?model=${encodeURIComponent(
        item.id
      )}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard icazəsi olmadıqda səssiz keç
    }
  };

  const handleSelectVideoModel = (video: WatchVideoItem) => {
    if (video.modelQuery) {
      setSearchQuery(video.modelQuery);
    }
  };

  return (
    <main className="min-h-screen bg-[#0c0b09] px-2.5 py-6 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Başlıq və axtarış */}
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-wider text-[#f4e09c] sm:text-4xl">
              WATCHAM
            </h1>
            <p className="text-xs text-zinc-400 sm:text-sm">
              Kişi və qadın qol saatları · Sürətli WhatsApp sifariş
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Model axtar (Hublot, Patek, Rado...)"
              className="w-full rounded-lg border border-[#d4af37]/35 bg-[#15120d] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#e8cf7d] focus:outline-none sm:w-64 sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-lg border border-zinc-700 px-2.5 py-2 text-xs text-zinc-300"
              >
                Təmizlə
              </button>
            )}
          </div>
        </header>

        {/* 4 videolu canlı baxış zolağı */}
        <WatchamVideoStrip onSelectModel={handleSelectVideoModel} />

        {/* Seçilmiş modellər */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#f4e09c] sm:text-lg">
              Seçilmiş Modellər ({filteredWatches.length})
            </h2>
            {selectedIds.length > 0 && (
              <span className="text-xs text-[#e7cf7d]">
                Seçilib: {selectedIds.length}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {filteredWatches.map((item) => {
              const activeIdx = colorIndexes[item.id] ?? 0;
              const colorObj = item.colors?.[activeIdx];
              const activeImage =
                colorObj?.image || item.images[activeIdx] || item.images[0] || "";
              const isSelected = selectedIds.includes(item.id);

              const waMessage = encodeURIComponent(
                `Salam WATCHAM, "${item.name}" (${item.price} AZN) modeli ilə maraqlanıram.`
              );
              const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#d4af37]/30 bg-gradient-to-b from-[#1a1610] to-[#11100d] p-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition hover:border-[#e8cf7d]/70 sm:rounded-xl sm:p-5"
                >
                  <div>
                    <div className="mb-1 flex items-center justify-between gap-1">
                      <span className="truncate text-[8.5px] font-semibold uppercase tracking-wider text-[#c9a84c] sm:text-[11px]">
                        {item.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSelect(item.id)}
                        className={`shrink-0 rounded border px-1.5 py-0.5 text-[8.5px] transition sm:px-2.5 sm:py-1 sm:text-xs ${
                          isSelected
                            ? "border-[#e8cf7d] bg-[#d4af37]/25 text-[#fff0b8]"
                            : "border-[#d4af37]/35 bg-black/35 text-zinc-200 hover:border-[#e8cf7d]/70"
                        }`}
                      >
                        {isSelected ? "✓ Seçildi" : "♡ Seç"}
                      </button>
                    </div>

                    <h3 className="line-clamp-2 text-[10.5px] font-bold leading-[1.25] tracking-wide text-[#f4e09c] sm:text-lg">
                      {item.name}
                    </h3>

                    {item.specs && (
                      <p className="mt-1 line-clamp-2 text-[9px] leading-[1.25] text-[#b9a978] sm:text-xs">
                        {item.specs}
                      </p>
                    )}

                    {item.colors && item.colors.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1">
                        {item.colors.map((c, idx) => (
                          <button
                            key={`${item.id}-${c.name}-${idx}`}
                            type="button"
                            title={c.name}
                            aria-label={c.name}
                            onClick={() =>
                              setColorIndexes((prev) => ({
                                ...prev,
                                [item.id]: idx,
                              }))
                            }
                            className={`h-3 w-3 rounded-full border transition sm:h-4 sm:w-4 ${
                              activeIdx === idx
                                ? "scale-110 border-white ring-1 ring-[#e8cf7d]"
                                : "border-white/30 opacity-80 hover:opacity-100"
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                    )}

                    <div
                      onClick={() =>
                        setLightboxItem({ item, index: activeIdx })
                      }
                      className="relative mt-2 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-md border border-[#d4af37]/20 bg-black/50 sm:rounded-lg"
                    >
                      {activeImage ? (
                        <img
                          src={activeImage}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                        />
                      ) : null}
                      {item.images.length > 1 && (
                        <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 text-[8.5px] font-medium text-zinc-100 sm:text-[11px]">
                          {activeIdx + 1}/{item.images.length} ⇄
                        </span>
                      )}
                    </div>

                    <p className="mt-2 line-clamp-3 text-[9.5px] leading-[1.35] text-zinc-300 sm:text-sm sm:leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-2.5 border-t border-[#d4af37]/20 pt-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-extrabold text-[#f7e7ad] sm:text-lg">
                        {item.price} AZN
                      </span>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded border border-[#e8cf7d]/60 bg-[#d4af37]/20 px-1.5 py-1 text-[8.5px] font-semibold uppercase text-[#fff0b8] transition hover:bg-[#d4af37]/35 sm:px-3 sm:py-1.5 sm:text-xs"
                      >
                        {item.badge || "SİFARİŞ ET"}
                      </a>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-1 text-[8.5px] sm:text-xs">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(item)}
                        className="truncate text-zinc-400 transition hover:text-zinc-100"
                      >
                        {copiedId === item.id ? "Kopyalandı" : "Linki kopyala"}
                      </button>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-medium text-[#e7cf7d] transition hover:underline"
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
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-[#d4af37]/50 bg-[#14110c] p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#f4e09c] sm:text-base">
                {lightboxItem.item.name}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded border border-zinc-600 px-2.5 py-1 text-xs text-zinc-200"
              >
                Bağla
              </button>
            </div>
            <img
              src={
                lightboxItem.item.images[lightboxItem.index] ||
                lightboxItem.item.images[0] ||
                ""
              }
              alt={lightboxItem.item.name}
              className="max-h-[65vh] w-full rounded-lg object-contain bg-black"
            />
          </div>
        </div>
      )}
    </main>
  );
}
