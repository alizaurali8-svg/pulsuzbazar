 "use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type Listing = {
  id: string;
  title?: string;
  description?: string | null;
  category?: string | null;
  city?: string | null;
  image_url?: string | null;
  image_urls?: string[] | null;
  seller_name?: string | null;
  seller_phone?: string | null;
  seller_address?: string | null;
  created_at?: string;
};

type Message = {
  id: string;
  body: string;
  sender_name?: string | null;
  created_at?: string;
};

const CITIES = ["Hamısı", "Gəncə", "Bakı", "Sumqayıt", "Şəki", "Lənkəran", "Digər"];
const CATEGORIES = ["Hamısı", "Paltar", "Kitab", "Mebel", "Elektronika", "Uşaq əşyaları", "Digər"];
const QUICK_MESSAGES = [
  "Salam, bu əşya hələ qalırmı?",
  "Bu gün gəlib götürə bilərəm.",
  "Ünvanı dəqiqləşdirə bilərik?",
];

function getListingImages(item: Listing): string[] {
  if (Array.isArray(item.image_urls) && item.image_urls.length > 0) {
    return item.image_urls;
  }
  return item.image_url ? [item.image_url] : [];
}

function formatWaNumber(phone?: string | null): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("994")) return digits;
  if (digits.startsWith("0")) return `994${digits.slice(1)}`;
  return `994${digits}`;
}

async function compressImage(file: File, maxSize = 1200, quality = 0.78): Promise<Blob> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxSize || height > maxSize) {
        if (width > height) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => resolve(blob ?? file),
        "image/jpeg",
        quality
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

export default function HomePage() {
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const [tab, setTab] = useState<"home" | "favorites">("home");
  const [favorites, setFavorites] = useState<string[]>([]);

  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("Hamısı");
  const [selectedCategory, setSelectedCategory] = useState("Hamısı");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("Gəncə");
  const [category, setCategory] = useState("Paltar");
  const [sellerName, setSellerName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [sellerAddress, setSellerAddress] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [activeListing, setActiveListing] = useState<Listing | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [msgSender, setMsgSender] = useState("");
  const [msgPhone, setMsgPhone] = useState("");
  const [msgText, setMsgText] = useState("");

  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [revealedPhones, setRevealedPhones] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pulsuzbazar_favs");
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [files]);

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("pulsuzbazar_favs", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  async function loadListings() {
    setLoading(true);
    try {
      const { data, error: err } = await supabase
        .from("listings")
        .select("*")
        .order("created_at", { ascending: false });
      if (err) throw new Error(err.message);
      setItems(data ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadListings().catch((e: unknown) =>
      setError(e instanceof Error ? e.message : "Xəta")
    );
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (tab === "favorites" && !favorites.includes(item.id)) return false;
      const matchesCat =
        selectedCategory === "Hamısı" || (item.category || "Digər") === selectedCategory;
      const matchesCity =
        selectedCity === "Hamısı" ||
        String(item.city || item.seller_address || "")
          .toLowerCase()
          .includes(selectedCity.toLowerCase());
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        String(item.title || "").toLowerCase().includes(q) ||
        String(item.description || "").toLowerCase().includes(q) ||
        String(item.seller_address || "").toLowerCase().includes(q) ||
        String(item.seller_name || "").toLowerCase().includes(q);
      return matchesCat && matchesCity && matchesQuery;
    });
  }, [items, tab, favorites, search, selectedCity, selectedCategory]);

  async function handleCreateListing(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !sellerName.trim() || !sellerPhone.trim() || !sellerAddress.trim()) {
      setError("Başlıq, ad, telefon nömrəsi və ünvan mütləq doldurulmalıdır.");
      return;
    }

    setBusy(true);
    try {
      const uploadedUrls: string[] = [];

      for (const file of files) {
        if (file.size <= 0) continue;
        const compressed = await compressImage(file);
       const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;
const { error: uploadError } = await supabase.storage
  .from("listings")
  .upload(filePath, compressed, { contentType: "image/jpeg" });
