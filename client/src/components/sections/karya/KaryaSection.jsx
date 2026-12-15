// KARYAKOSONG-START
import { useRef, useState, useLayoutEffect } from "react"
import GlowBackground from "../../ui/GlowBackground"
import DustBackground from "../../ui/DustBackground"
import KaryaHero from "./KaryaHero"
import KategoriSorotan from "./KategoriSorotan"
import "./KaryaPolos.css"

function KaryaSection() {
  const [cari, setCari] = useState("")
  const cariRef = useRef(null)

  const fokusCari = () => {
    const wadah = cariRef.current
    if (!wadah) return
    const input = wadah.querySelector("input")
    const gerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    wadah.scrollIntoView({ behavior: gerak, block: "center" })
    input?.focus({ preventScroll: true })
  }

  useLayoutEffect(() => {
    document.body.setAttribute("data-karya-polos", "")
    return () => {
      document.body.removeAttribute("data-karya-polos")
    }
  }, [])

  return (
    <section
      id="karya"
      className="before:hidden! before:bg-none! relative bg-brand-dark min-h-screen pb-6 sm:pb-10 lg:pb-12 3xl:pb-16 4xl:pb-20"
    >
      {/* KARYAPOLOS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <GlowBackground />
      </div>
      <div ref={cariRef} className="relative z-10">
        {/* KARYAKAT */}
        <KategoriSorotan cari={cari} onCariChange={setCari} />
        <div className="mx-auto w-full max-w-[1700px] px-6 min-[350px]:px-8 md:px-[52px] lg:px-[64px] xl:px-[72px] 2xl:px-[88px]">
          <div className="px-3 md:px-5 lg:px-6">
            <KaryaHero onExplore={fokusCari} />
          </div>
        </div>
      </div>
      {/* KARYAKOSONG-GRID */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DustBackground />
      </div>
      {/* KARYAKOSONG */}
    </section>
  )
}

export default KaryaSection
// KARYAKOSONG-END
