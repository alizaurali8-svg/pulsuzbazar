"use client";

import { useState } from "react";

export type WatchamVideoItem = {
  id: string;
  title: string;
  tag: string;
  src: string;
  poster?: string;
  modelQuery?: string;
};

export const WATCHAM_VIDEOS: WatchamVideoItem[] = [
  {
    id: "video-1",
    title: "Tissot 1853 Open Heart — Canlı Baxış",
    tag: "75 AZN · MEXANİKA",
    src: "/video1.mp4",
    poster: "/watches/5301017558246957820.jpg",
    modelQuery: "TISSOT 1853 OPEN HEART",
  },
  {
    id: "video-2",
    title: "Tissot 1853 Skeleton — Mexanizm",
    tag: "75 AZN · SKELET",
    src: "/video2.mp4",
    poster: "/watches/5301017558246957819.jpg",
    modelQuery: "TISSOT 1853 SKELETON",
  },
  {
    id: "video-3",
    title: "Patek Philippe Geneve — Qolda Duruş",
    tag: "175 AZN · SAFİR",
    src: "/video3.mp4",
    poster: "/watches/5300955122307377200.jpg",
    modelQuery: "PATEK PHILIPPE GENEVE",
  },
  {
    id: "video-4",
    title: "Hublot Classic — Rotor & Eurozamok",
    tag: "160 AZN · POLAD",
    src: "/video4.mp4",
    poster: "/watches/5296608662648466052%20(1).jpg",
    modelQuery: "HUBLOT CLASSIC",
  },
];

type Props = {
  onSelectModel?: (video: WatchamVideoItem) => void;
};

export default function WatchamVideoStrip({ onSelectModel }: Props) {
  const [activeVideo, setActiveVideo] = useState<WatchamVideoItem | null>(null);

  return (
    <div className="rounded-xl border border-[#d4af37]/30 bg-[#15120c]/90 p-3 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] tracking-[0.22em] text-[#d4af37] sm:text-xs">
            VİDEO CƏRGƏSİ
          </p>
          <h3 className="font-serif text-base text-zinc-100 sm:text-lg">
            Canlı Çəkilişlər (4 Video)
          </h3>
        </div>
        <span className="rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-2.5 py-0.5 text-[10px] text-[#f0d884]">
          {WATCHAM_VIDEOS.length} VİDEO
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
        {WATCHAM_VIDEOS.map((video) => (
          <div
            key={video.id}
            className="group overflow-hidden rounded-lg border border-[#d4af37]/25 bg-[#0f0d09]"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              className="relative block aspect-[9/16] w-full overflow-hidden bg-black text-left"
            >
              <video
                src={video.src}
                poster={video.poster}
                muted
                loop
                playsInline
                preload="metadata"
                onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8cf7d]/80 bg-black/70 text-xs text-[#f5df8e]">
                  ▶
                </span>
              </span>
              <span className="absolute bottom-1.5 left-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[9px] font-medium text-[#f0d884]">
                {video.tag}
              </span>
            </button>

            <div className="p-2 sm:p-2.5">
              <p className="line-clamp-2 text-[10px] font-medium text-zinc-200 sm:text-xs">
                {video.title}
              </p>
              {onSelectModel && video.modelQuery && (
                <button
                  type="button"
                  onClick={() => onSelectModel(video)}
                  className="mt-1.5 text-[10px] text-[#e8cf7d] hover:underline"
                >
                  Modelə keç →
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-sm overflow-hidden rounded-2xl border border-[#e8cf7d]/50 bg-[#14120d] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="truncate font-serif text-sm text-[#f5df8e]">
                {activeVideo.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="rounded border border-zinc-700 px-2 py-0.5 text-xs text-zinc-300"
              >
                ✕
              </button>
            </div>
            <video
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
              className="aspect-[9/16] w-full rounded-xl bg-black object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
