import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Sprout, BookMarked, Glasses, Building2, Medal, Microscope, HandHeart, Search, ChevronDown, Check } from "lucide-react"
import foto1 from "../../../assets/images/hero/poliban.jpg"
import foto2 from "../../../assets/images/hero/poliban1.jpeg"
import foto3 from "../../../assets/images/hero/poliban2.jpeg"

// angka kedua makin besar = bagian bawah foto makin terlihat
const SLIDES = [
  { src: foto1, width: 2560, height: 1280, position: "50% 55%", alt: "Gedung utama Politeknik Negeri Banjarmasin" },
  { src: foto2, width: 1421, height: 710, position: "50% 85%", alt: "Gerbang dan atap khas Politeknik Negeri Banjarmasin" },
  { src: foto3, width: 10240, height: 5120, position: "50% 60%", alt: "Kampus Poliban" },
]

const TAHUN_OPTIONS = (() => {
  const now = new Date().getFullYear()
  return Array.from({ length: 6 }, (_, i) => String(now - i))
})()

const YEAR_ITEMS = [
  { value: "", label: "Semua" },
  ...TAHUN_OPTIONS.map((t) => ({ value: t, label: t })),
]
const INTERVAL_MS = 3000

const GLASS = {
  background: "rgba(0,0,0,0.38)",
  border: "1px solid rgba(255,255,255,0.28)",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  color: "#fff",
}

const WHITE = { color: "#fff" }

const HERO_LABEL = {
  display: "block",
  marginBottom: 2,
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "#64748b",
}

