"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import WatchamVideoStrip from "./components/WatchamVideoStrip";
import Link from "next/link";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;

const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
};

const POPULAR_WATCH_BRANDS = [
  // Ən çox satılan kütləvi, büdcə və az tanınan / bazar seqmenti
  "Naviforce",
  "Curren",
  "Skmei",
  "Poedagar",
  "Pagani Design",
  "San Martin",
  "Addiesdive",
  "Steeldive",
  "Benyar",
  "Lige",
  "Megir",
  "Sanda",
  "Nibosi",
  "Olevs",
  "Forsining",
  "Tevise",
  "Wwoor",
  "Chenxi",
  "Yazole",
  "Winner",
  "Q&Q",
  "Armani Exchange",
  "Michael Kors",
  "Fossil",
  "Daniel Wellington",
  "Festina",
  "Swatch",
  "Timex",
  "Invicta",
  "Vostok",
  "Raketa",
  "Slava",
  "Pobeda",
  "Amazfit",
  "Haylou",
  "Xiaomi Watch",
  "Huawei Watch",

  // Tanınmış klassik və lüks markalar / modellər
  "Rolex",
  "Patek Philippe",
  "Audemars Piguet",
  "Hublot",
  "Omega",
  "Cartier",
  "RADO",
  "Tag Heuer",
  "Breitling",
  "IWC Schaffhausen",
  "Vacheron Constantin",
  "Jaeger-LeCoultre",
  "Blancpain",
  "Panerai",
  "Tudor",
  "Longines",
  "Tissot",
  "Seiko",
  "Grand Seiko",
  "Citizen",
  "Casio",
  "G-Shock",
  "Orient",
  "Hamilton",
  "Oris",
  "Zenith",
  "Breguet",
  "Chopard",
  "Girard-Perregaux",
  "Ulysse Nardin",
  "Maurice Lacroix",
  "Frederique Constant",
  "Mido",
  "Certina",
  "Bulova",
  "Rado Captain Cook",
  "Nautilus",
  "Royal Oak",
  "Submariner",
  "Daytona",
  "Speedmaster",
  "Santos de Cartier",
  "Big Bang",
  "Seamaster",
  "PRX",
] as const;

type WatchVariant = {
  label: string;
  swatch: string;
  image: string;
  gallery?: string[];
};

type WatchItem = {
  id: string;
  brand: string;
  name: string;
  category: string;
  specs: string;
  details: {
    movement: string;
    glass: string;
    material: string;
    water: string;
    clasp: string;
  };
  description: string;
  price: string;
  badge: string;
  badgeStyle: "gold" | "default";
  image: string;
  gallery?: string[];
  variants?: WatchVariant[];
};

