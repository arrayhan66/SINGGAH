// ROUTEKARYA-START
// PUBLIKOSONG-START
// PUBHEADER-START
import { useState } from "react"
import { Search } from "lucide-react"
import MainLayout from "../../layouts/MainLayout"
import FaqSection from "../../components/sections/FaqSection"
import { fotoUntukIndex, namaFotoUntukIndex } from "./pubFoto"
import "../../styles/karya-light.css"
import "./PublikasiIlmiah.css"
import PUB_HERO_BG from "../../assets/images/bg-cover/bg-header_publikasi-ilmiah.png"
import PUB_AJAKAN_BG from "../../assets/images/bg-cover/pub-ilmiah-bg.png"

const PUB_UNGGAH_HREF = "#"; // ISI NANTI
const PUB_JELAJAH_HREF = "#daftar-publikasi"; // anchor ke daftar


const pubMitraModul = import.meta.glob("../../assets/images/mitra/*.{png,svg,webp,jpg,jpeg}", {
  eager: true,
  import: "default",
})

const PUB_MITRA = Object.entries(pubMitraModul)
  .sort(([a], [b]) => a.localeCompare(b))
  .slice(0, 7)
  .map(([path, src]) => ({
    src,
    nama: path
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .trim(),
  }))

// PUBLIST-START
const PUB_PER_PAGE = 5;
const PUB_ITEMS = [
  { id: 1, judul: "Penerapan Machine Learning untuk Deteksi Dini Penyakit pada Daun Padi", kategori: "Jurnal", tanggal: "24 Okt 2026", topik: "AI & Machine Learning", penulis: "Rina Safitri, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1240, unduhan: 86 },
  { id: 2, judul: "Sistem Monitoring Kualitas Air Tambak Berbasis Internet of Things", kategori: "Prosiding", tanggal: "12 Sep 2026", topik: "Internet of Things", penulis: "Ahmad Fauzi, S.T.", gambar: "", cover: "", href: "#", dibaca: 980, unduhan: 54 },
  { id: 3, judul: "Analisis Keamanan Jaringan pada Infrastruktur Kampus Cerdas", kategori: "Artikel", tanggal: "05 Agu 2026", topik: "Sistem Informasi", penulis: "Dewi Lestari, M.T.", gambar: "", cover: "", href: "#", dibaca: 2110, unduhan: 143 },
  { id: 4, judul: "Rancang Bangun Aplikasi Arsip Digital untuk Layanan Administrasi", kategori: "Jurnal", tanggal: "18 Jul 2026", topik: "Sistem Informasi", penulis: "Budi Hartono, S.Kom", gambar: "", cover: "", href: "#", dibaca: 765, unduhan: 41 },
  { id: 5, judul: "Optimalisasi Rute Distribusi Logistik Menggunakan Algoritma Genetika", kategori: "Prosiding", tanggal: "30 Jun 2026", topik: "AI & Machine Learning", penulis: "Siti Nurhaliza, M.Cs", gambar: "", cover: "", href: "#", dibaca: 1532, unduhan: 97 },
  { id: 6, judul: "Kajian Pengalaman Pengguna pada Platform Pembelajaran Hybrid", kategori: "Artikel", tanggal: "14 Mei 2026", topik: "Pendidikan", penulis: "Muhammad Rizky, M.M.", gambar: "", cover: "", href: "#", dibaca: 1890, unduhan: 120 },
  { id: 7, judul: "Pemanfaatan Citra Satelit untuk Pemetaan Area Rawan Banjir", kategori: "Jurnal", tanggal: "02 Mei 2026", topik: "Teknik Sipil", penulis: "Nadia Putri, M.Si", gambar: "", cover: "", href: "#", dibaca: 642, unduhan: 38 },
  { id: 8, judul: "Implementasi Blockchain pada Sistem Verifikasi Ijazah Digital", kategori: "Prosiding", tanggal: "21 Apr 2026", topik: "Sistem Informasi", penulis: "Fajar Pratama, S.Kom", gambar: "", cover: "", href: "#", dibaca: 2305, unduhan: 167 },
  { id: 9, judul: "Strategi Pengelolaan Data Penelitian dengan Repositori Terbuka", kategori: "Artikel", tanggal: "09 Apr 2026", topik: "Sistem Informasi", penulis: "Laila Rahma, M.I.Kom", gambar: "", cover: "", href: "#", dibaca: 1104, unduhan: 72 },
  { id: 10, judul: "Model Prediksi Curah Hujan Menggunakan Long Short-Term Memory", kategori: "Jurnal", tanggal: "28 Mar 2026", topik: "AI & Machine Learning", penulis: "Yusuf Maulana, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1756, unduhan: 109 },
  { id: 11, judul: "Desain Sistem Informasi Pelacakan Limbah Medis Rumah Sakit", kategori: "Prosiding", tanggal: "15 Mar 2026", topik: "Sistem Informasi", penulis: "Anisa Wulandari, S.T.", gambar: "", cover: "", href: "#", dibaca: 834, unduhan: 49 },
  { id: 12, judul: "Evaluasi Aksesibilitas Website Layanan Publik Daerah", kategori: "Artikel", tanggal: "03 Mar 2026", topik: "Sistem Informasi", penulis: "Hendra Saputra, M.T.I", gambar: "", cover: "", href: "#", dibaca: 1420, unduhan: 88 },
  { id: 13, judul: "Klasifikasi Sentimen Ulasan Mahasiswa pada Aplikasi E-Learning", kategori: "Jurnal", tanggal: "20 Feb 2026", topik: "AI & Machine Learning", penulis: "Putri Amelia, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1988, unduhan: 131 },
  { id: 14, judul: "Prototipe Alat Pendeteksi Kebocoran Gas Berbasis Mikrokontroler", kategori: "Prosiding", tanggal: "08 Feb 2026", topik: "Internet of Things", penulis: "Rizal Akbar, S.T.", gambar: "", cover: "", href: "#", dibaca: 701, unduhan: 35 },
  { id: 15, judul: "Dampak Literasi Digital terhadap Produktivitas UMKM Lokal", kategori: "Artikel", tanggal: "27 Jan 2026", topik: "Ekonomi & Bisnis", penulis: "Maya Sari, M.M.", gambar: "", cover: "", href: "#", dibaca: 2560, unduhan: 184 },
  { id: 16, judul: "Segmentasi Citra Medis Menggunakan Arsitektur U-Net", kategori: "Jurnal", tanggal: "14 Jan 2026", topik: "AI & Machine Learning", penulis: "Arif Nugroho, M.Cs", gambar: "", cover: "", href: "#", dibaca: 1633, unduhan: 102 },
  { id: 17, judul: "Sistem Rekomendasi Buku Perpustakaan dengan Collaborative Filtering", kategori: "Prosiding", tanggal: "02 Jan 2026", topik: "AI & Machine Learning", penulis: "Dina Kurnia, S.Kom", gambar: "", cover: "", href: "#", dibaca: 1195, unduhan: 76 },
  { id: 18, judul: "Tantangan Etika Penggunaan Kecerdasan Buatan di Perguruan Tinggi", kategori: "Artikel", tanggal: "20 Des 2025", topik: "Pendidikan", penulis: "Farhan Hidayat, M.Hum", gambar: "", cover: "", href: "#", dibaca: 2874, unduhan: 201 },
  { id: 19, judul: "Deteksi Anomali Transaksi Keuangan dengan Isolation Forest", kategori: "Jurnal", tanggal: "08 Des 2025", topik: "AI & Machine Learning", penulis: "Salsa Nabila, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1348, unduhan: 91 },
  { id: 20, judul: "Perancangan Dashboard Monitoring Energi Gedung Kampus", kategori: "Prosiding", tanggal: "25 Nov 2025", topik: "Energi Terbarukan", penulis: "Taufik Ramadhan, S.T.", gambar: "", cover: "", href: "#", dibaca: 922, unduhan: 58 },
  { id: 21, judul: "Peran Metadata dalam Peningkatan Temu Kembali Publikasi Ilmiah", kategori: "Artikel", tanggal: "13 Nov 2025", topik: "Sistem Informasi", penulis: "Indah Permata, M.I.P", gambar: "", cover: "", href: "#", dibaca: 1477, unduhan: 95 },
  { id: 22, judul: "Pengembangan Chatbot Layanan Akademik Berbasis Natural Language Processing", kategori: "Jurnal", tanggal: "01 Nov 2025", topik: "AI & Machine Learning", penulis: "Dimas Setiawan, M.Kom", gambar: "", cover: "", href: "#", dibaca: 3012, unduhan: 224 },
  { id: 23, judul: "Penerapan RFID untuk Pelacakan Aset Laboratorium", kategori: "Prosiding", tanggal: "19 Okt 2025", topik: "Internet of Things", penulis: "Rani Oktavia, S.T.", gambar: "", cover: "", href: "#", dibaca: 688, unduhan: 33 },
  { id: 24, judul: "Analisis Bibliometrik Tren Penelitian Energi Terbarukan di Indonesia", kategori: "Artikel", tanggal: "07 Okt 2025", topik: "Energi Terbarukan", penulis: "Bagus Prakoso, M.Sc", gambar: "", cover: "", href: "#", dibaca: 2043, unduhan: 156 },
  { id: 25, judul: "Optimasi Penjadwalan Kuliah Menggunakan Constraint Satisfaction Problem", kategori: "Jurnal", tanggal: "24 Sep 2025", topik: "Sistem Informasi", penulis: "Eka Fitriani, M.Cs", gambar: "", cover: "", href: "#", dibaca: 1159, unduhan: 79 },
  { id: 26, judul: "Sistem Peringatan Dini Longsor dengan Sensor Kelembaban Tanah", kategori: "Prosiding", tanggal: "11 Sep 2025", topik: "Internet of Things", penulis: "Wahyu Adi, S.T.", gambar: "", cover: "", href: "#", dibaca: 873, unduhan: 52 },
  { id: 27, judul: "Penguatan Budaya Publikasi Ilmiah di Kalangan Mahasiswa Vokasi", kategori: "Artikel", tanggal: "30 Agu 2025", topik: "Pendidikan", penulis: "Citra Dewi, M.Pd", gambar: "", cover: "", href: "#", dibaca: 1665, unduhan: 112 },
].map((item, i) => ({ ...item, foto: fotoUntukIndex(i), fotoNama: namaFotoUntukIndex(i) }));
// PUBLIST-END

// PUBTOP-START
const PUB_TOPIK = ["AI & Machine Learning","Internet of Things","Sistem Informasi","Pertanian","Energi Terbarukan","Teknik Sipil","Ekonomi & Bisnis","Pendidikan"];
const pubAngka = (v) => Number(String(v ?? 0).replace(/[^0-9]/g, "")) || 0;
// PUBTOP-END

export default function PublikasiIlmiah() {
  const [pubQuery, setPubQuery] = useState("")
  const [pubPage, setPubPage] = useState(1)

  // PUBTOP-START
  const topRows = PUB_TOPIK.map((t) => { const items = PUB_ITEMS.filter((p) => p.topik === t); return { t, n: items.length, baca: items.reduce((s, p) => s + pubAngka(p.dibaca), 0) }; }).filter((r) => r.n > 0).sort((a, b) => b.baca - a.baca || b.n - a.n);
  const pilihTopik = (t) => { setPubQuery(t); setPubPage(1); const el = document.getElementById("daftar-publikasi"); if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); };
  // PUBTOP-END

  // PQ-START
  const pqTotal = PUB_ITEMS.reduce((s, p) => s + pubAngka(p.dibaca), 0);
  // PQ-END


  const handlePubSubmit = (event) => {
    event.preventDefault()
    // HUBUNGKAN KE DAFTAR NANTI
  }

  const handlePubQueryChange = (event) => {
    setPubQuery(event.target.value)
    setPubPage(1)
  }

  const q = pubQuery.trim().toLowerCase()
  const pubItemsTampil = PUB_ITEMS.filter((item) => {
    if (!q) return true
    const haystack = `${item.judul} ${item.penulis} ${item.kategori} ${item.topik || ""}`.toLowerCase()
    return haystack.includes(q)
  })
  const pubTotalPages = Math.max(1, Math.ceil(pubItemsTampil.length / PUB_PER_PAGE))
  const pubPageAman = Math.min(pubPage, pubTotalPages)
  const pubItemsPaginasi = pubItemsTampil.slice((pubPageAman - 1) * PUB_PER_PAGE, pubPageAman * PUB_PER_PAGE)

  const getPubPages = () => {
    if (pubTotalPages <= 7) return Array.from({ length: pubTotalPages }, (_, i) => i + 1)
    if (pubPageAman <= 4) return [1, 2, 3, 4, 5, "...", pubTotalPages]
    if (pubPageAman >= pubTotalPages - 3) return [1, "...", pubTotalPages - 4, pubTotalPages - 3, pubTotalPages - 2, pubTotalPages - 1, pubTotalPages]
    return [1, "...", pubPageAman - 1, pubPageAman, pubPageAman + 1, "...", pubTotalPages]
  }

  const handlePubPageChange = (page) => {
    setPubPage(page)
    const daftar = document.getElementById("daftar-publikasi")
    if (daftar) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      daftar.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }
  }

  return (
    <div className="karya-page light-page karya-page--publikasi">
      {/* BGFIX */}
      {/* ROUTEKARYA */}
      {/* ROUTEKARYA */}
      <MainLayout>
        <section id="karya" className="before:hidden! before:bg-none! bg-none! relative min-h-screen overflow-hidden">
          {/* PUBHEADER */}
          {/* PUBBG-START */}
<div className="pb" style={{ "--pb-img": "url(" + PUB_HERO_BG + ")" }}>
  <div className="pb-in">
    <div className="pb-copy">
      <h1 className="pb-title">Publikasi Ilmiah</h1>
      <p className="pb-desc">Tempat dosen dan mahasiswa menemukan, membaca, dan membagikan karya ilmiah dari seluruh kampus.</p>
      <div className="pb-actions">
          <a className="pb-btn pb-btn-solid" href={PUB_JELAJAH_HREF}>Lihat Daftar Publikasi</a>
          <a className="pb-btn pb-btn-line" href={PUB_UNGGAH_HREF}>Untuk Penulis</a>
        </div>
    </div>
    <div className="pub-header-partners-label-wrap pb-strip">
      <p className="pub-header-partners-label">DIPERCAYA OLEH MITRA KAMI</p>
      <div className="pub-header-partners-card">
        {PUB_MITRA.map((mitra) => (
          <div className="pub-header-partner" key={mitra.nama}>
            <img
              className="pub-header-partner-logo"
              src={mitra.src}
              alt={mitra.nama}
              draggable="false"
            />
          </div>
        ))}
      </div>
    </div>
  </div>
</div>
{/* PUBBG-END */}

          <div className="pub-header-search">
            <form className="pub-header-search-form" onSubmit={handlePubSubmit}>
              <label className="pub-header-search-field">
                <Search className="pub-header-search-icon" size={20} aria-hidden="true" />
                <input
                  className="pub-header-search-input"
                  type="search"
                  value={pubQuery}
                  onChange={handlePubQueryChange}
                  placeholder="Cari judul, penulis, atau kata kunci"
                  aria-label="Cari judul, penulis, atau kata kunci"
                />
              </label>
              <button className="pub-header-search-btn" type="submit">
                Cari Publikasi
              </button>
            </form>
          </div>

          {/* PUBLIST */}
          {/* PUBSTYLE */}
          <div id="daftar-publikasi" className="pub-list">
            <div className="pub-list-inner">
          {/* PUBTOP-LAYOUT-START */}
          <div className="pt-layout">
            <div className="pt-main">

              {pubItemsTampil.length > 0 ? (
                <>
                  <div className="pub-list-rows">
                    {pubItemsPaginasi.map((item) => (
                      <a key={item.id} href={item.href} className="pub-list-row">
                        <span className="pub-list-cover">
                          <img className="pub-list-cover-img" src={item.foto} alt="" loading="lazy" />
                        </span>
                        <span className="pub-list-info">
                          <span className="pub-list-title">{item.judul}</span>
                          <span className="pub-list-tags">
                            <span className="pub-list-tag">{item.kategori}</span>
                            <span className="pub-list-date">
                              <svg className="pub-list-date-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                              </svg>
                              <span>{item.tanggal}</span>
                            </span>
                          </span>
                          <span className="pub-list-author">{item.penulis}</span>
                          <span className="pub-list-stats">
                            <span className="pub-list-stat"><b>{item.dibaca.toLocaleString("id-ID")}</b> <span className="pub-list-stat-label">dibaca</span></span>
                            <span className="pub-list-stat"><b>{item.unduhan.toLocaleString("id-ID")}</b> <span className="pub-list-stat-label">unduhan</span></span>
                          </span>
                        </span>
                        <span className="pub-list-arrow" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
                        </span>
                        <span className="pub-list-edge" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                        </span>
                      </a>
                    ))}
                  </div>
                  
                </>
              ) : (
                <p className="pub-list-empty">Publikasi tidak ditemukan.</p>
              )}
            </div>
            {topRows.length ? (
              <aside className="pt-side" data-pq="3" aria-labelledby="pt-title">
                <h2 id="pt-title" className="pt-title">Topik terpopuler</h2>
                <p className="pt-note">Porsi dari total {pqTotal.toLocaleString("id-ID")} kali dibaca</p>
                <table className="pt-table">
                  <thead>
                    <tr>
                      <th scope="col">Topik</th>
                      <th scope="col" className="pt-num">Publikasi</th>
                      <th scope="col" className="pt-num">Dibaca</th>
                      <th scope="col" className="pt-go"><span className="pt-sr">Buka</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {topRows.map((r, i) => (
                      <tr key={r.t} style={{ "--r": pqTotal > 0 ? r.baca / pqTotal : 0 }}>
                        <td><button type="button" className="pt-link" onClick={() => pilihTopik(r.t)}><span className="pt-rank">{i + 1}.</span>{r.t}</button><span className="pt-bar" aria-hidden="true"></span></td>
                        <td className="pt-num">{r.n}</td>
                        <td className="pt-num">{r.baca.toLocaleString("id-ID")}<span className="pt-pct"> · {(pqTotal>0?((r.baca/pqTotal)*100).toLocaleString("id-ID",{minimumFractionDigits:1,maximumFractionDigits:1}):"0,0")}%</span></td>
                        <td className="pt-go"><button type="button" className="pt-arrow" tabIndex={-1} aria-hidden="true" onClick={() => pilihTopik(r.t)}>→</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <a className="pp-cta" href={PUB_UNGGAH_HREF} aria-label="Untuk Penulis: kirim publikasi atau baca panduan">
                  <img className="pp-cta-bg" src={PUB_AJAKAN_BG} alt="" loading="lazy" />
                  <span className="pp-cta-overlay" aria-hidden="true"></span>
                  <span className="pp-cta-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                  <span className="pp-cta-body">
                    <span className="pp-cta-pill">Untuk Penulis</span>
                    <span className="pp-cta-title">Punya publikasi yang belum tampil?</span>
                    <span className="pp-cta-desc">Kirim ke admin prodi, atau baca panduan penulis.</span>
                  </span>
                </a>
              </aside>
            ) : null}
          </div>

          {pubTotalPages > 1 && (
            <nav className="pub-list-pagination" aria-label="Navigasi halaman publikasi">
              <button
                type="button"
                className="pub-list-pagination-btn"
                onClick={() => handlePubPageChange(pubPageAman - 1)}
                disabled={pubPageAman === 1}
                aria-label="Halaman sebelumnya"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              {getPubPages().map((page, i) =>
                page === "..." ? (
                  <span key={`dots-${i}`} className="pub-list-pagination-dots" aria-hidden="true">…</span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    className={`pub-list-pagination-btn${page === pubPageAman ? " is-active" : ""}`}
                    onClick={() => handlePubPageChange(page)}
                    aria-current={page === pubPageAman ? "page" : undefined}
                  >
                    {page}
                  </button>
                )
              )}
              <button
                type="button"
                className="pub-list-pagination-btn"
                onClick={() => handlePubPageChange(pubPageAman + 1)}
                disabled={pubPageAman === pubTotalPages}
                aria-label="Halaman berikutnya"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </nav>
          )}
        </div>
      </div>
      <div className="pub-faq-wrap">
        <FaqSection />
      </div>
    </section>
      </MainLayout>
    </div>
  )
}
// PUBHEADER-END
// PUBLIKOSONG-END
// ROUTEKARYA-END
