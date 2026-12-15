import { useEffect, useMemo, useRef, useState } from "react"
import MainLayout from "../../layouts/MainLayout"
import FaqSection from "../../components/sections/FaqSection"
import heroKegiatan from "../../assets/images/penelitian-pkm/penelitian.jpg"
import fotoKeg1 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-1.jpg"
import fotoKeg2 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitan2.avif"
import fotoKeg3 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitan-3.webp"
import fotoKeg4 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-4.jpg"
import fotoKeg5 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-5.jpeg"
import fotoKeg6 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-6.jpg"
import fotoKeg7 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-7.jpg"
import fotoKeg8 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-8.jpg"
import fotoKeg9 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-9.jpeg"
import fotoKeg10 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-10.jpg"
import fotoKeg11 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-11.webp"
import fotoKeg12 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-12.webp"
import fotoKeg13 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-13.webp"
import fotoKeg14 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-14.jpg"
import fotoKeg15 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-15.jpg"
import fotoKeg16 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-16.jpeg"
import fotoKeg17 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-17.jpg"
import fotoKeg18 from "../../assets/images/penelitian-pkm/menu-penelitian-dummy/penelitian-18.jpg"
import "./Kegiatan.css"

// KEGLIST-START
const KEG_ITEMS = [
  { id: 1, judul: "Seminar Riset Terapan Energi Terbarukan", kategori: "Seminar", tanggal: "24 Okt 2026", gambar: fotoKeg1, href: "" },
  { id: 2, judul: "Pelatihan Penulisan Jurnal Ilmiah Bereputasi", kategori: "Pelatihan", tanggal: "18 Okt 2026", gambar: fotoKeg2, href: "" },
  { id: 3, judul: "Kunjungan Lapangan ke Kawasan Industri Banjarbaru", kategori: "Kunjungan Lapangan", tanggal: "12 Okt 2026", gambar: fotoKeg3, href: "" },
  { id: 4, judul: "Seminar Nasional Teknologi Elektro Hijau", kategori: "Seminar", tanggal: "05 Okt 2026", gambar: fotoKeg4, href: "" },
  { id: 5, judul: "Pelatihan Pengolahan Data Penelitian dengan Python", kategori: "Pelatihan", tanggal: "28 Sep 2026", gambar: fotoKeg5, href: "" },
  { id: 6, judul: "Kunjungan Lapangan ke PLTS Kalimantan Selatan", kategori: "Kunjungan Lapangan", tanggal: "21 Sep 2026", gambar: fotoKeg6, href: "" },
  { id: 7, judul: "Seminar Inovasi Sistem Kendali Otomasi", kategori: "Seminar", tanggal: "14 Sep 2026", gambar: fotoKeg7, href: "" },
  { id: 8, judul: "Pelatihan Metodologi Penelitian Kuantitatif", kategori: "Pelatihan", tanggal: "07 Sep 2026", gambar: fotoKeg8, href: "" },
  { id: 9, judul: "Kunjungan Lapangan ke Laboratorium Mitra Industri", kategori: "Kunjungan Lapangan", tanggal: "31 Agu 2026", gambar: fotoKeg9, href: "" },
  { id: 10, judul: "Seminar Publikasi dan Etika Akademik Peneliti", kategori: "Seminar", tanggal: "24 Agu 2026", gambar: fotoKeg10, href: "" },
  { id: 11, judul: "Pelatihan Desain Eksperimen untuk Mahasiswa", kategori: "Pelatihan", tanggal: "17 Agu 2026", gambar: fotoKeg11, href: "" },
  { id: 12, judul: "Kunjungan Lapangan ke Pembangkit Mikrohidro", kategori: "Kunjungan Lapangan", tanggal: "10 Agu 2026", gambar: fotoKeg12, href: "" },
  { id: 13, judul: "Seminar Kolaborasi Riset Perguruan Tinggi Vokasi", kategori: "Seminar", tanggal: "03 Agu 2026", gambar: fotoKeg13, href: "" },
  { id: 14, judul: "Pelatihan Penyusunan Proposal Hibah Penelitian", kategori: "Pelatihan", tanggal: "27 Jul 2026", gambar: fotoKeg14, href: "" },
  { id: 15, judul: "Kunjungan Lapangan ke Sentra UMKM Binaan PkM", kategori: "Kunjungan Lapangan", tanggal: "20 Jul 2026", gambar: fotoKeg15, href: "" },
  { id: 16, judul: "Seminar Hasil Penelitian Dosen Teknik Elektro", kategori: "Seminar", tanggal: "13 Jul 2026", gambar: fotoKeg16, href: "" },
  { id: 17, judul: "Pelatihan Penggunaan Instrumen Laboratorium", kategori: "Pelatihan", tanggal: "06 Jul 2026", gambar: fotoKeg17, href: "" },
  { id: 18, judul: "Kunjungan Lapangan ke Proyek Smart Grid Daerah", kategori: "Kunjungan Lapangan", tanggal: "29 Jun 2026", gambar: fotoKeg18, href: "" },
]

const KEG_PER_PAGE = 6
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
  const [kegQuery, setKegQuery] = useState("")
  const [kegPage, setKegPage] = useState(1)
  const kegSearchRef = useRef(null)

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
      const okQ = !q || it.judul.toLowerCase().includes(q) || it.kategori.toLowerCase().includes(q)
      return okQ
    })
  }, [kegQuery])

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
                Seminar, pelatihan, dan kunjungan lapangan yang sudah kami jalankan untuk penelitian di Poliban.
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
              <div className="kt" data-kegs="4" data-kq="final" data-ks="4">
                {/* KL-LABEL-START */}
                <div className="kl" data-kl="1">
                  <p className="kl-text">Daftar <em>kegiatan</em></p>
                  <p className="kt-count" aria-live="polite"><span className="kt-num" aria-hidden="true">{kegFiltered.length}</span><span className="kt-sr">{kegFiltered.length} kegiatan{kegQuery ? ' untuk "' + kegQuery + '"' : ""}</span></p>
                  <span className="kl-rule" aria-hidden="true"></span>
                </div>
                {/* KL-LABEL-END */}
                <div className="kt-search">
                  <div className="kt-field">
                    <span className="kt-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>
                    <input id="kt-q" aria-label="Cari judul kegiatan" ref={kegSearchRef} className="kt-input" type="text" inputMode="search" autoComplete="off" placeholder="Cari judul kegiatan" value={kegQuery} onChange={(e) => { setKegQuery(e.target.value); setKegPage(1) }} onKeyDown={(e) => { if (e.key === "Escape") setKegQuery("") }} />
                    {kegQuery ? (<button type="button" className="kt-x" aria-label="Hapus pencarian" onClick={() => { setKegQuery(""); kegSearchRef.current?.focus() }}>×</button>) : null}
                  </div>
                </div>
              </div>

              {kegPageItems.length > 0 ? (
                <div className="keg-list-grid">
                  {kegPageItems.map((it) => {
                    const jenisKeg = it.kategori || it.jenis || it.judul.split(" ")[0]
                    const inner = (
                      <>
                        {it.gambar ? (
                          <img
                            className="kf-img"
                            src={it.gambar}
                            alt=""
                            loading="lazy"
                            />
                        ) : null}
                        <span className="kf-body">
                          <span className="kf-meta">{it.tanggal} • {jenisKeg}</span>
                          <span className="kf-title">{it.judul}</span>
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
