import Link from "next/link";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;

const LOGO_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";
const HERO_WATCH_IMAGE = "/Gemini_Generated_Image_fb3a3f7e51adfa09%20(1).png";

const FEATURED_WATCHES = [
  {
    id: "rado-automatic-open-heart",
    name: "RADO AUTOMATIC OPEN HEART",
    category: "Kişi və qadın (Unisex)",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Açıq mexanik pəncərəli klassik RADO modeli. Qalın polad qolbağı və dəqiq mexaniki işləməsi ilə gündəlik və rəsmi geyimlər üçün ideal seçimdir.",
    price: "95 AZN",
    badge: "Sifariş et",
    badgeStyle: "gold",
    image: "/watches/5296604548069801069.jpg",
  },
  {
    id: "rado-automatic-all-black",
    name: "RADO AUTOMATIC NOIR",
    category: "Kişi və qadın (Unisex)",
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
    category: "Kişi və qadın (Unisex)",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Tünd göy siferblat və mat gümüşü polad korpusun zövqlü harmoniyası. Təqvim göstəricili mexaniki model.",
    price: "95 AZN",
    badge: "Yeni",
    badgeStyle: "default",
    image: "/watches/5298860462462148390.jpg",
  },
  {
    id: "rado-automatic-black-dial",
    name: "RADO AUTOMATIC ONYX STEEL",
    category: "Kişi və qadın (Unisex)",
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
    category: "Kişi və qadın (Unisex)",
    specs: "Polad material · Mineral şüşə · Mexanika · Rəngi getmir",
    description:
      "Boz-qrafit tonlarda siferblat və qızılı/gümüşü indeks seçimləri ilə xüsusi seriya.",
    price: "95 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/5298860462462148388.jpg",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100">
      {/* Yuxarı Menyu */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0c]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-3">
            <img
              src={LOGO_IMAGE}
              alt="WATCHAM loqo"
              className="h-10 w-10 rounded-full border border-[#d4af37]/50 bg-white object-cover"
            />
            <span className="font-serif text-lg tracking-[0.22em] text-[#e8cf7d]">
              WATCHAM
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-xs tracking-[0.18em] text-zinc-300 md:flex">
            <Link href="#kolleksiya" className="transition hover:text-[#d4af37]">
              KOLLEKSİYA
            </Link>
            <Link href="#haqqinda" className="transition hover:text-[#d4af37]">
              HAQQIMIZDA
            </Link>
            <Link href="#elaqe" className="transition hover:text-[#d4af37]">
              ƏLAQƏ
            </Link>
          </nav>

          <a
            href={getWhatsAppUrl(
              "Salam, WATCHAM kişi və qadın saatları barədə məlumat almaq istəyirəm."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-[#d4af37]/60 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#e8cf7d] transition hover:bg-[#d4af37] hover:text-black"
          >
            SİFARİŞ ET
          </a>
        </div>
      </header>

      {/* Hero Bölməsi */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(212,175,55,0.16),transparent_50%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div className="relative z-10">
            <p className="mb-4 text-xs tracking-[0.28em] text-[#d4af37]">
              SAATÇILIQ SƏNƏTİ
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-wide text-zinc-100 sm:text-6xl">
              ZAMAN VƏ DƏQİQLİK{" "}
              <span className="text-[#e8cf7d]">ŞEDEVRLƏRİ</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
              Polad material, mineral şüşə və mexaniki işləmə ilə seçilmiş kişi
              və qadın qol saatları. Rəngi getmir. Gəncə, Bakı və bütün
              Azərbaycan üzrə sürətli çatdırılma.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#kolleksiya"
                className="rounded bg-[#d4af37] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-black transition hover:bg-[#e5c457]"
              >
                KOLLEKSİYAYA BAX
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Salam, kişi və ya qadın saat seçimi üçün kömək istəyirəm."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white/25 px-6 py-3 text-xs font-medium tracking-[0.16em] text-zinc-100 transition hover:border-[#d4af37] hover:text-[#e8cf7d]"
              >
                WHATSAPP ƏLAQƏ
              </a>
            </div>

            <p className="mt-8 text-[11px] tracking-[0.22em] text-zinc-500">
              KİŞİ &amp; QADIN · MEXANİKA · POLAD MATERIAL · MİNERAL ŞÜŞƏ
            </p>
          </div>

          {/* Dairəvi Hero Loqosu */}
          <div className="relative flex items-center justify-center">
            <div className="aspect-square w-full max-w-md overflow-hidden rounded-full border border-[#d4af37]/40 bg-white p-6 shadow-[0_0_80px_rgba(212,175,55,0.22)]">
              <img
                src={HERO_WATCH_IMAGE}
                alt="WATCHAM loqo"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seçilmiş Modellər */}
      <section id="kolleksiya" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-sm font-medium tracking-[0.25em] text-[#d4af37]">
            SEÇİLMİŞ MODELLƏR
          </h2>
          <span className="text-xs tracking-[0.18em] text-zinc-400">
            CƏMİ ({FEATURED_WATCHES.length})
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FEATURED_WATCHES.map((watch) => (
            <div
              key={watch.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#121216] p-6 transition hover:border-[#d4af37]/40"
            >
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#d4af37]/80">
                  {watch.category}
                </p>
                <h3 className="mt-1 font-serif text-lg tracking-wider text-zinc-100">
                  {watch.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{watch.specs}</p>
              </div>

              <div className="my-5 flex h-56 items-center justify-center overflow-hidden rounded-lg bg-black/40">
                <img
                  src={watch.image}
                  alt={watch.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <p className="mb-4 text-xs leading-relaxed text-zinc-400">
                {watch.description}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-lg font-medium text-[#e8cf7d]">
                  {watch.price}
                </span>
                <a
                  href={getWhatsAppUrl(
                    `Salam, WATCHAM "${watch.name}" (${watch.price}) saatını sifariş etmək istəyirəm.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition ${
                    watch.badgeStyle === "gold"
                      ? "border border-[#d4af37]/70 bg-[#d4af37]/10 text-[#e8cf7d] hover:bg-[#d4af37] hover:text-black"
                      : "border border-white/20 text-zinc-200 hover:border-[#d4af37] hover:text-[#e8cf7d]"
                  }`}
                >
                  {watch.badge}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Haqqımızda */}
      <section
        id="haqqinda"
        className="border-t border-white/10 bg-[#0d0d10] px-6 py-12"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <img
            src={LOGO_IMAGE}
            alt="WATCHAM loqo"
            className="mb-4 h-16 w-16 rounded-full border border-[#d4af37]/40 bg-white object-cover"
          />
          <h2 className="text-xs font-medium tracking-[0.25em] text-[#d4af37]">
            HAQQIMIZDA
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            WATCHAM — kişi və qadın üçün seçilmiş qol saatlarının rəqəmsal
            vitrinidir. Bütün sifarişlər birbaşa WhatsApp (+994558202244)
            üzərindən təsdiqlənir.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="elaqe"
        className="border-t border-white/10 px-6 py-6 text-[11px] tracking-[0.2em] text-zinc-500"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span>↓ KƏŞF ET</span>
          <span>WATCHAM © {CURRENT_YEAR}</span>
          <a
            href={getWhatsAppUrl("Salam, WATCHAM ilə əlaqə saxlayıram.")}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#e8cf7d]"
          >
            WA · +994558202244
          </a>
        </div>
      </footer>
    </div>
  );
}
