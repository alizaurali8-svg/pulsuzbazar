"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import WatchamVideoStrip from "./components/WatchamVideoStrip";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;
const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/watcham.az/",
  tiktok: "https://www.tiktok.com/@watcham.az",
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

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function InlineInstallBanner() {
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
    setIsIos(/iphone|ipad|ipod/.test(ua));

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
      if (choice.outcome === "accepted") setDeferredPrompt(null);
      return;
    }
    setShowIosGuide((prev) => !prev);
  };

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-md rounded-xl border border-[#e8cf7d]/45 bg-[#101824]/95 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md">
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
            className="rounded-lg bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] px-3 py-1.5 text-[11px] font-bold text-black"
          >
            Yüklə
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Bağla"
            className="rounded-lg border border-white/15 px-2 py-1.5 text-[11px] text-zinc-300"
          >
            ✕
          </button>
        </div>
      </div>

      {showIosGuide && isIos && (
        <div className="mt-2.5 rounded-lg border border-white/10 bg-[#0b0f17] p-2.5 text-[11px] leading-relaxed text-zinc-200">
          1. Safari-də altdakı <strong>Paylaş</strong> düyməsinə toxun.
          <br />
          2. <strong>Ana Ekrana Əlavə Et</strong> seçib <strong>Əlavə et</strong> bas.
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [brandFilter, setBrandFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const [savedIds, setSavedIds] = useState<string[]>([]);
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

  const [zoomLevel, setZoomLevel] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTapRef = useRef<number>(0);
  const touchStartX = useRef<number | null>(null);

  const resetZoom = () => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  };

  const toggleDoubleTapZoom = () => {
    if (zoomLevel > 1) {
      resetZoom();
    } else {
      setZoomLevel(2.1);
    }
  };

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

  const wristAdvice = useMemo(() => {
    const val = Number(wristCm);
    if (!val || Number.isNaN(val)) return "Bilək ölçünüzü (sm) daxil edin.";
    if (val < 16.5)
      return "İncə bilək: dəri kəmərli Patek modelləri və 1–2 bənd azaldılmış polad qolbaq idealdır.";
    if (val <= 19.5)
      return "Standart kişi biləyi: Hublot Classic, Patek Philippe, TAG Heuer və RADO modellərinin hamısı uyğundur.";
    return "Geniş bilək: əlavə bənd/tənzimləmə üçün sifariş zamanı WhatsApp-da qeyd edin.";
  }, [wristCm]);

  const savedWatches = useMemo(
    () => FEATURED_WATCHES.filter((w) => savedIds.includes(w.id)),
    [savedIds]
  );

  const showPrev = () => {
    resetZoom();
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
    resetZoom();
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
        resetZoom();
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
      "Salam, WATCHAM sifariş sorğusu:",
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
    <div className="relative min-h-screen overflow-x-hidden bg-[#090c12] text-zinc-100">
      {/* Zümrüt + gecə laciverti + heybətli qızılı buta / medalyon / şəbəkə fon */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#090c12]">
        <svg
          className="h-full w-full opacity-[0.11]"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="watcham-buta-pattern"
              width="210"
              height="210"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M105 8 L198 105 L105 202 L12 105 Z"
                fill="none"
                stroke="#d4a24c"
                strokeWidth="0.6"
                opacity="0.55"
              />
              <circle
                cx="105"
                cy="105"
                r="46"
                fill="none"
                stroke="#58b996"
                strokeWidth="0.65"
                strokeDasharray="3 4"
              />
              <path
                d="M105 68 L114 96 L142 105 L114 114 L105 142 L96 114 L68 105 L96 96 Z"
                fill="none"
                stroke="#e8cf7d"
                strokeWidth="1"
              />
              <path
                d="M46 18 C74 40, 86 73, 72 106 C61 130, 35 137, 20 120 C8 107, 13 84, 29 75 C41 68, 49 53, 41 36 C38 28, 41 22, 46 18 Z"
                fill="none"
                stroke="#e8cf7d"
                strokeWidth="1.35"
              />
              <path
                d="M39 108 C52 103, 57 91, 50 80"
                fill="none"
                stroke="#58b996"
                strokeWidth="1"
              />
              <path
                d="M164 192 C136 170, 124 137, 138 104 C149 80, 175 73, 190 90 C202 103, 197 126, 181 135 C169 142, 161 157, 169 174 C172 182, 169 188, 164 192 Z"
                fill="none"
                stroke="#e8cf7d"
                strokeWidth="1.15"
              />
              <path
                d="M142 36 C162 26, 184 35, 188 55 C191 69, 178 78, 168 72 C161 68, 163 59, 170 58"
                fill="none"
                stroke="#d4a24c"
                strokeWidth="1"
              />
              <path
                d="M68 174 C48 184, 26 175, 22 155 C19 141, 32 132, 42 138 C49 142, 47 151, 40 152"
                fill="none"
                stroke="#58b996"
                strokeWidth="0.95"
              />
              <path
                d="M18 188 L23 179 L28 188 L23 197 Z M188 22 L192 15 L196 22 L192 29 Z M105 14 L109 20 L105 26 L101 20 Z"
                fill="#e8cf7d"
                opacity="0.85"
              />
              <circle cx="105" cy="105" r="2.2" fill="#f5df8e" />
              <circle cx="14" cy="62" r="1.5" fill="#8fd3b8" />
              <circle cx="196" cy="148" r="1.5" fill="#e8cf7d" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#watcham-buta-pattern)" />
        </svg>

        <div className="absolute -left-24 top-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(31,143,108,0.18),transparent_70%)]" />
        <div className="absolute -right-24 bottom-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(212,162,76,0.16),transparent_70%)]" />
        <div className="fixed inset-y-5 left-1.5 hidden w-px bg-gradient-to-b from-transparent via-[#58b996]/45 to-transparent sm:block" />
        <div className="fixed inset-y-5 right-1.5 hidden w-px bg-gradient-to-b from-transparent via-[#e8cf7d]/45 to-transparent sm:block" />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#e8cf7d]/15 bg-[#090c12]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <img
              src={LOGO_IMAGE}
              alt="WATCHAM loqo"
              className="h-8 w-8 shrink-0 rounded-full border border-[#e8cf7d]/60 bg-white object-cover sm:h-10 sm:w-10"
            />
            <span className="truncate font-serif text-sm tracking-[0.18em] text-[#e8cf7d] sm:text-lg sm:tracking-[0.22em]">
              WATCHAM
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-xs tracking-[0.18em] text-zinc-300 md:flex">
            <Link href="#kolleksiya" className="transition hover:text-[#8fd3b8]">
              KOLLEKSİYA
            </Link>
            <Link href="#vitrin" className="transition hover:text-[#8fd3b8]">
              VİTRİN
            </Link>
            <Link href="#olcu" className="transition hover:text-[#8fd3b8]">
              ÖLÇÜ
            </Link>
            <Link href="#faq" className="transition hover:text-[#8fd3b8]">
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
                className="rounded-lg border border-[#58b996]/50 bg-[#173b31]/60 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-[#9ce0c6] sm:px-3 sm:text-[11px]"
              >
                SEÇİLMİŞ ({savedIds.length})
              </a>
            )}
            <a
              href={getWhatsAppUrl("Salam, WATCHAM saatları barədə məlumat almaq istəyirəm.")}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-lg bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-black transition hover:brightness-110 sm:px-4 sm:py-2 sm:text-[11px]"
            >
              SİFARİŞ
            </a>
          </div>
        </div>
      </header>

      <section className="relative z-10 border-b border-[#e8cf7d]/10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-9 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div className="relative order-first flex items-center justify-center lg:order-last">
            <div className="flex aspect-square w-full max-w-[175px] items-center justify-center rounded-full border border-[#58b996]/35 bg-gradient-to-br from-[#13352b]/50 via-[#101826]/60 to-[#e8cf7d]/10 p-2.5 shadow-[0_0_55px_rgba(31,143,108,0.18)] sm:max-w-sm sm:p-5">
              <div className="h-full w-full overflow-hidden rounded-full bg-white p-3 sm:p-4">
                <img
                  src={HERO_WATCH_IMAGE}
                  alt="WATCHAM loqo"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 text-center lg:text-left">
            <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-[#e8cf7d]/40 bg-gradient-to-r from-[#231b0e]/90 via-[#2e2311]/95 to-[#231b0e]/90 px-4 py-1.5 shadow-[0_0_28px_rgba(232,207,125,0.18)]">
              <span className="text-[10px] text-[#f5df8e]">✦</span>
              <span className="bg-gradient-to-r from-[#d4a24c] via-[#fff0b8] to-[#e8cf7d] bg-clip-text font-serif text-sm font-semibold tracking-[0.26em] text-transparent sm:text-base">
                Əli Məmmədov
              </span>
              <span className="text-[10px] text-[#f5df8e]">✦</span>
            </div>

            <p className="mb-2.5 font-serif text-[11px] italic tracking-[0.14em] text-[#e8cf7d]/90 sm:text-xs">
              Hər kəsə eyni vaxt, sənə fərqli imza
            </p>

            <h1 className="font-serif text-3xl font-medium leading-[1.12] tracking-wide text-zinc-100 sm:text-5xl lg:text-6xl">
              ZAMAN VƏ DƏQİQLİK{" "}
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f5df8e] to-[#8fd3b8] bg-clip-text text-transparent">
                ŞEDEVRLƏRİ
              </span>
            </h1>

            <p className="mx-auto mt-3.5 max-w-lg text-xs leading-relaxed text-zinc-300/85 sm:mt-5 sm:text-base lg:mx-0">
              Saffir və mineral şüşə, paslanmaz polad və mexaniki dəqiqlik.
              Gəncə, Bakı və bütün Azərbaycan üzrə sürətli çatdırılma.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 lg:justify-start">
              <Link
                href="#kolleksiya"
                className="rounded-lg bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-black transition hover:brightness-110 sm:py-3"
              >
                KOLLEKSİYA
              </Link>
              <a
                href={getWhatsAppUrl("Salam, saat seçimi üçün kömək istəyirəm.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#58b996]/40 bg-[#112422]/75 px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#9ce0c6] transition hover:border-[#8fd3b8] sm:py-3"
              >
                WHATSAPP
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400 lg:justify-start">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#e8cf7d]"
              >
                Instagram: @watcham.az
              </a>
              <span className="text-[#8fd3b8]/75">✦</span>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#8fd3b8]"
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
        <div className="mb-5">
          <WatchamVideoStrip
            onSelectModel={(video) => {
              if (video.modelQuery) {
                setSearchQuery(video.modelQuery);
              }
            }}
          />
        </div>

        <div className="mb-4 flex flex-col gap-2.5 pb-3 sm:mb-7">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#58b996]/25 bg-gradient-to-r from-[#102322] via-[#151c29] to-[#1d1810] px-3 py-2 text-[9.5px] text-zinc-200 sm:text-xs">
            <span className="flex items-center gap-1.5">
              <span className="text-[#8fd3b8]">✦</span> Gəncə, Bakı və bölgələrə çatdırılma
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#e8cf7d]">✦</span> Hədiyyəlik qablaşdırma imkanı
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#8fd3b8]">✦</span> WA-da canlı video baxış
            </span>
          </div>

          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="text-xs font-medium tracking-[0.22em] text-[#e8cf7d] sm:text-sm">
                SEÇİLMİŞ MODELLƏR
              </h2>
              <p className="mt-0.5 text-[10.5px] text-zinc-400 sm:text-xs">
                Modalda 2 dəfə basıb zoom edin · Rəng nöqtələri ilə variant seçin
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#58b996]/35 bg-[#122b26]/80 px-3 py-1 text-[10.5px] text-[#9ce0c6]">
              {filteredWatches.length} model
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "Yeni ilə özəl (9.99 AZN)", q: "9.99" },
              { label: "Hədiyyəlik (15–20 AZN)", q: "AZN" },
              { label: "Mexanika", q: "Mexanika" },
              { label: "Qızılı / Gold", q: "QIZILI" },
              { label: "Dəri kəmər", q: "Dəri" },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() =>
                  setSearchQuery((prev) => (prev === chip.q ? "" : chip.q))
                }
                className={`rounded-full border px-3 py-1 text-[10px] transition sm:text-[11px] ${
                  searchQuery === chip.q
                    ? "border-[#8fd3b8] bg-[#143730] text-[#b7ebd6]"
                    : "border-white/10 bg-[#111520]/90 text-zinc-300 hover:border-[#e8cf7d]/45 hover:text-[#f5df8e]"
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setBrandFilter("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  brandFilter === "all"
                    ? "bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] text-black"
                    : "border border-white/10 bg-[#111520] text-zinc-300 hover:border-[#e8cf7d]/50"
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
                className="rounded-full border border-white/10 bg-[#111520] px-3.5 py-1.5 text-xs text-zinc-200 focus:border-[#8fd3b8] focus:outline-none"
              >
                <option value="">
                  Markalar ({POPULAR_WATCH_BRANDS.length})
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
              placeholder="Axtar: boss, pitron, cartist..."
              className="w-full rounded-xl border border-white/10 bg-[#111520] px-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#8fd3b8] focus:outline-none sm:w-64"
            />
          </div>

          <div className="mt-1 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#58b996]/40" />
            <span className="text-[10px] text-[#e8cf7d]/85">✦</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e8cf7d]/40" />
          </div>
        </div>

        {/* 2 sütunlu vitrin */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {filteredWatches.map((watch) => {
            const activeVariantIndex = selectedVariants[watch.id] ?? 0;
            const activeVariant = watch.variants?.[activeVariantIndex];
            const activeImage = watchSrc(activeVariant?.image ?? watch.image);
            const activeGallery = (
              activeVariant?.gallery?.length
                ? activeVariant.gallery
                : watch.gallery?.length
                  ? watch.gallery
                  : [activeImage]
            ).map(watchSrc);
            const activeName = activeVariant
              ? `${watch.name} (${activeVariant.label.toUpperCase()})`
              : watch.name;
            const isSaved = savedIds.includes(watch.id);

            return (
              <article
                key={watch.id}
                className="group flex flex-col justify-between rounded-xl border border-[#e8cf7d]/20 bg-gradient-to-b from-[#151b26] via-[#11151e] to-[#0c0f16] p-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition duration-300 hover:border-[#8fd3b8]/55 sm:rounded-2xl sm:p-4 lg:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 truncate text-[9px] font-medium uppercase tracking-[0.14em] text-[#8fd3b8] sm:text-[10px]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8cf7d]" />
                      {watch.brand}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSaved(watch.id)}
                      className={`rounded-full px-2 py-0.5 text-[9px] transition sm:text-[10px] ${
                        isSaved
                          ? "bg-[#e07a5f] font-semibold text-white"
                          : "bg-white/[0.06] text-zinc-400 hover:text-[#e07a5f]"
                      }`}
                    >
                      {isSaved ? "♥" : "♡"}
                    </button>
                  </div>

                  {watch.promoText && (
                    <p className="mt-1 bg-gradient-to-r from-[#d4a24c] via-[#fff0b8] to-[#e8cf7d] bg-clip-text text-[9px] font-semibold tracking-[0.06em] text-transparent sm:text-[10px]">
                      ✦ {watch.promoText}
                    </p>
                  )}

                  <h3 className="mt-1 line-clamp-1 font-serif text-xs font-medium tracking-wide text-zinc-100 sm:text-sm lg:text-base">
                    {activeName}
                  </h3>

                  <p className="mt-0.5 line-clamp-1 text-[9px] text-zinc-400 sm:text-[11px]">
                    {watch.specs}
                  </p>

                  {watch.variants && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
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
                          className={`h-3.5 w-3.5 rounded-full border transition sm:h-4 sm:w-4 ${
                            i === activeVariantIndex
                              ? "scale-110 border-[#f5df8e] ring-2 ring-[#8fd3b8]/45"
                              : "border-white/25 opacity-75 hover:opacity-100"
                          }`}
                          style={{ backgroundColor: v.swatch }}
                        />
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      resetZoom();
                      setSelectedWatch({
                        images: activeGallery,
                        index: 0,
                        name: activeName,
                        price: watch.price,
                        details: watch.details,
                      });
                    }}
                    className="relative mt-2 block aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#0b0e14] sm:mt-3 sm:rounded-xl"
                    title="Böyütmək üçün basın"
                  >
                    <img
                      src={activeImage}
                      alt={activeName}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/75 to-transparent" />
                    {activeGallery.length > 1 && (
                      <span className="absolute bottom-2 right-2 rounded-full border border-[#8fd3b8]/30 bg-black/75 px-2 py-0.5 text-[9px] text-[#9ce0c6] backdrop-blur-sm sm:text-[10px]">
                        1/{activeGallery.length}
                      </span>
                    )}
                  </button>

                  <p className="mt-2 line-clamp-2 text-[10px] leading-snug text-zinc-300/80 sm:mt-3 sm:text-[11px] lg:text-xs">
                    {watch.description}
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-white/[0.08] pt-2 sm:mt-3.5 sm:pt-3">
                  <div className="min-w-0">
                    <p className="truncate bg-gradient-to-r from-[#f3dc94] to-[#d4a24c] bg-clip-text text-xs font-semibold text-transparent sm:text-sm lg:text-base">
                      {watch.price}
                    </p>
                    <p className="truncate text-[9px] text-zinc-400 sm:text-[10px]">
                      {watch.details.movement}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setOrderModal({
                        watchName: activeName,
                        price: watch.price,
                      })
                    }
                    className="shrink-0 rounded-lg bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-black transition hover:brightness-110 sm:px-3.5 sm:py-2 sm:text-xs"
                  >
                    Al
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#58b996]/35 bg-gradient-to-r from-[#112a27] via-[#151c29] to-[#231b11] p-4 sm:mt-12 sm:flex-row sm:items-center sm:p-6">
          <div>
            <span className="text-[10px] tracking-[0.24em] text-[#8fd3b8]">
              ✦ GÜNÜN SEÇİMİ
            </span>
            <h3 className="mt-1 font-serif text-lg text-zinc-100 sm:text-2xl">
              CARTIER TOURBILLON OPEN HEART (89 AZN) & HUBLOT CLASSIC
            </h3>
            <p className="mt-1 text-xs text-zinc-300/85 sm:text-sm">
              Sifarişdən əvvəl istədiyiniz modelin canlı videosunu WhatsApp-da göndəririk.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(
              "Salam, Günün Seçimi saatlarının canlı videosunu və stok məlumatını göndərə bilərsiniz?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] px-5 py-2.5 text-xs font-semibold tracking-wider text-black transition hover:brightness-110"
          >
            Canlı Video İstə
          </a>
        </div>
      </section>

      <section
        id="vitrin"
        className="relative z-10 border-t border-[#e8cf7d]/10 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] tracking-[0.24em] text-[#8fd3b8] sm:text-xs">
                CANLI DETALLAR
              </p>
              <h2 className="mt-1 font-serif text-xl text-zinc-100 sm:text-3xl">
                WATCHAM Vitrin Anları
              </h2>
            </div>
            <div className="flex gap-2.5 text-xs">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-[#111520] px-3.5 py-1.5 text-zinc-200 transition hover:border-[#e8cf7d]/50"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-[#111520] px-3.5 py-1.5 text-zinc-200 transition hover:border-[#8fd3b8]/50"
              >
                TikTok
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
            {SHOWCASE_MOMENTS.map((m) => (
              <div
                key={m.title}
                className="overflow-hidden rounded-2xl border border-[#e8cf7d]/15 bg-gradient-to-b from-[#151b26] to-[#0c0f16]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0b0e14]">
                  <img
                    src={m.image}
                    alt={m.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] tracking-[0.2em] text-[#8fd3b8]">
                    {m.tag}
                  </span>
                  <h3 className="mt-1 font-serif text-base text-zinc-100">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">{m.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="olcu"
        className="relative z-10 border-t border-[#e8cf7d]/10 py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#e8cf7d]/15 bg-gradient-to-b from-[#151b26] to-[#0c0f16] p-5 sm:p-6">
            <p className="text-[10px] tracking-[0.22em] text-[#8fd3b8]">
              ÖLÇÜ BƏLƏDÇİSİ
            </p>
            <h2 className="mt-1 font-serif text-xl text-zinc-100 sm:text-2xl">
              Biləyinizə Uyğun Saat Seçimi
            </h2>
            <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
              Bilək çevrənizi santimetrlə daxil edin — qolbaq və kəmər üçün qısa
              tövsiyə görəcəksiniz.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <input
                type="number"
                step="0.5"
                min="13"
                max="25"
                value={wristCm}
                onChange={(e) => setWristCm(e.target.value)}
                className="w-28 rounded-xl border border-white/10 bg-[#090c12] px-3 py-2 text-sm text-[#f5df8e] focus:border-[#8fd3b8] focus:outline-none"
              />
              <span className="text-xs text-zinc-400">sm</span>
            </div>
            <p className="mt-3 rounded-xl border border-[#58b996]/20 bg-[#0d151c] p-3 text-xs leading-relaxed text-zinc-200 sm:text-sm">
              {wristAdvice}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {DELIVERY_FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-[#e8cf7d]/15 bg-gradient-to-b from-[#151b26] to-[#0c0f16] p-4"
              >
                <h3 className="font-serif text-sm text-[#e8cf7d] sm:text-base">
                  {f.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="relative z-10 border-t border-[#e8cf7d]/10 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-center text-[10px] tracking-[0.24em] text-[#8fd3b8] sm:text-xs">
            MƏLUMAT MƏRKƏZİ
          </p>
          <h2 className="mt-1 text-center font-serif text-xl text-zinc-100 sm:text-3xl">
            Tez-tez Verilən Suallar
          </h2>
          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-[#e8cf7d]/15 bg-gradient-to-b from-[#151b26] to-[#0c0f16] p-4"
              >
                <summary className="cursor-pointer list-none text-sm font-medium text-[#f0d884]">
                  {item.q}
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#e8cf7d]/15 bg-[#07090e] py-8 text-center text-xs text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
          <span className="font-serif tracking-[0.2em] text-[#e8cf7d]">
            WATCHAM · © {CURRENT_YEAR}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e8cf7d]"
            >
              Instagram
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8fd3b8]"
            >
              TikTok
            </a>
            <a
              href={getWhatsAppUrl("Salam, WATCHAM əlaqə.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f0d884] hover:underline"
            >
              WhatsApp: +994 55 820 22 44
            </a>
          </div>
        </div>
      </footer>

      {selectedWatch && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => {
            setSelectedWatch(null);
            resetZoom();
          }}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#e8cf7d]/35 bg-[#111520] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-base text-[#f5df8e] sm:text-xl">
                  {selectedWatch.name}
                </h3>
                <p className="text-sm font-medium text-[#8fd3b8]">
                  {selectedWatch.price}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleDoubleTapZoom}
                  className="rounded-lg border border-[#e8cf7d]/40 bg-[#e8cf7d]/15 px-2.5 py-1 text-xs font-medium text-[#f5df8e]"
                >
                  {zoomLevel > 1 ? "1x Kiçilt" : "Zoom +"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedWatch(null);
                    resetZoom();
                  }}
                  className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-zinc-300 hover:border-[#e8cf7d]"
                >
                  Bağla ✕
                </button>
              </div>
            </div>

            <div
              className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-black touch-manipulation ${
                zoomLevel > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
              onDoubleClick={toggleDoubleTapZoom}
              onTouchStart={(e) => {
                if (zoomLevel > 1) {
                  const t = e.touches[0];
                  if (t) {
                    dragStartRef.current = {
                      x: t.clientX - pan.x,
                      y: t.clientY - pan.y,
                    };
                  }
                } else {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }
              }}
              onTouchMove={(e) => {
                if (zoomLevel > 1 && dragStartRef.current) {
                  const t = e.touches[0];
                  if (t) {
                    setPan({
                      x: t.clientX - dragStartRef.current.x,
                      y: t.clientY - dragStartRef.current.y,
                    });
                  }
                }
              }}
              onTouchEnd={(e) => {
                const wasDragging = Boolean(dragStartRef.current);
                dragStartRef.current = null;

                const now = Date.now();
                if (now - lastTapRef.current > 0 && now - lastTapRef.current < 420) {
                  lastTapRef.current = 0;
                  touchStartX.current = null;
                  toggleDoubleTapZoom();
                  return;
                }
                lastTapRef.current = now;

                if (wasDragging || zoomLevel > 1 || touchStartX.current === null) {
                  touchStartX.current = null;
                  return;
                }
                const diff =
                  touchStartX.current - (e.changedTouches[0]?.clientX ?? 0);
                if (diff > 40) showNext();
                if (diff < -40) showPrev();
                touchStartX.current = null;
              }}
              onMouseDown={(e) => {
                if (zoomLevel <= 1) return;
                dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
              }}
              onMouseMove={(e) => {
                if (zoomLevel <= 1 || !dragStartRef.current) return;
                setPan({
                  x: e.clientX - dragStartRef.current.x,
                  y: e.clientY - dragStartRef.current.y,
                });
              }}
              onMouseUp={() => {
                dragStartRef.current = null;
              }}
            >
              <img
                src={selectedWatch.images[selectedWatch.index]}
                alt={selectedWatch.name}
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                }}
                className="h-full w-full object-contain transition-transform duration-150 select-none"
                draggable={false}
              />
              {selectedWatch.images.length > 1 && zoomLevel === 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      showPrev();
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 px-3 py-1.5 text-sm text-[#f5df8e]"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      showNext();
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 px-3 py-1.5 text-sm text-[#f5df8e]"
                  >
                    ›
                  </button>
                  <span className="absolute bottom-2 right-3 rounded bg-black/75 px-2 py-0.5 text-xs text-[#f0d884]">
                    {selectedWatch.index + 1} / {selectedWatch.images.length}
                  </span>
                </>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-2.5">
                <span className="text-zinc-400">Mexanizm:</span>{" "}
                <span className="text-zinc-100">
                  {selectedWatch.details.movement}
                </span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-2.5">
                <span className="text-zinc-400">Şüşə:</span>{" "}
                <span className="text-zinc-100">
                  {selectedWatch.details.glass}
                </span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-2.5">
                <span className="text-zinc-400">Kilid:</span>{" "}
                <span className="text-zinc-100">
                  {selectedWatch.details.clasp}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <a
                href={getWhatsAppUrl(
                  `Salam, "${selectedWatch.name}" (${selectedWatch.price}) saatının canlı videosunu göndərə bilərsiniz?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#58b996]/40 bg-[#112422]/70 px-4 py-2.5 text-xs text-[#9ce0c6]"
              >
                Canlı Video İstə
              </a>
              <button
                type="button"
                onClick={() => {
                  const current = selectedWatch;
                  setSelectedWatch(null);
                  resetZoom();
                  setOrderModal({
                    watchName: current.name,
                    price: current.price,
                  });
                }}
                className="rounded-lg bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] px-5 py-2.5 text-xs font-semibold tracking-wider text-black"
              >
                Sürətli Sifariş
              </button>
            </div>
          </div>
        </div>
      )}

      {orderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm"
          onClick={() => setOrderModal(null)}
        >
          <form
            onSubmit={submitQuickOrder}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#e8cf7d]/25 bg-[#111520] p-5 shadow-2xl"
          >
            <h3 className="font-serif text-lg text-[#f5df8e]">
              Sürətli WhatsApp Sifariş
            </h3>
            <p className="mt-1 text-xs text-zinc-300">
              {orderModal.watchName} —{" "}
              <span className="text-[#8fd3b8]">{orderModal.price}</span>
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block text-zinc-400">Adınız</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Məs: Əli"
                  className="w-full rounded-xl border border-white/10 bg-[#090c12] px-3 py-2 text-zinc-100 focus:border-[#8fd3b8] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-zinc-400">Şəhər / Bölgə</label>
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#090c12] px-3 py-2 text-zinc-100 focus:border-[#8fd3b8] focus:outline-none"
                />
              </div>
              <label className="flex items-center gap-2 text-zinc-300">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                />
                Hədiyyə qablaşdırması istəyirəm
              </label>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setOrderModal(null)}
                className="flex-1 rounded-xl border border-white/15 py-2.5 text-xs text-zinc-300"
              >
                Ləğv et
              </button>
              <button
                type="submit"
                className="flex-1 rounded-xl bg-gradient-to-r from-[#e8cf7d] to-[#d4a24c] py-2.5 text-xs font-semibold text-black"
              >
                WhatsApp-a Göndər
              </button>
            </div>
          </form>
        </div>
      )}

      <InlineInstallBanner />
    </div>
  );
}
