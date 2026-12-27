import Link from "next/link";

const WHATSAPP_NUMBER = "994558202244";
const CURRENT_YEAR = 2026;

const FEATURED_WATCHES = [
  {
    id: "vanguard-chrono",
    name: "VANGUARD CHRONOGRAPH",
    meta: "18K Qızılı · Avtomatik",
    price: "285 AZN",
    badge: "Bax",
    badgeStyle: "default",
    image: "/watches/vanguard.png",
  },
  {
    id: "tourbillon-noir",
    name: "TOURBILLON NOIR",
    meta: "Safir Şüşə · Mexanika",
    price: "420 AZN",
    badge: "Məhdud say",
    badgeStyle: "gold",
    image: "/watches/noir.png",
  },
  {
    id: "astronomia-moon",
    name: "ASTRONOMIA MOONPHASE",
    meta: "Dəri Kəmər · Klassik",
    price: "350 AZN",
    badge: "Yeni",
    badgeStyle: "default",
    image: "/watches/moonphase.png",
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
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37]/70 text-xs font-semibold text-[#d4af37]">
              W
            </span>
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
              "Salam, WATCHAM saatları barədə məlumat almaq istəyirəm."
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
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(212,175,55,0.14),transparent_50%)]" />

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
              Zövqlə seçilmiş mexaniki və kvars saatlar. Gəncə, Bakı və bütün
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
                  "Salam, saat seçimi üçün kömək istəyirəm."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white/25 px-6 py-3 text-xs font-medium tracking-[0.16em] text-zinc-100 transition hover:border-[#d4af37] hover:text-[#e8cf7d]"
              >
                WHATSAPP ƏLAQƏ
              </a>
            </div>

            <p className="mt-8 text-[11px] tracking-[0.22em] text-zinc-500">
              MEXANİKA · SAFİR ŞÜŞƏ · 24 AY ZƏMANƏT · SÜRƏTLİ ÇATDIRILMA
            </p>
          </div>

          {/* Sağdakı əsas saat görüntüsü */}
          <div className="relative flex items-center justify-center">
            <div className="aspect-square w-full max-w-md overflow-hidden rounded-full border border-[#d4af37]/20 bg-gradient-to-b from-zinc-900/60 to-black p-6 shadow-[0_0_80px_rgba(212,175,55,0.12)]">
              <img
                src="/watches/hero-watch.png"
                alt="WATCHAM lüks xronoqraf saat"
                className="h-full w-full object-contain drop-shadow-2xl"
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
          <Link
            href="#kolleksiya"
            className="text-xs tracking-[0.18em] text-zinc-400 transition hover:text-[#e8cf7d]"
          >
            HAMISINA BAX ({FEATURED_WATCHES.length})
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FEATURED_WATCHES.map((watch) => (
            <div
              key={watch.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#121216] p-6 transition hover:border-[#d4af37]/40"
            >
              <div>
                <h3 className="font-serif text-lg tracking-wider text-zinc-100">
                  {watch.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{watch.meta}</p>
              </div>

              <div className="my-5 flex h-44 items-center justify-center">
                <img
                  src={watch.image}
                  alt={watch.name}
                  className="h-full w-auto object-contain transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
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
            IG · TT · WA
          </a>
        </div>
      </footer>
    </div>
  );
}
