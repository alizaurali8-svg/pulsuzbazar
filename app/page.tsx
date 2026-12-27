"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;

const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
};

const FEATURED_WATCHES = [
  {
    id: "patek-philippe-silver-green",
    name: "PATEK PHILIPPE (GÜMÜŞÜ KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    description:
      "Tünd yaşıl siferblatlı və açıq mexanik pəncərəli Patek Philippe modeli. Qəhvəyi dəri kəmər və orijinal PP Eurozamok kilidi ilə.",
    price: "145 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5298860462462148568.jpg",
  },
  {
    id: "patek-philippe-gold-green",
    name: "PATEK PHILIPPE (QIZILI KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    description:
      "Qızılı korpus, tünd yaşıl siferblat və açıq mexanizm görünüşü ilə premium klassik model. Qəhvəyi dəri kəmər və PP Eurozamok.",
    price: "145 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5298856347883483619.jpg",
  },
  {
    id: "rado-automatic-open-heart",
    name: "RADO AUTOMATIC OPEN HEART",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Açıq mexanik pəncərəli klassik RADO modeli. Qalın polad qolbağı və dəqiq mexaniki işləməsi ilə gündəlik və rəsmi geyimlər üçün ideal seçimdir.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5296604548069801069.jpg",
  },
  {
    id: "rado-automatic-all-black",
    name: "RADO AUTOMATIC NOIR",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Tam qara korpus və qolbaq ilə minimalist lüks görünüş. Rəngi getməyən örtük və mineral şüşə ilə uzunömürlü istifadə.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5296604548069801065.jpg",
  },
  {
    id: "rado-automatic-blue",
    name: "RADO AUTOMATIC MIDNIGHT BLUE",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Tünd göy siferblat və mat gümüşü polad korpusun zövqlü harmoniyası. Təqvim göstəricili mexaniki model.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5298860462462148390.jpg",
  },
  {
    id: "rado-automatic-black-dial",
    name: "RADO AUTOMATIC ONYX STEEL",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Klassik qara siferblat, gümüşü polad qolbaq və təqvim pəncərəsi. Dəqiq mexanizm və möhkəm mineral şüşə.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5298860462462148389.jpg",
  },
  {
    id: "rado-automatic-slate-gold",
    name: "RADO AUTOMATIC GRAPHITE GOLD",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Boz-qrafit tonlarda siferblat və qızılı/gümüşü indeks seçimləri ilə xüsusi seriya.",
    price: "95 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5298860462462148388.jpg",
  },
];