const FEATURED_WATCHES: WatchItem[] = [
  {
    id: "hublot-classic-series",
    brand: "HUBLOT",
    name: "HUBLOT CLASSIC (GÖY / QARA / YAŞIL / TAM QARA)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Saffir şüşə · Paslanmaz polad · Su keçirtmir · Euro kilit",
    details: {
      movement: "Mexanika",
      glass: "Saffir şüşə",
      material: "Paslanmaz polad (rəngi getmir)",
      water: "Su keçirtmir",
      clasp: "Euro kilit",
    },
    description:
      "Parlaq boz və tam qara variantları olan mexaniki model. Rəng nöqtələri ilə fərqli siferblatlara keçid edə, şəklə toxunub yana çəkərək arxa mexanizminə baxa bilərsiniz.",
    price: "160 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5296608662648466052%20(1).jpg",
    gallery: [
      "/watches/5296608662648466052%20(1).jpg",
      "/watches/5296608662648466061%20(1).jpg",
      "/watches/5296608662648466049%20(1).jpg",
    ],
    variants: [
      {
        label: "Göy (Boz korpus)",
        swatch: "#1e3a8a",
        image: "/watches/5296608662648466052%20(1).jpg",
        gallery: [
          "/watches/5296608662648466052%20(1).jpg",
          "/watches/5296608662648466061%20(1).jpg",
          "/watches/5296608662648466049%20(1).jpg",
        ],
      },
      {
        label: "Qara (Boz korpus)",
        swatch: "#9ca3af",
        image: "/watches/5296608662648466062%20(1).jpg",
        gallery: [
          "/watches/5296608662648466062%20(1).jpg",
          "/watches/5296608662648466049%20(1).jpg",
        ],
      },
      {
        label: "Yaşıl (Boz korpus)",
        swatch: "#14532d",
        image: "/watches/5296608662648466048%20(1).jpg",
        gallery: [
          "/watches/5296608662648466048%20(1).jpg",
          "/watches/5296608662648466049%20(1).jpg",
        ],
      },
      {
        label: "Tam Qara",
        swatch: "#18181b",
        image: "/watches/5296608662648466056%20(1).jpg",
        gallery: [
          "/watches/5296608662648466056%20(1).jpg",
          "/watches/5296608662648466055%20(1).jpg",
          "/watches/5296608662648466054%20(1).jpg",
          "/watches/5296608662648466053%20(1).jpg",
        ],
      },
    ],
  },
  {
    id: "patek-philippe-silver-green",
    brand: "PATEK PHILIPPE",
    name: "PATEK PHILIPPE (GÜMÜŞÜ KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Gümüşü korpus + qəhvəyi dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "PP Eurozamok",
    },
    description:
      "Tünd yaşıl siferblatlı və açıq mexanik pəncərəli Patek Philippe modeli. Qəhvəyi dəri kəmər və orijinal PP Eurozamok kilidi ilə.",
    price: "145 AZN",
    badge: "Sifariş et",
    badgeStyle: "gold",
    image: "/watches/5298860462462148568.jpg",
  },
  {
    id: "patek-philippe-gold-green",
    brand: "PATEK PHILIPPE",
    name: "PATEK PHILIPPE (QIZILI KORPUS)",
    category: "Kişi qol saatı",
    specs: "Mexanika · Mineral şüşə · Dəri kəmər · PP Eurozamok",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Qızılı korpus + qəhvəyi dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "PP Eurozamok",
    },
    description:
      "Qızılı korpus, tünd yaşıl siferblat və açıq mexanizm görünüşü ilə premium klassik model. Qəhvəyi dəri kəmər və PP Eurozamok.",
    price: "145 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5298856347883483619.jpg",
  },
  {
    id: "rado-automatic-open-heart",
    brand: "RADO",
    name: "RADO AUTOMATIC OPEN HEART",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Paslanmaz polad (rəngi getmir)",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Açıq mexanik pəncərəli klassik RADO modeli. Qalın polad qolbağı və dəqiq mexaniki işləməsi ilə gündəlik və rəsmi geyimlər üçün ideal seçimdir.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5296604548069801069.jpg",
  },
  {
    id: "rado-automatic-all-black",
    brand: "RADO",
    name: "RADO AUTOMATIC NOIR",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Qara polad (rəngi getmir)",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Tam qara korpus və qolbaq ilə minimalist lüks görünüş. Rəngi getməyən örtük və mineral şüşə ilə uzunömürlü istifadə.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5296604548069801065.jpg",
  },
  {
    id: "rado-automatic-blue",
    brand: "RADO",
    name: "RADO AUTOMATIC MIDNIGHT BLUE",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Polad (rəngi getmir)",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Tünd göy siferblat və mat gümüşü polad korpusun zövqlü harmoniyası. Təqvim göstəricili mexaniki model.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5298860462462148390.jpg",
  },
  {
    id: "rado-automatic-black-dial",
    brand: "RADO",
    name: "RADO AUTOMATIC ONYX STEEL",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Polad (rəngi getmir)",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Klassik qara siferblat, gümüşü polad qolbaq və təqvim pəncərəsi. Dəqiq mexanizm və möhkəm mineral şüşə.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: "/watches/5298860462462148389.jpg",
  },
  {
    id: "rado-automatic-slate-gold",
    brand: "RADO",
    name: "RADO AUTOMATIC GRAPHITE GOLD",
    category: "Kişi qol saatı",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    details: {
      movement: "Avtomatik / Mexanika",
      glass: "Mineral şüşə",
      material: "Polad + qızılı detal",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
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

const SHOWCASE_MOMENTS = [
  {
    tag: "MEXANİZM VİTRİNİ",
    title: "Arxa Qapaq & Rotor Baxışı",
    note: "TikTok və Instagram Reels-də @watcham.az səhifəsində canlı çəkilişlər.",
    image: "/watches/5296608662648466053%20(1).jpg",
  },
  {
    tag: "EUROZAMOK DETALI",
    title: "Dəri Kəmər & Kilid Mexanizmi",
    note: "Patek Philippe seriyasında rahat bağlanma və klassik görünüş.",
    image: "/watches/5298860462462148568.jpg",
  },
  {
    tag: "GÜNDƏLİK LÜKS",
    title: "Qolda Duruş & Parıltı",
    note: "Rəsmi kostyum və gündəlik kombinlər üçün seçilmiş modellər.",
    image: "/watches/5296604548069801069.jpg",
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
    a: "Hublot seriyası su keçirtmir; RADO və Patek modelləri isə gündəlik əl yuma və yüngül sıçramalara dözümlüdür (isti duş və sauna tövsiyə edilmir).",
  },
  {
    q: "Sifariş necə rəsmiləşdirilir?",
    a: "Modeli seçib WhatsApp düyməsinə və ya Sürətli Sifariş formuna basın — hazır mesajla +994558202244 nömrəsinə yönləndiriləcəksiniz.",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HomePage() {
  const [brandFilter, setBrandFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [wristCm, setWristCm] = useState("18");

  const [orderModal, setOrderModal] = useState<{
    watchName: string;
    price: string;
  } | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("Gəncə");
  const [giftWrap, setGiftWrap] = useState(true);

  const [selectedWatch, setSelectedWatch] = useState<{
    images: string[];
    index: number;
    name: string;
    price: string;
    details: WatchItem["details"];
  } | null>(null);

  const touchStartX = useRef<number | null>(null);

  const filteredWatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_WATCHES.filter((w) => {
      const matchesBrand =
        brandFilter === "all" ||
        w.brand.toLowerCase().includes(brandFilter.toLowerCase()) ||
        w.name.toLowerCase().includes(brandFilter.toLowerCase());
      if (!matchesBrand) return false;
      if (!q) return true;
      return (
        w.name.toLowerCase().includes(q) ||
        w.brand.toLowerCase().includes(q) ||
        w.specs.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        w.price.toLowerCase().includes(q)
      );
    });
  }, [brandFilter, searchQuery]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyLink = async (watch: WatchItem) => {
    try {
      const url = `${window.location.origin}/#kolleksiya`;
      await navigator.clipboard.writeText(`${watch.name} (${watch.price}) — ${url}`);
      setCopiedId(watch.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const wristAdvice = useMemo(() => {
    const val = Number(wristCm);
    if (!val || Number.isNaN(val)) return "Bilək ölçünüzü (sm) daxil edin.";
    if (val < 16.5)
      return "İncə bilək: dəri kəmərli Patek modelləri və 1–2 bənd azaldılmış polad qolbaq idealdır.";
    if (val <= 19.5)
      return "Standart kişi biləyi: Hublot Classic, Patek Philippe və RADO modellərinin hamısı uyğundur.";
    return "Geniş bilək: əlavə bənd/tənzimləmə üçün sifariş zamanı WhatsApp-da qeyd edin.";
  }, [wristCm]);

  const savedWatches = useMemo(
    () => FEATURED_WATCHES.filter((w) => savedIds.includes(w.id)),
    [savedIds]
  );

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
    if (!selectedWatch && !orderModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedWatch(null);
        setOrderModal(null);
      }
      if (selectedWatch && e.key === "ArrowLeft") showPrev();
      if (selectedWatch && e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedWatch, orderModal]);

  const submitQuickOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderModal) return;
    const msg = [
      `Salam, WATCHAM sifariş sorğusu:`,
      `• Model: ${orderModal.watchName} (${orderModal.price})`,
      customerName.trim() ? `• Ad: ${customerName.trim()}` : null,
      `• Şəhər/Bölgə: ${customerCity}`,
      `• Bilək ölçüsü: ${wristCm || "qeyd edilməyib"} sm`,
      `• Hədiyyə qablaşdırması: ${giftWrap ? "Bəli" : "Xeyr"}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setOrderModal(null);
  };

  return (
    <WatchamVideoStrip />
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0b09] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-28 top-24 h-80 w-80 rounded-full bg-[#d4af37]/14 blur-[110px]" />
        <div className="absolute -right-28 top-1/3 h-96 w-96 rounded-full bg-[#e8cf7d]/12 blur-[125px]" />
        <div className="absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-[#b88b24]/12 blur-[110px]" />
        <div className="inset-y-0 left-2 hidden w-px bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent sm:fixed sm:block" />
        <div className="inset-y-0 right-2 hidden w-px bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent sm:fixed sm:block" />
      </div>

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

          <nav className="hidden items-center gap-6 text-xs tracking-[0.18em] text-zinc-300 md:flex">
            <Link href="#kolleksiya" className="transition hover:text-[#e8cf7d]">
              KOLLEKSİYA
            </Link>
            <Link href="#vitrin" className="transition hover:text-[#e8cf7d]">
              VİTRİN
            </Link>
            <Link href="#olcu" className="transition hover:text-[#e8cf7d]">
              ÖLÇÜ
            </Link>
            <Link href="#faq" className="transition hover:text-[#e8cf7d]">
              SUALLAR
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            {savedIds.length > 0 && (
              <a
                href={getWhatsAppUrl(
                  `Salam, WATCHAM seçilmiş saatlarım (${savedWatches.length}):\n${savedWatches
                    .map((w) => `• ${w.name} — ${w.price}`)
                    .join("\n")}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#e8cf7d]/60 bg-[#d4af37]/20 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-[#f5df8e] sm:px-3 sm:text-[11px]"
              >
                SEÇİLMİŞ ({savedIds.length})
              </a>
            )}
            <a
              href={getWhatsAppUrl("Salam, WATCHAM saatları barədə məlumat almaq istəyirəm.")}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded border border-[#e8cf7d]/70 bg-[#d4af37]/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#f0d884] shadow-[0_0_16px_rgba(212,175,55,0.18)] transition hover:bg-[#d4af37] hover:text-black sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.16em]"
            >
              SİFARİŞ ET
            </a>
          </div>
        </div>
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e8cf7d]/80 to-transparent" />
      </header>

      <section className="relative z-10 overflow-hidden border-b border-[#d4af37]/20 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.16),transparent_62%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-3 py-8 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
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
              Saffir və mineral şüşə, paslanmaz polad və mexaniki dəqiqlik.
              Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.
            </p>

            <div className="mt-5 flex flex-row flex-wrap justify-center gap-2.5 sm:mt-8 sm:gap-4 lg:justify-start">
              <Link
                href="#kolleksiya"
                className="flex-1 rounded bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-4 py-2.5 text-center text-[11px] font-semibold tracking-[0.14em] text-black shadow-[0_0_24px_rgba(212,175,55,0.3)] transition hover:brightness-110 sm:flex-none sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
              >
                KOLLEKSİYA
              </Link>
              <a
                href={getWhatsAppUrl("Salam, saat seçimi üçün kömək istəyirəm.")}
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

      <section
        id="kolleksiya"
        className="relative z-10 mx-auto max-w-7xl px-2.5 py-8 sm:px-6 sm:py-16"
      >
        <div className="mb-4 flex flex-col gap-3 border-b border-[#d4af37]/20 pb-4 sm:mb-8">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#e8cf7d] sm:text-sm sm:tracking-[0.25em]">
                <span className="inline-block h-2 w-2 rotate-45 bg-[#d4af37]" />
                SEÇİLMİŞ MODELLƏR
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">
                Rəng seçin, şəkli böyüdüb arxasına baxın və ya sürətli sifariş verin
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-0.5 text-[11px] tracking-[0.14em] text-[#e8cf7d] sm:px-3 sm:text-xs">
              CƏMİ ({filteredWatches.length})
            </span>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setBrandFilter("all")}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-medium tracking-wider transition sm:text-xs ${
                  brandFilter === "all"
                    ? "border-[#e8cf7d] bg-[#d4af37] text-black"
                    : "border-[#d4af37]/30 bg-[#17140d] text-zinc-300 hover:border-[#e8cf7d]"
                }`}
              >
                Hamısı
              </button>

              <select
                value={brandFilter === "all" ? "" : brandFilter}
                onChange={(e) =>
                  setBrandFilter(e.target.value ? e.target.value : "all")
                }
                aria-label="Saat markası seç"
                className="rounded-full border border-[#d4af37]/40 bg-[#17140d] px-3.5 py-1.5 text-[11px] font-medium text-[#f0d884] focus:border-[#e8cf7d] focus:outline-none sm:text-xs"
              >
                <option value="">
                  Saat modelləri və markalar ({POPULAR_WATCH_BRANDS.length})
                </option>
                {POPULAR_WATCH_BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Axtar: göy, qara, saffir, 95..."
              className="w-full rounded-lg border border-[#d4af37]/30 bg-[#17140d] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#e8cf7d] focus:outline-none sm:w-64"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {filteredWatches.map((watch) => {
            const activeVariantIndex = selectedVariants[watch.id] ?? 0;
            const activeVariant = watch.variants?.[activeVariantIndex];
            const activeImage = activeVariant?.image ?? watch.image;
            const activeGallery = activeVariant?.gallery?.length
              ? activeVariant.gallery
              : watch.gallery?.length
                ? watch.gallery
                : [activeImage];
            const activeName = activeVariant
              ? `HUBLOT CLASSIC (${activeVariant.label.toUpperCase()})`
              : watch.name;
            const isSaved = savedIds.includes(watch.id);

            return (
              <div
                key={watch.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#d4af37]/25 bg-gradient-to-b from-[#1a1610] to-[#12110e] p-3 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition hover:border-[#e8cf7d]/60 sm:rounded-xl sm:p-6"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#e8cf7d]/60 to-transparent" />

                <div>
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#d4af37] sm:text-[10px] sm:tracking-[0.2em]">
                      {watch.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleSaved(watch.id)}
                      className={`rounded px-1.5 py-0.5 text-[9px] transition sm:text-[10px] ${
                        isSaved
                          ? "bg-[#e8cf7d] font-semibold text-black"
                          : "border border-[#d4af37]/30 text-zinc-300 hover:border-[#e8cf7d]"
                      }`}
                    >
                      {isSaved ? "♥ Seçildi" : "♡ Seç"}
                    </button>
                  </div>

                  <h3 className="mt-0.5 line-clamp-2 font-serif text-xs tracking-wide text-zinc-100 sm:text-lg sm:tracking-wider">
                    {activeName}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[10px] text-zinc-400 sm:text-xs">
                    {watch.specs}
                  </p>

                  {watch.variants && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {watch.variants.map((v, i) => (
                        <button
                          key={v.label}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [watch.id]: i,
                            }))
                          }
                          title={v.label}
                          className={`h-4 w-4 rounded-full border transition sm:h-5 sm:w-5 ${
                            i === activeVariantIndex
                              ? "scale-110 border-[#f5df8e] ring-2 ring-[#e8cf7d]/50"
                              : "border-white/30 opacity-80 hover:opacity-100"
                          }`}
                          style={{ backgroundColor: v.swatch }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedWatch({
                      images: activeGallery,
                      index: 0,
                      name: activeName,
                      price: watch.price,
                      details: watch.details,
                    })
                  }
                  className="relative my-3 flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-md border border-[#d4af37]/20 bg-black/40 sm:my-4 sm:h-52 sm:aspect-auto sm:rounded-lg"
                  title="Şəkli böyüt"
                >
                  <img
                    src={activeImage}
                    alt={activeName}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {activeGallery.length > 1 && (
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-medium tracking-wider text-[#f0d884] backdrop-blur-sm sm:bottom-2 sm:right-2 sm:text-[10px]">
                      1/{activeGallery.length} ⇄
                    </span>
                  )}
                </button>

                <p className="mb-3 line-clamp-3 text-[10px] leading-snug text-zinc-300/85 sm:mb-4 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                  {watch.description}
                </p>

                <div className="space-y-2 border-t border-[#d4af37]/20 pt-2.5 sm:pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#f0d884] sm:text-lg">
                      {watch.price}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setOrderModal({
                          watchName: activeName,
                          price: watch.price,
                        })
                      }
                      className={`rounded px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] transition sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em] ${
                        watch.badgeStyle === "gold"
                          ? "border border-[#e8cf7d]/80 bg-[#d4af37]/15 text-[#f0d884] hover:bg-[#d4af37] hover:text-black"
                          : "border border-[#d4af37]/35 text-zinc-100 hover:border-[#e8cf7d] hover:text-[#e8cf7d]"
                      }`}
                    >
                      {watch.badge}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[10px] text-zinc-400">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(watch)}
                      className="transition hover:text-[#e8cf7d]"
                    >
                      {copiedId === watch.id ? "✓ Kopyalandı" : "Linki kopyala"}
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Salam, WATCHAM "${activeName}" (${watch.price}) saatını sifariş etmək istəyirəm.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e8cf7d]/90 hover:underline"
                    >
                      Birbaşa WA →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="vitrin"
        className="relative z-10 border-t border-[#d4af37]/20 bg-gradient-to-b from-[#17130c] to-[#110f0b] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-center text-xs font-medium tracking-[0.25em] text-[#e8cf7d] sm:mb-8">
            ✦ VİTRİN & DETALLAR ✦
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {SHOWCASE_MOMENTS.map((m) => (
              <div
                key={m.title}
                className="overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#19150e]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black/40">
                  <img
                    src={m.image}
                    alt={m.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] tracking-[0.2em] text-[#d4af37]">
                    {m.tag}
                  </p>
                  <h3 className="mt-1 font-serif text-base text-[#f0d884]">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-300/85">{m.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="olcu"
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#0e0c09] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#d4af37]/30 bg-[#17140d] p-5 sm:p-7">
          <h2 className="text-center text-xs font-medium tracking-[0.25em] text-[#e8cf7d]">
            ✦ BİLƏK ÖLÇÜSÜ BƏLƏDÇİSİ ✦
          </h2>
          <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row">
            <label className="w-full text-xs text-zinc-300 sm:w-auto">
              Bilək çevrəsi (sm):
              <input
                type="number"
                step="0.5"
                min="13"
                max="25"
                value={wristCm}
                onChange={(e) => setWristCm(e.target.value)}
                className="ml-2 w-24 rounded-lg border border-[#d4af37]/40 bg-black/50 px-3 py-2 text-sm text-[#f0d884] focus:border-[#e8cf7d] focus:outline-none"
              />
            </label>
            <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {wristAdvice}
            </p>
          </div>
        </div>
      </section>

      <section
        id="catdirilma"
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#12100b] px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-center text-xs font-medium tracking-[0.25em] text-[#e8cf7d] sm:mb-8">
            ✦ ÇATDIRILMA VƏ XİDMƏT ✦
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {DELIVERY_FEATURES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#d4af37]/25 bg-[#19150e]/90 p-5 sm:p-6"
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

      <a
        href={getWhatsAppUrl("Salam, WATCHAM saatları barədə yazmaq istəyirəm.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ilə əlaqə"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#e8cf7d]/80 bg-gradient-to-r from-[#231c0f] to-[#14110b] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#f0d884] shadow-[0_10px_30px_rgba(212,175,55,0.28)] backdrop-blur-md transition hover:scale-105 hover:bg-[#d4af37] hover:text-black sm:bottom-5 sm:right-5 sm:py-3"
      >
        <span>WhatsApp</span>
      </a>

      {orderModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm"
          onClick={() => setOrderModal(null)}
        >
          <form
            onSubmit={submitQuickOrder}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-3.5 rounded-2xl border border-[#e8cf7d]/50 bg-[#14110b] p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#d4af37]">
                  SÜRƏTLİ SİFARİŞ
                </p>
                <h3 className="font-serif text-base text-zinc-100">
                  {orderModal.watchName}
                </h3>
                <p className="text-sm font-medium text-[#f0d884]">
                  {orderModal.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOrderModal(null)}
                className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-zinc-300"
              >
                ✕
              </button>
            </div>

            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Adınız (ixtiyari)"
              className="w-full rounded-lg border border-[#d4af37]/30 bg-black/50 px-3 py-2 text-xs text-zinc-100 focus:border-[#e8cf7d] focus:outline-none"
            />

            <select
              value={customerCity}
              onChange={(e) => setCustomerCity(e.target.value)}
              className="w-full rounded-lg border border-[#d4af37]/30 bg-black/50 px-3 py-2 text-xs text-zinc-100 focus:border-[#e8cf7d] focus:outline-none"
            >
              <option value="Gəncə">Gəncə</option>
              <option value="Bakı">Bakı</option>
              <option value="Digər bölgə">Digər bölgə</option>
            </select>

            <label className="flex items-center gap-2 text-xs text-zinc-300">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="accent-[#d4af37]"
              />
              Hədiyyə qablaşdırması istəyirəm
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] py-2.5 text-xs font-semibold uppercase tracking-wider text-black"
            >
              WhatsApp-a göndər
            </button>
          </form>
        </div>
      )}

      {selectedWatch && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setSelectedWatch(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl border border-[#e8cf7d]/50 bg-[#14110b] p-3.5 shadow-2xl sm:p-4"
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
                if (
                  touchStartX.current === null ||
                  selectedWatch.images.length < 2
                )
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
                className="max-h-[54dvh] w-full select-none rounded-xl object-contain sm:max-h-[60vh]"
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

            <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-[#d4af37]/20 bg-black/35 p-3 text-[11px] sm:grid-cols-3">
              <div>
                <span className="text-zinc-500">Mexanizm:</span>{" "}
                <span className="text-zinc-200">
                  {selectedWatch.details.movement}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Şüşə:</span>{" "}
                <span className="text-zinc-200">
                  {selectedWatch.details.glass}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Kilid:</span>{" "}
                <span className="text-zinc-200">
                  {selectedWatch.details.clasp}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-2">
                <span className="text-zinc-500">Material:</span>{" "}
                <span className="text-zinc-200">
                  {selectedWatch.details.material}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Su:</span>{" "}
                <span className="text-zinc-200">
                  {selectedWatch.details.water}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#d4af37]/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-sm tracking-wider text-zinc-100 sm:text-base">
                  {selectedWatch.name}
                </p>
                <p className="text-sm font-medium text-[#f0d884]">
                  {selectedWatch.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const current = selectedWatch;
                  setSelectedWatch(null);
                  setOrderModal({
                    watchName: current.name,
                    price: current.price,
                  });
                }}
                className="w-full rounded bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:brightness-110 sm:w-auto sm:py-2.5"
              >
                Sürətli sifariş
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
