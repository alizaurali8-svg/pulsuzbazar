"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISS_KEY = "pulsuzbazar_install_dismissed_at";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);

    if (isStandalone) return;

    const dismissedRaw = window.localStorage.getItem(DISMISS_KEY);
    if (dismissedRaw) {
      const dismissedAt = Number(dismissedRaw);
      if (!Number.isNaN(dismissedAt) && Date.now() - dismissedAt < SEVEN_DAYS_MS) {
        return;
      }
    }

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    setIsIos(iosDevice);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // Android-də banner həm prompt gələndə, həm də ehtiyat kimi görünsün
    setVisible(true);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowGuide(false);
      setVisible(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (choice.outcome === "accepted") {
        setVisible(false);
      }
      return;
    }

    setShowGuide((prev) => !prev);
  };

  const handleDismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setShowGuide(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="sticky top-0 z-50 border-b border-emerald-900/15 bg-[#059669] text-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/icon-192.png"
            alt="PulsuzBazar"
            className="h-9 w-9 shrink-0 rounded-lg bg-white object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">
              PulsuzBazar tətbiqi
            </p>
            <p className="truncate text-xs text-emerald-50">
              Ana ekrana əlavə et və daha sürətli aç
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleInstallClick}
            className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#059669] transition hover:bg-emerald-50"
          >
            Yüklə
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Bağla"
            className="rounded-lg px-2 py-1 text-sm font-bold text-emerald-100 hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
        </div>
      </div>

      {showGuide && (
        <div className="border-t border-white/15 bg-[#047857] px-4 py-2.5 text-xs text-emerald-50">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            {isIos ? (
              <p>
                iPhone/Safari-də: aşağıdakı <strong>Paylaş (↑)</strong> düyməsinə
                bas, sonra <strong>Ana ekrana əlavə et</strong> seç.
              </p>
            ) : (
              <p>
                Brauzer menyusundan (<strong>⋮</strong>) <strong>Ana ekrana
                əlavə et</strong> və ya <strong>Tətbiqi quraşdır</strong> seç.
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="shrink-0 underline"
            >
              Bağla
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
