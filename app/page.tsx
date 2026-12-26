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

function categoryBadgeStyle(cat?: string | null) {
  switch (cat) {
    case "Paltar":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Kitab":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "Mebel":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "Elektronika":
      return "bg-violet-50 text-violet-700 border-violet-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function getListingImages(item: Listing): string[] {
  if (Array.isArray(item.image_urls) && item.image_urls.length > 0) {
    return item.image_urls;
  }
  return item.image_url ? [item.image_url] : [];
}

export default function HomePage() {
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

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

  const [activeListing, setActiveListing] = useState<Listing | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [msgSender, setMsgSender] = useState("");
  const [msgPhone, setMsgPhone] = useState("");
  const [msgText, setMsgText] = useState("");

  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const [revealedPhones, setRevealedPhones] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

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
  }, [items, search, selectedCity, selectedCategory]);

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
        const ext = (file.name.split(".").pop() || "jpg").replace(/[^a-zA-Z0-9]/g, "");
        const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext || "jpg"}`;
        const { error: uploadError } = await supabase.storage
          .from("listings")
          .upload(filePath, file, { contentType: file.type || "image/jpeg" });
        if (uploadError) throw new Error(uploadError.message);
        const publicUrl = supabase.storage.from("listings").getPublicUrl(filePath).data.publicUrl;
        uploadedUrls.push(publicUrl);
      }

      const { error: insertError } = await supabase.from("listings").insert({
        title: title.trim(),
        description: description.trim() || null,
        city,
        category,
        seller_name: sellerName.trim(),
        seller_phone: sellerPhone.trim(),
        seller_address: sellerAddress.trim(),
        image_url: uploadedUrls[0] ?? null,
        image_urls: uploadedUrls.length > 0 ? uploadedUrls : null,
      });
      if (insertError) throw new Error(insertError.message);

      setTitle("");
      setDescription("");
      setSellerName("");
      setSellerPhone("");
      setSellerAddress("");
      setFiles([]);
      setShowCreateForm(false);
      await loadListings();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Xəta");
    } finally {
      setBusy(false);
    }
  }

  async function openChat(listing: Listing) {
    setError(null);
    setActiveListing(listing);
    const { data, error: err } = await supabase
      .from("messages")
      .select("id, body, sender_name, created_at")
      .eq("listing_id", listing.id)
      .order("created_at", { ascending: true });
    if (err) setError(err.message);
    else setMessages(data ?? []);
  }

  async function sendMessage(e: FormEvent) {
    e.preventDefault();
    if (!activeListing) return;

    if (!msgSender.trim() || !msgText.trim()) {
      setError("Mesaj yazmaq üçün adınızı və mesaj mətnini daxil edin.");
      return;
    }

    setError(null);
    const finalName = msgPhone.trim()
      ? `${msgSender.trim()} (${msgPhone.trim()})`
      : msgSender.trim();

    const { error: err } = await supabase.from("messages").insert({
      listing_id: activeListing.id,
      sender_name: finalName,
      body: msgText.trim(),
    });
    if (err) {
      setError(err.message);
      return;
    }
    setMsgText("");
    await openChat(activeListing);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7f6] text-slate-900">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-xl shadow-xs">
              🤲💚
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">
                Pulsuz<span className="text-emerald-600">Bazar</span>
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Qiymət yoxdur — ehtiyacın varsa, gəl apar
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setError(null);
              setShowCreateForm((v) => !v);
            }}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition cursor-pointer"
          >
            {showCreateForm ? "Bağla ✕" : "+ Yeni Elan"}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        {showCreateForm && (
          <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">Yeni pulsuz elan əlavə et</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Qeydiyyat tələb olunmur — yalnız ad, telefon və ünvan qeyd etmək mütləqdir.
              </p>
            </div>

            <form onSubmit={handleCreateListing} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                placeholder="Əşyanın adı (məs: Qış ayaqqabısı 42 ölçü) *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                required
              />
              <input
                type="text"
                placeholder="Əlaqə / Görüş yeri (məs: Gəncə, Mərkəz) *"
                value={sellerAddress}
                onChange={(e) => setSellerAddress(e.target.value)}
                className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                required
              />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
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
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== "Hamısı").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Adınız *"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                required
              />
              <input
                type="tel"
                placeholder="Telefon nömrəsi (məs: 055-000-00-00) *"
                value={sellerPhone}
                onChange={(e) => setSellerPhone(e.target.value)}
                className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                required
              />
              <textarea
                placeholder="Əşyanın vəziyyəti barədə qısa məlumat..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="sm:col-span-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <label className="sm:col-span-2 flex items-center justify-between rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 px-4 py-3 text-sm font-medium text-emerald-700 cursor-pointer hover:bg-emerald-50">
                <span>📷 Şəkil əlavə et (birdən çox seçə bilərsən)</span>
                <span className="text-xs text-slate-600 truncate max-w-[200px]">
                  {files.length > 0 ? `${files.length} şəkil seçildi` : "Fayl seçilməyib"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                  className="hidden"
                />
              </label>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-sm font-semibold shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  {busy ? "Dərc olunur..." : "🚀 Elanı dərc et"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Nə axtarırsan? (məs: gödəkçə, kitab...)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:border-emerald-500 focus:outline-none"
          />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:border-emerald-500 focus:outline-none"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                Şəhər: {c}
              </option>
            ))}
          </select>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:border-emerald-500 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                Kateqoriya: {c}
              </option>
            ))}
          </select>
        </section>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border border-slate-200 p-4 h-44 animate-pulse"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-3">
            <div className="text-3xl">📦</div>
            <p className="text-base font-bold text-slate-900">Hələ uyğun elan yoxdur</p>
            <p className="text-sm text-slate-500">
              İlk pulsuz elanı sən yerləşdirib kiməsə kömək edə bilərsən.
            </p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-sm font-semibold cursor-pointer"
            >
              + Yeni Elan
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const isRevealed = !!revealedPhones[item.id];
              const images = getListingImages(item);

              return (
                <li
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryBadgeStyle(
                          item.category
                        )}`}
                      >
                        {item.category || "Digər"}
                      </span>
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold">
                        Aktiv
                      </span>
                    </div>

                    <div className="flex gap-3 justify-between">
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-bold text-base text-slate-900 line-clamp-2">
                          {item.title ?? `Elan #${item.id}`}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {item.city || "Azərbaycan"}
                        </p>
                        {item.description && (
                          <p className="text-xs text-slate-600 line-clamp-2 pt-0.5">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {images.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setLightbox({ images, index: 0 })}
                          className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border border-slate-100 bg-slate-50 cursor-zoom-in"
                        >
                          <img
                            src={images[0]}
                            alt={item.title ?? "Elan şəkli"}
                            className="w-full h-full object-cover"
                          />
                          {images.length > 1 && (
                            <span className="absolute bottom-1 right-1 rounded-md bg-slate-900/75 text-white text-[10px] font-bold px-1.5 py-0.5">
                              +{images.length - 1}
                            </span>
                          )}
                        </button>
                      ) : (
                        <div className="w-20 h-20 shrink-0 rounded-xl border border-slate-100 bg-emerald-50/50 flex items-center justify-center text-2xl">
                          🎁
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-slate-600">
                      <span className="truncate">
                        {item.seller_address ? `📍 ${item.seller_address}` : ""}
                      </span>
                      {item.seller_phone &&
                        (isRevealed ? (
                          <a
                            href={`tel:${item.seller_phone}`}
                            className="font-bold text-emerald-700 hover:underline"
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
                            className="font-semibold text-emerald-700 hover:underline cursor-pointer"
                          >
                            Əlaqə: Nömrəni göstər
                          </button>
                        ))}
                    </div>

                    <button
                      onClick={() => openChat(item)}
                      className="w-full rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 py-2 text-xs font-bold transition cursor-pointer"
                    >
                      💬 Mesaj yaz
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-10 py-6 px-4 text-center text-xs sm:text-sm text-slate-600 space-y-2">
        <p>
          Bu platforma ehtiyacı olanlara kömək məqsədilə{" "}
          <span className="font-bold text-emerald-700">Əli Məmmədov</span> tərəfindən
          yaradılıb
        </p>
        <p>
          Şikayət və tövsiyələr üçün əlaqə nömrəsi:{" "}
          <a href="tel:+994558202244" className="font-bold text-emerald-700 hover:underline">
            +994 55 820 22 44
          </a>
        </p>
        <p>
          <a
            href="https://wa.me/994558202244"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
          >
            WhatsApp ilə əlaqə
          </a>
        </p>
      </footer>

      {lightbox && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 rounded-xl bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 text-sm font-bold cursor-pointer"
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
              className="absolute left-3 sm:left-6 rounded-full bg-white/15 hover:bg-white/25 text-white w-10 h-10 text-xl font-bold cursor-pointer"
            >
              ‹
            </button>
          )}

          <img
            src={lightbox.images[lightbox.index]}
            alt="Böyüdülmüş şəkil"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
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
                className="absolute right-3 sm:right-6 rounded-full bg-white/15 hover:bg-white/25 text-white w-10 h-10 text-xl font-bold cursor-pointer"
              >
                ›
              </button>
              <div className="absolute bottom-4 rounded-full bg-black/60 text-white text-xs font-semibold px-3 py-1">
                {lightbox.index + 1} / {lightbox.images.length}
              </div>
            </>
          )}
        </div>
      )}

      {activeListing && (
        <div className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <section className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-emerald-600 text-white">
              <div className="min-w-0">
                <h2 className="font-bold text-sm truncate">{activeListing.title}</h2>
                <p className="text-[11px] text-emerald-100">Satıcı ilə mesajlaşma</p>
              </div>
              <button
                onClick={() => setActiveListing(null)}
                className="rounded-lg bg-white/15 hover:bg-white/25 px-2.5 py-1 text-xs font-semibold cursor-pointer"
              >
                Bağla ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">
                    Hələ mesaj yoxdur. İlk mesajı sən yaz.
                  </p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-sm"
                    >
                      <div className="text-xs font-bold text-emerald-700">
                        {m.sender_name ?? "İstifadəçi"}
                      </div>
                      <div className="text-slate-800 mt-0.5">{m.body}</div>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={sendMessage} className="space-y-2 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                    placeholder="Telefon nömrəniz (opsional)"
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
                  <button className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-sm font-semibold cursor-pointer">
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