const DELIVERY_FEATURES = [
  {
    title: "Gəncə, Bakı və Bölgələr",
    text: "Sürətli kuryer və poçt çatdırılması ilə bağlamanız vaxtında ünvanınıza çatdırılır.",
  },
  {
    title: "Rahat Ödəniş",
    text: "Sifariş detalları WhatsApp-da təsdiqlənir; razılaşdırılmış üsulla ödəniş imkanı.",
  },
  {
    title: "Qolbaq Uyğunlaşdırma Dəstəyi",
    text: "Bilək ölçünüzə uyğun polad qolbağın tənzimlənməsi barədə məlumat verilir.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Rəngi gedirmi?",
    a: "Polad korpus və qolbaq gündəlik istifadəyə uyğun hazırlanıb; aqressiv kimyəvi maddələrlə birbaşa təmasdan qorunduqda görünüşünü saxlayır.",
  },
  {
    q: "Mexaniki saatı necə işlətmək lazımdır?",
    a: "Avtomatik mexanizm bilək hərəkəti ilə işləyir. İlk dəfə taxmazdan əvvəl zavod burması ilə bir neçə dövr qurmaq tövsiyə olunur.",
  },
  {
    q: "Suya davamlıdırmı?",
    a: "Gündəlik əl yuma və yüngül sıçramalara dözümlüdür; isti duş, sauna və üzgüçülük üçün tövsiyə edilmir.",
  },
  {
    q: "Sifariş necə rəsmiləşdirilir?",
    a: "Modeli seçib WhatsApp düyməsinə basın — hazır mesajla +994558202244 nömrəsinə yönləndiriləcəksiniz.",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    name: string;
    price: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0c] text-zinc-100">
      {/* Yuxarı Menyu */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <img
              src={LOGO_IMAGE}
              alt="WATCHAM loqo"
              className="h-8 w-8 shrink-0 rounded-full border border-[#d4af37]/50 bg-white object-cover sm:h-10 sm:w-10"
            />
            <span className="truncate font-serif text-sm tracking-[0.16em] text-[#e8cf7d] sm:text-lg sm:tracking-[0.22em]">
              WATCHAM
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-xs tracking-[0.18em] text-zinc-300 md:flex">
            <Link href="#kolleksiya" className="transition hover:text-[#d4af37]">
              KOLLEKSİYA
            </Link>
            <Link href="#catdirilma" className="transition hover:text-[#d4af37]">
              ÇATDIRILMA
            </Link>
            <Link href="#faq" className="transition hover:text-[#d4af37]">
              SUALLAR
            </Link>
            <Link href="#elaqe" className="transition hover:text-[#d4af37]">
              ƏLAQƏ
            </Link>
          </nav>

          <a
            href={getWhatsAppUrl(
              "Salam, WATCHAM saatları barədə məlumat almaq istəyirəm."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded border border-[#d4af37]/60 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#e8cf7d] transition hover:bg-[#d4af37] hover:text-black sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.16em]"
          >
            SİFARİŞ ET
          </a>
        </div>
      </header>

      {/* Hero Bölməsi */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(212,175,55,0.16),transparent_50%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-3 py-8 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-24">
          <div className="relative order-first flex items-center justify-center lg:order-last">
            <div className="aspect-square w-full max-w-[180px] overflow-hidden rounded-full border border-[#d4af37]/40 bg-white p-3 shadow-[0_0_60px_rgba(212,175,55,0.2)] sm:max-w-sm sm:p-6 lg:max-w-md">
              <img
                src={HERO_WATCH_IMAGE}
                alt="WATCHAM loqo"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="relative z-10 text-center lg:text-left">
            <p className="mb-2 text-[10px] tracking-[0.24em] text-[#d4af37] sm:mb-4 sm:text-xs sm:tracking-[0.28em]">
              SAATÇILIQ SƏNƏTİ
            </p>
            <h1 className="font-serif text-2xl font-medium leading-[1.12] tracking-wide text-zinc-100 sm:text-5xl lg:text-6xl">
              ZAMAN VƏ DƏQİQLİK{" "}
              <span className="text-[#e8cf7d]">ŞEDEVRLƏRİ</span>
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-zinc-400 sm:mt-6 sm:text-base lg:mx-0">
              Polad material, mineral şüşə və mexaniki işləmə ilə seçilmiş kişi
              və qadın qol saatları. Gəncə, Bakı və bütün Azərbaycan üzrə
              sürətli çatdırılma.
            </p>

            <div className="mt-5 flex flex-row flex-wrap justify-center gap-2.5 sm:mt-8 sm:gap-4 lg:justify-start">
              <Link
                href="#kolleksiya"
                className="flex-1 rounded bg-[#d4af37] px-4 py-2.5 text-center text-[11px] font-semibold tracking-[0.14em] text-black transition hover:bg-[#e5c457] sm:flex-none sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
              >
                KOLLEKSİYA
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Salam, saat seçimi üçün kömək istəyirəm."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded border border-white/25 px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.14em] text-zinc-100 transition hover:border-[#d4af37] hover:text-[#e8cf7d] sm:flex-none sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
              >
                WHATSAPP
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-zinc-400 sm:mt-6 sm:gap-5 sm:text-xs lg:justify-start">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#e8cf7d]"
              >
                Instagram: @watcham.az
              </a>
              <span className="text-zinc-700">•</span>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#e8cf7d]"
              >
                TikTok: @watcham.az
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Seçilmiş Modellər — Geniş 2-sütunlu mobil / 3-sütunlu masaüstü */}
      <section
        id="kolleksiya"
        className="mx-auto max-w-7xl px-2.5 py-8 sm:px-6 sm:py-16"
      >
        <div className="mb-4 flex items-end justify-between gap-2 sm:mb-8">
          <div>
            <h2 className="text-xs font-medium tracking-[0.22em] text-[#d4af37] sm:text-sm sm:tracking-[0.25em]">
              SEÇİLMİŞ MODELLƏR
            </h2>
            <p className="mt-0.5 text-[11px] text-zinc-500 sm:text-xs">
              Böyütmək üçün şəklin üzərinə toxunun
            </p>
          </div>
          <span className="shrink-0 text-[11px] tracking-[0.16em] text-zinc-400 sm:text-xs sm:tracking-[0.18em]">
            CƏMİ ({FEATURED_WATCHES.length})
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {FEATURED_WATCHES.map((watch) => (
            <div
              key={watch.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-[#121216] p-3 transition hover:border-[#d4af37]/40 sm:rounded-xl sm:p-6"
            >
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#d4af37]/80 sm:text-[10px] sm:tracking-[0.2em]">
                  {watch.category}
                </p>
                <h3 className="mt-0.5 line-clamp-2 font-serif text-xs tracking-wide text-zinc-100 sm:text-lg sm:tracking-wider">
                  {watch.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-[10px] text-zinc-400 sm:text-xs">
                  {watch.specs}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedImage({
                    src: watch.image,
                    name: watch.name,
                    price: watch.price,
                  })
                }
                className="my-3 flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-md bg-black/40 sm:my-5 sm:h-56 sm:aspect-auto sm:rounded-lg"
                title="Şəkli böyüt"
              >
                <img
                  src={watch.image}
                  alt={watch.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <p className="mb-3 line-clamp-3 text-[10px] leading-snug text-zinc-400 sm:mb-4 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                {watch.description}
              </p>

              <div className="flex flex-col gap-2 border-t border-white/10 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
                <span className="text-sm font-medium text-[#e8cf7d] sm:text-lg">
                  {watch.price}
                </span>
                <a
                  href={getWhatsAppUrl(
                    `Salam, WATCHAM "${watch.name}" (${watch.price}) saatını sifariş etmək istəyirəm.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded px-2.5 py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.1em] transition sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em] ${
                    watch.badgeStyle === "gold"
                      ? "border border-[#d4af37]/70 bg-[#d4af37]/10 text-[#e8cf7d] hover:bg-[#d4af37] hover:text-black"
                      : "border border-white/20 text-zinc-200 hover:border-[#d4af37] hover:text-[#e8cf7d]"
                  }`}
                >
                  {watch.badge}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Çatdırılma və Ödəniş */}
      <section
        id="catdirilma"
        className="border-t border-white/10 bg-[#0e0e12] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-center text-xs font-medium tracking-[0.25em] text-[#d4af37] sm:mb-8">
            ÇATDIRILMA VƏ XİDMƏT
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {DELIVERY_FEATURES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#121216] p-5 sm:p-6"
              >
                <h3 className="font-serif text-base text-[#e8cf7d]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tez-tez Verilən Suallar */}
      <section
        id="faq"
        className="border-t border-white/10 bg-[#0a0a0c] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-center text-xs font-medium tracking-[0.25em] text-[#d4af37] sm:mb-8">
            TEZ-TEZ VERİLƏN SUALLAR
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-white/10 bg-[#121216] p-4 sm:p-5"
              >
                <summary className="cursor-pointer list-none text-sm font-medium text-zinc-100 marker:hidden">
                  <div className="flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span className="shrink-0 text-lg leading-none text-[#d4af37] transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Haqqımızda */}
      <section
        id="haqqinda"
        className="border-t border-white/10 bg-[#0d0d10] px-3 py-10 sm:px-6 sm:py-12"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <img
            src={LOGO_IMAGE}
            alt="WATCHAM loqo"
            className="mb-4 h-16 w-16 rounded-full border border-[#d4af37]/40 bg-white object-cover"
          />
          <h2 className="text-xs font-medium tracking-[0.25em] text-[#d4af37]">
            HAQQIMIZDA
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            WATCHAM — kişi və qadın üçün seçilmiş qol saatlarının rəqəmsal
            vitrinidir. Bütün sifarişlər birbaşa WhatsApp (+994558202244)
            üzərindən təsdiqlənir.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="elaqe"
        className="border-t border-white/10 px-3 pb-24 pt-6 text-[11px] tracking-[0.16em] text-zinc-500 sm:px-6 sm:pb-6 sm:tracking-[0.2em]"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span>WATCHAM © {CURRENT_YEAR}</span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#e8cf7d]"
            >
              INSTAGRAM · WATCHAM.AZ
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#e8cf7d]"
            >
              TIKTOK · WATCHAM.AZ
            </a>
            <a
              href={getWhatsAppUrl("Salam, WATCHAM ilə əlaqə saxlayıram.")}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#e8cf7d]"
            >
              WA · +994558202244
            </a>
          </div>
        </div>
      </footer>

      {/* Üzən WhatsApp Düyməsi */}
      <a
        href={getWhatsAppUrl("Salam, WATCHAM saatları barədə yazmaq istəyirəm.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ilə əlaqə"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#d4af37]/60 bg-[#121216]/95 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#e8cf7d] shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md transition hover:scale-105 hover:bg-[#d4af37] hover:text-black sm:bottom-5 sm:right-5 sm:py-3"
      >
        <span>WhatsApp</span>
      </a>

      {/* Böyüdülmüş Şəkil (Lightbox Modal) */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#121216] p-3.5 shadow-2xl sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-lg text-zinc-200 transition hover:border-[#d4af37] hover:text-[#e8cf7d] sm:right-4 sm:top-4"
              aria-label="Bağla"
            >
              ✕
            </button>

            <img
              src={selectedImage.src}
              alt={selectedImage.name}
              className="max-h-[62dvh] w-full rounded-xl object-contain sm:max-h-[70vh]"
            />

            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-sm tracking-wider text-zinc-100 sm:text-base">
                  {selectedImage.name}
                </p>
                <p className="text-sm font-medium text-[#e8cf7d]">
                  {selectedImage.price}
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Salam, WATCHAM "${selectedImage.name}" (${selectedImage.price}) saatını sifariş etmək istəyirəm.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded bg-[#d4af37] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-[#e5c457] sm:w-auto sm:py-2.5"
              >
                WhatsApp ilə sifariş et
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
