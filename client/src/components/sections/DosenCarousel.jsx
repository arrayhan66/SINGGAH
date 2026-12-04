/* NOENTER2-START */
import { useCallback, useEffect, useRef, useState } from "react";
/* NOENTER2-END */
import { DOSEN } from "./dosenData";
import "./DosenCarousel.css";
// SLIDEUP-START
import { useSlideUp } from "../../hooks/useSlideUp";
// SLIDEUP-END
/* DSREVEAL-START */
/* NOFLASH-START */
/* NOENTER2-START */
/* NOENTER2-END */
/* NOFLASH-END */

function jadwalIdle(fn) {
  if (typeof window === "undefined") return () => {};
  let selesai = false;
  let idleId = 0;
  let timerId = 0;
  const jalankan = () => {
    if (selesai) return;
    selesai = true;
    if (idleId && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
    clearTimeout(timerId);
    fn();
  };
  if (typeof window.requestIdleCallback === "function") {
    idleId = window.requestIdleCallback(jalankan, { timeout: 200 });
  }
  timerId = setTimeout(jalankan, 250);
  return () => {
    selesai = true;
    if (idleId && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
    clearTimeout(timerId);
  };
}

/* NOENTER2-START */
function FotoDosen({ dosen, indeks }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="dc-placeholder"
        style={{ backgroundColor: dosen.warna }}
      />
      <img
        className="dc-img"
        src={dosen.foto}
        alt=""
        draggable={false}
        loading="eager"
        fetchPriority={indeks < 2 ? "high" : "low"}
        decoding="async"
        width={dosen.fotoW}
        height={dosen.fotoH}
      />
    </>
  );
}
/* NOENTER2-END */
export default function DosenCarousel() {
  /* NOENTER2-START */
  /* NOENTER2-END */
  // SLIDEUP-START
  const slideUpRef = useSlideUp();
  // SLIDEUP-END
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const links = DOSEN.slice(0, 2).filter((d) => d.foto).map((d) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = d.foto;
      link.fetchPriority = "high";
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    let dibatalkan = false;
    const images = [];
    const daftar = DOSEN.map((d, i) => ({ d, i })).filter(({ d }) => d.foto);
    let batalBerikut = () => {};
    const pasang = (mulai) => {
      if (dibatalkan) return;
      for (const { d } of daftar.slice(mulai, mulai + 3)) {
        const img = new Image();
        img.decoding = "async";
        img.fetchPriority = "high";
        img.src = d.foto;
        images.push(img);
        try {
          if (typeof img.decode === "function") img.decode().catch(() => {});
        } catch (error) {
          void error;
        }
      }
      const berikut = mulai + 2;
      if (berikut < daftar.length) batalBerikut = jadwalIdle(() => pasang(berikut));
    };
    const batalPertama = jadwalIdle(() => pasang(0));
    return () => {
      dibatalkan = true;
      batalPertama();
      batalBerikut();
      images.length = 0;
    };
  }, []);
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ prev: true, next: false });
  const inisial = (nama) => {
    const kata = nama.replace(/^(Dr\.|Prof\.)\s*/, "").trim().split(/\s+/);
    return (kata[0][0] + (kata[1]?.[0] || "")).toUpperCase();
  };
  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      prev: el.scrollLeft <= 1,
      next: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(updateEdges);
    });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    const first = el.firstElementChild;
    if (first) observer.observe(first);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      observer.disconnect();
    };
  }, [updateEdges]);
  const geser = (arah) => {
    const el = trackRef.current;
    if (!el) return;
    const kartu = el.querySelector("li");
    const gap = kartu ? parseFloat(getComputedStyle(el).columnGap) || 0 : 24;
    const step = kartu ? kartu.getBoundingClientRect().width + gap : 304;
    el.scrollBy({ left: arah * step, behavior: "smooth" });
  };
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current.isDown = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.scrollLeft = el.scrollLeft;
    dragRef.current.moved = false;
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    el.classList.add("is-dragging");
  };
  const onPointerMove = (e) => {
    const el = trackRef.current;
    const d = dragRef.current;
    if (!d.isDown || !el) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5) d.moved = true;
    el.scrollLeft = d.scrollLeft - dx;
  };
  const endDrag = (e) => {
    const el = trackRef.current;
    const d = dragRef.current;
    if (!d.isDown) return;
    d.isDown = false;
    if (el) {
      try { el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
      el.classList.remove("is-dragging");
    }
  };
  const onClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); geser(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); geser(-1); }
  };
  /* NOENTER2-START */
  return (
    <section className="dc" aria-labelledby="dc-title">
      {/* SLIDEUP */}
      <div ref={slideUpRef}>
      <div className="px-3 min-[350px]:px-5 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <div className="dc-wrap">
        {/* NOENTER2-START */}
        <header className="dc-header">
          <div className="dc-heading">
            <span className="dc-tag">Dosen &amp; Peneliti</span>
            <h2 id="dc-title" className="dc-title">Kenali dosen<br />dan <span className="dc-accent">peneliti</span></h2>
          </div>
          <p className="dsn-head-desc">Setiap bidang punya orang-orang di baliknya, geser dan kenali satu per satu.</p>
          <div className="dc-arrows">
            <button type="button" aria-label="Sebelumnya" onClick={() => geser(-1)} disabled={edges.prev}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg></button>
            <button type="button" aria-label="Berikutnya" onClick={() => geser(1)} disabled={edges.next}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg></button>
          </div>
        </header>
        {/* NOENTER2-END */}
        <ul className="dc-track" ref={trackRef} onScroll={updateEdges} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onPointerLeave={endDrag} onClickCapture={onClickCapture} onKeyDown={onKeyDown} tabIndex={0} aria-label="Daftar dosen">
          {DOSEN.map((d, i) => (
            <li
              key={d.id}
              className="dc-card"
              style={d.foto ? { "--dc-placeholder": d.warna } : undefined}
            >
              {/* NOENTER2-START */}
              {d.foto ? <FotoDosen dosen={d} indeks={i} /> : <span className="dc-initials" aria-hidden="true">{inisial(d.nama)}</span>}
              <p className="dc-group">{d.kelompok}</p>
              <div className="dc-body">
                <p className="dc-num">{d.angka}</p>
                <p className="dc-cap">{d.keteranganAngka}</p>
                <p className="dc-quote">“{d.fokus}”</p>
                <div className="dc-foot">
                  <div>
                    <p className="dc-name">{d.nama}</p>
                    <p className="dc-role">{d.jabatan}</p>
                  </div>
                  <a className="dc-go" href={d.profilUrl} aria-label={`Profil ${d.nama}`}>
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </div>
              </div>
              {/* NOENTER2-END */}
            </li>
          ))}
        </ul></div></div></div>
    </section>
    );
  /* NOENTER2-END */
}
/* DSREVEAL-END */
