// KBH-START
import { useEffect, useMemo, useState } from "react";
import {
  ambilKategoriProjects,
  bacaCacheKategori,
  STATIC_KATEGORI_PROJECTS,
} from "../../../utils/kategoriCache";
import "./KategoriSorotan.css";

const PARAGRAF_KATEGORI_SOROTAN = "Temukan karya mahasiswa menurut bidangnya, dari web dan game sampai IoT dan AI.";
const GEDUNG_VIRTUAL_HREF = "/hall";

function coverOf(project) {
  if (project?.thumbnail) return project.thumbnail;
  if (project?.image) return project.image;
  const first = Array.isArray(project?.images) ? project.images[0] : null;
  return first?.image_url || first || "";
}

function workTime(project) {
  const raw = project?.createdAt || project?.created_at;
  if (!raw) return 0;
  const time = new Date(raw).getTime();
  return Number.isFinite(time) ? time : 0;
}

function buildCategoryData(projects) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return { items: [] };
  }

  const hasNumberField = (field) =>
    projects.some((project) => typeof project?.[field] === "number");

  let metric = "count";
  if (hasNumberField("viewsCount")) metric = "views";
  else if (hasNumberField("likesCount")) metric = "likes";
  else if (hasNumberField("bookmarksCount")) metric = "bookmarks";

  const valueOf = (project) => {
    if (metric === "likes") return Number(project?.likesCount) || 0;
    if (metric === "bookmarks") return Number(project?.bookmarksCount) || 0;
    if (metric === "views") return Number(project?.viewsCount) || 0;
    return 1;
  };

  const groups = new Map();

  for (const project of projects) {
    const category = project?.Category;
    if (!category?.slug || !category?.name) continue;
    if (category.is_active === false) continue;

    let group = groups.get(category.slug);
    if (!group) {
      group = {
        slug: category.slug,
        name: category.name,
        description: "",
        works: [],
      };
      groups.set(category.slug, group);
    }

    if (!group.description && typeof category.description === "string") {
      const text = category.description.trim();
      if (text) group.description = text;
    }

    group.works.push(project);
  }

  const items = [];

  for (const group of groups.values()) {
    if (group.works.length === 0) continue;

    let score = 0;
    let cover = "";
    let coverMetric = -1;
    let coverTime = -1;

    for (const work of group.works) {
      const value = valueOf(work);
      const time = workTime(work);
      score += value;

      if (value > coverMetric || (value === coverMetric && time > coverTime)) {
        coverMetric = value;
        coverTime = time;
        const rawCover = coverOf(work);
        cover = rawCover || "";
      }
    }

    items.push({
      key: group.slug,
      slug: group.slug,
      name: group.name,
      desc: group.description,
      img: cover,
      score,
      visits: metric === "views" ? score : 0,
    });
  }

  items.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.name.localeCompare(b.name, "id");
  });

  return { items: items.slice(0, 8) };
}

export default function KategoriSorotan() {
  const cachedAwal = bacaCacheKategori();
  const [projects, setProjects] = useState(cachedAwal?.projects || STATIC_KATEGORI_PROJECTS);
  // KBH-START
  const [kbStyle, setKbStyle] = useState("1"); // KBH-TEMP
  const KBH_NAMA = ["Daftar Isi","Rute Singgah","Tab Map","Plat Ruang","Kolom Koran","Kartu Catatan","Tangga","Blok Warna","Nama Raksasa","Rel Vertikal"];
  // KBH-END

  useEffect(() => {
    let cancelled = false;
    ambilKategoriProjects()
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return;
        setProjects(data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const { items } = useMemo(() => buildCategoryData(projects), [projects]);

  if (!items.length) return null;

  return (
    <section className="kb" data-kb={kbStyle} aria-labelledby="kk-title">
      {/* KBH-START */}
      <div className="kb-pick" role="group" aria-label="Pilih gaya header (sementara)">
        <span className="kb-pick-lbl">Gaya header</span>
        <div className="kb-pick-row">
          {KBH_NAMA.map((n, i) => (
            <button key={n} type="button" className={"kb-pick-b" + (kbStyle === String(i + 1) ? " is-on" : "")} aria-pressed={kbStyle === String(i + 1)} title={n} onClick={() => setKbStyle(String(i + 1))}>{i + 1}</button>
          ))}
        </div>
        <span className="kb-pick-name">{KBH_NAMA[Number(kbStyle) - 1]}</span>
      </div>
      <div className="kb-in">
        <header className="kb-head">
          <p className="kb-kicker">Karya mahasiswa</p>
          <h2 id="kk-title" className="kb-title">Jelajahi karya dari <em>setiap bidang.</em></h2>
          <p className="kb-desc">{PARAGRAF_KATEGORI_SOROTAN}</p>
          <a className="kb-btn" href={GEDUNG_VIRTUAL_HREF}>Mulai Eksplorasi</a>
        </header>
        <ol className="kb-list">
          {items.slice(0, 3).map((b, i) => (
            <li className="kb-item" key={b.slug || b.key}>
              <span className="kb-no">{"0" + (i + 1)}</span>
              <h3 className="kb-name">{b.name}</h3>
              <p className="kb-sub">{b.desc}</p>
            </li>
          ))}
        </ol>
      </div>
      {/* KBH-END */}
    </section>
  );
}
// KBH-END
