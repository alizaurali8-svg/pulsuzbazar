"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type ListingStatus = "active" | "reserved" | "given";

type Listing = {
  id: string;
  title?: string;
  description?: string | null;
  category?: string | null;
  city?: string | null;
  status?: ListingStatus | string | null;
  image_url?: string | null;
  image_urls?: string[] | null;
  seller_name?: string | null;
  seller_phone?: string | null;
  seller_address?: string | null;
  owner_key?: string | null;
  created_at?: string;
};

type Message = {
  id: string;
  listing_id?: string;
  body: string;
  sender_name?: string | null;
  is_read?: boolean | null;
  created_at?: string;
};

type UserProfile = {
  name: string;
  phone: string;
  city: string;
  address: string;
  bio: string;
  avatarPreset: string;
  avatarUrl: string;
  showAddressPublicly: boolean;
};

const CITIES = ["Hamısı", "Gəncə", "Bakı", "Sumqayıt", "Şəki", "Lənkəran", "Digər"];
const CATEGORIES = [
  "Hamısı",
  "Paltar",
  "Kitab",
  "Mebel",
  "Elektronika",
  "Uşaq əşyaları",
  "Digər",
];
const AVATAR_PRESETS = ["🧑🏽", "👩🏽", "🧔🏽", "👨🏽", "🧕🏽", "🤝", "💚", "⭐"];
const QUICK_MESSAGES = [
  "Salam, bu əşya hələ qalırmı?",
  "Bu gün gəlib götürə bilərəm.",
  "Ünvanı dəqiqləşdirə bilərik?",
];
const REPORT_REASONS = [
  "Pul tələb edir (pulsuz deyil)",
  "Spam / saxta elan",
  "Artıq verilib",
  "Uyğunsuz şəkil və ya mətn",
];
const PAGE_SIZE = 16;

const DEFAULT_PROFILE: UserProfile = {
  name: "",
  phone: "",
  city: "Gəncə",
  address: "",
  bio: "",
  avatarPreset: "🤝",
  avatarUrl: "",
  showAddressPublicly: true,
};

function PulsuzBazarLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 flex items-center justify-center shadow-sm shrink-0">
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-white" fill="none" aria-hidden="true">
          <path
            d="M16 27.5C16 27.5 5 20.6 5 12.6C5 9.1 7.7 6.5 11 6.5C13.2 6.5 15.1 7.6 16 9.3C16.9 7.6 18.8 6.5 21 6.5C24.3 6.5 27 9.1 27 12.6C27 20.6 16 27.5 16 27.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 17.5L14 21.5L23 12.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="leading-none">
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Pulsuz<span className="text-emerald-600">Bazar</span>
          </span>
          <span className="rounded-md bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700">
            0 AZN
          </span>
        </div>
        <p className="text-[10px] text-slate-500 mt-1">Qiymət yoxdur — gəl apar</p>
      </div>
    </div>
  );
}

function AvatarBadge({
  avatarUrl,
  avatarPreset,
  size = "md",
}: {
  avatarUrl?: string;
  avatarPreset?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "lg" ? "w-16 h-16 text-3xl" : size === "sm" ? "w-7 h-7 text-sm" : "w-10 h-10 text-xl";
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt="Profil şəkli"
        className={`${sizeClass} rounded-full object-cover border border-emerald-200 shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0`}
    >
      {avatarPreset || "🤝"}
    </div>
  );
}

function statusBadge(status?: string | null) {
  if (status === "reserved") {
    return { text: "REZERV", cls: "bg-amber-500/95 text-white" };
  }
  if (status === "given") {
    return { text: "VERİLDİ", cls: "bg-slate-700/95 text-white" };
  }
  return { text: "PULSUZ", cls: "bg-emerald-600/90 text-white" };
}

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

