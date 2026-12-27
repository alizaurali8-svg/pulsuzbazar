"use client";

import React, { useState } from "react";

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
    modelQuery: "Hublot",
  },
  {
    id: "vid-2",
    title: "Patek Philippe (Gümüşü Korpus)",
    price: 145,
    videoUrl: "/video5298856347423519369.mp4",
    modelQuery: "Patek",
  },
  {
    id: "vid-3",
    title: "Patek Philippe (Qızılı Korpus)",
    price: 145,
    videoUrl: "/video5298860462002187743.mp4",
    modelQuery: "Patek",
  },
  {
    id: "vid-4",
    title: "Rado Automatic Open Heart",
    price: 150,
    videoUrl: "/video5298860462002187746.mp4",
    modelQuery: "Rado",
  },
];

export default function WatchamVideoStrip({
  videos = DEFAULT_WATCH_VIDEOS,
  onSelectModel,
}: WatchamVideoStripProps) {
  const [activeVideo, setActiveVideo] = useState<WatchVideoItem | null>(null);

  if (!videos.length) return null;

  return (
    <section className="mb-6">
      <div className="mb-2.5 flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#f4e09c] sm:text-sm">
          Canlı Video İcmal ({videos.length})
        </h3>
        <span className="text-[11px] text-zinc-400">Toxun və bax</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4">
        {videos.map((vid) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => setActiveVideo(vid)}
            className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-[#d4af37]/35 bg-[#15120d] text-left transition hover:border-[#e8cf7d]"
          >
            <video
              src={vid.videoUrl}
              poster={vid.poster}
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
            <div className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-[#f4e09c]">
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

      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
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
                <p className="text-xs text-zinc-300">{activeVideo.price} AZN</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="rounded border border-zinc-600 px-2.5 py-1 text-xs text-zinc-200"
              >
                Bağla
              </button>
            </div>

            <video
              src={activeVideo.videoUrl}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[65vh] w-full rounded-lg bg-black"
            />

            <div className="mt-3 flex gap-2">
              {onSelectModel && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectModel(activeVideo);
                    setActiveVideo(null);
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
