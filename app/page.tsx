"use client";

import type { CSSProperties } from "react";
import { useMemo, useRef, useState } from "react";
import WatchamVideoStrip from "./components/WatchamVideoStrip";

const WHATSAPP_NUMBER = "994558202244";
const WHATSAPP_DISPLAY = "+994 55 820 22 44";
const CURRENT_YEAR = 2027;
const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
};

const OBSIDIAN_LUXURY_BG: CSSProperties = {
  backgroundColor: "#090806",
  backgroundImage: `
    radial-gradient(ellipse 90% 55% at 50% 0%, rgba(234, 179, 8, 0.22), transparent 62%),
    radial-gradient(circle at 15% 45%, rgba(217, 119, 6, 0.14), transparent 50%),
    radial-gradient(circle at 88% 78%, rgba(250, 204, 21, 0.12), transparent 48%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cg fill='none' stroke='%23f5c84c' stroke-opacity='0.14' stroke-width='0.9'%3E%3Ccircle cx='70' cy='70' r='50'/%3E%3Ccircle cx='70' cy='70' r='36' stroke-dasharray='3 4'/%3E%3Cpath d='M70 10v12M70 118v12M10 70h12M118 70h12'/%3E%3Cpath d='M28 28l9 9M103 103l9 9M112 28l-9 9M37 103l-9 9'/%3E%3Cpath d='M70 70l22-16M70 70l-12-26' stroke-opacity='0.22'/%3E%3C/g%3E%3C/svg%3E")
  `,
  backgroundSize: "100% 100%, 100% 100%, 100% 100%, 140px 140px",
};

const ROLEX_FILES = {
  silver: [
    "5303269358060642509.jpg",
    "5303206922121062966.jpg",
    "5303269358060642513.jpg",
  ],
  gold: [
    "5303269358060642505.jpg",
    "5303206922121062963.jpg",
    "5303206922121062965.jpg",
    "5303206922121062964.jpg",
    "5303206922121062969.jpg",
  ],
  rosegold: [
    "5303206922121062967.jpg",
    "5303206922121062968.jpg",
  ],
} as const;

const watchSrc = (file: string) => {
  const path =
    file.startsWith("http") || file.startsWith("/")
      ? file
      : `/watches/${file}`;
  return path.includes("%20") ? path : encodeURI(path);
};

const POPULAR_WATCH_BRANDS = [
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
  "BOSS",
  "Cartist",
  "PITRON",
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
  promoText?: string;
  badge: string;
  badgeStyle: "gold" | "default";
  image: string;
  gallery?: string[];
  variants?: WatchVariant[];
};

