// ROUTEKARYA-START
// PUBLIKOSONG-START
// PUBHEADER-START
import { useState } from "react"
import { Search } from "lucide-react"
import MainLayout from "../../layouts/MainLayout"
import "../../styles/karya-light.css"
import "./PublikasiIlmiah.css"

const PUB_UNGGAH_HREF = "#"; // ISI NANTI
const PUB_JELAJAH_HREF = "#daftar-publikasi"; // anchor ke daftar

// PUBHDR-START
const PUBHDR_NAMA = ["Kartu Sorotan","Rantai Angka","Editorial Terbelah","Panel Navy","Tumpukan Sampul","Indeks Isi","Kisi Blueprint","Band Biru","Kartu Tunggal","Tipografi Murni"];
// PUBHDR-END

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
  { id: 1, judul: "Penerapan Machine Learning untuk Deteksi Dini Penyakit pada Daun Padi", kategori: "Jurnal", tanggal: "24 Okt 2026", penulis: "Rina Safitri, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1240, unduhan: 86 },
  { id: 2, judul: "Sistem Monitoring Kualitas Air Tambak Berbasis Internet of Things", kategori: "Prosiding", tanggal: "12 Sep 2026", penulis: "Ahmad Fauzi, S.T.", gambar: "", cover: "", href: "#", dibaca: 980, unduhan: 54 },
  { id: 3, judul: "Analisis Keamanan Jaringan pada Infrastruktur Kampus Cerdas", kategori: "Artikel", tanggal: "05 Agu 2026", penulis: "Dewi Lestari, M.T.", gambar: "", cover: "", href: "#", dibaca: 2110, unduhan: 143 },
  { id: 4, judul: "Rancang Bangun Aplikasi Arsip Digital untuk Layanan Administrasi", kategori: "Jurnal", tanggal: "18 Jul 2026", penulis: "Budi Hartono, S.Kom", gambar: "", cover: "", href: "#", dibaca: 765, unduhan: 41 },
  { id: 5, judul: "Optimalisasi Rute Distribusi Logistik Menggunakan Algoritma Genetika", kategori: "Prosiding", tanggal: "30 Jun 2026", penulis: "Siti Nurhaliza, M.Cs", gambar: "", cover: "", href: "#", dibaca: 1532, unduhan: 97 },
  { id: 6, judul: "Kajian Pengalaman Pengguna pada Platform Pembelajaran Hybrid", kategori: "Artikel", tanggal: "14 Mei 2026", penulis: "Muhammad Rizky, M.M.", gambar: "", cover: "", href: "#", dibaca: 1890, unduhan: 120 },
  { id: 7, judul: "Pemanfaatan Citra Satelit untuk Pemetaan Area Rawan Banjir", kategori: "Jurnal", tanggal: "02 Mei 2026", penulis: "Nadia Putri, M.Si", gambar: "", cover: "", href: "#", dibaca: 642, unduhan: 38 },
  { id: 8, judul: "Implementasi Blockchain pada Sistem Verifikasi Ijazah Digital", kategori: "Prosiding", tanggal: "21 Apr 2026", penulis: "Fajar Pratama, S.Kom", gambar: "", cover: "", href: "#", dibaca: 2305, unduhan: 167 },
  { id: 9, judul: "Strategi Pengelolaan Data Penelitian dengan Repositori Terbuka", kategori: "Artikel", tanggal: "09 Apr 2026", penulis: "Laila Rahma, M.I.Kom", gambar: "", cover: "", href: "#", dibaca: 1104, unduhan: 72 },
  { id: 10, judul: "Model Prediksi Curah Hujan Menggunakan Long Short-Term Memory", kategori: "Jurnal", tanggal: "28 Mar 2026", penulis: "Yusuf Maulana, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1756, unduhan: 109 },
  { id: 11, judul: "Desain Sistem Informasi Pelacakan Limbah Medis Rumah Sakit", kategori: "Prosiding", tanggal: "15 Mar 2026", penulis: "Anisa Wulandari, S.T.", gambar: "", cover: "", href: "#", dibaca: 834, unduhan: 49 },
  { id: 12, judul: "Evaluasi Aksesibilitas Website Layanan Publik Daerah", kategori: "Artikel", tanggal: "03 Mar 2026", penulis: "Hendra Saputra, M.T.I", gambar: "", cover: "", href: "#", dibaca: 1420, unduhan: 88 },
  { id: 13, judul: "Klasifikasi Sentimen Ulasan Mahasiswa pada Aplikasi E-Learning", kategori: "Jurnal", tanggal: "20 Feb 2026", penulis: "Putri Amelia, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1988, unduhan: 131 },
  { id: 14, judul: "Prototipe Alat Pendeteksi Kebocoran Gas Berbasis Mikrokontroler", kategori: "Prosiding", tanggal: "08 Feb 2026", penulis: "Rizal Akbar, S.T.", gambar: "", cover: "", href: "#", dibaca: 701, unduhan: 35 },
  { id: 15, judul: "Dampak Literasi Digital terhadap Produktivitas UMKM Lokal", kategori: "Artikel", tanggal: "27 Jan 2026", penulis: "Maya Sari, M.M.", gambar: "", cover: "", href: "#", dibaca: 2560, unduhan: 184 },
  { id: 16, judul: "Segmentasi Citra Medis Menggunakan Arsitektur U-Net", kategori: "Jurnal", tanggal: "14 Jan 2026", penulis: "Arif Nugroho, M.Cs", gambar: "", cover: "", href: "#", dibaca: 1633, unduhan: 102 },
  { id: 17, judul: "Sistem Rekomendasi Buku Perpustakaan dengan Collaborative Filtering", kategori: "Prosiding", tanggal: "02 Jan 2026", penulis: "Dina Kurnia, S.Kom", gambar: "", cover: "", href: "#", dibaca: 1195, unduhan: 76 },
  { id: 18, judul: "Tantangan Etika Penggunaan Kecerdasan Buatan di Perguruan Tinggi", kategori: "Artikel", tanggal: "20 Des 2025", penulis: "Farhan Hidayat, M.Hum", gambar: "", cover: "", href: "#", dibaca: 2874, unduhan: 201 },
  { id: 19, judul: "Deteksi Anomali Transaksi Keuangan dengan Isolation Forest", kategori: "Jurnal", tanggal: "08 Des 2025", penulis: "Salsa Nabila, M.Kom", gambar: "", cover: "", href: "#", dibaca: 1348, unduhan: 91 },
  { id: 20, judul: "Perancangan Dashboard Monitoring Energi Gedung Kampus", kategori: "Prosiding", tanggal: "25 Nov 2025", penulis: "Taufik Ramadhan, S.T.", gambar: "", cover: "", href: "#", dibaca: 922, unduhan: 58 },
  { id: 21, judul: "Peran Metadata dalam Peningkatan Temu Kembali Publikasi Ilmiah", kategori: "Artikel", tanggal: "13 Nov 2025", penulis: "Indah Permata, M.I.P", gambar: "", cover: "", href: "#", dibaca: 1477, unduhan: 95 },
  { id: 22, judul: "Pengembangan Chatbot Layanan Akademik Berbasis Natural Language Processing", kategori: "Jurnal", tanggal: "01 Nov 2025", penulis: "Dimas Setiawan, M.Kom", gambar: "", cover: "", href: "#", dibaca: 3012, unduhan: 224 },
  { id: 23, judul: "Penerapan RFID untuk Pelacakan Aset Laboratorium", kategori: "Prosiding", tanggal: "19 Okt 2025", penulis: "Rani Oktavia, S.T.", gambar: "", cover: "", href: "#", dibaca: 688, unduhan: 33 },
  { id: 24, judul: "Analisis Bibliometrik Tren Penelitian Energi Terbarukan di Indonesia", kategori: "Artikel", tanggal: "07 Okt 2025", penulis: "Bagus Prakoso, M.Sc", gambar: "", cover: "", href: "#", dibaca: 2043, unduhan: 156 },
  { id: 25, judul: "Optimasi Penjadwalan Kuliah Menggunakan Constraint Satisfaction Problem", kategori: "Jurnal", tanggal: "24 Sep 2025", penulis: "Eka Fitriani, M.Cs", gambar: "", cover: "", href: "#", dibaca: 1159, unduhan: 79 },
  { id: 26, judul: "Sistem Peringatan Dini Longsor dengan Sensor Kelembaban Tanah", kategori: "Prosiding", tanggal: "11 Sep 2025", penulis: "Wahyu Adi, S.T.", gambar: "", cover: "", href: "#", dibaca: 873, unduhan: 52 },
  { id: 27, judul: "Penguatan Budaya Publikasi Ilmiah di Kalangan Mahasiswa Vokasi", kategori: "Artikel", tanggal: "30 Agu 2025", penulis: "Citra Dewi, M.Pd", gambar: "", cover: "", href: "#", dibaca: 1665, unduhan: 112 },
];
// PUBLIST-END

export default function PublikasiIlmiah() {
  const [pubQuery, setPubQuery] = useState("")
  const [pubPage, setPubPage] = useState(1)

  // PUBHDR-START
  const [hdrStyle, setHdrStyle] = useState("1"); // PUBHDR-TEMP dropdown sementara
  const hdrTotal = PUB_ITEMS.length;
  const hdrCount = (k) => PUB_ITEMS.filter((p) => p.kategori === k).length;
  const hdrTop = PUB_ITEMS[0] || {}; // PUBHDR
  // PUBHDR-END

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
    const haystack = `${item.judul} ${item.penulis} ${item.kategori}`.toLowerCase()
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
          {/* PUBHDR-START */}
          <div className="pubh" data-pubh={hdrStyle}>
            {/* PUBHDR-TEMP */}
            <div className="pubh-pick" role="group" aria-label="Pilih gaya header (sementara)">
              <span className="pubh-pick-lbl">Gaya header</span>
              <div className="pubh-pick-row">
                {PUBHDR_NAMA.map((n, i) => (
                  <button key={n} type="button" className={"pubh-pick-b" + (hdrStyle === String(i + 1) ? " is-on" : "")} aria-pressed={hdrStyle === String(i + 1)} title={n} onClick={() => setHdrStyle(String(i + 1))}>{i + 1}</button>
                ))}
              </div>
              <span className="pubh-pick-name">{PUBHDR_NAMA[Number(hdrStyle) - 1]}</span>
            </div>
            <div className="ph" data-ph={hdrStyle}>
              <div className="ph-head">
                <p className="ph-kicker">Politeknik Negeri Banjarmasin</p>
                <h1 className="ph-title">Publikasi <em>Ilmiah</em></h1>
                <p className="ph-desc">Tempat dosen dan mahasiswa menemukan, membaca, dan membagikan karya ilmiah dari seluruh kampus.</p>
                <div className="ph-actions">
                  <a className="ph-btn ph-btn-main" href={PUB_UNGGAH_HREF}>Unggah Publikasi</a>
                  <a className="ph-btn ph-btn-alt" href={PUB_JELAJAH_HREF}>Jelajahi Publikasi</a>
                </div>
              </div>
              <aside className="ph-side">
                <div className="ph-new">
                  <p className="ph-side-lbl">Terbitan terbaru</p>
                  <a className="ph-latest" href={hdrTop.href || "#daftar-publikasi"}>
                    <span className="ph-latest-cover" aria-hidden="true">{(hdrTop.kategori || "P").charAt(0)}</span>
                    <span className="ph-latest-body">
                      <span className="ph-latest-meta">{hdrTop.kategori} · {hdrTop.tanggal}</span>
                      <span className="ph-latest-title">{hdrTop.judul}</span>
                      <span className="ph-latest-by">{hdrTop.penulis}</span>
                    </span>
                  </a>
                </div>
                <p className="ph-count">
                  <span className="ph-c"><b>{hdrTotal}</b><i>terbitan</i></span>
                  <span className="ph-c"><b>{hdrCount("Jurnal")}</b><i>jurnal</i></span>
                  <span className="ph-c"><b>{hdrCount("Prosiding")}</b><i>prosiding</i></span>
                  <span className="ph-c"><b>{hdrCount("Artikel")}</b><i>artikel</i></span>
                </p>
              </aside>
              <div className="ph-spines" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            </div>
          </div>
          {/* PUBHDR-END */}
            <div className="pub-header-partners-label-wrap">
              <p className="pub-header-partners-label">DIPERCAYA OLEH MITRA KAMI</p>
            </div>

          <div className="pub-header-partners">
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
              {pubItemsTampil.length > 0 ? (
                <>
                  <div className="pub-list-rows">
                    {pubItemsPaginasi.map((item) => (
                      <a key={item.id} href={item.href} className="pub-list-row">
                        <span className="pub-list-cover">
                          {item.cover ? (
                            <img className="pub-list-cover-img" src={item.cover} alt={item.judul} loading="lazy" />
                          ) : (
                            <span className="pub-list-cover-fallback" aria-hidden="true">
                              <span className="pub-list-cover-spine" />
                              <span className="pub-list-cover-initial">{item.kategori.charAt(0)}</span>
                            </span>
                          )}
                        </span>
                        <span className="pub-list-info">
                          <span className="pub-list-title">{item.judul}</span>
                          <span className="pub-list-tags">
                            <span className="pub-list-tag">{item.kategori}</span>
                            <span className="pub-list-date">{item.tanggal}</span>
                          </span>
                          <span className="pub-list-author">{item.penulis}</span>
                          <span className="pub-list-stats"><b>{item.dibaca.toLocaleString("id-ID")}</b> dibaca&nbsp;&nbsp;<b>{item.unduhan.toLocaleString("id-ID")}</b> unduhan</span>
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
                </>
              ) : (
                <p className="pub-list-empty">Publikasi tidak ditemukan.</p>
              )}
            </div>
          </div>
        </section>
      </MainLayout>
    </div>
  )
}
// PUBHEADER-END
// PUBLIKOSONG-END
// ROUTEKARYA-END
