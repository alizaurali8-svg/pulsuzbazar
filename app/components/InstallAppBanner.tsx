"use client";

import React, { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function InstallAppBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as unknown as { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(ua);
    setIsIos(ios);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  if (isStandalone || dismissed) return null;
  if (!deferredPrompt && !isIos) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }
    setShowIosGuide((prev) => !prev);
  };

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-md rounded-xl border border-[#e8cf7d]/55 bg-[#16130d]/95 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#f5df8e]">
            WATCHAM tətbiqini telefona yüklə
          </p>
          <p className="truncate text-[11px] text-zinc-300">
            {isIos
              ? "iPhone: Paylaş (↑) → Ana Ekrana Əlavə Et"
              : "Ana ekrana əlavə et, daha tez aç"}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleInstall}
            className="rounded-lg bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-3 py-1.5 text-[11px] font-bold text-black"
          >
            Yüklə
          </button>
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

      {showIosGuide && isIos && (
        <div className="mt-2.5 rounded-lg border border-[#d4af37]/30 bg-[#0e0c09] p-2.5 text-[11px] leading-relaxed text-zinc-200">
          1. Safari-də altdakı <strong>Paylaş</strong> düyməsinə toxun.
          <br />
          2. <strong>Ana Ekrana Əlavə Et</strong> seçib <strong>Əlavə et</strong> bas.
        </div>
      )}
    </div>
  );
}
