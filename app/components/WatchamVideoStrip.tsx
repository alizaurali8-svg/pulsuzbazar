"use client";

import React, { useEffect, useRef, useState } from "react";

export type WatchVideoItem = {
  id: string;
  title: string;
  price: number | string;
  videoUrl: string;
  poster?: string;
  modelQuery?: string;
};

type WatchamVideoStripProps = {
  videos?: WatchVideoItem[];
  onSelectModel?: (video: WatchVideoItem) => void;
};

const WHATSAPP_NUMBER = "994558202244";

export const DEFAULT_WATCH_VIDEOS: WatchVideoItem[] = [
  {
    id: "vid-1",
    title: "Hublot Classic",
    price: 160,
    videoUrl: `/${encodeURIComponent("video5296608662188505218 (1).mp4")}`,
    poster: "/watches/5296608662648466052%20(1).jpg",
    modelQuery: "Hublot",
  },
  {
    id: "vid-2",
    title: "Patek Philippe (Gümüşü Korpus)",
    price: 145,
    videoUrl: "/video5298856347423519369.mp4",
    poster: "/watches/5298860462462148568.jpg",
    modelQuery: "Patek",
  },
  {
    id: "vid-3",
    title: "Patek Philippe (Qızılı Korpus)",
    price: 145,
    videoUrl: "/video5298860462002187743.mp4",
    poster: "/watches/5298856347883483619.jpg",
    modelQuery: "Patek",
  },
  {
    id: "vid-4",
    title: "Rado Automatic Open Heart",
    price: 150,
    videoUrl: "/video5298860462002187746.mp4",
    poster: "/watches/5296604548069801069.jpg",
    modelQuery: "Rado",
  },
  {
    id: "vid-5",
    title: "Tissot 1853 Open Heart",
    price: 75,
    videoUrl: "/video1.mp4",
    poster: "/watches/5301017558246957820.jpg",
    modelQuery: "TISSOT 1853 OPEN HEART",
  },
  {
    id: "vid-6",
    title: "Tissot 1853 Skeleton",
    price: 75,
    videoUrl: "/video2.mp4",
    poster: "/watches/5301017558246957819.jpg",
    modelQuery: "TISSOT 1853 SKELETON",
  },
  {
    id: "vid-7",
    title: "Patek Philippe Geneve",
    price: 175,
    videoUrl: "/video3.mp4",
    poster: "/watches/5300955122307377200.jpg",
    modelQuery: "PATEK PHILIPPE GENEVE",
  },
  {
    id: "vid-8",
    title: "Hublot Classic (Rotor & Eurozamok)",
    price: 160,
    videoUrl: "/video4.mp4",
    poster: "/watches/5296608662648466052%20(1).jpg",
    modelQuery: "HUBLOT CLASSIC",
  },
];

export default function WatchamVideoStrip({
  videos = DEFAULT_WATCH_VIDEOS,
  onSelectModel,
}: WatchamVideoStripProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const activeVideo =
    activeIndex !== null ? videos[activeIndex] ?? null : null;

  const scrollStrip = (dir: "left" | "right") => {
    const el = stripRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const showPrev = () => {
    if (activeIndex === null || !videos.length) return;
    setActiveIndex((activeIndex - 1 + videos.length) % videos.length);
  };

  const showNext = () => {
    if (activeIndex === null || !videos.length) return;
    setActiveIndex((activeIndex + 1) % videos.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!videos.length) return null;

  return (
    <section className="mb-6">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#f4e09c] sm:text-sm">
          Canlı Video İcmal ({videos.length})
        </h3>
        <div className="flex items-center gap-1.5">
          <span className="hidden text-[11px] text-zinc-400 sm:inline">
            Sürüşdür və ya toxun
          </span>
          <button
            type="button"
            onClick={() => scrollStrip("left")}
            aria-label="Videoları sola sürüşdür"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#17140d] text-sm font-bold text-[#f4e09c] transition hover:border-[#e8cf7d]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollStrip("right")}
            aria-label="Videoları sağa sürüşdür"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#17140d] text-sm font-bold text-[#f4e09c] transition hover:border-[#e8cf7d]"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={stripRef}
        className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-3.5 [&::-webkit-scrollbar]:hidden"
      >
        {videos.map((vid, idx) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[3/4] w-[42vw] shrink-0 snap-start overflow-hidden rounded-lg border border-[#d4af37]/35 bg-[#15120d] text-left transition hover:border-[#e8cf7d] sm:w-44 lg:w-48"
          >
            {vid.poster ? (
              <img
                src={vid.poster}
                alt={vid.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            ) : (
              <video
                src={`${vid.videoUrl}#t=0.1`}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
            <div className="absolute right-2 top-2 rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-[#f4e09c]">
              ▶ Video
            </div>
            <div className="absolute bottom-2 left-2 right-2">
              <p className="line-clamp-1 text-[11px] font-bold text-white sm:text-xs">
                {vid.title}
              </p>
              <p className="text-[10px] font-semibold text-[#e7cf7d]">
                {vid.price} AZN
              </p>
            </div>
          </button>
        ))}
      </div>

      {activeVideo && activeIndex !== null && (
        <div
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-xl border border-[#d4af37]/50 bg-[#14110c] p-3"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[#f4e09c]">
                  {activeVideo.title}
                </p>
                <p className="text-xs text-zinc-300">
                  {activeVideo.price} AZN · {activeIndex + 1} / {videos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="rounded border border-zinc-600 px-2.5 py-1 text-xs text-zinc-200"
              >
                Bağla
              </button>
            </div>

            <div
              className="relative"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const diff =
                  touchStartX.current - (e.changedTouches[0]?.clientX ?? 0);
                if (diff > 40) showNext();
                if (diff < -40) showPrev();
                touchStartX.current = null;
              }}
            >
              <video
                key={activeVideo.videoUrl}
                src={activeVideo.videoUrl}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[62vh] w-full rounded-lg bg-black"
              />

              {videos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Əvvəlki video"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-[#d4af37]/50 bg-black/75 px-3 py-1.5 text-sm font-bold text-[#f4e09c]"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Növbəti video"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-[#d4af37]/50 bg-black/75 px-3 py-1.5 text-sm font-bold text-[#f4e09c]"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={showPrev}
                className="flex-1 rounded-lg border border-[#d4af37]/40 bg-[#1c1810] py-2 text-xs font-semibold text-[#f4e09c]"
              >
                ‹ Əvvəlki video
              </button>
              <button
                type="button"
                onClick={showNext}
                className="flex-1 rounded-lg border border-[#d4af37]/40 bg-[#1c1810] py-2 text-xs font-semibold text-[#f4e09c]"
              >
                Növbəti video ›
              </button>
            </div>

            <div className="mt-2.5 flex gap-2">
              {onSelectModel && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectModel(activeVideo);
                    setActiveIndex(null);
                  }}
                  className="flex-1 rounded-lg border border-[#d4af37]/50 bg-[#231d12] py-2 text-xs font-semibold text-[#f4e09c]"
                >
                  Kataloqda aç
                </button>
              )}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Salam WATCHAM, videosuna baxdığım "${activeVideo.title}" (${activeVideo.price} AZN) modeli ilə maraqlanıram.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg bg-[#d4af37] py-2 text-center text-xs font-bold text-black"
              >
                WhatsApp Sifariş
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
