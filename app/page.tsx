"use client";

import React from "react";

type WatchItem = {
  id: string;
  category?: string;
  name: string;
  specs?: string;
  description: string;
  price: number | string;
  badge?: string;
  images: string[];
  colors?: { name: string; hex: string }[];
  whatsappUrl?: string;
};

type WatchamGridProps = {
  items: WatchItem[];
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onSelectColor?: (itemId: string, colorIndex: number) => void;
  activeColorIndex?: Record<string, number>;
  onOpenLightbox?: (item: WatchItem, startIndex?: number) => void;
  onQuickOrder?: (item: WatchItem) => void;
  onCopyLink?: (item: WatchItem) => void;
};

const WHATSAPP_NUMBER = "994558202244";

export function WatchamCompactGrid({
  items,
  selectedIds = [],
  onToggleSelect,
  onSelectColor,
  activeColorIndex = {},
  onOpenLightbox,
  onQuickOrder,
  onCopyLink,
}: WatchamGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {items.map((item) => {
        const isSelected = selectedIds.includes(item.id);
        const colorIdx = activeColorIndex[item.id] ?? 0;
        const activeImage =
          item.images[colorIdx] || item.images[0] || "/placeholder.png";

        const waText = encodeURIComponent(
          `Salam WATCHAM, "${item.name}" (${item.price} AZN) modeli ilə maraqlanıram.`
        );
        const waHref =
          item.whatsappUrl || `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

        return (
          <article
            key={item.id}
            className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#d4af37]/30 bg-gradient-to-b from-[#1a1610] to-[#11100d] p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition hover:border-[#e8cf7d]/70 sm:rounded-xl sm:p-5"
          >
            <div>
              {/* Üst sətir: kateqoriya + Seç düyməsi */}
              <div className="mb-1.5 flex items-center justify-between gap-1.5">
                <span className="truncate text-[9px] font-semibold uppercase tracking-wider text-[#c9a84c] sm:text-[11px]">
                  {item.category || "QOL SAATI"}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSelect?.(item.id)}
                  className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] transition sm:px-2.5 sm:py-1 sm:text-xs ${
                    isSelected
                      ? "border-[#e8cf7d] bg-[#d4af37]/25 text-[#fff0b8]"
                      : "border-[#d4af37]/35 bg-black/30 text-zinc-200 hover:border-[#e8cf7d]/70"
                  }`}
                >
                  {isSelected ? "✓ Seçildi" : "♡ Seç"}
                </button>
              </div>

              {/* Başlıq */}
              <h3 className="line-clamp-2 text-[11px] font-bold leading-snug tracking-wide text-[#f4e09c] sm:text-lg">
                {item.name}
              </h3>

              {/* Texniki xüsusiyyətlər */}
              {item.specs && (
                <p className="mt-1 line-clamp-2 text-[9.5px] leading-tight text-[#b9a978] sm:text-xs">
                  {item.specs}
                </p>
              )}

              {/* Rəng nöqtələri */}
              {item.colors && item.colors.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {item.colors.map((c, idx) => (
                    <button
                      key={`${item.id}-${c.name}-${idx}`}
                      type="button"
                      title={c.name}
                      onClick={() => onSelectColor?.(item.id, idx)}
                      className={`h-3.5 w-3.5 rounded-full border transition sm:h-4 sm:w-4 ${
                        colorIdx === idx
                          ? "scale-110 border-white ring-1 ring-[#e8cf7d]"
                          : "border-white/30 opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              )}

              {/* Şəkil */}
              <div
                onClick={() => onOpenLightbox?.(item, colorIdx)}
                className="relative mt-2.5 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-md border border-[#d4af37]/20 bg-black/50 sm:rounded-lg"
              >
                <img
                  src={activeImage}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                {item.images.length > 1 && (
                  <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-medium text-zinc-100 sm:text-[11px]">
                    {colorIdx + 1}/{item.images.length} ⇄
                  </span>
                )}
              </div>

              {/* Təsvir — gizlədilmir, sıx şəkildə saxlanılır */}
              <p className="mt-2.5 line-clamp-3 text-[10px] leading-[1.38] text-zinc-300 sm:text-sm sm:leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Alt hissə: Qiymət + Sifariş + Link/WA */}
            <div className="mt-3 border-t border-[#d4af37]/20 pt-2.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xs font-extrabold text-[#f7e7ad] sm:text-lg">
                  {item.price} AZN
                </span>

                {item.badge ? (
                  <button
                    type="button"
                    onClick={() => onQuickOrder?.(item)}
                    className="rounded border border-[#d4af37]/45 bg-[#262117] px-2 py-1 text-[9.5px] font-semibold uppercase tracking-wide text-[#f2dc94] transition hover:bg-[#d4af37]/25 sm:px-3 sm:py-1.5 sm:text-xs"
                  >
                    {item.badge}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onQuickOrder?.(item)}
                    className="rounded border border-[#e8cf7d]/60 bg-[#d4af37]/20 px-2 py-1 text-[9.5px] font-semibold text-[#fff0b8] transition hover:bg-[#d4af37]/35 sm:px-3 sm:py-1.5 sm:text-xs"
                  >
                    SİFARİŞ ET
                  </button>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 text-[9.5px] sm:text-xs">
                <button
                  type="button"
                  onClick={() => onCopyLink?.(item)}
                  className="truncate text-zinc-400 transition hover:text-zinc-100"
                >
                  Linki kopyala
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
  );
}
