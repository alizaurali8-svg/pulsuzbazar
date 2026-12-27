"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import WatchamVideoStrip from "./components/WatchamVideoStrip";
import InstallAppBanner from "./components/InstallAppBanner";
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
    price