function formatMsgTime(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" });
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
      canvas.toBlob((blob) => resolve(blob ?? file), "image/jpeg", quality);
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
  const [allMessages, setAllMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [tab, setTab] = useState<"home" | "favorites" | "messages" | "profile">("home");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ownerKey, setOwnerKey] = useState("");
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [profileSavedNote, setProfileSavedNote] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("Hamısı");
  const [selectedCategory, setSelectedCategory] = useState("Hamısı");
  const [onlyWithAddress, setOnlyWithAddress] = useState(false);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("Gəncə");
  const [category, setCategory] = useState("Paltar");
  const [sellerName, setSellerName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [sellerAddress, setSellerAddress] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [sellerModal, setSellerModal] = useState<{
    name: string;
    phone?: string | null;
    city?: string | null;
    address?: string | null;
    listings: Listing[];
  } | null>(null);

  const [reportTarget, setReportTarget] = useState<Listing | null>(null);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);

  const [activeListing, setActiveListing] = useState<Listing | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [msgSender, setMsgSender] = useState("");
  const [msgPhone, setMsgPhone] = useState("");
  const [msgText, setMsgText] = useState("");
  const [lastSentWaUrl, setLastSentWaUrl] = useState<string | null>(null);

  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [revealedPhones, setRevealedPhones] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function showToast(text: string) {
    setToast(text);
    setTimeout(() => setToast(null), 2600);
  }

  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem("pulsuzbazar_favs");
      if (savedFavs) setFavorites(JSON.parse(savedFavs));

      let key = localStorage.getItem("pulsuzbazar_owner_key");
      if (!key) {
        key = `u_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("pulsuzbazar_owner_key", key);
      }
      setOwnerKey(key);

      const savedProfile = localStorage.getItem("pulsuzbazar_profile");
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile) as Partial<UserProfile>;
        const merged = { ...DEFAULT_PROFILE, ...parsed };
        setProfile(merged);
        setSellerName(merged.name);
        setSellerPhone(merged.phone);
        setSellerAddress(merged.address);
        setCity(merged.city || "Gəncə");
        setMsgSender(merged.name);
        setMsgPhone(merged.phone);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [files]);

  async function loadMessagesSummary() {
    const { data } = await supabase
      .from("messages")
      .select("id, listing_id, body, sender_name, is_read, created_at")
      .order("created_at", { ascending: false });
    setAllMessages((data ?? []) as Message[]);
  }

  async function loadListings() {
    setLoading(true);
    try {
      const { data, error: err } = await supabase
        .from("listings")
        .select("*")
        .order("created_at", { ascending: false });
      if (err) throw new Error(err.message);
      const list = data ?? [];
      setItems(list);
      await loadMessagesSummary();

      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const targetId = params.get("elan");
        if (targetId) {
          const found = list.find((x) => String(x.id) === String(targetId));
          if (found) {
            setActiveListing(found);
          }
        }
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadListings().catch((e: unknown) => setError(e instanceof Error ? e.message : "Xəta"));
  }, []);

  const myListings = useMemo(() => {
    if (!ownerKey) return [];
    return items.filter((item) => item.owner_key === ownerKey);
  }, [items, ownerKey]);

  const unreadByListing = useMemo(() => {
    const map: Record<string, number> = {};
    for (const m of allMessages) {
      if (!m.listing_id) continue;
      if (m.is_read === false || m.is_read === null || m.is_read === undefined) {
        map[m.listing_id] = (map[m.listing_id] || 0) + 1;
      }
    }
    return map;
  }, [allMessages]);

  const myUnreadCount = useMemo(() => {
    return myListings.reduce((sum, l) => sum + (unreadByListing[l.id] || 0), 0);
  }, [myListings, unreadByListing]);

  const threads = useMemo(() => {
    const byListing: Record<string, { listing: Listing; lastMessage: Message; unread: number; count: number }> = {};
    const listingMap = new Map(items.map((x) => [x.id, x]));

    for (const m of allMessages) {
      if (!m.listing_id) continue;
      const listing = listingMap.get(m.listing_id);
      if (!listing) continue;
      const isMine = !!(listing.owner_key && listing.owner_key === ownerKey);
      const isFav = favorites.includes(listing.id);
      const senderLower = (m.sender_name || "").toLowerCase();
      const myNameLower = (profile.name || "").trim().toLowerCase();
      const sentByMe = !!(myNameLower && senderLower.includes(myNameLower));

      if (!isMine && !isFav && !sentByMe) continue;

      if (!byListing[m.listing_id]) {
        byListing[m.listing_id] = {
          listing,
          lastMessage: m,
          unread: isMine ? unreadByListing[m.listing_id] || 0 : 0,
          count: 1,
        };
      } else {
        byListing[m.listing_id].count += 1;
      }
    }

    return Object.values(byListing).sort((a, b) => {
      const ta = a.lastMessage.created_at ? new Date(a.lastMessage.created_at).getTime() : 0;
      const tb = b.lastMessage.created_at ? new Date(b.lastMessage.created_at).getTime() : 0;
      return tb - ta;
    });
  }, [allMessages, items, ownerKey, favorites, profile.name, unreadByListing]);

  function saveProfile(e: FormEvent) {
    e.preventDefault();
    const cleaned: UserProfile = {
      ...profile,
      name: profile.name.trim(),
      phone: profile.phone.trim(),
      city: profile.city || "Gəncə",
      address: profile.address.trim(),
      bio: profile.bio.trim(),
    };
    setProfile(cleaned);
    setSellerName(cleaned.name);
    setSellerPhone(cleaned.phone);
    setSellerAddress(cleaned.address);
    setCity(cleaned.city);
    setMsgSender(cleaned.name);
    setMsgPhone(cleaned.phone);
    try {
      localStorage.setItem("pulsuzbazar_profile", JSON.stringify(cleaned));
    } catch {}
    setProfileSavedNote("Profil məlumatları yadda saxlandı.");
    setTimeout(() => setProfileSavedNote(null), 2500);
  }

  async function handleAvatarUpload(file?: File) {
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const compressed = await compressImage(file, 400, 0.8);
      const filePath = `avatars/${ownerKey || "anon"}-${Date.now()}.jpg`;
      const { error: uploadError } = await supabase.storage
        .from("listings")
        .upload(filePath, compressed, { contentType: "image/jpeg" });
      if (uploadError) throw new Error(uploadError.message);
      const url = supabase.storage.from("listings").getPublicUrl(filePath).data.publicUrl;
      setProfile((prev) => {
        const next = { ...prev, avatarUrl: url };
        try {
          localStorage.setItem("pulsuzbazar_profile", JSON.stringify(next));
        } catch {}
        return next;
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Avatar yüklənmədi");
    } finally {
      setBusy(false);
    }
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("pulsuzbazar_favs", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function startCreate() {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setCity(profile.city || "Gəncə");
    setCategory("Paltar");
    setSellerName(profile.name);
    setSellerPhone(profile.phone);
    setSellerAddress(profile.address);
    setFiles([]);
    setError(null);
    setShowCreateForm(true);
  }

  function startEdit(item: Listing) {
    setEditingId(item.id);
    setTitle(item.title || "");
    setDescription(item.description || "");
    setCity(item.city || "Gəncə");
    setCategory(item.category || "Paltar");
    setSellerName(item.seller_name || "");
    setSellerPhone(item.seller_phone || "");
    setSellerAddress(item.seller_address || "");
    setFiles([]);
    setError(null);
    setShowCreateForm(true);
  }

  async function handleStatusChange(id: string, status: ListingStatus) {
    setError(null);
    const { error: err } = await supabase.from("listings").update({ status }).eq("id", id);
    if (err) {
      setError(err.message);
      return;
    }
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
    showToast(
      status === "given"
        ? "Elan 'Verildi' kimi işarələndi."
        : status === "reserved"
        ? "Elan 'Rezerv' edildi."
        : "Elan yenidən aktivdir."
    );
  }

  async function handleDeleteMyListing(id: string) {
    setError(null);
    const { error: delErr } = await supabase.from("listings").delete().eq("id", id);
    if (delErr) {
      setError(delErr.message);
      return;
    }
    setItems((prev) => prev.filter((x) => x.id !== id));
    showToast("Elan silindi.");
  }

  async function handleShareListing(item: Listing) {
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://pulsuzbazar-az.vercel.app";
    const url = `${base}/?elan=${item.id}`;
    const text = `PulsuzBazar: ${item.title || "Pulsuz elan"} (${item.city || "Azərbaycan"})`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: text, text, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Elanın linki kopyalandı!");
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank");
    }
  }

  async function submitReport(e: FormEvent) {
    e.preventDefault();
    if (!reportTarget) return;
    setError(null);
    const { error: err } = await supabase.from("reports").insert({
      listing_id: String(reportTarget.id),
      reason: reportReason,
    });
    if (err) {
      setError(err.message);
      return;
    }
    setReportTarget(null);
    showToast("Şikayətiniz göndərildi. Təşəkkürlər!");
  }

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
          .from("
