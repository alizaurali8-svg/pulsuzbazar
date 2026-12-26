"use client";

import { useState } from "react";

type Elan = {
  id: number;
  title: string;
  city: string;
  category: string;
  description: string;
  contact: string;
  status: "Aktiv" | "Rezerv edilib" | "Verildi";
};

const ilkinElanlar: Elan[] = [
  {
    id: 1,
    title: "Qış gödəkçəsi (L ölçü, təmiz)",
    city: "Bakı",
    category: "Paltar",
    description: "Az geyinilib, heç bir cırığı yoxdur. Ehtiyacı olan gəlib götürə bilər.",
    contact: "Metro: 28 May / Əlaqə: 050-000-00-00",
    status: "Aktiv",
  },
  {
    id: 2,
    title: "Uşaq kitabları dəsti (10 ədəd)",
    city: "Gəncə",
    category: "Kitab",
    description: "Məktəblilər üçün nağıl və dərsdənkənar kitablar. Hamısı yaxşı vəziyyətdədir.",
    contact: "Mərkəz / Əlaqə: 055-000-00-00",
    status: "Aktiv",
  },
  {
    id: 3,
    title: "İş masası (kiçik ölçü)",
    city: "Sumqayıt",
    category: "Mebel",
    description: "Təmirə görə yer yoxdur, pulsuz veririk. Özünüz aparmalısınız.",
    contact: "4-cü mkr / Əlaqə: 070-000-00-00",
    status: "Rezerv edilib",
  },
];

const seherler = ["Hamısı", "Bakı", "Gəncə", "Sumqayıt", "Mingəçevir", "Şəki", "Lənkəran"];
const kateqoriyalar = ["Hamısı", "Paltar", "Mebel", "Texnika", "Uşaq əşyaları", "Kitab", "Digər"];

export default function Home() {
  const [elanlar, setElanlar] = useState<Elan[]>(ilkinElanlar);
  const [axtaris, setAxtaris] = useState("");
  const [secilmisSeher, setSecilmisSeher] = useState("Hamısı");
  const [secilmisKateqoriya, setSecilmisKateqoriya] = useState("Hamısı");
  const [formaAcik, setFormaAcik] = useState(false);

  const [basliq, setBasliq] = useState("");
  const [seher, setSeher] = useState("Bakı");
  const [kateqoriya, setKateqoriya] = useState("Paltar");
  const [tesvir, setTesvir] = useState("");
  const [elaqe, setElaqe] = useState("");

  const filtrlenmisElanlar = elanlar.filter((elan) => {
    const axtarisUygun =
      elan.title.toLowerCase().includes(axtaris.toLowerCase()) ||
      elan.description.toLowerCase().includes(axtaris.toLowerCase());
    const seherUygun = secilmisSeher === "Hamısı" || elan.city === secilmisSeher;
    const kateqoriyaUygun =
      secilmisKateqoriya === "Hamısı" || elan.category === secilmisKateqoriya;
    return axtarisUygun && seherUygun && kateqoriyaUygun;
  });

  const elanElaveEt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!basliq.trim() || !elaqe.trim()) return;

    const yeniElan: Elan = {
      id: Date.now(),
      title: basliq.trim(),
      city: seher,
      category: kateqoriya,
      description: tesvir.trim() || "Əlavə qeyd yazılmayıb.",
      contact: elaqe.trim(),
      status: "Aktiv",
    };

    setElanlar([yeniElan, ...elanlar]);
    setBasliq("");
    setTesvir("");
    setElaqe("");
    setFormaAcik(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Yuxarı başlıq (Header) */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold text-emerald-600">PulsuzBazar</h1>
            <p className="text-xs text-slate-500">
              Qiymət yoxdur — ehtiyacın varsa, gəl apar!
            </p>
          </div>
          <button
            onClick={() => setFormaAcik(!formaAcik)}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            {formaAcik ? "Bağla" : "+ Pulsuz elan yerləşdir"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {/* Yeni elan yerləşdirmə forması */}
        {formaAcik && (
          <form
            onSubmit={elanElaveEt}
            className="mb-6 rounded-xl border border-emerald-200 bg-white p-5 shadow-sm"
          >
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
              Yeni pulsuz elan əlavə et
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Əşyanın adı (məs: Qış ayaqqabısı 42 ölçü)"
                value={basliq}
                onChange={(e) => setBasliq(e.target.value)}
                required
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
              <input
                type="text"
                placeholder="Əlaqə / Görüş yeri (məs: Gəncə, Mərkəz)"
                value={elaqe}
                onChange={(e) => setElaqe(e.target.value)}
                required
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
              <select
                value={seher}
                onChange={(e) => setSeher(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
              >
                {seherler
                  .filter((s) => s !== "Hamısı")
                  .map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
              </select>
              <select
                value={kateqoriya}
                onChange={(e) => setKateqoriya(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
              >
                {kateqoriyalar
                  .filter((k) => k !== "Hamısı")
                  .map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
              </select>
            </div>
            <textarea
              placeholder="Əşyanın vəziyyəti barədə qısa məlumat..."
              value={tesvir}
              onChange={(e) => setTesvir(e.target.value)}
              rows={3}
              className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="mt-4 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Elanı dərc et
            </button>
          </form>
        )}

        {/* Axtarış və filtrlər */}
        <div className="mb-6 grid gap-3 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-3">
          <input
            type="text"
            placeholder="Nə axtarırsan? (məs: gödəkçə, kitab...)"
            value={axtaris}
            onChange={(e) => setAxtaris(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
          />
          <select
            value={secilmisSeher}
            onChange={(e) => setSecilmisSeher(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
          >
            {seherler.map((s) => (
              <option key={s} value={s}>
                Şəhər: {s}
              </option>
            ))}
          </select>
          <select
            value={secilmisKateqoriya}
            onChange={(e) => setSecilmisKateqoriya(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
          >
            {kateqoriyalar.map((k) => (
              <option key={k} value={k}>
                Kateqoriya: {k}
              </option>
            ))}
          </select>
        </div>

        {/* Elanlar siyahısı */}
        {filtrlenmisElanlar.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm">
            Axtarışa uyğun pulsuz elan tapılmadı.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtrlenmisElanlar.map((elan) => (
              <div
                key={elan.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      {elan.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        elan.status === "Aktiv"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {elan.status}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{elan.title}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{elan.city}</p>
                  <p className="mt-2 text-sm text-slate-600">{elan.description}</p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-700">{elan.contact}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Aşağı hissə (Footer - Müəllif imzası və əlaqə) */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center">
          <p className="text-sm font-medium text-slate-700">
            Bu platforma ehtiyacı olanlara kömək məqsədilə{" "}
            <span className="font-bold text-emerald-600">Əli Məmmədov</span>{" "}
            tərəfindən sıfır büdcə ilə yaradılıb.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Şikayət və tövsiyələr üçün əlaqə nömrəsi:{" "}
            <a
              href="tel:+994558202244"
              className="font-semibold text-emerald-600 hover:underline"
            >
              +994 55 820 22 44
            </a>
          </p>
          <div className="mt-3">
            <a
              href="https://wa.me/994558202244"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
            >
              WhatsApp ilə əlaqə
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}