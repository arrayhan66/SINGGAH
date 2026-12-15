import { useEffect, useRef, useState } from "react";
import BG_HERO from "../../../assets/images/bg-cover/header-produk-unggulan.jpg";
import api from "../../../services/api";
import "./KategoriSorotan.css";

const ITEMS = ["Singgah", "Gedung Virtual", "Kolaborasi", "Karya Nyata", "Dampak Nyata"];

function TickerLine() {
  return (
    <span className="kb-ticker-line">
      {ITEMS.map((t, i) => (
        <span key={i} className="kb-ticker-item">
          <span className="kb-ticker-word">{t}</span>
          <span className="kb-ticker-dot">•</span>
        </span>
      ))}
    </span>
  );
}

export default function KategoriSorotan({ cari = "", onCariChange }) {
  const heroRef = useRef(null);
  const tickerRef = useRef(null);
  const trackRef = useRef(null);
  const [kategori, setKategori] = useState([]);

  useEffect(() => {
    let cancelled = false;
    api.get("/categories")
      .then((res) => {
        if (cancelled) return;
        const items = res?.data?.data?.items || res?.data?.data || [];
        setKategori(Array.isArray(items) ? items.filter((c) => c && c.slug && c.name) : []);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const wrap = tickerRef.current;
    const track = trackRef.current;
    if (!hero || !wrap || !track) return undefined;

    const syncLayout = () => {
      const parent = hero.parentElement;
      if (!parent) return;
      const vw = document.documentElement.clientWidth;
      const left = parent.getBoundingClientRect().left + window.scrollX;
      const ml = -left + "px";
      const w = vw + "px";
      hero.style.width = w;
      hero.style.marginLeft = ml;
      wrap.style.width = w;
      wrap.style.marginLeft = ml;
      const img = hero.querySelector(".kh-bg");
      if (img) img.style.width = "100%";
    };
    syncLayout();
    window.addEventListener("resize", syncLayout);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("resize", syncLayout);
    }

    let x = 0;
    let last = 0;
    let raf = 0;
    const speed = 40;
    const step = (t) => {
      if (!last) last = t;
      const dt = (t - last) / 1000;
      last = t;
      x -= speed * dt;
      const half = track.scrollWidth / 2;
      if (half > 0 && x <= -half) x += half;
      track.style.transform = "translateX(" + x + "px)";
      raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncLayout);
    };
  }, []);

  const onKategoriChange = (e) => {
    const slug = e.target.value;
    if (slug) window.location.href = "/karya/produk-unggulan/" + encodeURIComponent(slug);
  };

  return (
    <>
      <section className="kh" aria-label="Sorotan" ref={heroRef}>
        <img className="kh-bg" src={BG_HERO} alt="" />
        <div className="kh-shell">
          <div className="kh-inner">
            <div className="kh-main">
              <h2 className="kh-title">Wujudkan ide jadi <em>karya yang nyata.</em></h2>
              <p className="kh-note">Di Singgah, karya tidak berhenti di ruang kelas. Temukan produk unggulan dan inovasi dari Politeknik Negeri Banjarmasin.</p>
              <a className="kh-go" href="/hall">
                <span>Mulai Eksplorasi</span>
                <span className="kh-go-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </a>
            </div>
            <div className="kh-search">
              <input
                className="kh-search-input"
                type="text"
                value={cari}
                onChange={(e) => onCariChange && onCariChange(e.target.value)}
                placeholder="Cari kategori..."
                aria-label="Cari kategori"
              />
              <div className="kh-search-select-wrap">
                <select className="kh-search-select" defaultValue="" onChange={onKategoriChange} aria-label="Kategori">
                  <option value="">Kategori</option>
                  {kategori.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <button type="button" className="kh-search-btn" aria-label="Cari">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"></circle>
                  <line x1="20" y1="20" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="kb-ticker" aria-hidden="true" ref={tickerRef}>
        <div className="kb-ticker-track" ref={trackRef}>
          <TickerLine />
          <TickerLine />
          <TickerLine />
          <TickerLine />
        </div>
      </div>
    </>
  );
}