const FEATURED_WATCHES_RAW: WatchItem[] = [
  {
    id: "hublot-classic-series",
    brand: "HUBLOT",
    name: "HUBLOT CLASSIC",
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
  {
    id: "tag-heuer-monaco-green",
    brand: "Tag Heuer",
    name: "TAG HEUER MONACO",
    category: "Kişi qol saatı",
    specs: "Avtomatik Mexanika · Saffir şüşə · Kvadrat korpus · Şəffaf arxa qapaq",
    details: {
      movement: "Avtomatik Mexanika",
      glass: "Saffir şüşə",
      material: "Paslanmaz polad korpus (dəri və ya polad kəmər)",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "TAG Heuer Eurozamok / qatlanan kilid",
    },
    description:
      "Kvadrat korpuslu, tünd yaşıl siferblatlı və arxadan görünən mexanizmli TAG Heuer Monaco modeli. Qara dəri kəmər və ya polad qolbaq variantını seçə bilərsiniz.",
    price: "135 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5301017558246957681.jpg",
    gallery: [
      "/watches/5301017558246957681.jpg",
      "/watches/5300955122307377191.jpg",
      "/watches/5301017558246957682.jpg",
      "/watches/5300955122307377192.jpg",
      "/watches/5300955122307377189.jpg",
    ],
    variants: [
      {
        label: "Dəri kəmər",
        swatch: "#18181b",
        image: "/watches/5301017558246957681.jpg",
        gallery: [
          "/watches/5301017558246957681.jpg",
          "/watches/5300955122307377191.jpg",
          "/watches/5301017558246957682.jpg",
          "/watches/5300955122307377192.jpg",
          "/watches/5300955122307377189.jpg",
        ],
      },
      {
        label: "Polad qolbaq",
        swatch: "#a1a1aa",
        image: "/watches/5301017558246957686.jpg",
        gallery: [
          "/watches/5301017558246957686.jpg",
          "/watches/5301017558246957688.jpg",
          "/watches/5301017558246957685.jpg",
        ],
      },
    ],
  },
  {
    id: "patek-philippe-geneve-green-175",
    brand: "Patek Philippe",
    name: "PATEK PHILIPPE GENEVE",
    category: "Kişi qol saatı",
    specs: "Avtomatik Mexanika · Saffir şüşə · Təqvim/24 saat · Şəffaf arxa qapaq",
    details: {
      movement: "Avtomatik Mexanika",
      glass: "Saffir şüşə",
      material: "Paslanmaz polad qolbaq (qızılı və ya gümüşü)",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Patek Philippe qatlanan Eurozamok",
    },
    description:
      "Tünd yaşıl siferblatlı, təqvimli və şəffaf arxa qapaqlı Patek Philippe Geneve modeli. Qızılı polad və ya gümüşü polad variantını seçə bilərsiniz.",
    price: "175 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5300955122307377200.jpg",
    gallery: [
      "/watches/5300955122307377200.jpg",
      "/watches/5301017558246957699.jpg",
      "/watches/5301017558246957700.jpg",
    ],
    variants: [
      {
        label: "Qızılı polad",
        swatch: "#d4af37",
        image: "/watches/5300955122307377200.jpg",
        gallery: [
          "/watches/5300955122307377200.jpg",
          "/watches/5301017558246957699.jpg",
          "/watches/5301017558246957700.jpg",
        ],
      },
      {
        label: "Gümüşü polad",
        swatch: "#a1a1aa",
        image: "/watches/5300955122307377199.jpg",
        gallery: [
          "/watches/5300955122307377199.jpg",
          "/watches/5301017558246957701.jpg",
          "/watches/5301017558246957702.jpg",
        ],
      },
    ],
  },
  {
    id: "patek-philippe-geneve-leather-175",
    brand: "Patek Philippe",
    name: "PATEK PHILIPPE GENEVE (QARA DƏRİ KƏMƏR)",
    category: "Kişi qol saatı",
    specs: "Avtomatik Mexanika · Saffir şüşə · Təqvim/24 saat · Şəffaf arxa qapaq",
    details: {
      movement: "Avtomatik Mexanika",
      glass: "Saffir şüşə",
      material: "Paslanmaz polad korpus + qara dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Patek Philippe qatlanan Eurozamok",
    },
    description:
      "Tünd yaşıl siferblatlı və qara dəri kəmərli Patek Philippe Geneve modeli. Klassik və zərif kombinasiya.",
    price: "175 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5300955122307377198.jpg",
    gallery: [
      "/watches/5300955122307377198.jpg",
      "/watches/5301017558246957698.jpg",
    ],
  },
  {
    id: "floral-medallion-leather-15",
    brand: "Esraa Katie",
    name: "FLORAL MEDALLION DƏRİ KƏMƏR",
    category: "Qadın qol saatı",
    specs: "Kvars · Dəri kəmər · Dekorativ seriya · Rəng seçimləri",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Dəri kəmər + ərinti korpus",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Çiçəkli və klassik kəmərli 15 AZN-lik seriya. Hər iki vitrin kadrına baxmaq üçün nöqtələrə və ya şəklin üzərinə toxunun.",
    price: "15 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5301074530988139840.jpg",
    gallery: [
      "/watches/5301074530988139840.jpg",
      "/watches/5301074530988139841.jpg",
    ],
    variants: [
      {
        label: "Yaxın çəkiliş",
        swatch: "#14532d",
        image: "/watches/5301074530988139840.jpg",
        gallery: [
          "/watches/5301074530988139840.jpg",
          "/watches/5301074530988139841.jpg",
        ],
      },
      {
        label: "Tam dəst",
        swatch: "#f3d5dc",
        image: "/watches/5301074530988139841.jpg",
        gallery: [
          "/watches/5301074530988139841.jpg",
          "/watches/5301074530988139840.jpg",
        ],
      },
    ],
  },
  {
    id: "tissot-1853-open-heart-75",
    brand: "Tissot",
    name: "TISSOT 1853 OPEN HEART",
    category: "Kişi qol saatı",
    specs: "Mexanika · Polad korpus · Mineral şüşə · Dəri kəmər",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Polad korpus + dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Açıq mexanik pəncərəli (Open Heart) və 24 saat/ay göstəricili Tissot 1853 kişi qol saatı. Rəng nöqtələri ilə qara, ağ, göy və qəhvəyi kəmərli variantlara baxa bilərsiniz.",
    price: "75 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5301017558246957820.jpg",
    gallery: [
      "/watches/5301017558246957820.jpg",
      "/watches/5301017558246957818.jpg",
      "/watches/5301017558246957816.jpg",
      "/watches/5301017558246957815.jpg",
      "/watches/5303206922121062174.jpg",
    ],
    variants: [
      {
        label: "Qara korpus",
        swatch: "#18181b",
        image: "/watches/5301017558246957820.jpg",
        gallery: ["/watches/5301017558246957820.jpg"],
      },
      {
        label: "Ağ / Qara kəmər",
        swatch: "#e5e7eb",
        image: "/watches/5301017558246957818.jpg",
        gallery: ["/watches/5301017558246957818.jpg"],
      },
      {
        label: "Qara / Gümüşü",
        swatch: "#52525b",
        image: "/watches/5301017558246957816.jpg",
        gallery: ["/watches/5301017558246957816.jpg"],
      },
      {
        label: "Göy / Qara kəmər",
        swatch: "#1e3a8a",
        image: "/watches/5301017558246957815.jpg",
        gallery: ["/watches/5301017558246957815.jpg"],
      },
      {
        label: "Ağ / Qəhvəyi kəmər",
        swatch: "#7c4a2d",
        image: "/watches/5303206922121062174.jpg",
        gallery: ["/watches/5303206922121062174.jpg"],
      },
    ],
  },
  {
    id: "tissot-1853-skeleton-75",
    brand: "Tissot",
    name: "TISSOT 1853 SKELETON",
    category: "Kişi qol saatı",
    specs: "Mexanika · Polad korpus · Mineral şüşə · Dəri kəmər",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Polad korpus + dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "İç mexanizmi tam görünən skelet dizaynlı Tissot 1853 kişi qol saatı. Yaşıl, boz və göy dəri kəmərli variantlar mövcuddur.",
    price: "75 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: "/watches/5301017558246957819.jpg",
    gallery: [
      "/watches/5301017558246957819.jpg",
      "/watches/5301017558246957817.jpg",
      "/watches/5301017558246957813.jpg",
    ],
    variants: [
      {
        label: "Yaşıl skelet",
        swatch: "#14532d",
        image: "/watches/5301017558246957819.jpg",
        gallery: ["/watches/5301017558246957819.jpg"],
      },
      {
        label: "Boz skelet",
        swatch: "#71717a",
        image: "/watches/5301017558246957817.jpg",
        gallery: ["/watches/5301017558246957817.jpg"],
      },
      {
        label: "Göy skelet",
        swatch: "#1d4ed8",
        image: "/watches/5301017558246957813.jpg",
        gallery: ["/watches/5301017558246957813.jpg"],
      },
    ],
  },
  {
    id: "rolex-daytona-oysterflex-silver-135",
    brand: "Rolex",
    name: "ROLEX DAYTONA OYSTERFLEX (GÜMÜŞÜ / POLAD)",
    category: "Kişi qol saatı",
    specs: "40 mm · Avto mexanika · Mineral şüşə · Rəngi getmir · Euro kilit (Rolex logo)",
    details: {
      movement: "Avto mexanika",
      glass: "Zərbəyə dözümlü mineral şüşə",
      material: "Gümüşü paslanmaz polad korpus + Oysterflex rezin kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Euro kilit - Rolex logo",
    },
    description:
      "40 mm diametrli, gümüşü polad korpuslu və qara Oysterflex kəmərli Rolex Daytona. Avto mexanika mexanizm, zərbəyə dözümlü mineral şüşə, rəngi getmir və Rolex loqolu Euro kilit.",
    price: "135 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc(ROLEX_FILES.silver[0]),
    gallery: ROLEX_FILES.silver.map(watchSrc),
  },
  {
    id: "rolex-daytona-oysterflex-gold-140",
    brand: "Rolex",
    name: "ROLEX DAYTONA OYSTERFLEX (QIZILI KORPUS)",
    category: "Kişi qol saatı",
    specs: "40 mm · Avto mexanika · Mineral şüşə · Rəngi getmir · Euro kilit (Rolex logo)",
    details: {
      movement: "Avto mexanika",
      glass: "Zərbəyə dözümlü mineral şüşə",
      material: "Qızılı paslanmaz polad korpus + Oysterflex rezin kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Euro kilit - Rolex logo",
    },
    description:
      "40 mm diametrli, qızılı korpuslu və qara Oysterflex kəmərli Rolex Daytona. Avto mexanika mexanizm, zərbəyə dözümlü mineral şüşə, rəngi getmir və Rolex loqolu Euro kilit.",
    price: "140 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc(ROLEX_FILES.gold[0]),
    gallery: ROLEX_FILES.gold.map(watchSrc),
  },
  {
    id: "rolex-daytona-oysterflex-rosegold-135",
    brand: "Rolex",
    name: "ROLEX DAYTONA OYSTERFLEX (ROSE GOLD)",
    category: "Kişi qol saatı",
    specs: "40 mm · Avto mexanika · Mineral şüşə · Rəngi getmir · Euro kilit (Rolex logo)",
    details: {
      movement: "Avto mexanika",
      glass: "Zərbəyə dözümlü mineral şüşə",
      material: "Rose Gold polad korpus + Oysterflex rezin kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Euro kilit - Rolex logo",
    },
    description:
      "40 mm diametrli, Rose Gold korpuslu və qara Oysterflex kəmərli Rolex Daytona. Avto mexanika mexanizm, zərbəyə dözümlü mineral şüşə, rəngi getmir və Rolex loqolu Euro kilit.",
    price: "135 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc(ROLEX_FILES.rosegold[0]),
    gallery: ROLEX_FILES.rosegold.map(watchSrc),
  },
  {
    id: "watcham-seriya-11080",
    brand: "WATCHAM",
    name: "ROUND NOIR LEATHER",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Qara siferblat · Dəri kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Gümüşü/tünd korpus + qara dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Minimalist qara siferblatlı və rahat dəri kəmərli gündəlik model. Aydın indeksləri və yüngül duruşu ilə həm ofis, həm də gündəlik geyimlərə uyğundur.",
    price: "15 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811080.jpg"),
  },
  {
    id: "watcham-seriya-11081",
    brand: "WATCHAM",
    name: "SERPENTI STYLE PAVÉ",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Qolbaq dizayn · Zərif duruş",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Kombinə olunmuş metal qolbaq",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan kilid",
    },
    description:
      "Bileklik təsirli zərif qolbaq quruluşu və seçilən korpus xətləri ilə diqqət çəkən model. Xüsusi günlər və hədiyyə seçimi üçün əla alternativdir.",
    price: "20 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811081.jpg"),
  },
  {
    id: "watcham-seriya-11082",
    brand: "EHHIE",
    name: "EHHIE PAVÉ BEZEL",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Daşlı bezel · Klassik qolbaq",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Metal qolbaq + dekorativ bezel",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan kilid",
    },
    description:
      "Parlaq haşiyəli siferblat və zərif qolbaq harmoniyası ilə seçilən dəbli model. Qolda səliqəli və işıqlı görünüş yaradır.",
    price: "20 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811082.jpg"),
  },
  {
    id: "watcham-seriya-11083",
    brand: "CASIO STYLE",
    name: "CASIO STYLE SALMON",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Təqvim pəncərəsi · Polad kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Metal korpus + polad qolbaq",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan kilid",
    },
    description:
      "İsti tonlu siferblat, təqvim göstəricisi və klassik metal qolbaq ilə balanslı model. Gündəlik istifadədə həm rahat, həm də seçilən görünür.",
    price: "20 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811083.jpg"),
  },
  {
    id: "watcham-seriya-11084",
    brand: "WATCHAM",
    name: "TONNEAU GOLD DIAL",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Qızılı korpus · Dəri kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Qızılı korpus + dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Qızılı korpusla tünd kəmərin kontrastını sevənlər üçün klassik model. Səliqəli forması sayəsində geyimlə asan uyğunlaşır.",
    price: "15 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811084.jpg"),
  },
  {
    id: "watcham-seriya-11085",
    brand: "WATCHAM",
    name: "SQUARE CLASSIC IVORY",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Gündəlik seriya · Rahat kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Ərinti korpus + kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Sadə və zövqlü xətləri ilə gündəlik istifadəyə hesablanmış praktik model. Münasib qiymətə səliqəli aksesuar axtaranlar üçün uyğundur.",
    price: "15 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811085.jpg"),
  },
  {
    id: "watcham-seriya-11086",
    brand: "CEKONI",
    name: "CEKONI SQUARE OLIVE",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Gündəlik seriya · Rahat kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Ərinti korpus + kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Yüngül konstruksiyası və oxunaqlı siferblatı ilə günboyu rahatlıq verən model. Gündəlik kombinləri tamamlamaq üçün ideal seçimdir.",
    price: "15 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811086.jpg"),
  },
  {
    id: "watcham-seriya-11087",
    brand: "CEKONI",
    name: "CEKONI SQUARE NOIR",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Gündəlik seriya · Rahat kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Ərinti korpus + kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Seriyanın sonuncu modeli — təmiz dizayn, rahat kəmər və gündəlik dəqiqlik. Həm özünüz, həm də büdcəli hədiyyə üçün əla seçimdir.",
    price: "15 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811087.jpg"),
  },
  {
    id: "cartier-tourbillon-open-heart-gold",
    brand: "CARTIER",
    name: "CARTIER TOURBILLON OPEN HEART",
    category: "Kişi qol saatı",
    specs: "Mexanika · Ay/Günəş göstərici · Roma rəqəmləri · Qızılı polad qolbaq",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Qızılı paslanmaz polad korpus + qolbaq",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan kilid",
    },
    description:
      "Ağ və qara siferblatlı, açıq mexanik pəncərəli və Roma rəqəmli Cartier modeli. Qalereya və rəng nöqtələri ilə bütün kadrlarına baxa bilərsiniz.",
    price: "89 AZN",
    badge: "Yeni",
    badgeStyle: "gold",
    image: watchSrc("5307721765972811121.jpg"),
    gallery: [
      watchSrc("5307721765972811121.jpg"),
      watchSrc("5307721765972811124.jpg"),
      watchSrc("5307721765972811123.jpg"),
      watchSrc("5307721765972811122.jpg"),
    ],
    variants: [
      {
        label: "Ağ siferblat",
        swatch: "#f4f4f5",
        image: watchSrc("5307721765972811121.jpg"),
        gallery: [
          watchSrc("5307721765972811121.jpg"),
          watchSrc("5307721765972811122.jpg"),
          watchSrc("5307721765972811124.jpg"),
          watchSrc("5307721765972811123.jpg"),
        ],
      },
      {
        label: "Qara siferblat",
        swatch: "#18181b",
        image: watchSrc("5307721765972811124.jpg"),
        gallery: [
          watchSrc("5307721765972811124.jpg"),
          watchSrc("5307721765972811123.jpg"),
          watchSrc("5307721765972811122.jpg"),
          watchSrc("5307721765972811121.jpg"),
        ],
      },
    ],
  },
  {
    id: "pitron-quilted-noir-999",
    brand: "PITRON",
    name: "PITRON QUILTED NOIR",
    category: "Qadın qol saatı",
    specs: "Kvars · Mineral şüşə · Daşlı siferblat · Qara dəri kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Gümüşü korpus + qara dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Sırmalı tünd siferblatı, kiçik daşlı indeksləri və qızılı əqrəbləri ilə seçilən zərif PITRON qadın qol saatı. Gündəlik və axşam geyimlərinə uyğundur.",
    price: "9.99 AZN",
    promoText: "Yeni ilə özəl endirim · Məhdud sayda",
    badge: "Endirim",
    badgeStyle: "gold",
    image: watchSrc("5309973565786497765.jpg"),
  },
  {
    id: "square-pave-blue-leather-999",
    brand: "WATCHAM",
    name: "SQUARE PAVÉ BLUE LEATHER",
    category: "Qadın qol saatı",
    specs: "Kvars · Mineral şüşə · Daşlı korpus · Göy dəri kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Qızılı daşlı korpus + göy dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Kvadrat formalı, tam daş haşiyəli qızılı korpus və tünd göy dəri kəmərli dəbli model. Hədiyyəlik seçim üçün cəlbedici görünüşə malikdir.",
    price: "9.99 AZN",
    promoText: "Yeni ilə özəl endirim · Məhdud sayda",
    badge: "Endirim",
    badgeStyle: "gold",
    image: watchSrc("5309973565786497764.jpg"),
  },
  {
    id: "cartist-classic-ivory-999",
    brand: "Cartist",
    name: "CARTIST CLASSIC IVORY",
    category: "Qadın qol saatı",
    specs: "Kvars · Mineral şüşə · Açiq siferblat · Qara dəri kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Gümüşü korpus + qara dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Açıq krem-ağ siferblatlı, incə indeksləri və rahat qara dəri kəməri ilə sadə, təmiz dizaynlı Cartist modeli.",
    price: "9.99 AZN",
    promoText: "Yeni ilə özəl endirim · Məhdud sayda",
    badge: "Endirim",
    badgeStyle: "gold",
    image: watchSrc("5309973565786497763.jpg"),
  },
  {
    id: "boss-classic-leather-series-999",
    brand: "BOSS",
    name: "BOSS CLASSIC LEATHER",
    category: "Kişi qol saatı",
    specs: "Kvars · Təqvim pəncərəsi · Mineral şüşə · Qara dəri kəmər",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Qızılı və ya tünd polad korpus + qara dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Təqvimli və minimalist siferblatlı BOSS kişi qol saatı. Rəng nöqtələri ilə qızılı korpus/qara siferblat və tünd boz korpus/siferblat variantlarına baxa bilərsiniz.",
    price: "9.99 AZN",
    promoText: "Yeni ilə özəl endirim · Məhdud sayda",
    badge: "Endirim",
    badgeStyle: "gold",
    image: watchSrc("5309973565786497761.jpg"),
    gallery: [
      watchSrc("5309973565786497761.jpg"),
      watchSrc("5309973565786497762.jpg"),
    ],
    variants: [
      {
        label: "Tünd boz korpus",
        swatch: "#3f3f46",
        image: watchSrc("5309973565786497761.jpg"),
        gallery: [
          watchSrc("5309973565786497761.jpg"),
          watchSrc("5309973565786497762.jpg"),
        ],
      },
      {
        label: "Qızılı korpus",
        swatch: "#d4af37",
        image: watchSrc("5309973565786497762.jpg"),
        gallery: [
          watchSrc("5309973565786497762.jpg"),
          watchSrc("5309973565786497761.jpg"),
        ],
      },
    ],
  },
  {
    id: "watcham-classic-rect-leather-4990",
    brand: "LONGINES & SEIKO & CARTIER",
    name: "KLASSİK DÜZBUCAQLI DƏRİ KƏMƏR SERİYASI",
    category: "Qol saatı",
    specs: "Kvars · Mineral şüşə · Timsah naxışlı dəri kəmər · 5 rəng seçimi",
    details: {
      movement: "Kvars",
      glass: "Mineral şüşə",
      material: "Dəri kəmər + polad/qızılı korpus",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "70 AZN yox, sadəcə 49.90 AZN. Düzbucaqlı korpuslu, timsah naxışlı dəri kəmərli seriya — 5 fərqli rəng və korpus seçimi eyni kartda.",
    price: "49.90 AZN",
    promoText: "70 AZN yox, sadəcə 49.90 AZN",
    badge: "5 rəng seçimi",
    badgeStyle: "gold",
    image: watchSrc("5312357397189829500.jpg"),
    gallery: [
      watchSrc("5312357397189829500.jpg"),
      watchSrc("5312357397189829497.jpg"),
      watchSrc("5312357397189829496.jpg"),
      watchSrc("5312357397189829495.jpg"),
      watchSrc("5312357397189829494.jpg"),
    ],
    variants: [
      {
        label: "Qızılı / Göy / Qəhvəyi dəri",
        swatch: "#7c4a2d",
        image: watchSrc("5312357397189829500.jpg"),
        gallery: [watchSrc("5312357397189829500.jpg")],
      },
      {
        label: "Polad / Yaşıl / Qara dəri",
        swatch: "#14532d",
        image: watchSrc("5312357397189829497.jpg"),
        gallery: [watchSrc("5312357397189829497.jpg")],
      },
      {
        label: "Qızılı / Gümüşü / Qara dəri",
        swatch: "#d4d4d8",
        image: watchSrc("5312357397189829496.jpg"),
        gallery: [watchSrc("5312357397189829496.jpg")],
      },
      {
        label: "Qızılı / Qara / Qara dəri",
        swatch: "#d4af37",
        image: watchSrc("5312357397189829495.jpg"),
        gallery: [watchSrc("5312357397189829495.jpg")],
      },
      {
        label: "Polad / Göy / Qara dəri",
        swatch: "#1e3a8a",
        image: watchSrc("5312357397189829494.jpg"),
        gallery: [watchSrc("5312357397189829494.jpg")],
      },
    ],
  },
  {
    id: "watcham-model-93",
    brand: "TOURBILLON CHRONO",
    name: "AÇIQ MEXANİZMLİ POLAD MODEL",
    category: "Kişi qol saatı",
    specs: "Mexanika · Polad korpus və qolbaq · Açıq balans pəncərəsi",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Gümüşü polad korpus və qolbaq",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan polad kilid",
    },
    description:
      "Çoxsiferblatlı görünüş, açıq mexanizm detayı və tam metal qolbağı ilə gündəlik və rəsmi kombinlərdə dolğun duruş yaradır.",
    price: "105 AZN",
    badge: "Sifariş et",
    badgeStyle: "gold",
    image: watchSrc("5312357397189829493.jpg"),
  },
  {
    id: "watcham-model-92",
    brand: "SKELETON ROSE",
    name: "QAŞLI ROSE GOLD SKELET",
    category: "Qol saatı",
    specs: "Mexanika · Qaşlı bezel · Rose gold qolbaq · Məhdud sayda",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Rose gold metal korpus və qolbaq",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan kilid",
    },
    description:
      "Məhdud sayda! Parlaq bezel detallı, açıq dişli mexanizmli və mavi əqrəbli rose gold model.",
    price: "130 AZN",
    promoText: "Məhdud sayda",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: watchSrc("5312357397189829492.jpg"),
  },
  {
    id: "watcham-model-91",
    brand: "CARTIER SKELETON",
    name: "QARA SKELET METAL QOLBAQ",
    category: "Kişi qol saatı",
    specs: "Mexanika · Qara metal qolbaq · Tünd göy daxili halqa",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Qara polad korpus və qolbaq",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Qatlanan kilid",
    },
    description:
      "Dairəvi korpus içində görünən mexanizm dişliləri və qara qolbağı ilə minimal-texniki üslub sevənlər üçün uyğundur.",
    price: "65 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: watchSrc("5312357397189829491.jpg"),
  },
  {
    id: "watcham-model-85",
    brand: "ORIENT AUTOMATIC",
    name: "TÜND GÖY AÇIQ BALANSLI DƏRİ KƏMƏR",
    category: "Kişi qol saatı",
    specs: "Mexanika · Roma rəqəmləri · Qara timsah naxışlı dəri kəmər",
    details: {
      movement: "Mexanika",
      glass: "Mineral şüşə",
      material: "Tünd korpus + qara dəri kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Tünd göy siferblatın dərinliyi ilə açıq mexanizm pəncərəsini birləşdirən, gündəlik və yarı-rəsmi geyimlərə uyğun model.",
    price: "65 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: watchSrc("5312357397189829485 (1).jpg"),
  },
  {
    id: "watcham-model-82",
    brand: "TONNEAU SPORT",
    name: "BAREL SİLİKON SPORT SKELET",
    category: "Qol saatı",
    specs: "Kvars/Mexanika · Çəllək korpus · Silikon kəmər",
    details: {
      movement: "Skelet dizayn",
      glass: "Mineral şüşə",
      material: "Qara korpus + silikon kəmər",
      water: "Gündəlik sıçramaya davamlı",
      clasp: "Klassik toqqa",
    },
    description:
      "Yüngül və praktik quruluşu ilə gündəlik istifadə, idman üslubu və sərfəli hədiyyə seçimi üçün münasib model.",
    price: "15 AZN",
    badge: "Sifariş et",
    badgeStyle: "default",
    image: watchSrc("5312357397189829482 (1).jpg"),
  },
];

