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

type ReportItem = {
  id: string;
  listing_id: string;
  reason: string;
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

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "25032005";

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
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [tab, setTab] = useState<"home" | "favorites" | "messages" | "profile">("home");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ownerKey, setOwnerKey] = useState("");
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [profileSavedNote, setProfileSavedNote] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState("");
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminTab, setAdminTab] = useState<"listings" | "reports">("listings");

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

      if (localStorage.getItem("pulsuzbazar_admin") === "1") {
        setIsAdmin(true);
      }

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

  async function loadReports() {
    const { data } = await supabase
      .from("reports")
      .select("id, listing_id, reason, created_at")
      .order("created_at", { ascending: false });
    setReports((data ?? []) as ReportItem[]);
  }

  useEffect(() => {
    if (isAdmin) {
      loadReports().catch(() => {});
    }
  }, [isAdmin]);

  function handleAdminLogin(e: FormEvent) {
    e.preventDefault();
    setAdminError(null);
    if (adminPinInput.trim() === ADMIN_PIN) {
      setIsAdmin(true);
      setAdminPinInput("");
      try {
        localStorage.setItem("pulsuzbazar_admin", "1");
      } catch {}
      showToast("Admin rejimi aktivləşdirildi.");
      loadReports().catch(() => {});
    } else {
      setAdminError("PIN kod yanlışdır.");
    }
  }

  function handleAdminLogout() {
    setIsAdmin(false);
    try {
      localStorage.removeItem("pulsuzbazar_admin");
    } catch {}
    showToast("Admin rejimindən çıxıldı.");
  }

  async function loadListings() {
    setLoading(true);
    try {
      const { data, error: err } = await supabase
        .from("listings")
        .select("*")
        .order("created_at", { ascending: false });
      if (err) throw new Error(err.message);
      const list = (data ?? []) as Listing[];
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
    const byListing: Record<
      string,
      { listing: Listing; lastMessage: Message; unread: number; count: number }
    > = {};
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

      if (!isAdmin && !isMine && !isFav && !sentByMe) continue;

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
  }, [allMessages, items, ownerKey, favorites, profile.name, unreadByListing, isAdmin]);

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

  async function handleDeleteListing(id: string) {
    setError(null);
    const { error: delErr } = await supabase.from("listings").delete().eq("id", id);
    if (delErr) {
      setError(delErr.message);
      return;
    }
    setItems((prev) => prev.filter((x) => x.id !== id));
    showToast("Elan silindi.");
  }

  async function handleDeleteReport(id: string) {
    const { error: err } = await supabase.from("reports").delete().eq("id", id);
    if (err) {
      setError(err.message);
      return;
    }
    setReports((prev) => prev.filter((r) => r.id !== id));
    showToast("Şikayət bağlandı.");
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
    if (isAdmin) await loadReports();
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
          .from("listings")
          .upload(filePath, compressed, { contentType: "image/jpeg" });
        if (uploadError) throw new Error(uploadError.message);
        const publicUrl = supabase.storage.from("listings").getPublicUrl(filePath).data.publicUrl;
        uploadedUrls.push(publicUrl);
      }

      if (editingId) {
        const updateData: Record<string, unknown> = {
          title: title.trim(),
          description: description.trim() || null,
          city,
          category,
          seller_name: sellerName.trim(),
          seller_phone: sellerPhone.trim(),
          seller_address: sellerAddress.trim(),
        };
        if (uploadedUrls.length > 0) {
          updateData.image_url = uploadedUrls[0];
          updateData.image_urls = uploadedUrls;
        }
        const { error: updateErr } = await supabase
          .from("listings")
          .update(updateData)
          .eq("id", editingId);
        if (updateErr) throw new Error(updateErr.message);
        showToast("Elan yeniləndi!");
      } else {
        const { error: insertError } = await supabase.from("listings").insert({
          title: title.trim(),
          description: description.trim() || null,
          city,
          category,
          status: "active",
          seller_name: sellerName.trim(),
          seller_phone: sellerPhone.trim(),
          seller_address: sellerAddress.trim(),
          owner_key: ownerKey || null,
          image_url: uploadedUrls[0] ?? null,
          image_urls: uploadedUrls.length > 0 ? uploadedUrls : null,
        });
        if (insertError) throw new Error(insertError.message);
        showToast("Elan dərc olundu!");
      }

      setEditingId(null);
      setTitle("");
      setDescription("");
      setFiles([]);
      setShowCreateForm(false);
      setTab("home");
      await loadListings();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Xəta");
    } finally {
      setBusy(false);
    }
  }

  function openSellerProfile(item: Listing) {
    const seller = (item.seller_name || "İstifadəçi").trim();
    const related = items.filter(
      (x) =>
        (x.owner_key && item.owner_key && x.owner_key === item.owner_key) ||
        (x.seller_name || "").trim() === seller
    );
    setSellerModal({
      name: seller,
      phone: item.seller_phone,
      city: item.city,
      address: item.seller_address,
      listings: related,
    });
  }

  async function openChat(listing: Listing) {
    setError(null);
    setLastSentWaUrl(null);
    setActiveListing(listing);

    const { data, error: err } = await supabase
      .from("messages")
      .select("id, listing_id, body, sender_name, is_read, created_at")
      .eq("listing_id", listing.id)
      .order("created_at", { ascending: true });
    if (err) {
      setError(err.message);
      return;
    }
    setMessages((data ?? []) as Message[]);

    if (isAdmin || (listing.owner_key && listing.owner_key === ownerKey)) {
      await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("listing_id", listing.id)
        .or("is_read.is.null,is_read.eq.false");
      await loadMessagesSummary();
    }
  }

  async function sendMessage(e: FormEvent) {
    e.preventDefault();
    if (!activeListing) return;

    if (!msgSender.trim() || !msgText.trim()) {
      setError("Mesaj yazmaq üçün adınızı və mesaj mətnini daxil edin.");
      return;
    }

    setError(null);
    const cleanText = msgText.trim();
    const finalName = msgPhone.trim()
      ? `${msgSender.trim()} (${msgPhone.trim()})`
      : msgSender.trim();

    const { error: err } = await supabase.from("messages").insert({
      listing_id: activeListing.id,
      sender_name: finalName,
      body: cleanText,
      is_read: false,
    });
    if (err) {
      setError(err.message);
      return;
    }

    const waNum = formatWaNumber(activeListing.seller_phone);
    if (waNum) {
      const waText = `Salam, PulsuzBazar-da "${activeListing.title || "elan"}" üçün mesaj yazdım: ${cleanText}`;
      setLastSentWaUrl(`https://wa.me/${waNum}?text=${encodeURIComponent(waText)}`);
    }

    setMsgText("");
    showToast("Mesaj göndərildi!");
    await openChat(activeListing);
    await loadMessagesSummary();
  }

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (tab === "favorites" && !favorites.includes(item.id)) return false;
      if (onlyWithAddress && !item.seller_address) return false;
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
  }, [items, tab, favorites, onlyWithAddress, search, selectedCity, selectedCategory]);

  const visibleItems = filteredItems.slice(0, visibleCount);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f3f8f6] text-slate-900 pb-20 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage: [
            "radial-gradient(900px 420px at 10% -5%, rgba(16, 185, 129, 0.16), transparent 65%)",
            "radial-gradient(760px 380px at 92% 8%, rgba(20, 184, 166, 0.14), transparent 62%)",
            "radial-gradient(640px 420px at 50% 100%, rgba(5, 150, 105, 0.08), transparent 70%)",
          ].join(", "),
        }}
      />

      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-slate-900 text-white px-4 py-2 text-xs font-semibold shadow-lg">
          {toast}
        </div>
      )}

      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-xs">
        <div className="max-w-5xl mx-auto px-3 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("home");
              setShowCreateForm(false);
            }}
            className="text-left cursor-pointer"
          >
            <PulsuzBazarLogo />
          </button>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <span className="rounded-md bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                ADMIN
              </span>
            )}
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  📍 {c}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                setTab("profile");
                setShowCreateForm(false);
              }}
              className="relative cursor-pointer"
              title="Profilim"
            >
              <AvatarBadge
                avatarUrl={profile.avatarUrl}
                avatarPreset={profile.avatarPreset}
                size="sm"
              />
              {myUnreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-extrabold flex items-center justify-center px-1">
                  {myUnreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {!showCreateForm && (tab === "home" || tab === "favorites") && (
          <div className="max-w-5xl mx-auto px-3 pb-2.5 space-y-2">
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="🔍 Nə axtarırsan? (gödəkçə, kitab, ayaqqabı...)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:border-emerald-500 focus:outline-none"
            />
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              {CATEGORIES.map((c) => {
                const active = selectedCategory === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(c);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setOnlyWithAddress((v) => !v)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                  onlyWithAddress
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-600 border-slate-200"
                }`}
              >
                📍 Ünvanlı
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-3 py-3 space-y-3">
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {showCreateForm ? (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {editingId ? "Elana düzəliş et" : "Yeni pulsuz elan"}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {editingId
                    ? "Dəyişikliklər dərhal yadda saxlanacaq."
                    : "Profil məlumatların avtomatik doldurulur."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setEditingId(null);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-2 py-1 cursor-pointer"
              >
                Ləğv et ✕
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="space-y-3">
              <input
                type="text"
                placeholder="Əşyanın adı (məs: Qış gödəkçəsi M ölçü) *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                required
              />
              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                >
                  {CITIES.filter((c) => c !== "Hamısı").map((c) => (
                    <option key={c} value={c}>
                      📍 {c}
                    </option>
                  ))}
                </select>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                >
                  {CATEGORIES.filter((c) => c !== "Hamısı").map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                placeholder="Görüş yeri / Ünvan (məs: Gəncə, Mərkəz) *"
                value={sellerAddress}
                onChange={(e) => setSellerAddress(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                required
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Adınız *"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  required
                />
                <input
                  type="tel"
                  placeholder="Telefon (055...) *"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>
              <textarea
                placeholder="Əşyanın vəziyyəti barədə qısa məlumat..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />

              <label className="flex items-center justify-between rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 px-3.5 py-3 text-xs font-semibold text-emerald-700 cursor-pointer">
                <span>
                  {editingId
                    ? "📷 Yeni şəkil yüklə (köhnəni dəyişmək üçün)"
                    : "📷 Şəkil çək / seç (bir neçə olar)"}
                </span>
                <span className="text-[11px] text-slate-500">
                  {files.length > 0 ? `${files.length} şəkil` : "Seç"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) =>
                    setFiles((prev) => [...prev, ...Array.from(e.target.files ?? [])])
                  }
                  className="hidden"
                />
              </label>

              {previews.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {previews.map((src, i) => (
                    <div
                      key={src}
                      className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden border border-slate-200"
                    >
                      <img src={src} alt="Önizləmə" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                        className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-slate-900/75 text-white text-[10px] font-bold flex items-center justify-center cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-sm font-bold shadow-sm disabled:opacity-50 cursor-pointer"
              >
                {busy
                  ? "Yüklənir..."
                  : editingId
                  ? "💾 Dəyişiklikləri yadda saxla"
                  : "🚀 Elanı dərc et"}
              </button>
            </form>
          </section>
        ) : tab === "messages" ? (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">💬 Mesajlar</h2>
                <p className="text-[11px] text-slate-500">
                  {isAdmin
                    ? "Admin görünüşü: bütün elanların yazışmaları"
                    : `Elanların üzrə yazışmalar · ${
                        myUnreadCount > 0 ? `${myUnreadCount} oxunmamış` : "Hamısı oxunub"
                      }`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => loadMessagesSummary()}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Yenilə
              </button>
            </div>

            {threads.length === 0 ? (
              <div className="py-10 text-center space-y-1.5">
                <div className="text-3xl">📭</div>
                <p className="text-sm font-bold text-slate-900">Hələ mesaj yoxdur</p>
                <p className="text-xs text-slate-500">
                  Elanlara yazılan və sənin paylaşdığın mesajlar burada görünəcək.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {threads.map(({ listing, lastMessage, unread, count }) => {
                  const thumb = getListingImages(listing)[0];
                  return (
                    <button
                      key={listing.id}
                      type="button"
                      onClick={() => openChat(listing)}
                      className="w-full text-left rounded-xl border border-slate-200 hover:border-emerald-300 bg-slate-50/50 hover:bg-emerald-50/30 p-3 flex items-center gap-3 transition cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-emerald-50 border border-slate-200 shrink-0 flex items-center justify-center text-xl">
                        {thumb ? (
                          <img
                            src={thumb}
                            alt={listing.title || "Elan"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          "🎁"
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-extrabold text-slate-900 truncate">
                            {listing.title || "Elan"}
                          </p>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {formatMsgTime(lastMessage.created_at)}
                          </span>
                        </div>
                        <p className="text-[11px] text-emerald-700 font-semibold truncate">
                          {lastMessage.sender_name || "İstifadəçi"} · {count} mesaj
                        </p>
                        <p className="text-xs text-slate-600 truncate mt-0.5">
                          {lastMessage.body}
                        </p>
                      </div>
                      {unread > 0 && (
                        <span className="shrink-0 min-w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center px-1.5">
                          {unread}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : tab === "profile" ? (
          <section className="space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-4">
              <div className="flex items-center gap-3.5">
                <AvatarBadge
                  avatarUrl={profile.avatarUrl}
                  avatarPreset={profile.avatarPreset}
                  size="lg"
                />
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-extrabold text-slate-900 truncate">
                    {profile.name || "Profilim"}
                  </h2>
                  <p className="text-xs text-slate-500 truncate">
                    📍 {profile.city || "Gəncə"}
                    {profile.address ? ` · ${profile.address}` : ""}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5 text-[11px] font-semibold">
                    <span className="rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5">
                      {myListings.length} elanım
                    </span>
                    <span className="rounded-full bg-slate-100 text-slate-700 px-2.5 py-0.5">
                      {favorites.length} seçilmiş
                    </span>
                    {myUnreadCount > 0 && (
                      <span className="rounded-full bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5">
                        {myUnreadCount} yeni mesaj
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700">Profil şəkli seç</p>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {AVATAR_PRESETS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, avatarPreset: av, avatarUrl: "" }))}
                      className={`w-10 h-10 rounded-full border text-lg flex items-center justify-center shrink-0 cursor-pointer ${
                        !profile.avatarUrl && profile.avatarPreset === av
                          ? "border-emerald-600 bg-emerald-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                  <label className="shrink-0 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/60 px-3 py-2 text-xs font-semibold text-emerald-700 cursor-pointer">
                    📷 Şəkil yüklə
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleAvatarUpload(e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <form onSubmit={saveProfile} className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Ad və soyad"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Telefon nömrəsi (055...)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={profile.city}
                    onChange={(e) => setProfile((p) => ({ ...p, city: e.target.value }))}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  >
                    {CITIES.filter((c) => c !== "Hamısı").map((c) => (
                      <option key={c} value={c}>
                        📍 {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={profile.address}
                    onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
                    placeholder="Ünvan / Görüş yeri (məs: Gəncə, Nizami pr.)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                  placeholder="Qısa məlumat (məs: Artıq paltar və kitabları paylaşıram)"
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.showAddressPublicly}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, showAddressPublicly: e.target.checked }))
                    }
                    className="rounded border-slate-300 text-emerald-600"
                  />
                  <span>Elanlarımda ünvanım digər istifadəçilərə görünsün</span>
                </label>

                {profileSavedNote && (
                  <p className="text-xs font-semibold text-emerald-700">{profileSavedNote}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 text-sm font-bold cursor-pointer"
                >
                  💾 Profili yadda saxla
                </button>
              </form>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900">
                  📦 Mənim elanlarım ({myListings.length})
                </h3>
                <button
                  type="button"
                  onClick={startCreate}
                  className="text-xs font-bold text-emerald-700 cursor-pointer"
                >
                  + Yeni elan
                </button>
              </div>
              {myListings.length === 0 ? (
                <p className="text-xs text-slate-500 py-3 text-center">
                  Bu cihazdan hələ elan paylaşmamısan.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {myListings.map((l) => {
                    const unread = unreadByListing[l.id] || 0;
                    return (
                      <div
                        key={l.id}
                        className="rounded-xl border border-slate-200 p-3 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-xs font-bold text-slate-900 truncate">{l.title}</p>
                              {unread > 0 && (
                                <span className="shrink-0 rounded-full bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5">
                                  {unread} yeni mesaj
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 truncate">
                              {l.city || "Azərbaycan"} · {l.seller_address || "Ünvan yoxdur"}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                              statusBadge(l.status).cls
                            }`}
                          >
                            {statusBadge(l.status).text}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => openChat(l)}
                            className="rounded-lg bg-emerald-600 text-white px-2 py-1 text-[10px] font-bold cursor-pointer"
                          >
                            💬 Mesajlar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(l.id, "active")}
                            className="rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
                          >
                            Aktiv
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(l.id, "reserved")}
                            className="rounded-lg bg-amber-50 text-amber-700 border border-amber-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
                          >
                            Rezerv
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(l.id, "given")}
                            className="rounded-lg bg-slate-100 text-slate-700 border border-slate-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
                          >
                            Verildi
                          </button>
                          <button
                            type="button"
                            onClick={() => startEdit(l)}
                            className="rounded-lg bg-sky-50 text-sky-700 border border-sky-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
                          >
                            Düzəliş
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteListing(l.id)}
                            className="rounded-lg bg-rose-50 text-rose-700 border border-rose-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
              {!isAdmin ? (
                <form onSubmit={handleAdminLogin} className="space-y-2.5">
                  <h3 className="text-sm font-extrabold text-slate-900">🛡️ Admin girişi</h3>
                  <p className="text-[11px] text-slate-500">
                    Bütün elanları idarə etmək və şikayətlərə baxmaq üçün PIN daxil et.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={adminPinInput}
                      onChange={(e) => setAdminPinInput(e.target.value)}
                      placeholder="PIN kod"
                      className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-slate-900 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                    >
                      Daxil ol
                    </button>
                  </div>
                  {adminError && (
                    <p className="text-xs font-semibold text-rose-600">{adminError}</p>
                  )}
                </form>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">🛡️ Admin panel</h3>
                      <p className="text-[11px] text-slate-500">
                        {items.length} elan · {reports.length} şikayət
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAdminLogout}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Çıxış
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setAdminTab("listings")}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                        adminTab === "listings"
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      Elanlar ({items.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdminTab("reports");
                        loadReports().catch(() => {});
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                        adminTab === "reports"
                          ? "bg-rose-600 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      Şikayətlər ({reports.length})
                    </button>
                  </div>

                  {adminTab === "reports" ? (
                    reports.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">
                        Aktiv şikayət yoxdur.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {reports.map((r) => (
                          <div
                            key={r.id}
                            className="rounded-xl border border-rose-200 bg-rose-50/40 p-3 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900">{r.reason}</p>
                              <p className="text-[11px] text-slate-500 truncate">
                                Elan ID: {r.listing_id}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteReport(r.id)}
                              className="shrink-0 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 cursor-pointer"
                            >
                              Bağla
                            </button>
                          </div>
                        ))}
                      </div>
                    )
                  ) : (
                    <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                      {items.map((l) => (
                        <div
                          key={l.id}
                          className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{l.title}</p>
                            <p className="text-[10px] text-slate-500 truncate">
                              {l.seller_name || "İstifadəçi"} · {l.city || "Azərbaycan"} ·{" "}
                              {statusBadge(l.status).text}
                            </p>
                          </div>
                          <div className="flex gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleStatusChange(l.id, "given")}
                              className="rounded-lg bg-slate-100 text-slate-700 px-2 py-1 text-[10px] font-bold cursor-pointer"
                            >
                              Verildi
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteListing(l.id)}
                              className="rounded-lg bg-rose-50 text-rose-700 border border-rose-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
                            >
                              Sil
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        ) : (
          <>
            {tab === "favorites" && (
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-bold text-slate-800">
                  ❤️ Seçilmiş elanlar ({filteredItems.length})
                </h2>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white border border-slate-200 h-56 animate-pulse"
                  />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-2">
                <div className="text-3xl">{tab === "favorites" ? "🤍" : "📦"}</div>
                <p className="text-sm font-bold text-slate-900">
                  {tab === "favorites" ? "Hələ seçilmiş elan yoxdur" : "Uyğun elan tapılmadı"}
                </p>
                <p className="text-xs text-slate-500">
                  {tab === "favorites"
                    ? "Bəyəndiyin elanın ürək işarəsinə basıb burada saxlaya bilərsən."
                    : "İlk pulsuz elanı sən yerləşdir!"}
                </p>
              </div>
            ) : (
              <>
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                  {visibleItems.map((item) => {
                    const isRevealed = !!revealedPhones[item.id];
                    const isFav = favorites.includes(item.id);
                    const images = getListingImages(item);
                    const badge = statusBadge(item.status);
                    const isMine = item.owner_key && item.owner_key === ownerKey;
                    const unread = isMine ? unreadByListing[item.id] || 0 : 0;

                    return (
                      <li
                        key={item.id}
                        className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative aspect-[4/3] bg-slate-100">
                            {images.length > 0 ? (
                              <button
                                type="button"
                                onClick={() => setLightbox({ images, index: 0 })}
                                className="w-full h-full block cursor-zoom-in"
                              >
                                <img
                                  src={images[0]}
                                  alt={item.title ?? "Elan"}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-3xl bg-emerald-50/60">
                                🎁
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => toggleFavorite(item.id)}
                              aria-label="Seçilmişlərə əlavə et"
                              className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-sm cursor-pointer"
                            >
                              {isFav ? "❤️" : "🤍"}
                            </button>

                            <span
                              className={`absolute bottom-1.5 left-1.5 rounded-md text-[10px] font-bold px-1.5 py-0.5 ${badge.cls}`}
                            >
                              {badge.text}
                            </span>

                            {unread > 0 && (
                              <span className="absolute top-1.5 left-1.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold px-1.5 py-0.5">
                                {unread} yeni
                              </span>
                            )}

                            {images.length > 1 && (
                              <span className="absolute bottom-1.5 right-1.5 rounded-md bg-slate-900/75 text-white text-[10px] font-bold px-1.5 py-0.5">
                                +{images.length - 1}
                              </span>
                            )}
                          </div>

                          <div className="p-2.5 space-y-1">
                            <h3 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2 leading-snug">
                              {item.title ?? `Elan #${item.id}`}
                            </h3>
                            <p className="text-[11px] text-slate-500 truncate">
                              {item.city || "Azərbaycan"} · {item.category || "Digər"}
                            </p>
                            {item.seller_address && (
                              <p className="text-[10px] text-slate-500 truncate">
                                📍 {item.seller_address}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => openSellerProfile(item)}
                              className="text-[10px] font-semibold text-emerald-700 hover:underline truncate block cursor-pointer"
                            >
                              👤 {item.seller_name || "İstifadəçi"} (profil)
                            </button>
                          </div>
                        </div>

                        <div className="px-2.5 pb-2.5 space-y-1.5">
                          {item.seller_phone &&
                            (isRevealed ? (
                              <a
                                href={`tel:${item.seller_phone}`}
                                className="block w-full text-center rounded-lg bg-slate-100 text-slate-800 py-1.5 text-[11px] font-bold"
                              >
                                📞 {item.seller_phone}
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedPhones((prev) => ({
                                    ...prev,
                                    [item.id]: true,
                                  }))
                                }
                                className="w-full rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 text-[11px] font-semibold cursor-pointer"
                              >
                                Nömrəni göstər
                              </button>
                            ))}

                          <div className="grid grid-cols-3 gap-1">
                            <button
                              onClick={() => openChat(item)}
                              className="col-span-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 py-1.5 text-[11px] font-bold cursor-pointer"
                            >
                              💬 Mesaj
                            </button>
                            <button
                              type="button"
                              onClick={() => handleShareListing(item)}
                              title="Paylaş"
                              className="rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 py-1.5 text-[11px] font-bold cursor-pointer"
                            >
                              ↗
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {filteredItems.length > visibleCount && (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                      className="rounded-xl bg-white border border-slate-200 hover:bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      Daha çox göstər ({filteredItems.length - visibleCount})
                    </button>
                  </div>
                )}
              </>
            )}

            <footer className="mt-6 pt-4 border-t border-slate-200 text-center text-[11px] text-slate-500 space-y-1.5">
              <p className="text-xs font-extrabold tracking-wide text-emerald-700">
                Əl tutmaq Əlidən qalıb
              </p>
              <p>
                Ehtiyacı olanlara kömək məqsədilə{" "}
                <span className="font-bold text-slate-700">Əli Məmmədov</span> tərəfindən
                yaradılıb
              </p>
              <p>
                Əlaqə:{" "}
                <a href="tel:+994558202244" className="font-bold text-emerald-700">
                  +994 55 820 22 44
                </a>
                {" · "}
                <a
                  href="https://wa.me/994558202244"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-600 underline"
                >
                  WhatsApp
                </a>
              </p>
            </footer>
          </>
        )}
      </main>

      <nav className="fixed bottom-0 inset-x-0 z-20 bg-white border-t border-slate-200 shadow-[0_-2px_10px_rgba(0,0,0,0.04)]">
        <div className="max-w-md mx-auto grid grid-cols-5 items-center py-1.5 px-0.5">
          <button
            type="button"
            onClick={() => {
              setTab("home");
              setShowCreateForm(false);
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold cursor-pointer ${
              tab === "home" && !showCreateForm ? "text-emerald-600" : "text-slate-500"
            }`}
          >
            <span className="text-lg leading-none">🏠</span>
            <span>Ana</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("favorites");
              setShowCreateForm(false);
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold cursor-pointer ${
              tab === "favorites" && !showCreateForm ? "text-emerald-600" : "text-slate-500"
            }`}
          >
            <span className="text-lg leading-none">{tab === "favorites" ? "❤️" : "🤍"}</span>
            <span>Seçilmiş</span>
          </button>

          <button
            type="button"
            onClick={startCreate}
            className="flex flex-col items-center justify-center -mt-4 cursor-pointer"
          >
            <span className="w-11 h-11 rounded-full bg-emerald-600 text-white shadow-md flex items-center justify-center text-2xl font-bold border-4 border-white">
              +
            </span>
            <span className="text-[10px] font-bold text-emerald-700 mt-0.5">Elan ver</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("messages");
              setShowCreateForm(false);
            }}
            className={`relative flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold cursor-pointer ${
              tab === "messages" && !showCreateForm ? "text-emerald-600" : "text-slate-500"
            }`}
          >
            <span className="relative text-lg leading-none">
              💬
              {myUnreadCount > 0 && (
                <span className="absolute -top-1 -right-2.5 min-w-3.5 h-3.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold flex items-center justify-center px-0.5">
                  {myUnreadCount}
                </span>
              )}
            </span>
            <span>Mesajlar</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("profile");
              setShowCreateForm(false);
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold cursor-pointer ${
              tab === "profile" && !showCreateForm ? "text-emerald-600" : "text-slate-500"
            }`}
          >
            <span className="text-lg leading-none">👤</span>
            <span>Profilim</span>
          </button>
        </div>
      </nav>

      {sellerModal && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setSellerModal(null)}
        >
          <section
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-white border border-slate-200 p-4 space-y-3 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <AvatarBadge avatarPreset="👤" size="md" />
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">{sellerModal.name}</h3>
                  <p className="text-[11px] text-slate-500">
                    📍 {sellerModal.city || "Azərbaycan"}
                    {sellerModal.address ? ` · ${sellerModal.address}` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSellerModal(null)}
                className="text-xs font-bold text-slate-500 cursor-pointer"
              >
                Bağla ✕
              </button>
            </div>

            {sellerModal.phone && (
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${sellerModal.phone}`}
                  className="text-center rounded-xl bg-slate-100 text-slate-800 py-2 text-xs font-bold"
                >
                  📞 {sellerModal.phone}
                </a>
                <a
                  href={`https://wa.me/${formatWaNumber(sellerModal.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 py-2 text-xs font-bold"
                >
                  WhatsApp
                </a>
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-700">
                Paylaşdığı elanlar ({sellerModal.listings.length})
              </p>
              {sellerModal.listings.map((l) => (
                <div key={l.id} className="rounded-xl border border-slate-200 p-2.5 text-xs">
                  <p className="font-bold text-slate-900">{l.title}</p>
                  <p className="text-[11px] text-slate-500">
                    {l.category || "Digər"} · {l.seller_address || l.city || "Azərbaycan"}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {reportTarget && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 flex items-center justify-center p-4"
          onClick={() => setReportTarget(null)}
        >
          <form
            onSubmit={submitReport}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900">🚩 Elanı bildir</h3>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="text-xs font-bold text-slate-500 cursor-pointer"
              >
                Bağla ✕
              </button>
            </div>
            <p className="text-xs text-slate-500 truncate">{reportTarget.title}</p>
            <div className="space-y-1.5">
              {REPORT_REASONS.map((r) => (
                <label
                  key={r}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs cursor-pointer"
                >
                  <input
                    type="radio"
                    name="reason"
                    checked={reportReason === r}
                    onChange={() => setReportReason(r)}
                  />
                  <span>{r}</span>
                </label>
              ))}
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-rose-600 hover:bg-rose-700 text-white py-2 text-xs font-bold cursor-pointer"
            >
              Şikayəti göndər
            </button>
          </form>
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 rounded-xl bg-white/15 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
          >
            Bağla ✕
          </button>

          {lightbox.images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index: (prev.index - 1 + prev.images.length) % prev.images.length,
                      }
                    : null
                );
              }}
              className="absolute left-3 rounded-full bg-white/15 text-white w-10 h-10 text-xl font-bold cursor-pointer"
            >
              ‹
            </button>
          )}

          <img
            src={lightbox.images[lightbox.index]}
            alt="Böyüdülmüş şəkil"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[92vw] rounded-xl object-contain"
          />

          {lightbox.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                  );
                }}
                className="absolute right-3 rounded-full bg-white/15 text-white w-10 h-10 text-xl font-bold cursor-pointer"
              >
                ›
              </button>
              <div className="absolute bottom-5 rounded-full bg-black/60 text-white text-xs font-semibold px-3 py-1">
                {lightbox.index + 1} / {lightbox.images.length}
              </div>
            </>
          )}
        </div>
      )}

      {activeListing && (
        <div className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4">
          <section className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 bg-emerald-600 text-white">
              <div className="min-w-0">
                <h2 className="font-bold text-sm truncate">{activeListing.title}</h2>
                <p className="text-[11px] text-emerald-100">
                  {activeListing.seller_name || "Satıcı"} · {activeListing.city || "Azərbaycan"}
                  {activeListing.seller_address ? ` · ${activeListing.seller_address}` : ""}
                </p>
              </div>
              <button
                onClick={() => setActiveListing(null)}
                className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold cursor-pointer"
              >
                Bağla ✕
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 px-4 pt-3">
              {activeListing.seller_phone ? (
                <>
                  <a
                    href={`tel:${activeListing.seller_phone}`}
                    className="text-center rounded-xl bg-slate-100 text-slate-800 py-2 text-xs font-bold"
                  >
                    📞 Zəng
                  </a>
                  <a
                    href={`https://wa.me/${formatWaNumber(activeListing.seller_phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 py-2 text-xs font-bold"
                  >
                    WhatsApp
                  </a>
                </>
              ) : (
                <div className="col-span-2" />
              )}
              <button
                type="button"
                onClick={() => setReportTarget(activeListing)}
                className="text-center rounded-xl bg-rose-50 border border-rose-200 text-rose-700 py-2 text-xs font-bold cursor-pointer"
              >
                🚩 Bildir
              </button>
            </div>

            {lastSentWaUrl && (
              <div className="mx-4 mt-2.5 rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-emerald-900">
                  Satıcıya dərhal bildiriş göndər:
                </span>
                <a
                  href={lastSentWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-emerald-600 text-white px-3 py-1 text-[11px] font-bold"
                >
                  WhatsApp-da xəbər ver
                </a>
              </div>
            )}

            <div className="p-4 space-y-3 overflow-y-auto flex-1">
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">
                    Hələ mesaj yoxdur. Aşağıdakı hazır mesajlardan birini seçə bilərsən.
                  </p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-emerald-700">
                        <span>{m.sender_name ?? "İstifadəçi"}</span>
                        <span className="text-[10px] font-normal text-slate-400">
                          {formatMsgTime(m.created_at)}
                        </span>
                      </div>
                      <div className="text-slate-800 mt-0.5">{m.body}</div>
                    </div>
                  ))
                )}
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {QUICK_MESSAGES.map((qm) => (
                  <button
                    key={qm}
                    type="button"
                    onClick={() => setMsgText(qm)}
                    className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-800 px-2.5 py-1 text-[11px] font-medium cursor-pointer"
                  >
                    {qm}
                  </button>
                ))}
              </div>

              <form onSubmit={sendMessage} className="space-y-2 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={msgSender}
                    onChange={(e) => setMsgSender(e.target.value)}
                    placeholder="Adınız *"
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    required
                  />
                  <input
                    value={msgPhone}
                    onChange={(e) => setMsgPhone(e.target.value)}
                    placeholder="Telefon (opsional)"
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Mesaj yaz..."
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    required
                  />
                  <button className="rounded-xl bg-emerald-600 text-white px-4 py-2 text-sm font-semibold cursor-pointer">
                    Göndər
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
