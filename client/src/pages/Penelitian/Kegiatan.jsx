import { useEffect, useMemo, useRef, useState } from "react"
import MainLayout from "../../layouts/MainLayout"
import FaqSection from "../../components/sections/FaqSection"
import heroKegiatan from "../../assets/images/penelitian-pkm/penelitian.jpg"
import "./Kegiatan.css"

// KEGLIST-START
const KEG_ITEMS = [
  { id: 1, judul: "Seminar Riset Terapan Energi Terbarukan", kategori: "Seminar", tanggal: "24 Okt 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 2, judul: "Pelatihan Penulisan Jurnal Ilmiah Bereputasi", kategori: "Pelatihan", tanggal: "18 Okt 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 3, judul: "Kunjungan Lapangan ke Kawasan Industri Banjarbaru", kategori: "Kunjungan Lapangan", tanggal: "12 Okt 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 4, judul: "Seminar Nasional Teknologi Elektro Hijau", kategori: "Seminar", tanggal: "05 Okt 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 5, judul: "Pelatihan Pengolahan Data Penelitian dengan Python", kategori: "Pelatihan", tanggal: "28 Sep 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 6, judul: "Kunjungan Lapangan ke PLTS Kalimantan Selatan", kategori: "Kunjungan Lapangan", tanggal: "21 Sep 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 7, judul: "Seminar Inovasi Sistem Kendali Otomasi", kategori: "Seminar", tanggal: "14 Sep 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 8, judul: "Pelatihan Metodologi Penelitian Kuantitatif", kategori: "Pelatihan", tanggal: "07 Sep 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 9, judul: "Kunjungan Lapangan ke Laboratorium Mitra Industri", kategori: "Kunjungan Lapangan", tanggal: "31 Agu 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 10, judul: "Seminar Publikasi dan Etika Akademik Peneliti", kategori: "Seminar", tanggal: "24 Agu 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 11, judul: "Pelatihan Desain Eksperimen untuk Mahasiswa", kategori: "Pelatihan", tanggal: "17 Agu 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 12, judul: "Kunjungan Lapangan ke Pembangkit Mikrohidro", kategori: "Kunjungan Lapangan", tanggal: "10 Agu 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 13, judul: "Seminar Kolaborasi Riset Perguruan Tinggi Vokasi", kategori: "Seminar", tanggal: "03 Agu 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 14, judul: "Pelatihan Penyusunan Proposal Hibah Penelitian", kategori: "Pelatihan", tanggal: "27 Jul 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 15, judul: "Kunjungan Lapangan ke Sentra UMKM Binaan PkM", kategori: "Kunjungan Lapangan", tanggal: "20 Jul 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 16, judul: "Seminar Hasil Penelitian Dosen Teknik Elektro", kategori: "Seminar", tanggal: "13 Jul 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 17, judul: "Pelatihan Penggunaan Instrumen Laboratorium", kategori: "Pelatihan", tanggal: "06 Jul 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
  { id: 18, judul: "Kunjungan Lapangan ke Proyek Smart Grid Daerah", kategori: "Kunjungan Lapangan", tanggal: "29 Jun 2026", gambar: "", href: "" }, // ISI NANTI: foto asli
]

const KEG_PER_PAGE = 6
const KEG_KATEGORI = ["Semua", "Seminar", "Pelatihan", "Kunjungan Lapangan"]
// KEGLIST-END

// KEGHEADER-START
const HERO_KEGIATAN = {
  gambar: heroKegiatan, // foto hero (ganti file di assets/images/penelitian-pkm/)
  alt: "Kegiatan penelitian di Singgah",
  kategori: "Penelitian",
  judul: "Kegiatan Penelitian Politeknik Negeri Banjarmasin",
}
// KEGHEADER-END

export default function Kegiatan() {
  const hero = HERO_KEGIATAN
  const punyaGambar = Boolean(hero.gambar)
  const [gagalMuat, setGagalMuat] = useState(false)

  // KEGLIST-START
  const [kegKategori, setKegKategori] = useState("Semua")
  const [kegQuery, setKegQuery] = useState("")
  const [kegPage, setKegPage] = useState(1)
  const kegSearchRef = useRef(null)
  // KEGTB-START
  const [tbStyle, setTbStyle] = useState("1") // KEGTB-TEMP
  const KEGTB_NAMA = ["Garis Bawah","Kapsul Navy","Label Atas","Garis Editorial","Blok Ikon","Bayangan Keras","Kertas","Tombol Menyatu","Garis Putus","Command Bar"]
  // KEGTB-END

  useEffect(() => {
    function onSlash(e) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return
      const tag = (e.target.tagName || "").toLowerCase()
      if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return
      e.preventDefault()
      kegSearchRef.current?.focus()
    }
    document.addEventListener("keydown", onSlash)
    return () => document.removeEventListener("keydown", onSlash)
  }, [])

  const kegFiltered = useMemo(() => {
    const q = kegQuery.trim().toLowerCase()
    return KEG_ITEMS.filter((it) => {
      const okKat = kegKategori === "Semua" || it.kategori === kegKategori
      const okQ = !q || it.judul.toLowerCase().includes(q) || it.kategori.toLowerCase().includes(q)
      return okKat && okQ
    })
  }, [kegKategori, kegQuery])

  const kegTotal = Math.max(1, Math.ceil(kegFiltered.length / KEG_PER_PAGE))
  const kegPageSafe = Math.min(kegPage, kegTotal)
  const kegPageItems = kegFiltered.slice((kegPageSafe - 1) * KEG_PER_PAGE, kegPageSafe * KEG_PER_PAGE)

  function kegGoPage(p) {
    setKegPage(p)
    const el = document.getElementById("daftar-kegiatan")
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }
  }
  // KEGLIST-END

  return (
    <div className="keg-header-page light-page">
      <MainLayout>
        <section className="keg-header-section" aria-labelledby="keg-header-title">
          <div className="keg-header-container">
            {/* KEGHEADER */}
            <div className="keg-header-titlebar">
              <h1 id="keg-header-title" className="keg-header-title">
                Kegiatan Penelitian
              </h1>
              <p className="keg-header-desc">
                Kumpulan kegiatan penelitian dan pengabdian, dari seminar dan
                pelatihan sampai kunjungan lapangan.
              </p>
            </div>
            <hr className="keg-header-divider" />
            <div className="keg-header-card">
              {punyaGambar && !gagalMuat ? (
                <img
                  className="keg-header-card-img"
                  src={hero.gambar}
                  alt={hero.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  onError={() => setGagalMuat(true)}
                />
              ) : null}
              <span className="keg-header-card-content">
                <span className="keg-header-card-meta">
                  <span>{hero.kategori}</span>
                </span>
                <span className="keg-header-card-title">{hero.judul}</span>
              </span>
            </div>
            {/* KEGLIST */}
            <section id="daftar-kegiatan" className="keg-list">
              {/* KEGTB-START */}
              <div className="kt-pick" role="group" aria-label="Pilih gaya pencarian (sementara)">
                <span className="kt-pick-lbl">Gaya pencarian</span>
                <div className="kt-pick-row">
                  {KEGTB_NAMA.map((n, i) => (
                    <button key={n} type="button" className={"kt-pick-b" + (tbStyle === String(i + 1) ? " is-on" : "")} aria-pressed={tbStyle === String(i + 1)} title={n} onClick={() => setTbStyle(String(i + 1))}>{i + 1}</button>
                  ))}
                </div>
                <span className="kt-pick-name">{KEGTB_NAMA[Number(tbStyle) - 1]}</span>
              </div>
              <div className="kt" data-kegs={tbStyle}>
                <div className="kt-tabs" role="group" aria-label="Filter kategori">
                  {KEG_KATEGORI.map((k) => (
                    <button key={k} type="button" className={"kt-tab" + (kegKategori === k ? " is-on" : "")} aria-pressed={kegKategori === k} onClick={() => { setKegKategori(k); setKegPage(1) }}>{k}</button>
                  ))}
                </div>
                <div className="kt-search">
                  <label className="kt-lbl" htmlFor="kt-q">Cari</label>
                  <div className="kt-field">
                    <span className="kt-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>
                    <input id="kt-q" ref={kegSearchRef} className="kt-input" type="text" inputMode="search" autoComplete="off" placeholder="Cari judul kegiatan" value={kegQuery} onChange={(e) => { setKegQuery(e.target.value); setKegPage(1) }} onKeyDown={(e) => { if (e.key === "Escape") setKegQuery("") }} />
                    <kbd className="kt-kbd" aria-hidden="true">/</kbd>
                    {kegQuery ? (<button type="button" className="kt-x" aria-label="Hapus pencarian" onClick={() => { setKegQuery(""); kegSearchRef.current?.focus() }}>×</button>) : null}
                    <span className="kt-go" aria-hidden="true">Cari</span>
                  </div>
                </div>
              </div>
              <p className="kt-count" aria-live="polite">{kegFiltered.length} kegiatan{kegQuery ? ' untuk "' + kegQuery + '"' : ""}</p>
              {/* KEGTB-END */}

              {kegPageItems.length > 0 ? (
                <div className="keg-list-grid">
                  {kegPageItems.map((it) => {
                    const inner = (
                      <>
                        {it.gambar ? (
                          <img
                            className="keg-list-img"
                            src={it.gambar}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                          />
                        ) : null}
                        <span className="keg-list-content">
                          <span className="keg-list-meta">{it.tanggal}</span>
                          <span className="keg-list-title">{it.judul}</span>
                        </span>
                      </>
                    )
                    return it.href ? (
                      <a key={it.id} className="keg-list-card" href={it.href}>
                        {inner}
                      </a>
                    ) : (
                      <div key={it.id} className="keg-list-card">
                        {inner}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="keg-list-empty">Kegiatan tidak ditemukan.</p>
              )}

              {kegTotal > 1 ? (
                <nav className="keg-list-pager" aria-label="Navigasi halaman kegiatan">
                  <button
                    type="button"
                    aria-label="Halaman sebelumnya"
                    disabled={kegPageSafe <= 1}
                    onClick={() => kegGoPage(kegPageSafe - 1)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  {Array.from({ length: kegTotal }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-label={"Halaman " + p}
                      aria-current={p === kegPageSafe ? "page" : undefined}
                      onClick={() => kegGoPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label="Halaman berikutnya"
                    disabled={kegPageSafe >= kegTotal}
                    onClick={() => kegGoPage(kegPageSafe + 1)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </nav>
              ) : null}
            </section>
            {/* KEGFAQ */}
            <div className="keg-faq-wrap">
              <FaqSection />
            </div>
          </div>
        </section>
      </MainLayout>
    </div>
  )
}
