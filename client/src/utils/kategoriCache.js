import api from "../services/api";
import website317 from "../assets/images/categories/website-317.webp";
import game317 from "../assets/images/categories/game-developer-317.webp";
import iot317 from "../assets/images/categories/internet-of-things-317.webp";
import mobile317 from "../assets/images/categories/mobile-app-317.webp";
import ai317 from "../assets/images/categories/ai-317.webp";
import cyber317 from "../assets/images/categories/cyber-security-317.webp";

export const KATEGORI_CACHE_KEY = "singgah:kategori:v1";
const KATEGORI_TTL = 10 * 60 * 1000;
const KATEGORI_PARAMS = { status: "published", limit: 100 };

export const KATEGORI_PRELOAD_IMAGES = [
  website317,
  game317,
  iot317,
  mobile317,
  ai317,
  cyber317,
];

const STATIC_CATEGORIES = [
  { slug: "website", name: "Website", description: "Situs web modern dan responsif.", thumb: website317 },
  { slug: "game-development", name: "Game Development", description: "Pengembangan game 2D/3D.", thumb: game317 },
  { slug: "iot", name: "IoT", description: "Perangkat pintar dan sistem otomatis.", thumb: iot317 },
  { slug: "mobile-app", name: "Mobile App", description: "Aplikasi Android & iOS.", thumb: mobile317 },
  { slug: "artificial-intelligence", name: "Artificial Intelligence", description: "Kecerdasan buatan untuk solusi nyata.", thumb: ai317 },
  { slug: "cyber-security", name: "Cyber Security", description: "Keamanan jaringan dan sistem.", thumb: cyber317 },
];

export const STATIC_KATEGORI_PROJECTS = STATIC_CATEGORIES.map((category, i) => ({
  id: `statis-${category.slug}`,
  title: category.name,
  thumbnail: category.thumb,
  viewsCount: 0,
  createdAt: "2020-01-01T00:00:00.000Z",
  Category: {
    slug: category.slug,
    name: category.name,
    description: category.description,
    is_active: true,
  },
  urutan: i,
}));

let memori = null;
let inFlight = null;
let inFlightAt = 0;

function payloadValid(value) {
  return Boolean(
    value &&
      Array.isArray(value.projects) &&
      Number.isFinite(value.at),
  );
}

function bacaPenyimpanan() {
  try {
    const mentah = window.localStorage.getItem(KATEGORI_CACHE_KEY);
    if (!mentah) return null;
    const parsed = JSON.parse(mentah);
    return payloadValid(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function bacaCacheKategori() {
  if (typeof window === "undefined") return memori;
  const tersimpan = bacaPenyimpanan();
  if (!tersimpan) return memori;
  if (!memori || tersimpan.at >= memori.at) return tersimpan;
  return memori;
}

function simpanCacheKategori(projects) {
  const payload = { projects, at: Date.now() };
  memori = payload;
  try {
    window.localStorage.setItem(KATEGORI_CACHE_KEY, JSON.stringify(payload));
  } catch {
    return payload;
  }
  return payload;
}

export function ambilKategoriProjects() {
  const cached = bacaCacheKategori();
  if (cached && Date.now() - cached.at < KATEGORI_TTL) {
    return Promise.resolve(cached.projects);
  }
  if (inFlight && Date.now() - inFlightAt < KATEGORI_TTL) return inFlight;

  inFlightAt = Date.now();
  inFlight = (async () => {
    try {
      const res = await api.get("/projects", { params: KATEGORI_PARAMS });
      const data = res.data?.data?.items || res.data?.data || [];
      const projects = Array.isArray(data) ? data : [];
      simpanCacheKategori(projects);
      return projects;
    } catch (error) {
      inFlight = null;
      inFlightAt = 0;
      throw error;
    }
  })();

  return inFlight;
}

export function prefetchKategoriData() {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (path !== "/" && path !== "") return;
  ambilKategoriProjects().catch(() => {});
}
