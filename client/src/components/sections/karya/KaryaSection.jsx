// KARYAKOSONG-START
import { useRef, useState, useLayoutEffect } from "react"
import GlowBackground from "../../ui/GlowBackground"
import DustBackground from "../../ui/DustBackground"
import SearchBar from "../../ui/SearchBar"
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
      className="before:hidden! before:bg-none! relative overflow-hidden bg-brand-dark min-h-screen pt-[calc(var(--navbar-h)+24px)] sm:pt-[calc(var(--navbar-h)+32px)] pb-6 sm:pb-10 lg:pb-12 3xl:pb-16 4xl:pb-20"
    >
      {/* KARYAPOLOS */}
      <GlowBackground />
      <div ref={cariRef} className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 2xl:max-w-[1440px] 2xl:px-12 3xl:max-w-[1800px] 3xl:px-16 4xl:max-w-[2200px] 4xl:px-20">
        {/* KARYAKAT */}
        <KategoriSorotan />
        <div className="-mt-3 rounded-2xl focus-within:ring-2 focus-within:ring-[#7dd3fc] light:focus-within:ring-[#055acd] sm:-mt-4 md:-mt-5 3xl:-mt-6 4xl:-mt-7">
          <SearchBar value={cari} onChange={setCari} placeholder="Cari kategori..." />
        </div>
        <KaryaHero onExplore={fokusCari} />
      </div>
      {/* KARYAKOSONG-GRID */}
      <DustBackground />
      {/* KARYAKOSONG */}
    </section>
  )
}

export default KaryaSection
// KARYAKOSONG-END