function ShortcutLink({ to, label, icon: Icon }) {
  const [hover, setHover] = useState(false)

  return (
    <Link
      to={to}
      aria-label={label}
      title={label}
      className="hero-shortcut inline-flex items-center justify-center rounded-full"
      style={{
        ...WHITE,
        width: 32,
        height: 32,
        textDecoration: "none",
        background: hover ? "rgba(255,255,255,0.22)" : "transparent",
        transition: "background-color 150ms ease",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Icon size={20} strokeWidth={1.25} aria-hidden="true" />
    </Link>
  )
}

function TagLink({ to, icon: Icon, children }) {
  return (
    <Link
      to={to}
      className="hero-tag inline-flex items-center rounded-full"
      style={{
        ...GLASS,
        background: "rgba(0,0,0,0.55)",
        borderColor: "rgba(255,255,255,0.6)",
        height: 36,
        padding: "0 16px",
        gap: 8,
        fontSize: 13,
        fontWeight: 500,
        textDecoration: "none",
        whiteSpace: "nowrap",
      }}
    >
      <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
      {children}
    </Link>
  )
}

export default function HeroPhoto() {
  const navigate = useNavigate()
  const uid = useId()
  const [current, setCurrent] = useState(0)
  const [progress, setProgress] = useState(0)
  const [year, setYear] = useState("")
  const [yearOpen, setYearOpen] = useState(false)
  const [yearMounted, setYearMounted] = useState(false)
  const [activeYearIndex, setActiveYearIndex] = useState(0)
  const [isLg, setIsLg] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  )
  const [isMd, setIsMd] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  )
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== "undefined" && document.hidden
  )
  const [inView, setInView] = useState(true)
  const [heroEntered, setHeroEntered] = useState(false)
  const [heroReady, setHeroReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [barH, setBarH] = useState(72)
  const barRef = useRef(null)
  const cardRef = useRef(null)
  const firstSlideRef = useRef(null)
  const yearRef = useRef(null)
  const dotRefs = useRef([])
  const elapsedRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const onChange = (e) => setIsLg(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = (e) => setIsMd(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden)
    document.addEventListener("visibilitychange", onVis)
    return () => document.removeEventListener("visibilitychange", onVis)
  }, [])

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (firstSlideRef.current?.complete) setHeroReady(true)
  }, [])

  useEffect(() => {
    if (!yearOpen) return
    const onDown = (e) => {
      if (yearRef.current && !yearRef.current.contains(e.target)) setYearOpen(false)
    }
    const onKey = (e) => {
      if (e.key === "Escape") setYearOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [yearOpen])

  useEffect(() => {
    if (yearOpen || reducedMotion) {
      let cancelled = false
      queueMicrotask(() => {
        if (!cancelled) setYearMounted(yearOpen)
      })
      return () => {
        cancelled = true
      }
    }
    if (!yearMounted) return
    const id = setTimeout(() => setYearMounted(false), 200)
    return () => clearTimeout(id)
  }, [yearOpen, reducedMotion, yearMounted])

  useLayoutEffect(() => {
    const el = barRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setBarH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (inView) setHeroEntered(true)
  }, [inView])

  const paused = tabHidden || !inView

  useEffect(() => {
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      const delta = now - last
      last = now
      if (paused) return
      elapsedRef.current += delta
      if (elapsedRef.current >= INTERVAL_MS) {
        elapsedRef.current = 0
        setCurrent((c) => {
          const next = (c + 1) % SLIDES.length
          return next
        })
      }
      setProgress(elapsedRef.current / INTERVAL_MS)
    }, 50)
    return () => clearInterval(id)
  }, [paused])

  const goTo = (i) => {
    elapsedRef.current = 0
    setProgress(0)
    setCurrent(i)
    dotRefs.current[i]?.focus()
  }

  const onDotsKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goTo((current + 1) % SLIDES.length)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goTo((current - 1 + SLIDES.length) % SLIDES.length)
    }
  }

  const selectYear = (value) => {
    setYear(value)
    setYearOpen(false)
  }

  const onYearKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      if (!yearOpen) {
        setYearOpen(true)
        setActiveYearIndex(Math.max(0, YEAR_ITEMS.findIndex((o) => o.value === year)))
        return
      }
      const step = e.key === "ArrowDown" ? 1 : -1
      setActiveYearIndex((i) => (i + step + YEAR_ITEMS.length) % YEAR_ITEMS.length)
      return
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      if (!yearOpen) {
        setYearOpen(true)
        setActiveYearIndex(Math.max(0, YEAR_ITEMS.findIndex((o) => o.value === year)))
        return
      }
      selectYear(YEAR_ITEMS[activeYearIndex].value)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const params = new URLSearchParams()
    const q = String(fd.get("q") || "").trim()
    const jurusan = String(fd.get("jurusan") || "")
    const tahun = String(fd.get("tahun") || "")
    if (q) params.set("q", q)
    if (jurusan) params.set("jurusan", jurusan)
    if (tahun) params.set("tahun", tahun)
    const qs = params.toString()
    navigate(qs ? `/karya/produk-unggulan?${qs}` : "/karya/produk-unggulan")
  }

  const half = barH / 2

  return (
    <section
      aria-labelledby={`${uid}-judul`}
      className="w-full px-3 min-[350px]:px-5 md:px-8 lg:px-10 xl:px-12 2xl:px-16"
      style={{
        paddingTop: "calc(var(--navbar-h) + 12px)",
        paddingBottom: `${half + 24}px`,
      }}
    >
      <style>
        {`
          .hero-tag:focus-visible,
          .hero-shortcut:focus-visible,
          .hero-dot:focus-visible {
            outline: 2px solid #fff;
            outline-offset: 2px;
          }
          .hero-tag {
            transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease;
          }
          @media (hover: hover) {
            .hero-tag:hover {
              background: #ffffff !important;
              border-color: #ffffff !important;
              color: #0f172a !important;
            }
          }
          .hero-tag:focus-visible {
            background: #ffffff !important;
            border-color: #ffffff !important;
            color: #0f172a !important;
          }
          .hp-seg:focus-within {
            background: #f8fafc;
            border-radius: 9999px;
          }
          .hp-seg input:focus,
          .hp-seg button:focus {
            outline: none !important;
          }
          .hero-search-btn:hover {
            background: color-mix(in srgb, var(--color-accent-primary) 88%, black) !important;
            border-color: color-mix(in srgb, var(--color-accent-primary) 88%, black);
          }
          .hero-search-btn:focus-visible {
            outline: 2px solid currentColor;
            outline-offset: 2px;
          }
          .hero-search-btn:active {
            transform: translateY(1px);
          }
          .hero-search-field::placeholder {
            color: #94a3b8;
          }
          input[type="search"]::-webkit-search-cancel-button,
          input[type="search"]::-webkit-search-decoration {
            -webkit-appearance: none;
            display: none;
          }
          /* YRLOCK-START */
          html .hero-year-panel {
            display: flex !important;
            flex-direction: row !important;
            width: auto !important;
            max-width: calc(100vw - 32px) !important;
            padding: 0 !important;
            overflow: hidden !important;
            background: #fff !important;
            border: 1px solid #cbd5e1 !important;
            border-radius: 12px !important;
            color: #0f172a !important;
            transform-origin: top right !important;
          }
          html .hero-year-panel::before {
            content: none !important;
            display: none !important;
          }
          html .hero-year-panel .hero-year-icon {
            display: none !important;
          }
          html .hero-year-panel .hero-year-option {
            cursor: pointer !important;
            min-height: 44px !important;
            padding: 0 16px !important;
            display: flex !important;
            align-items: center !important;
            white-space: nowrap !important;
            border-right: 1px solid #e2e8f0 !important;
            border-radius: 0 !important;
            font-size: 15px !important;
            font-weight: 500 !important;
            color: #0f172a !important;
            background: transparent !important;
          }
          html .hero-year-panel .hero-year-option:last-child {
            border-right: 0 !important;
          }
          html .hero-year-panel .hero-year-option:not([aria-selected="true"]):hover {
            cursor: pointer !important;
            background-color: #f1f5f9 !important;
          }
          html .hero-year-panel .hero-year-option[aria-selected="true"] {
            cursor: pointer !important;
            background: #0f172a !important;
            color: #fff !important;
            font-weight: 500 !important;
          }
          html .hero-year-panel .hero-year-option:focus-visible {
            cursor: pointer !important;
            outline: 2px solid var(--color-accent-primary) !important;
            outline-offset: -2px !important;
          }
          html:not(.light) .hero-year-panel {
            background: #0f172a !important;
            border-color: #334155 !important;
            color: #e2e8f0 !important;
          }
          html:not(.light) .hero-year-panel .hero-year-option {
            cursor: pointer !important;
            color: #e2e8f0 !important;
          }
          html:not(.light) .hero-year-panel .hero-year-option:not([aria-selected="true"]):hover {
            cursor: pointer !important;
            background-color: #1e293b !important;
          }
          @media (max-width: 520px) {
            html .hero-year-panel {
              flex-wrap: wrap !important;
              max-width: calc(100vw - 32px) !important;
            }
          }
          html .hero-year-panel[data-state="open"] {
            animation: hero-year-in 240ms cubic-bezier(0.22, 1, 0.36, 1) both !important;
            will-change: opacity, translate, scale !important;
          }
          html .hero-year-panel[data-state="closing"] {
            animation: hero-year-out 160ms cubic-bezier(0.4, 0, 1, 1) forwards !important;
            will-change: opacity, translate, scale !important;
            pointer-events: none !important;
          }
          @keyframes hero-year-in {
            from { opacity: 0; translate: 0 -8px; scale: 0.97; }
            to { opacity: 1; translate: 0 0; scale: 1; }
          }
          @keyframes hero-year-out {
            from { opacity: 1; translate: 0 0; scale: 1; }
            to { opacity: 0; translate: 0 -6px; scale: 0.98; }
          }
          @keyframes hero-year-item-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          html .hero-year-panel[data-state="open"] .hero-year-option {
            animation: hero-year-item-in 200ms ease-out both !important;
          }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(1) { animation-delay: 20ms !important; }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(2) { animation-delay: 40ms !important; }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(3) { animation-delay: 60ms !important; }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(4) { animation-delay: 80ms !important; }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(5) { animation-delay: 100ms !important; }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(6) { animation-delay: 120ms !important; }
          html .hero-year-panel[data-state="open"] .hero-year-option:nth-child(7) { animation-delay: 140ms !important; }
          @media (prefers-reduced-motion: reduce) {
            html .hero-year-panel, html .hero-year-panel .hero-year-option { animation: none !important; transition: none !important; will-change: auto !important; }
          }
          /* YRLOCK-END */
          /* HEROIN-START */
          html .hero-enter, html .hero-enter-fade { opacity: 0; translate: 0 24px; }
          html .hero-enter.is-in, html .hero-enter-fade.is-in { animation: hero-fade-up 0.6s ease-out both; animation-delay: var(--hero-delay, 0ms); }
          @keyframes hero-fade-up { from { opacity: 0; translate: 0 24px; } to { opacity: 1; translate: 0 0; } }
          @media (prefers-reduced-motion: reduce) { html .hero-enter, html .hero-enter-fade { opacity: 1 !important; translate: none !important; animation: none !important; } }
          /* HEROIN-END */
        `}
      </style>
      <div className="mx-auto w-full max-w-[1700px]">
        <div
          ref={cardRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="Foto kampus"
          className="relative"
          style={{ height: "clamp(520px, calc(100svh - var(--navbar-h) - 60px), 820px)" }}
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-[20px] md:rounded-[28px]"
            style={{ background: "#f2f6fb" }}
          >
            {SLIDES.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                width={s.width}
                height={s.height}
                alt={s.alt}
                draggable={false}
                loading="eager"
                decoding="async"
                {...(i === 0 ? { fetchPriority: "high" } : {})}
                ref={i === 0 ? firstSlideRef : undefined}
                onLoad={i === 0 ? () => setHeroReady(true) : undefined}
                aria-hidden={i === current ? undefined : true}
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  objectPosition: s.position,
                  opacity: i === current ? 1 : 0,
                  transition: reducedMotion ? "none" : "opacity 700ms ease-in-out",
                }}
              />
            ))}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.88) 100%), linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.25) 100%)",
                opacity: heroReady ? 1 : 0,
                transition: reducedMotion ? "none" : "opacity 300ms ease-out",
              }}
            />
          </div>

          <div
            className="absolute inset-x-0 bottom-0 z-[2] flex gap-6 px-5 md:px-9"
            style={{
              flexDirection: isLg ? "row" : "column",
              alignItems: isLg ? "flex-end" : "flex-start",
              justifyContent: isLg ? "space-between" : "flex-start",
              paddingBottom: half + (isLg ? 24 : 72),
            }}
          >
            <div className="flex flex-col items-start">
              <h1
                id={`${uid}-judul`}
                className={`hero-enter${heroEntered ? " is-in" : ""}`}
                style={{
                  ...WHITE,
                  fontSize: "clamp(40px, 4.6vw, 72px)",
                  maxWidth: "14em",
                  textWrap: "balance",
                }}
              >
                Galeri Karya dari Civitas Akademika Poliban
              </h1>
              <div className={`hero-enter flex flex-wrap items-center${heroEntered ? " is-in" : ""}`} style={{ marginTop: 20, gap: 16, "--hero-delay": "0ms" }}>
                <p
                  style={{
                    ...WHITE,
                    fontSize: 14,
                    fontWeight: 500,
                    lineHeight: 1.3,
                    maxWidth: 100,
                    textWrap: "balance",
                    textAlign: "left",
                    margin: 0,
                  }}
                >
                  Mulai dari
                  <br />
                  mana saja
                </p>
                <nav
                  aria-label="Pintasan"
                  style={{
                    ...GLASS,
                    display: "inline-flex",
                    alignItems: "center",
                    height: 48,
                    padding: "0 18px",
                    gap: 8,
                    borderRadius: 9999,
                  }}
                >
                  <ShortcutLink to="/akademik/tur-virtual" label="Tur Virtual" icon={Glasses} />
                  <ShortcutLink to="/pemenang" label="Prestasi" icon={Medal} />
                  <ShortcutLink to="/penelitian/kegiatan" label="Penelitian" icon={Microscope} />
                  <ShortcutLink to="/pkm/kegiatan" label="PkM" icon={HandHeart} />
                </nav>
              </div>
            </div>

            <div
              className="flex flex-col gap-4"
              style={{
                maxWidth: 400,
                alignItems: isLg ? "flex-end" : "flex-start",
              }}
            >
              <p
                className={`hero-enter${heroEntered ? " is-in" : ""}`}
                style={{
                  ...WHITE,
                  fontSize: 16,
                  fontWeight: 400,
                  lineHeight: 1.55,
                  letterSpacing: 0,
                  maxWidth: 440,
                  textAlign: isLg ? "right" : "left",
                  textWrap: "balance",
                  textShadow: "0 1px 12px rgba(0,0,0,.35)",
                  "--hero-delay": "0ms",
                }}
              >
                Tiap karya punya cerita kecilnya sendiri. Mau melihat karya yang luar biasa? Mungkin kamu bisa menemukannya di sini.
              </p>
              <ul
                className={`hero-enter flex flex-wrap gap-2${heroEntered ? " is-in" : ""}`}
                style={{
                  justifyContent: isLg ? "flex-end" : "flex-start",
                  maxWidth: isLg ? 280 : undefined,
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  "--hero-delay": "0ms",
                }}
              >
                <li>
                  <TagLink to="/karya/produk-unggulan" icon={Building2}>
                    Gedung Virtual
                  </TagLink>
                </li>
                <li>
                  <TagLink to="/karya/produk-unggulan" icon={Sprout}>
                    Inovasi
                  </TagLink>
                </li>
                <li>
                  <TagLink to="/karya/publikasi-ilmiah" icon={BookMarked}>
                    Publikasi Ilmiah
                  </TagLink>
                </li>
              </ul>
            </div>
          </div>

          <div
            className={`hero-enter-fade absolute z-[2]${heroEntered ? " is-in" : ""}`}
            style={{
              left: "50%",
              bottom: half + 16,
              transform: "translateX(-50%)",
              "--hero-delay": "0ms",
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 10px",
              borderRadius: 9999,
              background: "rgba(0,0,0,0.28)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
            onKeyDown={onDotsKeyDown}
          >
            {SLIDES.map((_, i) => {
              const isActive = i === current
              const width = isActive ? (isMd ? 84 : 56) : isMd ? 56 : 40
              return (
                <button
                  key={i}
                  ref={(el) => (dotRefs.current[i] = el)}
                  type="button"
                  aria-label={`Slide ${i + 1} dari ${SLIDES.length}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className="hero-dot"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width,
                    height: 20,
                    padding: 0,
                    border: 0,
                    background: "transparent",
                    cursor: "pointer",
                    transition: "width 300ms ease",
                  }}
                >
                  <span
                    style={{
                      position: "relative",
                      display: "block",
                      width: "100%",
                      height: 3,
                      borderRadius: 9999,
                      background: "rgba(255,255,255,0.35)",
                      overflow: "hidden",
                    }}
                  >
                    {isActive && (
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: `${progress * 100}%`,
                          borderRadius: 9999,
                          background: "#fff",
                        }}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <form
            ref={barRef}
            role="search"
            aria-label="Cari karya mahasiswa"
            onSubmit={onSubmit}
            className="hero-search-form absolute bottom-0 left-1/2 z-[3] flex flex-col md:flex-row md:items-center"
            style={{
              height: isMd ? 72 : "auto",
              width: isMd ? "min(100% - 32px, 880px)" : "min(100% - 24px, 520px)",
              borderRadius: isMd ? 9999 : 24,
              background: "#fff",
              border: "none",
              boxShadow: "0 12px 32px -8px rgba(15,23,42,0.18)",
              padding: isMd ? "8px 8px 8px 28px" : 8,
              transform: "translate(-50%, 50%)",
            }}
          >
            <div className="hp-seg flex h-[60px] flex-1 flex-col justify-center px-4 md:h-full md:px-3">
              <label htmlFor={`${uid}-q`} style={HERO_LABEL}>
                Cari karya
              </label>
              <input
                id={`${uid}-q`}
                type="search"
                name="q"
                maxLength={100}
                autoComplete="off"
                spellCheck={false}
                placeholder="Judul karya atau kata kunci"
                className="hero-search-field w-full"
                style={{
                  fontSize: 16,
                  color: "#0f172a",
                  background: "transparent",
                  outline: "none",
                  border: "none",
                  boxShadow: "none",
                  appearance: "none",
                  WebkitAppearance: "none",
                  padding: 0,
                  width: "100%",
                }}
              />
            </div>
            <span
              aria-hidden="true"
              className="hidden md:block"
              style={{ width: 1, height: 36, background: "#e2e8f0", margin: "0 20px", flexShrink: 0 }}
            />
            <span
              aria-hidden="true"
              className="md:hidden"
              style={{ height: 1, background: "#e2e8f0", margin: "0 16px" }}
            />
            <div className="flex md:contents">
              <div ref={yearRef} className="hp-seg relative flex h-[52px] flex-1 items-center px-4 md:h-full md:flex-none md:px-3">
                <button
                  id={`${uid}-tahun`}
                  type="button"
                  className="hero-year-trigger flex h-full w-full flex-col items-start justify-center text-left"
                  style={{
                    outline: "none",
                    border: "none",
                    background: "transparent",
                    padding: 0,
                    cursor: "pointer",
                    textAlign: "left",
                    WebkitAppearance: "none",
                    appearance: "none",
                  }}
                  aria-haspopup="listbox"
                  aria-expanded={yearOpen}
                  aria-controls={`${uid}-tahun-list`}
                  aria-activedescendant={yearOpen ? `${uid}-tahun-opt-${activeYearIndex}` : undefined}
                  onClick={() => {
                    const next = !yearOpen
                    setYearOpen(next)
                    if (next) {
                      setActiveYearIndex(Math.max(0, YEAR_ITEMS.findIndex((o) => o.value === year)))
                    }
                  }}
                  onKeyDown={onYearKeyDown}
                >
                  <span style={HERO_LABEL}>Tahun</span>
                  <span className="flex items-center gap-1" style={{ fontSize: 16, fontWeight: 500, color: "#334155" }}>
                    {year || "Semua"}
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      style={{
                        color: "#94a3b8",
                        transform: yearOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: reducedMotion ? "none" : "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  </span>
                </button>
                {(yearOpen || yearMounted) && (
                  <ul
                    id={`${uid}-tahun-list`}
                    role="listbox"
                    aria-label="Pilih tahun"
                    data-state={yearOpen ? "open" : "closing"}
                    className="hero-year-panel absolute right-0 z-20"
                    style={{
                      top: "calc(100% + 8px)",
                      bottom: "auto",
                      boxShadow: "0 12px 32px -8px rgba(15,23,42,0.18)",
                    }}
                    onAnimationEnd={(e) => {
                      if (
                        e.target === e.currentTarget &&
                        !yearOpen &&
                        e.animationName === "hero-year-out"
                      ) {
                        setYearMounted(false)
                      }
                    }}
                  >
                    {YEAR_ITEMS.map((item, i) => {
                      const selected = item.value === year
                      const isAll = item.value === ""
                      return (
                        <li
                          key={item.value || "all"}
                          id={`${uid}-tahun-opt-${i}`}
                          role="option"
                          aria-selected={selected}
                          tabIndex={0}
                          className={`hero-year-option ${isAll ? "hero-year-all" : "hero-year-year"}${selected ? " is-selected" : ""}${!selected && i === activeYearIndex && yearOpen ? " is-active" : ""}`}
                          onClick={() => selectYear(item.value)}
                          onKeyDown={(ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault()
                              selectYear(item.value)
                            }
                          }}
                        >
                          <span>{item.label}</span>
                          {isAll ? (
                            <span className="hero-year-icon" aria-hidden="true">
                              {selected ? <Check size={16} strokeWidth={2} /> : null}
                            </span>
                          ) : null}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
              <button
                type="submit"
                className="hero-search-btn flex flex-1 items-center justify-center gap-2 md:ml-3 md:flex-none"
                style={{
                  height: isMd ? 56 : 52,
                  padding: "0 32px",
                  borderRadius: 9999,
                  background: "var(--color-accent-primary)",
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: 600,
                  border: "none",
                  outline: "none",
                  WebkitAppearance: "none",
                  appearance: "none",
                  cursor: "pointer",
                  transition: "background-color .2s ease, border-color .2s ease, color .2s ease",
                }}
              >
                <Search size={16} aria-hidden="true" />
                Cari
              </button>
            </div>
            <input type="hidden" name="tahun" value={year} />
          </form>
        </div>
      </div>
    </section>
  )
}
