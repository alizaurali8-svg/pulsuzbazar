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
      movement: "Avtomatik mexanizm",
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
    name: "WATCHAM MODEL 11080",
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
    name: "WATCHAM MODEL 11081",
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
    brand: "WATCHAM",
    name: "WATCHAM MODEL 11082",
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
    brand: "WATCHAM",
    name: "WATCHAM MODEL 11083",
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
    name: "WATCHAM MODEL 11084",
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
    name: "WATCHAM MODEL 11085",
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
    brand: "WATCHAM",
    name: "WATCHAM MODEL 11086",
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
    brand: "WATCHAM",
    name: "WATCHAM MODEL 11087",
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
      return "Standart kişi biləyi: Hublot Classic, Patek Philippe, TAG Heuer və RADO modellərinin hamısı uyğundur.";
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
            <p className="mb-1.5 font-serif text-[11px] font-light tracking-[0.28em] text-[#e8cf7d]/85 sm:text-xs sm:tracking-[0.34em]">
              Məmmədov Əli
            </p>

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
        <div className="mb-6">
          <WatchamVideoStrip
            onSelectModel={(video) => {
              if (video.modelQuery) {
                setSearchQuery(video.modelQuery);
              }
            }}
          />
        </div>

        <div className="mb-4 flex flex-col gap-3 border-b border-[#d4af37]/20 pb-4 sm:mb-8">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#e8cf7d] sm:text-sm sm:tracking-[0.25em]">
                <span className="inline-block h-2 w-2 rotate-45 bg-[#d4af37]" />
                SEÇİLMİŞ MODELLƏR
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">
                Yeni modellər üstdədir · Rəng/kəmər seçin, şəkli böyüdüb arxasına baxın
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
              placeholder="Axtar: 15, geneve, monaco..."
              className="w-full rounded-lg border border-[#d4af37]/30 bg-[#17140d] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#e8cf7d] focus:outline-none sm:w-64"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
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
              <div
                key={watch.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#d4af37]/25 bg-gradient-to-b from-[#1a1610] to-[#12110e] p-2 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition hover:border-[#e8cf7d]/60 sm:rounded-xl sm:p-5"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#e8cf7d]/60 to-transparent" />

                <div>
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate text-[8.5px] font-medium uppercase tracking-[0.14em] text-[#d4af37] sm:text-[10px] sm:tracking-[0.2em]">
                      {watch.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleSaved(watch.id)}
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[8.5px] transition sm:text-[10px] ${
                        isSaved
                          ? "bg-[#e8cf7d] font-semibold text-black"
                          : "border border-[#d4af37]/30 text-zinc-300 hover:border-[#e8cf7d]"
                      }`}
                    >
                      {isSaved ? "♥ Seçildi" : "♡ Seç"}
                    </button>
                  </div>

                  <h3 className="mt-0.5 line-clamp-2 font-serif text-[10.5px] leading-[1.25] tracking-wide text-zinc-100 sm:text-lg sm:tracking-wider">
                    {activeName}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[9px] leading-[1.25] text-zinc-400 sm:text-xs">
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
                          className={`h-3.5 w-3.5 rounded-full border transition sm:h-5 sm:w-5 ${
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
                  className="relative my-2 flex aspect-[3/4] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-md border border-[#d4af37]/20 bg-black/40 sm:my-4 sm:h-72 sm:aspect-auto sm:rounded-lg lg:h-80"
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

                <p className="mb-2.5 line-clamp-3 text-[9.5px] leading-[1.35] text-zinc-300/85 sm:mb-4 sm:text-xs sm:leading-relaxed">
                  {watch.description}
                </p>

                <div className="space-y-1.5 border-t border-[#d4af37]/20 pt-2 sm:space-y-2 sm:pt-4">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-semibold text-[#f0d884] sm:text-lg">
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
                      className={`rounded px-2 py-1 text-[9px] font-medium uppercase tracking-[0.08em] transition sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em] ${
                        watch.badgeStyle === "gold"
                          ? "border border-[#e8cf7d]/70 bg-gradient-to-r from-[#d4af37]/30 to-[#f5df8e]/20 text-[#fff0b8] hover:from-[#d4af37] hover:to-[#e8cf7d] hover:text-black"
                          : "border border-[#d4af37]/40 bg-zinc-900/80 text-zinc-200 hover:border-[#e8cf7d] hover:text-[#f0d884]"
                      }`}
                    >
                      {watch.badge}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[11px]">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(watch)}
                      className="truncate text-zinc-400 transition hover:text-[#e8cf7d]"
                    >
                      {copiedId === watch.id ? "✓ Kopyalandı" : "Linki kopyala"}
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Salam, WATCHAM-dan "${activeName}" (${watch.price}) saatı ilə maraqlanıram.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-[#d4af37] hover:underline"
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
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#110f0b]/80 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] tracking-[0.24em] text-[#d4af37] sm:text-xs">
                CANLI DETALLAR
              </p>
              <h2 className="mt-1 font-serif text-xl text-zinc-100 sm:text-3xl">
                WATCHAM Vitrin Anları
              </h2>
            </div>
            <div className="flex gap-3 text-xs">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#d4af37]/40 px-3 py-1.5 text-[#f0d884] transition hover:bg-[#d4af37]/15"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#d4af37]/40 px-3 py-1.5 text-[#f0d884] transition hover:bg-[#d4af37]/15"
              >
                TikTok
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
            {SHOWCASE_MOMENTS.map((m) => (
              <div
                key={m.title}
                className="overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#17140e]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black/50">
                  <img
                    src={m.image}
                    alt={m.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] tracking-[0.2em] text-[#d4af37]">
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
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#13110d]/90 py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-3 sm:px-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#d4af37]/25 bg-[#18150f] p-5 sm:p-6">
            <p className="text-[10px] tracking-[0.22em] text-[#d4af37]">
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
                className="w-28 rounded-lg border border-[#d4af37]/40 bg-[#0e0c09] px-3 py-2 text-sm text-[#f5df8e] focus:border-[#e8cf7d] focus:outline-none"
              />
              <span className="text-xs text-zinc-400">sm</span>
            </div>
            <p className="mt-3 rounded-lg border border-[#d4af37]/20 bg-[#110f0b] p-3 text-xs leading-relaxed text-zinc-200 sm:text-sm">
              {wristAdvice}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {DELIVERY_FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-[#d4af37]/20 bg-[#18150f] p-4"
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
        className="relative z-10 border-t border-[#d4af37]/20 bg-[#0f0d0a] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-3 sm:px-6">
          <p className="text-center text-[10px] tracking-[0.24em] text-[#d4af37] sm:text-xs">
            MƏLUMAT MƏRKƏZİ
          </p>
          <h2 className="mt-1 text-center font-serif text-xl text-zinc-100 sm:text-3xl">
            Tez-tez Verilən Suallar
          </h2>
          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-[#d4af37]/25 bg-[#17140e] p-4"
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

      <footer className="relative z-10 border-t border-[#d4af37]/25 bg-[#0b0a08] py-8 text-center text-xs text-zinc-400">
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
              className="hover:text-[#e8cf7d]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedWatch(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#e8cf7d]/40 bg-[#14120d] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-base text-[#f5df8e] sm:text-xl">
                  {selectedWatch.name}
                </h3>
                <p className="text-sm font-medium text-zinc-200">
                  {selectedWatch.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWatch(null)}
                className="rounded border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:border-[#e8cf7d]"
              >
                Bağla ✕
              </button>
            </div>

            <div
              className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-[#d4af37]/25 bg-black"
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
              <img
                src={selectedWatch.images[selectedWatch.index]}
                alt={selectedWatch.name}
                className="h-full w-full object-contain"
              />
              {selectedWatch.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 px-3 py-1.5 text-sm text-[#f5df8e]"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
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
              <div className="rounded-lg border border-[#d4af37]/20 bg-[#1b1710] p-2.5">
                <span className="text-zinc-400">Mexanizm:</span>{" "}
                <span className="text-zinc-100">
                  {selectedWatch.details.movement}
                </span>
              </div>
              <div className="rounded-lg border border-[#d4af37]/20 bg-[#1b1710] p-2.5">
                <span className="text-zinc-400">Şüşə:</span>{" "}
                <span className="text-zinc-100">
                  {selectedWatch.details.glass}
                </span>
              </div>
              <div className="rounded-lg border border-[#d4af37]/20 bg-[#1b1710] p-2.5">
                <span className="text-zinc-400">Kilid:</span>{" "}
                <span className="text-zinc-100">
                  {selectedWatch.details.clasp}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-end gap-2">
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
                className="rounded-lg bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] px-5 py-2.5 text-xs font-semibold tracking-wider text-black"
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
            className="w-full max-w-md rounded-2xl border border-[#e8cf7d]/40 bg-[#14120d] p-5 shadow-2xl"
          >
            <h3 className="font-serif text-lg text-[#f5df8e]">
              Sürətli WhatsApp Sifariş
            </h3>
            <p className="mt-1 text-xs text-zinc-300">
              {orderModal.watchName} —{" "}
              <span className="text-[#f0d884]">{orderModal.price}</span>
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block text-zinc-400">Adınız</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Məs: Əli"
                  className="w-full rounded-lg border border-[#d4af37]/30 bg-[#0d0b08] px-3 py-2 text-zinc-100 focus:border-[#e8cf7d] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-zinc-400">Şəhər / Bölgə</label>
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="w-full rounded-lg border border-[#d4af37]/30 bg-[#0d0b08] px-3 py-2 text-zinc-100 focus:border-[#e8cf7d] focus:outline-none"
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
                className="flex-1 rounded-lg border border-zinc-700 py-2.5 text-xs text-zinc-300"
              >
                Ləğv et
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-gradient-to-r from-[#c79a2b] via-[#e8cf7d] to-[#d4af37] py-2.5 text-xs font-semibold text-black"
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