const FEATURED_WATCHES: WatchItem[] = [...FEATURED_WATCHES_RAW].reverse();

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
    text: "Bilək ölçünüzə uyğun polad qolbağın tənzimlənməsi və canlı video baxış dəstəyi.",
  },
];

const CATEGORIES = ["Hamısı", "Kişi qol saatı", "Qadın qol saatı", "Qol saatı"] as const;

type CartItem = {
  key: string;
  id: string;
  name: string;
  price: string;
  priceNum: number;
  variantLabel?: string;
  image: string;
  qty: number;
};

const parsePrice = (price: string) => {
  const num = parseFloat(price.replace(",", ".").replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : 0;
};

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Hamısı");
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<Record<string, number>>({});
  const [activeWatch, setActiveWatch] = useState<WatchItem | null>(null);
  const [modalGalleryIdx, setModalGalleryIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filteredWatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FEATURED_WATCHES.filter((w) => {
      const catMatch = category === "Hamısı" || w.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const variantText =
        w.variants?.map((v) => v.label).join(" ").toLowerCase() ?? "";
      return (
        w.name.toLowerCase().includes(q) ||
        w.brand.toLowerCase().includes(q) ||
        w.specs.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        variantText.includes(q)
      );
    });
  }, [category, query]);

  const getActiveVariant = (watch: WatchItem) => {
    if (!watch.variants || watch.variants.length === 0) return null;
    const idx = selectedVariantIdx[watch.id] ?? 0;
    return watch.variants[idx] ?? watch.variants[0];
  };

  const getCardImage = (watch: WatchItem) => {
    const variant = getActiveVariant(watch);
    return variant ? variant.image : watch.image;
  };

  const getModalGallery = (watch: WatchItem) => {
    const variant = getActiveVariant(watch);
    if (variant?.gallery && variant.gallery.length > 0) return variant.gallery;
    if (watch.gallery && watch.gallery.length > 0) return watch.gallery;
    return [variant ? variant.image : watch.image];
  };

  const addToCart = (watch: WatchItem) => {
    const variant = getActiveVariant(watch);
    const variantLabel = variant?.label;
    const image = variant ? variant.image : watch.image;
    const key = `${watch.id}__${variantLabel ?? "default"}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: watch.id,
          name: watch.name,
          price: watch.price,
          priceNum: parsePrice(watch.price),
          variantLabel,
          image,
          qty: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.priceNum * i.qty, 0);

  const buildSingleWaUrl = (watch: WatchItem) => {
    const variant = getActiveVariant(watch);
    const text = encodeURIComponent(
      `Salam WATCHAM! "${watch.name}"${
        variant ? ` (${variant.label})` : ""
      } — ${watch.price} üçün sifariş / canlı video baxış istəyirəm.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const buildCartWaUrl = () => {
    const lines = cart.map(
      (i, idx) =>
        `${idx + 1}. ${i.name}${i.variantLabel ? ` (${i.variantLabel})` : ""} x${i.qty} — ${(
          i.priceNum * i.qty
        ).toFixed(2)} AZN`
    );
    const text = encodeURIComponent(
      `Salam WATCHAM! Səbətimdəki sifariş:\n${lines.join("\n")}\n\nCəmi: ${totalPrice.toFixed(
        2
      )} AZN\nCanlı video baxış və çatdırılma üçün əlaqə saxlayaq.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const openModal = (watch: WatchItem) => {
    setActiveWatch(watch);
    setModalGalleryIdx(0);
    setZoomed(false);
  };

  return (
    <main
      style={OBSIDIAN_LUXURY_BG}
      className="watcham-bg-motion relative min-h-screen overflow-x-clip text-stone-100"
    >
      {/* Hərəkət edən qızılı naxışlar və ornamentlər (arxa fon) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Yuxarı sol fırlanan qızılı siferblat filiqranı */}
        <svg
          viewBox="0 0 240 240"
          className="watcham-spin-slow absolute -left-24 top-20 h-64 w-64 text-amber-300/20 sm:h-80 sm:w-80"
          fill="none"
        >
          <circle cx="120" cy="120" r="102" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
          <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.9" />
          <path
            d="M120 12v18M120 210v18M12 120h18M210 120h18M44 44l14 14M182 182l14 14M196 44l-14 14M58 182l-14 14"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M120 120l48-34M120 120l-26-58" stroke="currentColor" strokeWidth="1.4" />
        </svg>

        {/* Orta sağ əks istiqamətdə fırlanan qızılı naxış */}
        <svg
          viewBox="0 0 240 240"
          className="watcham-spin-reverse absolute -right-28 top-[44%] h-72 w-72 text-amber-400/20 sm:h-96 sm:w-96"
          fill="none"
        >
          <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
          <circle cx="120" cy="120" r="84" stroke="currentColor" strokeWidth="0.8" />
          <path
            d="M120 8v16M120 216v16M8 120h16M216 120h16"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <polygon points="120,26 146,120 120,214 94,120" stroke="currentColor" strokeWidth="0.9" />
        </svg>

        {/* Aşağı sol qızılı filigran */}
        <svg
          viewBox="0 0 240 240"
          className="watcham-spin-slow absolute -bottom-24 left-6 h-64 w-64 text-amber-300/15"
          fill="none"
        >
          <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="120" cy="120" r="54" stroke="currentColor" strokeWidth="0.9" />
        </svg>

        {/* Üzən qızılı ulduz/almaz parıltıları */}
        <span
          className="watcham-float-gold absolute left-[12%] top-[28%] text-lg text-amber-300"
          style={{ animationDelay: "0s" }}
        >
          ✦
        </span>
        <span
          className="watcham-float-gold absolute right-[14%] top-[36%] text-xl text-amber-200"
          style={{ animationDelay: "1.8s" }}
        >
          ❖
        </span>
        <span
          className="watcham-float-gold absolute left-[22%] top-[68%] text-base text-amber-400"
          style={{ animationDelay: "3.1s" }}
        >
          ✦
        </span>
        <span
          className="watcham-float-gold absolute right-[20%] top-[78%] text-lg text-amber-300"
          style={{ animationDelay: "4.4s" }}
        >
          ✧
        </span>
      </div>

      {/* Üst başlıq */}
      <header className="sticky top-0 z-30 border-b border-amber-300/20 bg-[#090806]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-amber-300/60 bg-[#0d0f14] shadow-md">
              <img src={LOGO_IMAGE} alt="WATCHAM" className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.26em] text-amber-200">WATCHAM</p>
              <p className="text-[11px] text-stone-400">Gəncə · Bakı · Bölgələr</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-xl border border-amber-300/25 bg-amber-400/[0.05] px-3 py-2 text-xs text-stone-200 transition hover:border-amber-300/65 sm:inline-block"
            >
              Instagram
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-xl border border-amber-300/25 bg-amber-400/[0.05] px-3 py-2 text-xs text-stone-200 transition hover:border-amber-300/65 sm:inline-block"
            >
              TikTok
            </a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-4 py-2 text-xs font-bold tracking-[0.16em] text-neutral-950 shadow-lg shadow-amber-500/15 transition hover:brightness-105"
            >
              SƏBƏT ({totalCount})
            </button>
          </div>
        </div>
      </header>

      {/* Əsilzadə çərçivə + sallanan bəzəkli Hero bölməsi */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:py-12">
        <div className="relative mx-auto max-w-4xl rounded-3xl border border-amber-300/30 bg-gradient-to-b from-[#17130c]/92 via-[#0d0b08]/92 to-[#080705]/95 px-6 py-11 text-center shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-md sm:px-10">
          {/* Yuxarı kənardan sallanan zərif qızılı bəzək (sol və sağ) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 150"
            className="pointer-events-none absolute -top-1 left-5 h-28 w-24 text-amber-300/60 sm:left-10 sm:h-36 sm:w-28"
            fill="none"
          >
            <path
              d="M18 0V42M46 0V26M74 0V16"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="2 3"
            />
            <path
              d="M18 42c-7 9-7 19 0 28 7-9 7-19 0-28zm28-16c-5 7-5 15 0 22 5-7 5-15 0-22zm28-10c-4 5-4 11 0 16 4-5 4-11 0-16z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="18" cy="77" r="2.3" fill="currentColor" />
            <circle cx="46" cy="54" r="1.8" fill="currentColor" />
            <path
              d="M18 79v22m0 0-5 7m5-7 5 7"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 120 150"
            className="pointer-events-none absolute -top-1 right-5 h-28 w-24 -scale-x-100 text-amber-300/60 sm:right-10 sm:h-36 sm:w-28"
            fill="none"
          >
            <path
              d="M18 0V42M46 0V26M74 0V16"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="2 3"
            />
            <path
              d="M18 42c-7 9-7 19 0 28 7-9 7-19 0-28zm28-16c-5 7-5 15 0 22 5-7 5-15 0-22zm28-10c-4 5-4 11 0 16 4-5 4-11 0-16z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="18" cy="77" r="2.3" fill="currentColor" />
            <circle cx="46" cy="54" r="1.8" fill="currentColor" />
            <path
              d="M18 79v22m0 0-5 7m5-7 5 7"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </svg>

          {/* 4 küncdə incə qızılı filigran */}
          <span className="pointer-events-none absolute left-3 top-3 h-6 w-6 rounded-tl-xl border-l-2 border-t-2 border-amber-300/70" />
          <span className="pointer-events-none absolute right-3 top-3 h-6 w-6 rounded-tr-xl border-r-2 border-t-2 border-amber-300/70" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 rounded-bl-xl border-b-2 border-l-2 border-amber-300/70" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-amber-300/70" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-5 flex h-28 w-28 items-center justify-center rounded-full border border-amber-300/60 bg-[#0d0f14] p-1.5 ring-4 ring-amber-300/15 shadow-[0_0_35px_rgba(229,193,88,0.2)]">
              <img
                src={HERO_WATCH_IMAGE}
                alt="WATCHAM"
                className="h-full w-full rounded-full object-cover"
              />
            </div>

            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-amber-300/90">
              WATCHAM · Məmmədov Əli
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-100 sm:text-5xl">
              Zaman və Dəqiqlik{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                Şedevrləri
              </span>
            </h1>

            {/* İncə bəzəkli ayırıcı xətt */}
            <div className="mt-4 flex w-56 items-center gap-3 text-amber-300/70">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-300/65" />
              <span className="text-xs">❖</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-300/65" />
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300/90">
              Saffir və mineral şüşə, paslanmaz polad korpuslar və mexaniki dəqiqlik.
              Gəncə, Bakı və bütün bölgələrə sürətli çatdırılma ·{" "}
              <span className="font-medium text-amber-200">{WHATSAPP_DISPLAY}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#kataloq"
                className="rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-neutral-950 shadow-lg shadow-amber-500/20 transition hover:brightness-105"
              >
                Kolleksiya
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Salam WATCHAM! Saat kolleksiyası haqqında məlumat almaq istəyirəm."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-amber-300/40 bg-amber-400/[0.06] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100 transition hover:border-amber-300/80 hover:bg-amber-400/[0.12]"
              >
                WhatsApp
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-stone-400">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-200"
              >
                Instagram: @watcham.az
              </a>
              <span className="text-amber-300/60">✦</span>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-200"
              >
                TikTok: @watcham.az
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Video bölməsi */}
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <WatchamVideoStrip />
      </div>

      {/* Axtarış və kateqoriyalar */}
      <section id="kataloq" className="relative z-10 mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 text-neutral-950"
                    : "border border-amber-300/20 bg-[#120f0a]/90 text-stone-300 hover:border-amber-300/55"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Marka və ya model axtar (Rolex, Hublot, Rado...)"
            className="w-full rounded-xl border border-amber-300/25 bg-[#120f0a]/90 px-4 py-2.5 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-300/65 focus:outline-none sm:w-80"
          />
        </div>

        {/* Mobil 2 sütun, planşet 2, masaüstü 3 */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {filteredWatches.map((watch) => {
            const activeVariant = getActiveVariant(watch);
            const cardImage = getCardImage(watch);

            return (
              <article
                key={watch.id}
                className="flex flex-col justify-between rounded-2xl border border-amber-300/20 bg-gradient-to-b from-[#16120b]/95 to-[#0b0906]/95 p-3 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-sm transition hover:border-amber-300/45 sm:p-4"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openModal(watch)}
                    className="group relative mb-3 block aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0d0f14]"
                  >
                    <img
                      src={cardImage}
                      alt={watch.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-xs ${
                        watch.badgeStyle === "gold"
                          ? "border border-amber-200/50 bg-[#090a0d]/85 text-amber-200 backdrop-blur-sm"
                          : "border border-white/10 bg-[#090a0d]/85 text-stone-200 backdrop-blur-sm"
                      }`}
                    >
                      {watch.badge}
                    </span>
                    <span className="absolute bottom-2 right-2 rounded-lg border border-amber-300/25 bg-black/75 px-2 py-0.5 text-[10px] text-amber-100 sm:text-[11px]">
                      Ətraflı bax
                    </span>
                  </button>

                  <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300/85 sm:text-[11px]">
                    {watch.brand}
                  </p>
                  <h2 className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-stone-100 sm:text-base">
                    {watch.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-[11px] text-stone-400 sm:text-xs">
                    {watch.specs}
                  </p>
                  {watch.promoText && (
                    <p className="mt-1 text-[11px] font-medium text-amber-200/90 sm:text-xs">
                      {watch.promoText}
                    </p>
                  )}

                  {watch.variants && watch.variants.length > 0 && (
                    <div className="mt-2.5">
                      <p className="mb-1 truncate text-[10px] text-stone-400 sm:text-[11px]">
                        Rəng: <span className="text-stone-200">{activeVariant?.label}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {watch.variants.map((v, idx) => {
                          const isActive = (selectedVariantIdx[watch.id] ?? 0) === idx;
                          return (
                            <button
                              key={v.label}
                              type="button"
                              title={v.label}
                              onClick={() =>
                                setSelectedVariantIdx((prev) => ({
                                  ...prev,
                                  [watch.id]: idx,
                                }))
                              }
                              className={`h-5 w-5 rounded-full border-2 transition sm:h-6 sm:w-6 ${
                                isActive ? "scale-110 border-amber-300" : "border-stone-700"
                              }`}
                              style={{ backgroundColor: v.swatch }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-amber-300/15 pt-2.5">
                  <p className="text-sm font-bold text-amber-200 sm:text-lg">
                    {watch.price}
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(watch)}
                      className="rounded-xl border border-amber-300/30 bg-amber-400/[0.05] px-2.5 py-2 text-[11px] font-semibold text-amber-100 transition hover:border-amber-300/65 hover:bg-amber-400/[0.1] sm:text-xs"
                    >
                      Səbətə at
                    </button>
                    <a
                      href={buildSingleWaUrl(watch)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-2.5 py-2 text-center text-[11px] font-bold text-neutral-950 transition hover:brightness-105 sm:text-xs"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Çatdırılma və üstünlüklər */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DELIVERY_FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-amber-300/20 bg-[#120f0a]/90 p-5"
            >
              <h3 className="text-base font-semibold text-amber-200">{f.title}</h3>
              <p className="mt-2 text-sm text-stone-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-amber-300/20 bg-[#080705]/95 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-xs text-stone-500">
          <p className="mb-2 text-stone-300">
            Populyar brendlər: {POPULAR_WATCH_BRANDS.slice(0, 12).join(" · ")} və digərləri
          </p>
          <p>
            © {CURRENT_YEAR} WATCHAM · WhatsApp: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </footer>

      {/* Məhsul Detal Modalı (Yaxınlaşdırma + Yana Sürüşdürmə) */}
      {activeWatch && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveWatch(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-amber-300/30 bg-[#0e0c08] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const gallery = getModalGallery(activeWatch);
              const currentImg = gallery[modalGalleryIdx] ?? gallery[0];
              const activeVariant = getActiveVariant(activeWatch);

              const goNext = () => {
                setZoomed(false);
                setModalGalleryIdx((prev) => (prev + 1) % gallery.length);
              };
              const goPrev = () => {
                setZoomed(false);
                setModalGalleryIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
              };

              return (
                <>
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-amber-300/85">
                        {activeWatch.brand}
                      </p>
                      <h3 className="text-lg font-semibold text-stone-100">{activeWatch.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveWatch(null)}
                      className="rounded-lg border border-amber-300/20 px-2.5 py-1 text-xs text-stone-300 hover:border-amber-300/60 hover:text-white"
                    >
                      Bağla
                    </button>
                  </div>

                  <div
                    className="relative mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-[#0d0f14]"
                    onTouchStart={(e) => {
                      touchStartX.current = e.touches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                      if (touchStartX.current === null || zoomed) return;
                      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                      const diff = touchStartX.current - endX;
                      if (diff > 45 && gallery.length > 1) goNext();
                      if (diff < -45 && gallery.length > 1) goPrev();
                      touchStartX.current = null;
                    }}
                  >
                    <img
                      src={currentImg}
                      alt={activeWatch.name}
                      onClick={() => setZoomed((z) => !z)}
                      className={`h-full w-full cursor-zoom-in object-cover transition-transform duration-300 ${
                        zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                      }`}
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={goPrev}
                          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-amber-300/20 bg-black/70 px-3 py-1.5 text-sm text-amber-200 hover:bg-black"
                        >
                          ‹
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-amber-300/20 bg-black/70 px-3 py-1.5 text-sm text-amber-200 hover:bg-black"
                        >
                          ›
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      className="absolute bottom-2 right-2 rounded-lg border border-amber-300/20 bg-black/75 px-2.5 py-1 text-[11px] text-amber-100"
                    >
                      {zoomed ? "Kiçilt" : "Yaxınlaşdır"}
                    </button>
                  </div>

                  {gallery.length > 1 && (
                    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
                      {gallery.map((img, i) => (
                        <button
                          key={img}
                          type="button"
                          onClick={() => {
                            setZoomed(false);
                            setModalGalleryIdx(i);
                          }}
                          className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 ${
                            i === modalGalleryIdx ? "border-amber-300" : "border-stone-800"
                          }`}
                        >
                          <img src={img} alt="" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}

                  {activeVariant && (
                    <p className="mb-2 text-xs font-semibold text-amber-200">
                      Seçilmiş variant: {activeVariant.label}
                    </p>
                  )}

                  <p className="text-sm leading-relaxed text-stone-300">
                    {activeWatch.description}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-amber-300/15 bg-white/[0.02] p-3 text-xs">
                    <div>
                      <dt className="text-stone-500">Mexanizm</dt>
                      <dd className="font-medium text-stone-100">
                        {activeWatch.details.movement}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-500">Şüşə</dt>
                      <dd className="font-medium text-stone-100">
                        {activeWatch.details.glass}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-500">Material</dt>
                      <dd className="font-medium text-stone-100">
                        {activeWatch.details.material}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-500">Kilid</dt>
                      <dd className="font-medium text-stone-100">
                        {activeWatch.details.clasp}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex items-center justify-between border-t border-amber-300/15 pt-4">
                    <span className="text-xl font-bold text-amber-200">
                      {activeWatch.price}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(activeWatch);
                          setActiveWatch(null);
                        }}
                        className="rounded-xl border border-amber-300/25 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-amber-100 hover:border-amber-300/60"
                      >
                        Səbətə at
                      </button>
                      <a
                        href={buildSingleWaUrl(activeWatch)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-4 py-2 text-xs font-bold text-neutral-950 hover:brightness-105"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Səbət */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-amber-300/20 bg-[#0e0c08] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-y-auto pr-1">
              <div className="mb-4 flex items-center justify-between border-b border-amber-300/15 pb-3">
                <h3 className="text-lg font-semibold text-stone-100">Səbət ({totalCount})</h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-lg border border-amber-300/20 px-2.5 py-1 text-xs text-stone-300 hover:border-amber-300/60 hover:text-white"
                >
                  Bağla
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="py-10 text-center text-sm text-stone-500">
                  Səbət hələ boşdur.
                </p>
              ) : (
                <ul className="space-y-3">
                  {cart.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-3 rounded-xl border border-amber-300/15 bg-white/[0.02] p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-14 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-stone-100">{item.name}</p>
                        {item.variantLabel && (
                          <p className="text-xs text-stone-400">{item.variantLabel}</p>
                        )}
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-200">
                            {(item.priceNum * item.qty).toFixed(2)} AZN
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              className="h-6 w-6 rounded bg-stone-800 text-xs font-bold text-stone-200"
                            >
                              -
                            </button>
                            <span className="w-5 text-center text-xs">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              className="h-6 w-6 rounded bg-stone-800 text-xs font-bold text-stone-200"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-amber-300/15 pt-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-stone-400">Cəmi məbləğ</span>
                <span className="text-lg font-bold text-amber-200">
                  {totalPrice.toFixed(2)} AZN
                </span>
              </div>
              <a
                href={cart.length > 0 ? buildCartWaUrl() : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={cart.length === 0}
                className={`block w-full rounded-xl px-4 py-3 text-center text-sm font-bold transition ${
                  cart.length > 0
                    ? "bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 text-neutral-950 hover:brightness-105"
                    : "cursor-not-allowed bg-stone-800 text-stone-500"
                }`}
              >
                Səbəti WhatsApp-da göndər
              </a>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
