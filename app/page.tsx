"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;

const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
};

type WatchItem = {
  id: string;
  name: string;
  category: string;
  specs: string;
  description: string;
  price: string;
  badge: string;
  badgeStyle: "gold" | "default";
  image: string;
  gallery?: string[];
};

const FEATURED_WATCHES: WatchItem[] = [
  {
    id: "patek-nautilus-silver-blue",
    name: "PATEK PHILIPPE NAUTILUS (GÖY)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    description:
      "Parlaq boz paslanmaz polad korpus, tünd göy siferblat və rəngi getməyən örtük. Şəklə toxunub yana çəkərək arxa mexanizminə baxa bilərsiniz.",
    price: "160 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5296608662648466052%20(1).jpg",
    gallery: [
      "/watches/5296608662648466052%20(1).jpg",
      "/watches/5296608662648466061%20(1).jpg",
      "/watches/5296608662648466049%20(1).jpg",
    ],
  },
  {
    id: "patek-nautilus-silver-black",
    name: "PATEK PHILIPPE NAUTILUS (QARA)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    description:
      "Parlaq boz paslanmaz polad, qara siferblat və açıq mexanik görünüş. Şəklə toxunub yana çəkərək arxa hissəsinə baxa bilərsiniz.",
    price: "160 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5296608662648466062%20(1).jpg",
    gallery: [
      "/watches/5296608662648466062%20(1).jpg",
      "/watches/5296608662648466049%20(1).jpg",
    ],
  },
  {
    id: "patek-nautilus-silver-green",
    name: "PATEK PHILIPPE NAUTILUS (YAŞIL)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    description:
      "Parlaq boz paslanmaz polad korpus və yaşıl siferblat. Şəklə toxunub yana çəkərək arxa mexanizminə baxa bilərsiniz.",
    price: "160 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5296608662648466048%20(1).jpg",
    gallery: [
      "/watches/5296608662648466048%20(1).jpg",
      "/watches/5296608662648466049%20(1).jpg",
    ],
  },
  {
    id: "patek-nautilus-full-black",
    name: "PATEK PHILIPPE NAUTILUS (TAM QARA)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    description:
      "Tam qara korpus və qolbaq, rəngi getməyən örtük və açıq mexanik pəncərə. Şəklə toxunub yana çəkərək arxa mexanizminə baxa bilərsiniz.",
    price: "160 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5296608662648466056%20(1).jpg",
    gallery: [
      "/watches/5296608662648466056%20(1).jpg",
      "/watches/5296608662648466055%20(1).jpg",
      "/watches/5296608662648466054%20(1).jpg",
      "/watches/5296608662648466053%20(1).jpg",
    ],
  },
  {
    id: "patek-philippe-silver-green",
    name: "PATEK PHILIPPE (GÜMÜŞÜ KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    description:
      "Tünd yaşıl siferblatlı və açıq mexanik pəncərəli Patek Philippe modeli. Qəhvəyi dəri kəmər və orijinal PP Eurozamok kilidi ilə.",
    price: "145 AZN",
    badge: "Sifariş et",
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
  const [selectedWatch, setSelectedWatch] = useState<{
    images: string[];
    index: number;
    name: string;
    price: string;
  } | null>(null);

  const touchStartX = useRef<number | null>(null);

  const showPrev = () => {
    setSelectedWatch((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length,
          }
        : null
    );
  };

  const showNext = () => {
    setSelectedWatch((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index + 1) % prev.images.length,
          }
        : null
    );
  };

  useEffect(() => {
    if (!selectedWatch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedWatch(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedWatch]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0b09] text-zinc-100">
      {/* Qızılı yan və arxa fon bəzəkləri */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-28 top-24 h-80 w-80 rounded-full bg-[#d4af37]/14 blur-[110px]" />
        <div className="absolute -right-28 top-1/3 h-96 w-96 rounded-full bg-[#e8cf7d]/12 blur-[125px]" />
        <div className="absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-[#b88b24]/12 blur-[110px]" />
        <div className="inset-y-0 left-2 hidden w-px bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent sm:fixed sm:block" />
        <div className="inset-y-0 right-2 hidden w-px bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent sm:fixed sm:block" />
      </div>

      {/* Yuxarı Menyu */}
      <header className="sticky top-0 z-40 border-b border-[#d4af37]/25 bg-[#12100c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <img
              src={LOGO_IMAGE}
              alt="WATCHAM loqo"
              className="h-8 w-8 shrink-0 rounded-full border border-[#e8cf7d]/70 bg-white object-cover shadow-[0_0_18px_rgba(212,175,55,0.35)] sm:h-10 sm:w-10"
            />
            <span className="truncate font-serif text-sm tracking-[0.16em] text-[#e8cf7d] sm:text-lg sm:tracking-[0.22em]">
              WATCHAM
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-xs tracking-[0.18em] text-zinc-300 md:flex">
            <Link href="#kolleksiya" className="transition hover:text-[#e8cf7d]">
              KOLLEKSİYA
            </Link>
            <Link href="#catdirilma" className="transition hover:text-[#e8cf7d]">
              ÇATDIRILMA
            </Link>
            <Link href="#faq" className="transition hover:text-[#e8cf7d]">
              SUALLAR
            </Link>
            <Link href="#elaqe" className="transition hover:text-[#e8cf7d]">
              ƏLAQƏ
            </Link>
          </nav>

          <a
            href={getWhatsAppUrl(
              "Salam, WATCHAM saatları barədə məlumat almaq istəyirəm."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded border border-[#e8cf7d]/70 bg-[#d4af37]/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#f0d884] shadow-[0_0_16px_rgba(212,175,55,0.18)] transition hover:bg-[#d4af37] hover:text-black sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.16em]"
          >
            SİFARİŞ ET
          </a>
        </div>
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e8cf7d]/80 to-transparent" />
      </header>

      {/* Hero Bölməsi */}
      <section className="relative z-10 overflow-hidden border-b border-[#d4af37]/20 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.16),transparent_62%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-3 py-8 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-24">
          <div className="relative order-first flex items-center justify-center lg:order-last">
            <div className="relative flex aspect-square w-full max-w-[190px] items-center justify-center rounded-full border border-[#e8cf7d]/60 bg-gradient-to-b from-[#d4af37]/25 to-transparent p-2.5 shadow-[0_0_75px_rgba(212,175,55,0.28)] sm:max-w-sm sm:p-4 lg:max-w-md">
              <div className="h-full w-full overflow-hidden rounded-full border border-[#d4af37]/40 bg-white p-2.5 sm:p-4">
                <img
                  src={HERO_WATCH_IMAGE}
                  alt="WATCHAM loqo"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 text-center lg:text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3.5 py-1 text-[10px] tracking-[0.22em] text-[#e8cf7d] sm:mb-4 sm:text-xs sm:tracking-[0.26em]">
              <span>✦</span>
              <span>SAATÇILIQ SƏNƏTİ</span>
              <span>✦</span>
            </div>

            <h1 className="font-serif text-2xl font-medium leading-[1.12] tracking-wide text-zinc-100 sm:text-5xl lg:text-6xl">
              ZAMAN VƏ DƏQİQLİK{" "}
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f5df8e] to-[#c79a2b] bg-clip-text text-transparent">
                ŞEDEVRLƏRİ
              </span>
            </h1>

            <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-zinc-300/90 sm:mt-6 sm:text-base lg:mx-0">
              Polad material, mineral və saffir şüşə, mexaniki işləmə ilə
              seçilmiş kişi və qadın qol saatları. Gəncə, Bakı və bütün
              Azərbaycan üzrə sürətli çatdırılma.
            </p>

            <div className="mt-5 flex flex-row flex-wrap justify-center gap-2.5 sm:mt-8 sm:gap-4 lg:justify-start">
              <Link
                href="#kolleksiya"
                className="flex-1 rounded bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-4 py-2.5 text-center text-[11px] font-semibold tracking-[0.14em] text-black shadow-[0_0_24px_rgba(212,175,55,0.3)] transition hover:brightness-110 sm:flex-none sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
              >
                KOLLEKSİYA
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Salam, saat seçimi üçün kömək istəyirəm."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded border border-[#d4af37]/50 bg-[#18140d]/80 px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.14em] text-[#f0d884] transition hover:border-[#e8cf7d] hover:bg-[#d4af37]/15 sm:flex-none sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
              >
                WHATSAPP
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-zinc-300 sm:mt-6 sm:gap-5 sm:text-xs lg:justify-start">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#e8cf7d]"
              >
                Instagram: @watcham.az
              </a>
              <span className="text-[#d4af37]/60">✦</span>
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

      {/* Seçilmiş Modellər */}
      <section
        id="kolleksiya"
        className="relative z-10 mx-auto max-w-7xl px-2.5 py-8 sm:px-6 sm:py-16"
      >
        <div className="mb-4 flex items-end justify-between gap-2 border-b border-[#d4af37]/20 pb-3 sm:mb-8 sm:pb-4">
          <div>
            <h2 className="flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#e8cf7d] sm:text-sm sm:tracking-[0.25em]">
              <span className="inline-block h-2 w-2 rotate-45 bg-[#d4af37]" />
              SEÇİLMİŞ MODELLƏR
            </h2>
            <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">
              Böyütmək və arxasına baxmaq üçün şəklin üzərinə toxunun
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-0.5 text-[11px] tracking-[0.14em] text-[#e8cf7d] sm:px-3 sm:text-xs">
            CƏMİ ({FEATURED_WATCHES.length})
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {FEATURED_WATCHES.map((watch) => {
            const gallery = watch.gallery?.length
              ? watch.gallery
              : [watch.image];
            const hasMorePhotos = gallery.length > 1;

            return (
              <div
                key={watch.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#d4af37]/25 bg-gradient-to-b from-[#1a1610] to-[#12110e] p-3 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition hover:border-[#e8cf7d]/60 sm:rounded-xl sm:p-6"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#e8cf7d]/60 to-transparent" />

                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#d4af37] sm:text-[10px] sm:tracking-[0.2em]">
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
                    setSelectedWatch({
                      images: gallery,
                      index: 0,
                      name: watch.name,
                      price: watch.price,
                    })
                  }
                  className="relative my-3 flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-md border border-[#d4af37]/20 bg-black/40 sm:my-5 sm:h-56 sm:aspect-auto sm:rounded-lg"
                  title="Şəkli böyüt"
                >
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {hasMorePhotos && (
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-medium tracking-wider text-[#f0d884] backdrop-blur-sm sm:bottom-2 sm:right-2 sm:text-[10px]">
                      1/{gallery.length} ⇄
                    </span>
                  )}
                </button>

                <p className="mb-3 line-clamp-3 text-[10px] leading-snug text-zinc-300/85 sm:mb-4 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                  {watch.description}
                </p>

                <div className="flex flex-col gap-2 border-t border-[#d4af37]/20 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
                  <span className="text-sm font-medium text-[#f0d884] sm:text-lg">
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
                        ? "border border-[#e8cf7d]/80 bg-[#d4af37]/15 text-[#f0d884] hover:bg-[#d4af37] hover:text-black"
                        : "border border-[#d4af37]/35 text-zinc-100 hover:border-[#e8cf7d] hover:text-[#e8cf7d]"
                    }`}
                  >
                    {watch.badge}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Çatdırılma və Ödəniş */}
      <section
        id="catdirilma"
        className="relative z-10 border-t border-[#d4af37]/20 bg-gradient-to-b from-[#17130c] to-[#110f0b] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-center text-xs font-medium tracking-[0.25em] text-[#e8cf7d] sm:mb-8">
            ✦ ÇATDIRILMA VƏ XİDMƏT ✦
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {DELIVERY_FEATURES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#d4af37]/25 bg-[#19150e]/90 p-5 shadow-[0_0_25px_rgba(212,175,55,0.06)] sm:p-6"
              >
                <h3 className="font-serif text-base text-[#f0d884]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300/85 sm:text-sm">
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
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#0e0c09] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-center text-xs font-medium tracking-[0.25em] text-[#e8cf7d] sm:mb-8">
            ✦ TEZ-TEZ VERİLƏN SUALLAR ✦
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-[#d4af37]/25 bg-[#17140d] p-4 sm:p-5"
              >
                <summary className="cursor-pointer list-none text-sm font-medium text-zinc-100 marker:hidden">
                  <div className="flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span className="shrink-0 text-lg leading-none text-[#e8cf7d] transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-3 border-t border-[#d4af37]/20 pt-3 text-xs leading-relaxed text-zinc-300/85 sm:text-sm">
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
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#14110b] px-3 py-10 sm:px-6 sm:py-12"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="mb-4 rounded-full border border-[#e8cf7d]/60 p-1 shadow-[0_0_28px_rgba(212,175,55,0.28)]">
            <img
              src={LOGO_IMAGE}
              alt="WATCHAM loqo"
              className="h-16 w-16 rounded-full bg-white object-cover"
            />
          </div>
          <h2 className="text-xs font-medium tracking-[0.25em] text-[#e8cf7d]">
            HAQQIMIZDA
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300/90">
            WATCHAM — kişi və qadın üçün seçilmiş qol saatlarının rəqəmsal
            vitrinidir. Bütün sifarişlər birbaşa WhatsApp (+994558202244)
            üzərindən təsdiqlənir.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="elaqe"
        className="relative z-10 border-t border-[#d4af37]/25 bg-[#0c0b09] px-3 pb-24 pt-6 text-[11px] tracking-[0.16em] text-zinc-400 sm:px-6 sm:pb-6 sm:tracking-[0.2em]"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-[#e8cf7d]/80">WATCHAM © {CURRENT_YEAR}</span>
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
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#e8cf7d]/80 bg-gradient-to-r from-[#231c0f] to-[#14110b] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#f0d884] shadow-[0_10px_30px_rgba(212,175,55,0.28)] backdrop-blur-md transition hover:scale-105 hover:bg-[#d4af37] hover:text-black sm:bottom-5 sm:right-5 sm:py-3"
      >
        <span>WhatsApp</span>
      </a>

      {/* Böyüdülmüş Şəkil və Qalereya (Swipe / Ox düymələri ilə) */}
      {selectedWatch && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setSelectedWatch(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#e8cf7d]/50 bg-[#14110b] p-3.5 shadow-2xl sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWatch(null)}
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-black/75 text-lg text-zinc-200 transition hover:border-[#e8cf7d] hover:text-[#e8cf7d] sm:right-4 sm:top-4"
              aria-label="Bağla"
            >
              ✕
            </button>

            <div
              className="relative flex items-center justify-center"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || selectedWatch.images.length < 2)
                  return;
                const delta = e.changedTouches[0].clientX - touchStartX.current;
                if (delta > 40) showPrev();
                if (delta < -40) showNext();
                touchStartX.current = null;
              }}
            >
              <img
                src={selectedWatch.images[selectedWatch.index]}
                alt={selectedWatch.name}
                className="max-h-[60dvh] w-full select-none rounded-xl object-contain sm:max-h-[68vh]"
              />

              {selectedWatch.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/70 text-xl text-[#f0d884] transition hover:bg-[#d4af37] hover:text-black"
                    aria-label="Əvvəlki şəkil"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/70 text-xl text-[#f0d884] transition hover:bg-[#d4af37] hover:text-black"
                    aria-label="Növbəti şəkil"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {selectedWatch.images.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-2">
                {selectedWatch.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() =>
                      setSelectedWatch({ ...selectedWatch, index: i })
                    }
                    className={`h-2 rounded-full transition-all ${
                      i === selectedWatch.index
                        ? "w-6 bg-[#e8cf7d]"
                        : "w-2 bg-zinc-600 hover:bg-zinc-400"
                    }`}
                    aria-label={`Şəkil ${i + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-col gap-3 border-t border-[#d4af37]/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-sm tracking-wider text-zinc-100 sm:text-base">
                  {selectedWatch.name}
                </p>
                <p className="text-sm font-medium text-[#f0d884]">
                  {selectedWatch.price}
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Salam, WATCHAM "${selectedWatch.name}" (${selectedWatch.price}) saatını sifariş etmək istəyirəm.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:brightness-110 sm:w-auto sm:py-2.5"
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
