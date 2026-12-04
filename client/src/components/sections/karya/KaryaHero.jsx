// KARYAHERO-START
const JUDUL_AWAL = "Karya Nyata. "
const JUDUL_AKSEN = "Dampak Nyata."
const ISI_HERO = "Temukan produk unggulan dan inovasi mahasiswa Politeknik Negeri Banjarmasin, dari aplikasi sampai karya riset yang siap dipakai."
const TOMBOL_HERO = "Jelajahi Karya"

function BolaDunia() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 240 240" className="h-full w-full">
      <defs>
        <radialGradient id="karyaHeroBola" cx="34%" cy="27%" r="78%">
          <stop offset="0%" stopColor="#bfdbfe" />
          <stop offset="46%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0b4fa8" />
        </radialGradient>
        <clipPath id="karyaHeroClip">
          <circle cx="120" cy="120" r="112" />
        </clipPath>
      </defs>
      <circle cx="120" cy="120" r="112" fill="url(#karyaHeroBola)" stroke="#60a5fa" strokeOpacity="0.7" strokeWidth="2" />
      <g clipPath="url(#karyaHeroClip)" fill="#0b4fa8" opacity="0.72">
        <path d="M37 69c9-17 27-26 44-22 10 2 16 8 25 8 8 0 13-5 21-3 9 3 8 14 2 20-7 7-18 5-23 13-4 7 2 15 9 19 8 4 18 2 25 8 6 5 5 14-1 19-8 7-20 4-28 10-7 5-9 15-17 19-10 5-22-2-27-11-5-10 1-20-4-29-6-10-20-10-26-19-5-8-2-19 0-28z" />
        <path d="M133 47c12-8 30-5 39 5 7 8 5 19 14 25 8 6 20 3 27 11 6 7 3 18-5 23-9 6-21 2-30 7-8 4-11 14-19 17-10 4-20-4-21-14-1-8 6-14 4-22-2-7-11-9-14-16-4-9 1-22 5-36z" />
        <path d="M96 150c8-7 21-4 29 3 7 6 8 16 16 21 9 6 21 1 29 9 6 6 5 16-2 21-10 7-24 1-34 6-8 4-11 14-19 16-9 3-17-5-17-14 0-8 6-13 4-21-3-9-14-11-17-20-2-7 3-15 11-21z" />
      </g>
      <g clipPath="url(#karyaHeroClip)" fill="#93c5fd" opacity="0.5">
        <path d="M62 42c11-9 28-8 38 0 7 6 7 15 2 21-6 7-17 7-24 13-6 5-6 14-13 17-8 3-17-4-17-12 0-7 5-11 4-18-1-8 3-16 10-21z" />
        <path d="M152 112c9-6 22-3 28 6 5 7 3 17-4 22-8 5-18 1-26 6-7 4-10 12-17 13-8 1-13-6-11-14 2-7 9-9 10-16 1-8-4-12 0-17z" />
      </g>
      <ellipse cx="76" cy="62" rx="44" ry="34" fill="#dbeafe" opacity="0.22" transform="rotate(-24 76 62)" />
    </svg>
  )
}

function KaryaHero({ onExplore }) {
  return (
    <article aria-labelledby="karya-hero-title" className="relative isolate min-h-[236px] overflow-hidden rounded-2xl border border-[#223047] bg-[#0f2036] shadow-none light:border-[#d6e4fb] light:bg-[#eff6ff] sm:min-h-[248px]">
      {/* KARYAHERO */}
      <div className="relative z-10 flex min-h-[236px] flex-col justify-center px-6 pb-36 pt-7 sm:min-h-[248px] sm:flex-row sm:items-center sm:px-10 sm:py-8 lg:px-12">
        <div className="max-w-[560px] sm:w-[54%] lg:w-[58%]">
          <h1 id="karya-hero-title" className="font-headline text-[clamp(28px,3.2vw,44px)] font-semibold leading-[1.06] tracking-[-0.03em] text-slate-100 light:text-[#0f172a]">
            {JUDUL_AWAL}
            <span className="text-[#93c5fd] light:text-[#055acd]">{JUDUL_AKSEN}</span>
          </h1>
          <p className="mt-3 max-w-[520px] text-sm leading-relaxed text-slate-300/90 light:text-[#475569] sm:mt-4 sm:text-[15px]">
            {ISI_HERO}
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#055acd] px-5 text-sm font-semibold text-white shadow-none transition-colors duration-200 hover:bg-[#044ea8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/60 focus-visible:ring-offset-2 light:focus-visible:ring-[#055acd]/40 sm:mt-6"
          >
            {TOMBOL_HERO}
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-11 h-[176px] w-[176px] sm:-bottom-12 sm:-right-12 sm:h-[252px] sm:w-[252px] lg:h-[268px] lg:w-[268px]">
        <div className="absolute -left-12 top-[26%] h-px w-16 bg-[#60a5fa]/60 light:bg-[#055acd]/25" />
        <div className="absolute -left-6 top-[52%] h-px w-10 bg-[#60a5fa]/50 light:bg-[#055acd]/25" />
        <div className="absolute -right-8 bottom-[24%] h-px w-14 bg-[#60a5fa]/50 light:bg-[#055acd]/25" />
        <BolaDunia />
      </div>
    </article>
  )
}

export default KaryaHero
// KARYAHERO-END
