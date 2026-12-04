import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Handshake,
  LayoutGrid,
  GraduationCap,
  Network,
  Compass,
  Bell,
  CircleHelp,
  Info,
  FilePlus,
  HardHat,
  Cog,
  Zap,
  Calculator,
  Briefcase,
  Star,
  BookOpen,
  FlaskConical,
  Image as ImageIcon,
} from "lucide-react";
import logo from "../../assets/icons/logo.webp";
import { applyNavbarFont } from "../../utils/navbarFont";

const LOGO_BRAND = {
  fontFamily: "var(--font-body)",
  fontWeight: 500,
  fontSize: 18,
  letterSpacing: "-0.01em",
  boxSm: 24,
  boxMd: 26,
  box2xl: 28,
  gap: 8,
};

// Slot gambar dropdown Tentang & Kolaborasi.
// Cara mengisi: letakkan file di src/assets/images/navbar/, tambahkan
//   import fotoTentang from "../../assets/images/navbar/tentang.jpg";
// lalu isi src: fotoTentang. Rasio disarankan: Tentang 4:5 (minimal 800x1000),
// Kemitraan dan Masalah 16:10 (minimal 1000x625).
const NAV_IMG = {
  tentang: {
    src: imgInformasi,
    alt: "Kegiatan dan karya mahasiswa Poliban di Singgah",
  },
  kemitraan: {
    src: imgKerjasama,
    alt: "Kerja sama Poliban dengan perusahaan dan instansi",
  },
  masalah: {
    src: imgPengajuanMasalah,
    alt: "Mahasiswa mengerjakan persoalan nyata dari industri",
  },
};
import imgInformasi from "../../assets/images/navbarSupports/informasi.webp";
import imgKerjasama from "../../assets/images/navbarSupports/kerjasama.webp";
import imgPengajuanMasalah from "../../assets/images/navbarSupports/pengajuan-masalah.webp";
import imgPemenang from "../../assets/images/navbarSupports/prestasi.webp";
import imgTur from "../../assets/images/navbarSupports/tur-virtual.webp";
import imgDosen from "../../assets/images/navbarSupports/daftar-dosen.webp";
import imgPenelitian from "../../assets/images/navbarSupports/penilitian&gif.gif";
import imgPublikasi from "../../assets/images/navbarSupports/publikasi.webp";
import imgKaryaUnggulan from "../../assets/images/navbarSupports/karyaunggulan.webp";

// DUMMY: pemilik akan mengganti judul; gambar sudah diisi lewat import Vite.
// ROUTEKARYA-START
const KARYA_MENU = [
  {
    key: "unggulan",
    icon: Star,
    title: "Produk Unggulan & Inovasi",
    desc: "Karya yang sudah siap ditampilkan",
    href: "/karya/produk-unggulan",
    preview: {
      label: "Produk Unggulan",
      title: "Absensi arisan RT lewat WhatsApp",
      tag: "Teknik Informatika",
      src: imgKaryaUnggulan,
      alt: "",
    },
  },
  {
    key: "publikasi",
    icon: BookOpen,
    title: "Publikasi Ilmiah",
    desc: "Tulisan yang sudah diterbitkan",
    href: "/karya/publikasi-ilmiah",
    preview: {
      label: "Publikasi Ilmiah",
      title: "Pemetaan genangan di bantaran Martapura",
      tag: "Sistem Informasi Kota Cerdas",
      src: imgPublikasi,
      alt: "",
    },
  },
// ROUTEKARYA-END
];

const NAMA_MENU_PENELITIAN = "Penelitian & PkM";

const MENU_PENELITIAN = [
  {
    judul: "Penelitian",
    items: [
      {
        label: "Kegiatan Penelitian",
        desc: "Penelitian yang sedang berjalan",
        to: "/penelitian/kegiatan",
      },
      {
        label: "Buletin",
        desc: "Terbitan berkala hasil riset prodi",
        to: "/penelitian/buletin",
      },
    ],
  },
  {
    judul: "PkM",
    items: [
      {
        label: "Kegiatan PkM",
        desc: "Kegiatan prodi di tengah masyarakat",
        to: "/pkm/kegiatan",
      },
      {
        label: "Diseminasi",
        desc: "Penyebaran hasil riset ke masyarakat",
        to: "/pkm/diseminasi",
      },
    ],
  },
];

const SNAV_CSS = `
html{--snav-font:"Google Sans Flex","Plus Jakarta Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.snav-link,.snav-menu,.snav-mobile,.snav-ink,.snav-auth{--snav-c:#475569;--snav-h:#0f172a;--snav-a:var(--color-accent-primary);--snav-bg:#fff;--snav-bd:rgba(148,163,184,.35);--snav-hov:var(--color-accent-soft);--snav-sh:rgba(15,23,42,.22);--snav-mono:ui-monospace,"JetBrains Mono","IBM Plex Mono",Consolas,Menlo,monospace}
.snav-link.snav-link{position:relative;z-index:1;display:inline-flex;align-items:center;padding:clamp(4px,0.8vw,8px) clamp(2px,0.4vw,4px);font-family:var(--snav-font,var(--snav-mono));font-size:clamp(11px,1.2vw,15px);line-height:1.5;font-weight:500;color:#334155;text-decoration:none;cursor:pointer;border:0;background:transparent;transition:color 150ms ease;white-space:nowrap}
@media (min-width:2560px){.snav-link.snav-link{font-size:clamp(15px,1.5vw,22px);padding:clamp(8px,1vw,14px) clamp(4px,0.6vw,8px)}}
.snav-link.snav-link:hover{color:#0f172a}
.snav-dd.is-open>.snav-link.snav-link{color:var(--snav-a)}
.snav-link.snav-link:focus-visible{outline:2px solid var(--snav-a);outline-offset:4px;border-radius:6px}
.snav-ink{position:absolute;left:0;bottom:-1px;height:2px;pointer-events:none;z-index:0;opacity:0;will-change:transform,width,opacity}
.snav-ink::before{content:"";position:absolute;left:10%;right:10%;top:0;height:10px;border-radius:50%;filter:blur(6px);pointer-events:none;z-index:0;background:color-mix(in srgb,var(--snav-a) 45%,transparent)}
.snav-ink::after{content:"";position:absolute;left:0;right:0;top:0;height:2px;border-radius:0;z-index:1;background:linear-gradient(90deg,transparent 0%,var(--snav-a) 22%,var(--snav-a) 78%,transparent 100%)}
html.light .snav-ink::before{background:color-mix(in srgb,var(--snav-a) 35%,transparent)}
.snav-chev{margin-left:5px;transition:transform .28s cubic-bezier(.22,1,.36,1)}
.snav-dd{position:static}
.snav-dd>.snav-link::after{content:"";position:absolute;left:-10px;right:-10px;top:100%;height:44px}
.snav-dd:not(.is-open)>.snav-link::after{pointer-events:none !important}
.snav-menu{position:absolute;top:calc(100% + 14px);left:var(--panel-left,0px);width:min(840px,100%);font-family:var(--snav-font,var(--snav-mono));display:grid;grid-template-columns:220px minmax(0,1fr) 260px;column-gap:32px;padding:28px 28px 28px 32px;border-radius:var(--snav-radius,8px);background:var(--snav-bg);border:1px solid var(--snav-bd);box-shadow:0 2px 6px -2px var(--snav-sh);opacity:0;visibility:hidden;pointer-events:none;transform:translateY(-6px);transition:opacity 70ms linear,transform 70ms linear,visibility 0s linear 70ms;z-index:60}
.snav-dd.is-open .snav-menu{opacity:1;visibility:visible;pointer-events:auto;transform:none;transition:opacity 160ms cubic-bezier(.22,1,.36,1) 40ms,transform 160ms cubic-bezier(.22,1,.36,1) 40ms,visibility 0s}
nav:has(.snav-dd.is-open) .snav-dd:not(.is-open) .snav-menu{transition:none !important}
.snav-dd:not(.is-open)>.snav-menu,.snav-dd:not(.is-open)>.snav-menu *{pointer-events:none !important}
.snav-dd.is-open>.snav-menu{pointer-events:auto !important}
.snav-menu.snav-menu--noimg{grid-template-columns:220px minmax(0,1fr)}
.snav-menu.snav-menu--mega{display:block;left:var(--panel-left,0px);right:auto;margin-left:0;margin-right:0;width:max-content;max-width:calc(100% - 64px);padding:36px 40px 38px;border-radius:var(--snav-radius,8px);box-shadow:0 20px 40px -28px var(--snav-sh)}
.snav-menu--mega,.snav-menu--mega *{font-family:var(--font-body)}
.snav-mega-scroll{max-height:calc(100dvh - var(--navbar-h) - 32px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.snav-mega-layout{display:grid;grid-template-columns:minmax(0,1fr) 230px;column-gap:40px;align-items:stretch}
.snav-mega-layout.is-noimg{grid-template-columns:minmax(0,1fr)}
.snav-mega-cols{display:grid;grid-template-columns:repeat(5,minmax(0,max-content));column-gap:24px;align-items:start}
.snav-mega-col{min-width:0;max-width:200px}
.snav-mega-hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.snav-mega-tile{display:inline-flex;flex:none;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;color:var(--snav-a);background:color-mix(in srgb,var(--snav-a) 10%,transparent);transition:background-color .2s ease}
.snav-mega-dots{display:flex;flex:1;align-items:center;gap:2px;min-width:0;color:var(--snav-c);opacity:.4}
.snav-mega-dots::before{content:"";flex:1;height:2px;background:radial-gradient(circle,currentColor 1px,transparent 1.3px) 0 50%/6px 2px repeat-x}
.snav-mega-name{margin:0 0 16px;font-size:14px;line-height:1.3;font-weight:600;color:var(--snav-h)}
.snav-mega-list{display:flex;flex-direction:column;gap:14px;margin:0;padding:0;list-style:none}
.snav-mega-link{display:block;font-size:13.5px;line-height:1.45;font-weight:400;color:var(--snav-c);text-decoration:none;transition:color .15s ease}
.snav-mega-link:hover,.snav-mega-link:focus-visible{color:var(--snav-a);outline:none}
.snav-mega-media{display:flex;min-width:0;padding:14px;border-radius:16px;background:color-mix(in srgb,var(--snav-a) 9%,transparent)}
.snav-mega-cimg{display:block;width:100%;height:100%;min-height:260px;object-fit:cover;object-position:left top;border:1px solid var(--snav-bd);border-radius:10px;animation:snav-img-in .25s ease}
@media (max-width:1199px){.snav-mega-layout{grid-template-columns:minmax(0,1fr)}.snav-mega-media{display:none}.snav-mega-cols{column-gap:16px}}
.snav-mega-mtitle{padding:10px 12px 4px 48px;font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--snav-c)}
.snav-menu::before{content:"";position:absolute;top:-8px;left:var(--caret,50%);width:14px;height:14px;background:var(--snav-bg);border-left:1px solid var(--snav-bd);border-top:1px solid var(--snav-bd);border-radius:3px 0 0 0;transform:translateX(-50%) rotate(45deg)}
.snav-dd.is-open .snav-menu::after{content:"";position:absolute;top:-18px;left:0;right:0;height:18px;background:transparent;pointer-events:auto}
.snav-mm-side{padding-right:32px;border-right:1px solid var(--snav-bd)}
.snav-mm-label{margin-bottom:18px;font-family:var(--snav-font,var(--snav-mono));font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--snav-c)}
.snav-mm-item{display:block;padding:8px 0;font-family:var(--snav-font,var(--snav-mono));font-size:15px;font-weight:500;color:var(--snav-c);text-decoration:none;transition:color .15s}
.snav-mm-item.is-hover,.snav-mm-item:focus-visible{color:var(--color-accent-primary);outline:none}
.snav-mm-body{display:flex;flex-direction:column;min-width:0}
.snav-mm-title{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;font-family:var(--snav-font,var(--snav-mono));font-size:16px;font-weight:600;color:var(--snav-h);text-decoration:none}
.snav-mm-desc{margin:14px 0 0;max-width:34ch;font-size:14px;line-height:1.55;color:var(--snav-c)}
.snav-mm-tags{display:grid;grid-template-columns:repeat(2,max-content);gap:8px 10px;margin-top:auto;padding-top:24px}
.snav-mm-tags span{height:28px;padding:6px 14px;border-radius:9999px;font-size:12px;font-weight:500;color:var(--snav-h);background:rgba(148,163,184,.16)}
.snav-mm-img{position:relative;min-height:260px;overflow:hidden;border-radius:6px;background:var(--snav-hov)}
.snav-mm-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.8);animation:snav-img-in .25s ease}
@keyframes snav-img-in{from{opacity:0}to{opacity:1}}
@media (max-width:1199px){.snav-menu{grid-template-columns:240px minmax(0,1fr)}}
.snav-menu.snav-zona{display:grid!important;grid-template-columns:180px 1px minmax(0,1fr) 300px!important;grid-template-rows:auto!important;grid-auto-flow:row!important;align-items:stretch!important;column-gap:32px!important;row-gap:0!important;padding:32px 40px!important;border:1px solid #cbd5e1!important}
.snav-zona .snav-mm-div{display:block!important;width:1px!important;background:#e2e8f0!important;align-self:stretch!important;grid-column:2!important;grid-row:1!important}
.snav-zona .snav-mm-side{display:flex!important;flex-direction:column;min-width:0;padding:0!important;border-right:0!important;grid-column:1!important;grid-row:1!important}
.snav-zona .snav-mm-label{margin-bottom:28px!important;font-size:11px!important;font-weight:600!important;letter-spacing:0.06em!important;line-height:16px!important;color:#64748b!important;text-transform:uppercase!important}
.snav-zona .snav-mm-list{display:flex;flex-direction:column;gap:4px}
.snav-zona .snav-mm-item{display:flex;align-items:center;height:36px;padding:0;border:0;border-radius:0;background:transparent;font-size:16px;font-weight:500;color:#64748b;text-decoration:none}
.snav-zona .snav-mm-item.is-hover,.snav-zona .snav-mm-item:hover,.snav-zona .snav-mm-item:focus-visible{color:var(--color-accent-primary);outline:none}
.snav-zona .snav-mm-body{display:flex!important;flex-direction:column;min-width:0;padding:0!important;grid-column:3!important;grid-row:1!important}
.snav-zona .snav-mm-title{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;font-size:18px!important;font-weight:600!important;color:#0f172a;text-decoration:none}
.snav-zona .snav-mm-desc{margin:12px 0 0;font-size:14px!important;line-height:1.5;color:#64748b!important;display:block;overflow:visible}
.snav-zona .snav-mm-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:20px}
.snav-zona .snav-mm-tags span{height:auto;padding:6px 14px;border-radius:9999px;background:#f1f5f9;color:#334155;font-size:13px;font-weight:500}
.snav-zona .snav-mm-img{grid-column:4!important;grid-row:1!important;display:block!important;width:300px!important;aspect-ratio:4/3!important;align-self:center!important;overflow:hidden!important;background:transparent!important;border-radius:0!important;border:1px solid #e2e8f0!important;min-height:0!important;max-height:none!important}
.snav-zona .snav-mm-img img{position:static!important;display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;border-radius:0!important}
.snav-menu.snav-zona{width:920px!important;max-width:calc(100vw - 32px)!important}
.snav-zona .snav-mm-desc{display:block!important;overflow:visible!important;text-overflow:clip!important;max-height:none!important}
.snav-zona .snav-mm-tags{flex-wrap:nowrap!important}
.snav-zona .snav-mm-tags span{white-space:nowrap!important;flex:none!important}
.snav-burger{position:relative;width:40px;height:40px;border:0;background:transparent;cursor:pointer}
.snav-burger span{position:absolute;left:10px;right:10px;height:2px;border-radius:2px;background:currentColor;transition:transform .3s cubic-bezier(.22,1,.36,1),opacity .2s}
.snav-burger span:nth-child(1){top:14px}.snav-burger span:nth-child(2){top:19px}.snav-burger span:nth-child(3){top:24px}
.snav-burger.is-open span:nth-child(1){transform:translateY(5px) rotate(45deg)}
.snav-burger.is-open span:nth-child(2){opacity:0}
.snav-burger.is-open span:nth-child(3){transform:translateY(-5px) rotate(-45deg)}
.snav-mobile{position:absolute;right:0;left:auto;top:calc(100% + 12px);width:min(340px,100%);max-width:360px;max-height:calc(100dvh - var(--navbar-h) - 32px);overflow:hidden;overscroll-behavior:contain;opacity:0;visibility:hidden;pointer-events:none;transform:translateX(20px);clip-path:inset(0 0 0 100%);transform-origin:top right;transition:opacity 1s ease,transform 1s ease,clip-path 1s ease,visibility 0s;z-index:50}
.snav-mobile.is-open{opacity:1;visibility:visible;pointer-events:auto;transform:none;clip-path:inset(-16px -16px -16px -16px);transition:opacity 1s ease,transform 1s ease,clip-path 1s ease,visibility 0s}
.snav-mobile-inner{min-height:0;overflow:hidden}
.snav-mlink{display:flex;align-items:center;gap:12px;padding:12px 12px;font-family:var(--snav-font,var(--snav-mono));font-size:clamp(15px,4vw,17px);font-weight:600;color:var(--snav-c);text-decoration:none;background:none;border:0;width:100%;text-align:left;cursor:pointer;border-radius:8px;min-height:48px}.snav-mlink:hover{color:var(--color-accent-primary);background:var(--snav-hov)}.snav-mlink.is-active{color:var(--snav-a)}.snav-mlink-sub{display:flex;align-items:center;gap:12px;padding:10px 12px 10px 48px;font-family:var(--snav-font,var(--snav-mono));font-size:clamp(14px,3.6vw,16px);font-weight:400;color:var(--snav-c);text-decoration:none;background:none;border:0;width:100%;text-align:left;cursor:pointer;border-radius:8px;min-height:44px}.snav-mlink-sub:hover{color:var(--color-accent-primary);background:var(--snav-hov)}.snav-mlink-sub.is-active{color:var(--snav-a)}
.snav-mlink:hover{color:var(--color-accent-primary)}
.snav-mlink.is-active{color:var(--snav-a)}
.snav-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows 1s ease}
.snav-acc.is-open{grid-template-rows:1fr}
.snav-acc>div{min-height:0;overflow:hidden;padding-left:0}
.snav-auth{display:inline-flex;align-items:center;gap:20px;margin-left:0}.snav-mbtn{display:flex;flex:1;align-items:center;justify-content:center;height:44px;border-radius:10px;font-family:var(--font-body);font-size:14px;font-weight:400;letter-spacing:0;text-transform:none;text-decoration:none;border:1px solid;transition:background-color .42s cubic-bezier(.16,1,.3,1),border-color .42s cubic-bezier(.16,1,.3,1),color .42s cubic-bezier(.16,1,.3,1),box-shadow .42s cubic-bezier(.16,1,.3,1);cursor:pointer}.snav-mbtn-primary{background:var(--snav-a);color:#fff;border-color:var(--snav-a)}.snav-mbtn-primary:hover{background:color-mix(in srgb,var(--snav-a) 88%,black);border-color:color-mix(in srgb,var(--snav-a) 88%,black)}.snav-mbtn:not(.snav-mbtn-primary){background:transparent;color:var(--snav-h);border-color:transparent;box-shadow:none}.snav-mbtn:not(.snav-mbtn-primary):hover{background:var(--snav-hov)}
.snav-login.snav-login,.snav-cta.snav-cta{display:inline-flex;align-items:center;justify-content:center;height:40px;font-family:var(--font-body);font-size:14px;font-weight:500;letter-spacing:0;text-transform:none;text-decoration:none;white-space:nowrap;transition:background-color .2s ease,border-color .2s ease,color .2s ease}
.snav-login.snav-login{padding:0;color:#334155;background:transparent;border:0;border-radius:0;box-shadow:none}
.snav-login.snav-login:hover{color:#0f172a;background:transparent}
.snav-cta.snav-cta{padding:0 16px;color:#fff;background:var(--snav-a);border:1px solid var(--snav-a);border-radius:8px;box-shadow:none}
.snav-cta.snav-cta:hover{background:color-mix(in srgb,var(--snav-a) 88%,black);border-color:color-mix(in srgb,var(--snav-a) 88%,black)}
.snav-cta.snav-cta:active,.snav-login.snav-login:active{transform:translateY(1px)}
.snav-cta.snav-cta:focus-visible,.snav-login.snav-login:focus-visible{outline:2px solid currentColor;outline-offset:2px}
@media (max-width:949px){.snav-auth{display:none}}
@media (max-width:949px){.snav-link.snav-link{font-size:14px}}
@media (min-width:950px) and (max-width:1199px){.snav-link.snav-link{font-size:15px}}
@media (min-width:1200px){.snav-link.snav-link{font-size:15px}}
@media (min-width:950px) and (max-width:1199px){.snav-login.snav-login,.snav-cta.snav-cta{height:36px;font-size:14px}.snav-cta.snav-cta{padding:0 14px}}
@media (min-width:1200px) and (max-width:2559px){.snav-login.snav-login,.snav-cta.snav-cta{height:40px;font-size:15px}}
@media (min-width:2560px){.snav-link.snav-link{font-size:15px;padding:clamp(10px,1.2vw,16px) clamp(6px,0.8vw,12px)}.snav-mm-item{font-size:15px}.snav-mlink{font-size:clamp(16px,1.6vw,22px);padding:clamp(14px,1.4vw,20px)}.snav-mlink-sub{font-size:clamp(15px,1.5vw,20px);padding:clamp(12px,1.2vw,18px) clamp(12px,1.4vw,20px) clamp(12px,1.2vw,18px) 60px}.snav-login.snav-login,.snav-cta.snav-cta{height:48px;font-size:16px}.snav-cta.snav-cta{padding:0 24px}.snav-mbtn{height:52px;font-size:16px}}
@media (min-width:1200px){.snav-login.snav-login,.snav-cta.snav-cta{height:40px;font-size:15px}}
@media (prefers-reduced-motion:reduce){.snav-link.snav-link,.snav-login,.snav-cta,.snav-ink,.snav-chev,.snav-menu,.snav-mm-img img,.snav-burger span,.snav-mobile,.snav-acc,.snav-mega-tile,.snav-mega-link,.snav-mega-cimg{transition:none!important;animation:none!important}}
@media (prefers-reduced-motion:reduce){.snav-mega-tile,.snav-mega-link,.snav-mega-cimg{transform:none!important}}
.snav-menu.snav-about-panel{width:700px;max-width:calc(100vw - 24px);display:grid;grid-template-columns:250px minmax(0,1fr);gap:24px;align-items:stretch;padding:20px;border-radius:var(--snav-radius,8px);background:#ffffff;border:1px solid #cbd5e1;box-shadow:0 16px 40px -12px rgba(15,23,42,.22),0 2px 6px rgba(15,23,42,.06)}
.snav-menu.snav-duo-panel{width:880px;max-width:calc(100vw - 24px);display:flex;flex-direction:column;padding:0;border-radius:var(--snav-radius,8px);background:var(--snav-bg);border:1px solid var(--snav-bd);box-shadow:0 12px 32px rgba(15,23,42,.10)}
.snav-menu.snav-about-panel::before{background:#ffffff}
.snav-about-media{min-height:240px;overflow:hidden;border-radius:0;border:1px solid #e2e8f0}
.snav-about-media img{display:block;width:100%;height:100%;object-fit:cover;border-radius:0;transform:scale(1);transform-origin:center;will-change:transform;transition:transform 500ms cubic-bezier(.22,1,.36,1)}
.snav-menu.snav-about-panel:has(.snav-about-row:hover) .snav-about-media img,.snav-menu.snav-about-panel:has(.snav-about-row:focus-visible) .snav-about-media img{transform:scale(1.04)}
.snav-about-body{display:flex;flex-direction:column;min-width:0}
.snav-about-label{margin-bottom:8px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#64748b}
.snav-about-row{position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid #e2e8f0}
.snav-about-row:last-child{border-bottom:0}
.snav-about-text{display:flex;align-items:flex-start;gap:14px;padding-right:32px;min-width:0;transform:translateX(0);will-change:transform;transition:transform 240ms cubic-bezier(.22,1,.36,1)}
.snav-about-row:hover .snav-about-text,.snav-about-row:focus-visible .snav-about-text{transform:translateX(4px)}
.snav-about-icon{flex:0 0 22px;margin-top:1px;color:#334155}
.snav-about-copy{display:flex;flex-direction:column;min-width:0;flex:1 1 auto}
.snav-about-title{display:block;font-size:15px;font-weight:600;line-height:1.3;color:#0f172a;white-space:normal}
.snav-about-desc{display:block;font-size:13px;font-weight:400;line-height:1.45;color:#64748b;white-space:normal}
.snav-about-arrow{position:absolute;right:0;top:50%;margin-top:-8px;width:16px;height:16px;color:#0f172a;pointer-events:none;opacity:0;transform:translateX(-8px);will-change:transform;transition:opacity 220ms ease,transform 300ms cubic-bezier(.16,1,.3,1)}
.snav-about-row:hover .snav-about-arrow,.snav-about-row:focus-visible .snav-about-arrow{opacity:1;transform:translateX(0)}
.snav-duo-shell{display:flex;flex-direction:column;overflow:hidden;border-radius:var(--snav-radius,8px)}
.snav-duo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.snav-duo-cell{display:flex;flex-direction:column;padding:20px 24px 24px 24px;overflow:hidden;background:var(--snav-bg);text-decoration:none}
.snav-duo-cell+.snav-duo-cell{border-left:1px solid var(--snav-bd)}
.snav-duo-cell:hover,.snav-duo-cell:focus-visible{background:var(--snav-bg)!important;outline:none!important}
.snav-duo-title{font-size:16px;font-weight:600;line-height:1.3;color:#0f172a!important;transform:translateX(0);transition:transform 240ms cubic-bezier(.22,1,.36,1)!important;text-decoration:none!important}
.snav-duo-desc{display:block!important;overflow:visible;margin-top:6px;min-height:3em;font-size:13px;font-weight:400;line-height:1.5;color:#64748b!important;opacity:1!important;transform:translateX(0);transition:transform 240ms cubic-bezier(.22,1,.36,1)!important}
.snav-duo-cell:hover .snav-duo-title,.snav-duo-cell:focus-visible .snav-duo-title{color:#0f172a!important;transform:translateX(4px)!important}
.snav-duo-cell:hover .snav-duo-desc,.snav-duo-cell:focus-visible .snav-duo-desc{color:#64748b!important;transform:translateX(4px)!important}
.snav-duo-media{position:relative!important;height:190px;margin-top:16px;overflow:hidden!important;border-radius:0!important}
.snav-duo-media img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;border-radius:0!important;transform:scale(1)!important;transform-origin:center!important;will-change:transform!important;transition:transform 500ms cubic-bezier(.22,1,.36,1),opacity 280ms ease!important}
.snav-duo-cell:hover .snav-duo-media img,.snav-duo-cell:focus-visible .snav-duo-media img{transform:scale(1.05)!important}
.snav-duo-grid:has(.snav-duo-cell:hover) .snav-duo-cell:not(:hover) .snav-duo-media img,.snav-duo-grid:has(.snav-duo-cell:focus-visible) .snav-duo-cell:not(:hover):not(:focus-visible) .snav-duo-media img{opacity:.78!important}
.snav-duo-arrow{position:absolute!important;top:12px;right:12px;width:36px;height:36px;border-radius:0!important;background:#ffffff!important;border:1px solid #e2e8f0!important;display:flex!important;align-items:center;justify-content:center;pointer-events:none;z-index:2}
.snav-duo-arrow-icon{color:#0f172a!important;transform:rotate(-45deg);transform-origin:center;will-change:transform;backface-visibility:hidden;transition:transform 380ms cubic-bezier(.22,1,.36,1)!important}
.snav-duo-cell:hover .snav-duo-arrow-icon,.snav-duo-cell:focus-visible .snav-duo-arrow-icon{transform:rotate(0deg)}
@media (max-height:760px){.snav-duo-media{height:140px}}
.snav-duo-bar{display:flex;flex-shrink:0;align-items:center;justify-content:space-between;gap:16px;padding:14px 24px;border-top:1px solid var(--snav-bd);background:var(--snav-bg)}
.snav-duo-bar-left{display:flex;align-items:center;gap:12px;min-width:0}
.snav-duo-bar-icon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:color-mix(in srgb,var(--snav-a) 10%,white);color:var(--snav-a)}
.snav-duo-bar-text{display:flex;flex-direction:column;gap:2px;min-width:0}
.snav-duo-bar-title{font-size:14px;font-weight:600;line-height:1.3;color:var(--snav-h)}
.snav-duo-bar-sub{font-size:13px;line-height:1.4;color:var(--snav-h);opacity:.65}
.snav-duo-bar-btn{display:inline-flex;flex:none;align-items:center;justify-content:center;height:36px;padding:0 16px;border:0;border-radius:9999px;background:var(--snav-a);color:#fff;font-size:14px;font-weight:500;text-decoration:none;transition:background-color 140ms ease!important}
.snav-duo-bar-btn:hover,.snav-duo-bar-btn:focus-visible{background:#1d4ed8!important;outline:none!important}
.snav-duo-btn-arrow{flex:none;margin-left:-14px;opacity:0;transform:translateX(-6px);transition:opacity 140ms ease,transform 160ms cubic-bezier(.22,1,.36,1),margin-left 160ms cubic-bezier(.22,1,.36,1)!important}
.snav-duo-bar-btn:hover .snav-duo-btn-arrow,.snav-duo-bar-btn:focus-visible .snav-duo-btn-arrow{margin-left:6px;opacity:1;transform:translateX(0)}
@media (prefers-reduced-motion:reduce){.snav-about-title,.snav-about-arrow,.snav-duo-cell,.snav-duo-title,.snav-duo-bar-btn,.snav-duo-media img,.snav-duo-btn-arrow,.snav-duo-arrow-icon{transition:none!important}.snav-about-arrow{transform:none!important}}
.snav-menu.snav-preview-panel{width:700px;max-width:calc(100vw - 24px);display:grid;grid-template-columns:320px minmax(0,1fr);gap:20px;align-items:stretch;padding:16px;border-radius:var(--snav-radius,8px);background:#fff;border:1px solid #cbd5e1;box-shadow:0 16px 40px -12px rgba(15,23,42,.22),0 2px 6px rgba(15,23,42,.06)}
.snav-menu.snav-preview-panel::before{background:#fff;border-left-color:#cbd5e1;border-top-color:#cbd5e1}
.snav-kl-list{position:relative;display:flex;flex-direction:column;gap:0;min-width:0;height:100%;align-self:stretch;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#ffffff}
.snav-pv-item{position:relative;z-index:1;display:flex;align-items:center;gap:12px;flex:1 1 0;min-height:60px;box-sizing:border-box;padding:0 18px;text-decoration:none;outline:none;border:0;border-bottom:1px solid #cbd5e1;border-radius:0;background:transparent;transition:background-color 150ms ease-out,border-color 150ms ease-out}
.snav-pv-item:last-child{border-bottom:0}
.snav-pv-item.is-active,.snav-pv-item:hover{background:#f8fafc!important}
.snav-pv-item:focus-visible{outline:none!important;box-shadow:none!important}
.snav-kl-in{display:flex;align-items:center;gap:12px;min-width:0;flex:1;transform:translateX(0);will-change:transform;transition:transform 200ms cubic-bezier(.22,1,.36,1)}
.snav-pv-item.is-active .snav-kl-in,.snav-pv-item:hover .snav-kl-in{transform:translateX(10px)}
.snav-pv-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;padding-right:40px}
.snav-pv-title{font-size:16px;font-weight:500;line-height:1.3;color:#0f172a!important}
.snav-pv-desc{font-size:13.5px;font-weight:400;line-height:1.4;color:#64748b!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.snav-pv-card{position:relative;display:flex;flex-direction:column;padding:0;border-radius:0;background:#ffffff;text-decoration:none;outline:none;border:0;overflow:hidden}
.snav-pv-card:focus-visible{outline:none!important;box-shadow:0 0 0 2px var(--color-accent-primary)!important}
.snav-pv-media{position:relative;flex:0 0 180px;height:180px;min-height:0;display:grid;overflow:hidden;border:0!important;border-radius:0;background:#e2e8f0}
.snav-pv-photo{grid-area:1/1;display:flex;align-items:center;justify-content:center;overflow:hidden;border:0!important;will-change:opacity;opacity:0;z-index:1;pointer-events:none;transition:opacity 0s linear 220ms}
.snav-pv-photo[data-active="true"]{opacity:1;z-index:2;pointer-events:auto;transition:opacity 220ms ease-out}
.snav-pv-photo img{display:block;width:100%;height:100%;object-fit:cover;transition:transform 400ms cubic-bezier(.22,1,.36,1)}
.snav-pv-card:hover .snav-pv-photo[data-active="true"] img{transform:scale(1.03)}
.snav-pv-caps{display:grid;height:68px}
.snav-pv-cap{grid-area:1/1;position:relative;padding:12px 16px;display:flex;flex-direction:column;min-width:0;will-change:opacity;opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity 90ms ease-in,transform 90ms ease-in}
.snav-pv-cap[data-active="true"]{opacity:1;transform:translateY(0);pointer-events:auto;transition:opacity 160ms ease-out 90ms,transform 160ms ease-out 90ms}
.snav-pv-name{font-size:16px;font-weight:500;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#0f172a!important}
.snav-pv-prodi{margin-top:2px;font-size:13px;line-height:1.4;color:#64748b!important}
.snav-pv-arrow{position:absolute;top:12px;right:12px;z-index:3;pointer-events:none;color:#ffffff!important}
.snav-pv-card:hover .snav-pv-arrow{transform:rotate(0deg)!important}
@media (max-width:949px){.snav-menu.snav-preview-panel{grid-template-columns:minmax(0,1fr)}.snav-pv-card{display:none}}
/* PNFINAL-START */
html .snav-menu.snav-pn-panel{width:700px;max-width:calc(100vw - 24px);display:grid;grid-template-columns:minmax(0,1fr) 232px;grid-template-areas:"tabs tabs" "list preview";column-gap:12px;row-gap:0;padding:16px;align-items:stretch;overflow:visible;border-radius:var(--snav-radius,8px);background:#fff;border:1px solid #cbd5e1;box\x2dshadow:none!important}
html .snav-menu.snav-pn-panel::before{background:#fff;border-left-color:#cbd5e1;border-top-color:#cbd5e1}
html .snav-pn-tabs{grid-area:tabs;display:flex;align-items:center;width:100%;gap:22px;margin:0 0 14px;padding:0;border:0!important;background:transparent}
html .snav-pn-tab{position:relative;flex:0 0 auto;min-width:0;height:auto;margin:0;padding:0;background:transparent;border:0!important;border-radius:0;box\x2dshadow:none;outline:none!important;cursor:pointer;display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;font-family:var(--snav-font,var(--snav-mono));font-size:15px;font-weight:400;color:#64748b;line-height:1.4}
html .snav-pn-tab::before{content:"";display:none;flex:0 0 auto;width:6px;height:6px;border-radius:999px;background:var(--color-accent-primary)}
html .snav-pn-tab[aria-selected="true"]::before{display:block}
html .snav-pn-tab::after{content:none!important;display:none!important}
html .snav-pn-tab-label{display:block;min-width:0}
html .snav-pn-tab[aria-selected="true"],html .snav-pn-tab[aria-selected="true"] .snav-pn-tab-label{color:var(--color-accent-primary)!important;font-weight:500}
html .snav-pn-tab:hover:not([aria-selected="true"]),html .snav-pn-tab:focus-visible:not([aria-selected="true"]),html .snav-pn-tab:hover:not([aria-selected="true"]) .snav-pn-tab-label,html .snav-pn-tab:focus-visible:not([aria-selected="true"]) .snav-pn-tab-label{color:#64748b!important}
html .snav-pn-tab:focus-visible{outline:none!important}
html .snav-pn-body{grid-area:list;display:grid;min-width:0;height:100%;border:0!important;border-radius:0!important;background:transparent!important;overflow:visible!important;padding:0!important;margin:0!important;z-index:auto!important}
html .snav-pn-sub{grid-area:1/1;display:none;min-width:0;height:100%}
html .snav-pn-sub[data-active="true"]{display:block}
html .snav-pn-list{counter-reset:pn-card;display:flex;flex-direction:column;gap:10px;min-width:0;min-height:178px;height:100%}
html .snav-pn-item{counter-increment:pn-card;position:relative;display:flex;align-items:center;box-sizing:border-box;flex:1 1 0;min-height:0;width:100%;padding:16px 64px 16px 18px;border:1px solid #cbd5e1;border-radius:14px;background:#fff;text-decoration:none;outline:none;transition:background-color 180ms ease-out,border-color 180ms ease-out}
html .snav-pn-item:hover,html .snav-pn-item:focus-visible{background:var(--color-accent-soft);border-color:var(--color-accent-primary)}
html .snav-pn-item:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:2px!important}
html .snav-pn-texts{display:block;min-width:0;width:100%;padding-right:0}
html .snav-pn-copy{display:block;min-width:0}
html .snav-pn-copy::before{content:counter(pn-card,decimal-leading-zero);display:block;margin-bottom:6px;font-size:12px;font-weight:500;line-height:1;letter-spacing:0.06em;color:var(--color-accent-primary)}
html .snav-pn-title{display:block;font-size:17px;font-weight:500;line-height:1.25;letter-spacing:-0.01em;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html .snav-pn-desc{display:block;margin-top:4px;font-size:13.5px;font-weight:400;line-height:1.4;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html .snav-pn-item::after{content:"↗";position:absolute;right:16px;top:50%;width:32px;height:32px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--color-accent-primary);border-radius:999px;background:transparent;color:var(--color-accent-primary);font-family:var(--snav-font,var(--snav-mono));font-size:16px;line-height:1;transform:translateY(-50%);transition:background-color 180ms ease-out,border-color 180ms ease-out,color 180ms ease-out,transform 180ms ease-out;pointer-events:none}
html .snav-pn-item:hover::after,html .snav-pn-item:focus-visible::after{background:var(--color-accent-primary);border-color:var(--color-accent-primary);color:#fff;transform:translateY(-50%) translate(2px,-2px)}
html .snav-pn-figure{grid-area:preview;position:relative;display:block;width:100%;height:100%;min-width:0;margin:0;padding:0;border:0!important;border-radius:14px;overflow:visible;background:transparent!important}
html .snav-pn-figure::before{content:"";position:absolute;inset:0;z-index:0;transform:translate(6px,6px);border-radius:14px;background:var(--color-accent-soft)}
html .snav-pn-figure img{position:relative;z-index:1;display:block;width:100%;height:100%;object-fit:cover;object-position:center;border:0!important;border-radius:14px}
@media (max-width:949px){html .snav-menu.snav-pn-panel{grid-template-columns:minmax(0,1fr);grid-template-areas:"tabs" "list"}html .snav-pn-figure{display:none}}
@media (prefers-reduced-motion:reduce){html .snav-pn-item,html .snav-pn-item::after{transition:none!important}html .snav-pn-item:hover::after,html .snav-pn-item:focus-visible::after{transform:translateY(-50%)!important}}
/* PNFINAL-END */
/* PNLOCK-START */
html .snav-menu.snav-pn-panel{--pv2-arrow:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M12 5l7 7-7 7'/%3E%3C/svg%3E")}
html .snav-menu.snav-pn-panel .snav-pn-item::after{content:""!important;position:absolute;right:20px;top:50%;width:26px;height:26px;box-sizing:border-box;display:block;border:0!important;border-radius:0!important;background-color:currentColor;-webkit-mask:var(--pv2-arrow) center/contain no-repeat;mask:var(--pv2-arrow) center/contain no-repeat;transform:translateY(-50%);opacity:1!important;pointer-events:none;transition:transform 180ms ease-out,background-color 180ms ease-out}
html .snav-menu.snav-pn-panel .snav-pn-item:hover::after,html .snav-menu.snav-pn-panel .snav-pn-item:focus-visible::after{transform:translateY(-50%) translateX(4px)}
html .snav-menu.snav-pn-panel .snav-pn-item{transition:background-color 180ms ease-out,border-color 180ms ease-out,color 180ms ease-out}
html .snav-menu.snav-pn-panel .snav-pn-copy::before{content:none!important}

html .snav-menu.snav-pn-panel .snav-pn-list{border:1px solid #cbd5e1;border-radius:16px;overflow:hidden;gap:0;background:#fff}
html .snav-menu.snav-pn-panel .snav-pn-item{padding:18px 72px 18px 22px;border:0!important;border-bottom:1px solid #cbd5e1!important;border-radius:0!important;background:transparent}
html .snav-menu.snav-pn-panel .snav-pn-item:last-child{border-bottom:0!important}
html .snav-menu.snav-pn-panel .snav-pn-item::before{content:"";position:absolute;left:0;top:0;bottom:0;width:0;background:var(--color-accent-primary);transition:width 150ms ease-out}
html .snav-menu.snav-pn-panel .snav-pn-item:hover::before,html .snav-menu.snav-pn-panel .snav-pn-item:focus-visible::before{width:3px}
html .snav-menu.snav-pn-panel .snav-pn-item::after{color:#0f172a}
html .snav-menu.snav-pn-panel .snav-pn-item:hover,html .snav-menu.snav-pn-panel .snav-pn-item:focus-visible{background:#f8fafc}
html .snav-menu.snav-pn-panel .snav-pn-tab::before{content:none!important}
html .snav-menu.snav-pn-panel .snav-pn-tab[aria-selected="true"]{color:#0f172a!important}
html .snav-menu.snav-pn-panel .snav-pn-figure::before{content:none!important}
html .snav-menu.snav-pn-panel .snav-pn-figure img{border:1px solid #cbd5e1;border-radius:16px}

@media (prefers-reduced-motion:reduce){html .snav-menu.snav-pn-panel .snav-pn-item,html .snav-menu.snav-pn-panel .snav-pn-item::before,html .snav-menu.snav-pn-panel .snav-pn-item::after{transition:none!important}html .snav-menu.snav-pn-panel .snav-pn-item:hover::after,html .snav-menu.snav-pn-panel .snav-pn-item:focus-visible::after{transform:translateY(-50%)!important}}
/* PNLOCK-END */
/* PNTUNE-START */
html .snav-menu.snav-pn-panel .snav-pn-item{padding:0 18px}
html .snav-menu.snav-pn-panel .snav-pn-texts{padding-right:40px}
html .snav-menu.snav-pn-panel .snav-pn-title{font-size:16px;font-weight:500;line-height:1.3;letter-spacing:normal}
html .snav-menu.snav-pn-panel .snav-pn-desc{font-size:13.5px;font-weight:400;line-height:1.4;color:#64748b}
html .snav-menu.snav-pn-panel .snav-pn-item::after{width:16px;height:16px;right:20px;top:50%;background-color:#0f172a;color:#0f172a;transform:translateY(-50%)}
html .snav-menu.snav-pn-panel .snav-pn-item:hover::after,html .snav-menu.snav-pn-panel .snav-pn-item:focus-visible::after{transform:translateY(-50%) translateX(4px)}
html .snav-menu.snav-pn-panel .snav-pn-figure,html .snav-menu.snav-pn-panel .snav-pn-figure::before{border-radius:0}
html .snav-menu.snav-pn-panel .snav-pn-figure img{border:1px solid #cbd5e1;border-radius:0}
html .snav-menu.snav-pn-panel .snav-pn-tab{padding:6px 14px;border-radius:8px;background:transparent;color:#64748b;font-size:15px;font-weight:500;line-height:1.4;transition:background-color 160ms ease-out,color 160ms ease-out}
html .snav-menu.snav-pn-panel .snav-pn-tab::before{content:none!important;display:none!important}
html .snav-menu.snav-pn-panel .snav-pn-tab::after{content:none!important;display:none!important}
html .snav-menu.snav-pn-panel .snav-pn-tab[aria-selected="true"]{background:var(--color-accent-soft);color:var(--color-accent-primary)!important;font-weight:500}
html .snav-menu.snav-pn-panel .snav-pn-tab[aria-selected="true"] .snav-pn-tab-label{color:var(--color-accent-primary)!important;font-weight:500}
html .snav-menu.snav-pn-panel .snav-pn-tab:hover:not([aria-selected="true"]),html .snav-menu.snav-pn-panel .snav-pn-tab:focus-visible:not([aria-selected="true"]){background:#f1f5f9;color:#0f172a!important}
html .snav-menu.snav-pn-panel .snav-pn-tab:hover:not([aria-selected="true"]) .snav-pn-tab-label,html .snav-menu.snav-pn-panel .snav-pn-tab:focus-visible:not([aria-selected="true"]) .snav-pn-tab-label{color:#0f172a!important}
@media (prefers-reduced-motion:reduce){html .snav-menu.snav-pn-panel .snav-pn-item,html .snav-menu.snav-pn-panel .snav-pn-item::before,html .snav-menu.snav-pn-panel .snav-pn-item::after,html .snav-menu.snav-pn-panel .snav-pn-tab{transition:none!important}}
/* PNTUNE-END */
/* PNARROW-START */
html .snav-pn-panel .snav-pn-item::after{right:20px!important;width:16px!important;height:16px!important;top:50%!important;transform:none!important;translate:0 -50%!important;rotate:-45deg!important;background-color:#0f172a!important;color:#0f172a!important;transition:rotate 220ms cubic-bezier(0.22,1,0.36,1),translate 220ms cubic-bezier(0.22,1,0.36,1),background-color 180ms ease-out!important}
html.light .snav-pn-panel .snav-pn-item::after{right:20px!important;width:16px!important;height:16px!important;top:50%!important;transform:none!important;translate:0 -50%!important;rotate:-45deg!important;background-color:#0f172a!important;color:#0f172a!important;transition:rotate 220ms cubic-bezier(0.22,1,0.36,1),translate 220ms cubic-bezier(0.22,1,0.36,1),background-color 180ms ease-out!important}
html:not(.light) .snav-pn-panel .snav-pn-item::after{right:20px!important;width:16px!important;height:16px!important;top:50%!important;transform:none!important;translate:0 -50%!important;rotate:-45deg!important;background-color:#0f172a!important;color:#0f172a!important;transition:rotate 220ms cubic-bezier(0.22,1,0.36,1),translate 220ms cubic-bezier(0.22,1,0.36,1),background-color 180ms ease-out!important}
@media (hover:hover){html .snav-pn-panel .snav-pn-item:hover::after{transform:none!important;rotate:0deg!important;translate:4px -50%!important}html.light .snav-pn-panel .snav-pn-item:hover::after{transform:none!important;rotate:0deg!important;translate:4px -50%!important}html:not(.light) .snav-pn-panel .snav-pn-item:hover::after{transform:none!important;rotate:0deg!important;translate:4px -50%!important}}
html .snav-pn-panel .snav-pn-item:focus-visible::after{transform:none!important;rotate:0deg!important;translate:4px -50%!important}
html.light .snav-pn-panel .snav-pn-item:focus-visible::after{transform:none!important;rotate:0deg!important;translate:4px -50%!important}
html:not(.light) .snav-pn-panel .snav-pn-item:focus-visible::after{transform:none!important;rotate:0deg!important;translate:4px -50%!important}
@media (prefers-reduced-motion:reduce){html .snav-pn-panel .snav-pn-item::after{transition:none!important}html.light .snav-pn-panel .snav-pn-item::after{transition:none!important}html:not(.light) .snav-pn-panel .snav-pn-item::after{transition:none!important}}
/* PNARROW-END */
/* TABLOCK-START */
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs{grid-area:tabs!important;position:relative!important;display:grid!important;grid-template-columns:1fr 1fr!important;align-items:stretch!important;column-gap:0!important;row-gap:0!important;width:100%!important;margin:0 0 14px!important;padding:0!important;border:0!important;border-bottom:1px solid #e2e8f0!important;border-radius:0!important;background:transparent!important;counter-reset:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs{grid-area:tabs!important;position:relative!important;display:grid!important;grid-template-columns:1fr 1fr!important;align-items:stretch!important;column-gap:0!important;row-gap:0!important;width:100%!important;margin:0 0 14px!important;padding:0!important;border:0!important;border-bottom:1px solid #e2e8f0!important;border-radius:0!important;background:transparent!important;counter-reset:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs{grid-area:tabs!important;position:relative!important;display:grid!important;grid-template-columns:1fr 1fr!important;align-items:stretch!important;column-gap:0!important;row-gap:0!important;width:100%!important;margin:0 0 14px!important;padding:0!important;border:0!important;border-bottom:1px solid #e2e8f0!important;border-radius:0!important;background:transparent!important;counter-reset:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab{position:relative!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;flex:1 1 0!important;min-width:0!important;min-height:40px!important;height:auto!important;margin:0!important;padding:10px 14px!important;border:0!important;border-bottom:0!important;border-radius:0!important;background:transparent!important;color:#64748b!important;font-family:var(--snav-font,var(--snav-mono))!important;font-size:15px!important;font-weight:500!important;line-height:1.4!important;text-align:center!important;text-decoration:none!important;cursor:pointer!important;outline:none!important;transform:none!important;transition:color 300ms cubic-bezier(0.65,0,0.35,1)!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab{position:relative!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;flex:1 1 0!important;min-width:0!important;min-height:40px!important;height:auto!important;margin:0!important;padding:10px 14px!important;border:0!important;border-bottom:0!important;border-radius:0!important;background:transparent!important;color:#64748b!important;font-family:var(--snav-font,var(--snav-mono))!important;font-size:15px!important;font-weight:500!important;line-height:1.4!important;text-align:center!important;text-decoration:none!important;cursor:pointer!important;outline:none!important;transform:none!important;transition:color 300ms cubic-bezier(0.65,0,0.35,1)!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab{position:relative!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;flex:1 1 0!important;min-width:0!important;min-height:40px!important;height:auto!important;margin:0!important;padding:10px 14px!important;border:0!important;border-bottom:0!important;border-radius:0!important;background:transparent!important;color:#94a3b8!important;font-family:var(--snav-font,var(--snav-mono))!important;font-size:15px!important;font-weight:500!important;line-height:1.4!important;text-align:center!important;text-decoration:none!important;cursor:pointer!important;outline:none!important;transform:none!important;transition:color 300ms cubic-bezier(0.65,0,0.35,1)!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"],html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"]:hover,html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"]:focus-visible{color:var(--color-accent-primary)!important;font-weight:500!important;background:transparent!important;border:0!important;border-bottom:0!important;margin-bottom:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"],html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"]:hover,html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"]:focus-visible{color:var(--color-accent-primary)!important;font-weight:500!important;background:transparent!important;border:0!important;border-bottom:0!important;margin-bottom:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"],html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"]:hover,html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"]:focus-visible{color:var(--color-accent-primary)!important;font-weight:500!important;background:transparent!important;border:0!important;border-bottom:0!important;margin-bottom:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label,html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label:hover,html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label:focus-visible{color:var(--color-accent-primary)!important;font-weight:500!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label,html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label:hover,html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label:focus-visible{color:var(--color-accent-primary)!important;font-weight:500!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label,html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label:hover,html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab[aria-selected="true"] .snav-pn-tab-label.snav-pn-tab-label:focus-visible{color:var(--color-accent-primary)!important;font-weight:500!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:hover:not([aria-selected="true"]),html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:focus-visible:not([aria-selected="true"]){color:#334155!important;font-weight:500!important;background:transparent!important;border-bottom:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:hover:not([aria-selected="true"]),html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:focus-visible:not([aria-selected="true"]){color:#334155!important;font-weight:500!important;background:transparent!important;border-bottom:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:hover:not([aria-selected="true"]),html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:focus-visible:not([aria-selected="true"]){color:#e2e8f0!important;font-weight:500!important;background:transparent!important;border-bottom:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:hover:not([aria-selected="true"]) .snav-pn-tab-label.snav-pn-tab-label,html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:focus-visible:not([aria-selected="true"]) .snav-pn-tab-label.snav-pn-tab-label{color:#334155!important;font-weight:500!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:hover:not([aria-selected="true"]) .snav-pn-tab-label.snav-pn-tab-label,html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:focus-visible:not([aria-selected="true"]) .snav-pn-tab-label.snav-pn-tab-label{color:#334155!important;font-weight:500!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:hover:not([aria-selected="true"]) .snav-pn-tab-label.snav-pn-tab-label,html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab.snav-pn-tab:focus-visible:not([aria-selected="true"]) .snav-pn-tab-label.snav-pn-tab-label{color:#e2e8f0!important;font-weight:500!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab::before{content:none!important;display:none!important;width:0!important;height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab::before{content:none!important;display:none!important;width:0!important;height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab::before{content:none!important;display:none!important;width:0!important;height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab[aria-selected="true"]::before{content:none!important;display:none!important;width:0!important;height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab[aria-selected="true"]::before{content:none!important;display:none!important;width:0!important;height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab[aria-selected="true"]::before{content:none!important;display:none!important;width:0!important;height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs::after{content:""!important;position:absolute!important;left:0!important;right:auto!important;bottom:-1px!important;width:50%!important;height:2px!important;box-sizing:border-box!important;border:0!important;border-radius:0!important;background:var(--color-accent-primary)!important;transform:none!important;translate:0 0!important;transition:translate 420ms cubic-bezier(0.65,0,0.35,1)!important;will-change:translate!important;backface-visibility:hidden!important;pointer-events:none!important;z-index:1!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs::after{content:""!important;position:absolute!important;left:0!important;right:auto!important;bottom:-1px!important;width:50%!important;height:2px!important;box-sizing:border-box!important;border:0!important;border-radius:0!important;background:var(--color-accent-primary)!important;transform:none!important;translate:0 0!important;transition:translate 420ms cubic-bezier(0.65,0,0.35,1)!important;will-change:translate!important;backface-visibility:hidden!important;pointer-events:none!important;z-index:1!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs::after{content:""!important;position:absolute!important;left:0!important;right:auto!important;bottom:-1px!important;width:50%!important;height:2px!important;box-sizing:border-box!important;border:0!important;border-radius:0!important;background:var(--color-accent-primary)!important;transform:none!important;translate:0 0!important;transition:translate 420ms cubic-bezier(0.65,0,0.35,1)!important;will-change:translate!important;backface-visibility:hidden!important;pointer-events:none!important;z-index:1!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs:has(.snav-pn-tab[aria-selected="true"]:last-child)::after{translate:100% 0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs:has(.snav-pn-tab[aria-selected="true"]:last-child)::after{translate:100% 0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs:has(.snav-pn-tab[aria-selected="true"]:last-child)::after{translate:100% 0!important}
@media (prefers-reduced-motion:reduce){html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs::after{transition:none!important}html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs::after{transition:none!important}html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs::after{transition:none!important}html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab{transition:none!important}html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab{transition:none!important}html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-tabs .snav-pn-tab{transition:none!important}}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:hover{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:hover{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:hover{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.active{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.active{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.active{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[aria-current]{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[aria-current]{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[aria-current]{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[data-active-item="true"]{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[data-active-item="true"]{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[data-active-item="true"]{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.is-hover{background-image:none!important;padding-left:18px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.is-hover{background-image:none!important;padding-left:18px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.is-hover{background-image:none!important;padding-left:18px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:hover::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:hover::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:hover::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.active::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.active::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.active::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[aria-current]::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[aria-current]::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[aria-current]::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[data-active-item="true"]::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[data-active-item="true"]::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item[data-active-item="true"]::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.is-hover::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.is-hover::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.is-hover::before{content:none!important;display:none!important;width:0!important;height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:transparent!important;background-image:none!important;border-left:0!important;box-shadow:none!important;transform:none!important;pointer-events:none!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
/* TABLOCK-END */
/* PNSQUARE-START */
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-list.snav-pn-list{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-list.snav-pn-list{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-list.snav-pn-list{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:hover{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:hover{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:hover{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:focus-visible{border-radius:0!important;outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:focus-visible{border-radius:0!important;outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:focus-visible{border-radius:0!important;outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:first-child{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:first-child{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:first-child{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:last-child{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:last-child{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item:last-child{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item.active{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item.active{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item.active{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item[aria-current]{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item[aria-current]{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item[aria-current]{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item[data-active-item="true"]{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item[data-active-item="true"]{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item[data-active-item="true"]{border-radius:0!important}
html .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item.is-hover{border-radius:0!important}
html.light .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item.is-hover{border-radius:0!important}
html:not(.light) .snav-pn-panel.snav-pn-panel.snav-pn-panel .snav-pn-item.snav-pn-item.is-hover{border-radius:0!important}
/* PNSQUARE-END */
/* KRSQUARE-START */
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list{border-radius:0!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item{border-radius:0!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:hover{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:hover{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:hover{border-radius:0!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:focus-visible{border-radius:0!important;outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:focus-visible{border-radius:0!important;outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:focus-visible{border-radius:0!important;outline:2px solid var(--color-accent-primary)!important;outline-offset:-2px!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:first-child{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:first-child{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:first-child{border-radius:0!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:last-child{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:last-child{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item:last-child{border-radius:0!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item.is-active{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item.is-active{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item.is-active{border-radius:0!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item[aria-current]{border-radius:0!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item[aria-current]{border-radius:0!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list .snav-pv-item.snav-pv-item[aria-current]{border-radius:0!important}
/* KRSQUARE-END */
/* KRHOVARROW-START */
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item{padding-right:40px!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item{padding-right:40px!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item{padding-right:40px!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{position:absolute!important;right:20px!important;top:50%!important;width:16px!important;height:16px!important;margin:0!important;color:#0f172a!important;background:none!important;pointer-events:none!important;opacity:0!important;transform:none!important;rotate:0deg!important;translate:-8px -50%!important;transition:opacity 160ms ease-out,translate 220ms cubic-bezier(.22,1,.36,1)!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{position:absolute!important;right:20px!important;top:50%!important;width:16px!important;height:16px!important;margin:0!important;color:#0f172a!important;background:none!important;pointer-events:none!important;opacity:0!important;transform:none!important;rotate:0deg!important;translate:-8px -50%!important;transition:opacity 160ms ease-out,translate 220ms cubic-bezier(.22,1,.36,1)!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{position:absolute!important;right:20px!important;top:50%!important;width:16px!important;height:16px!important;margin:0!important;color:#f1f5f9!important;background:none!important;pointer-events:none!important;opacity:0!important;transform:none!important;rotate:0deg!important;translate:-8px -50%!important;transition:opacity 160ms ease-out,translate 220ms cubic-bezier(.22,1,.36,1)!important}
@media (hover:hover){
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item:hover .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item:hover .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item:hover .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
}
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item.is-active .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item.is-active .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item.is-active .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item:focus-visible .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item:focus-visible .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item:focus-visible .snav-kl-harrow.snav-kl-harrow{opacity:1!important;translate:0 -50%!important}
@media (hover:none){
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{opacity:0!important;translate:-8px -50%!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{opacity:0!important;translate:-8px -50%!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{opacity:0!important;translate:-8px -50%!important}
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item.is-active .snav-kl-harrow.snav-kl-harrow{opacity:0!important;translate:-8px -50%!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item.is-active .snav-kl-harrow.snav-kl-harrow{opacity:0!important;translate:-8px -50%!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item.is-active .snav-kl-harrow.snav-kl-harrow{opacity:0!important;translate:-8px -50%!important}
}
@media (prefers-reduced-motion:reduce){
html .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{transition:none!important}
html.light .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{transition:none!important}
html:not(.light) .snav-preview-panel.snav-preview-panel .snav-kl-list.snav-kl-list .snav-pv-item.snav-pv-item .snav-kl-harrow.snav-kl-harrow{transition:none!important}
}
/* KRHOVARROW-END */
/* ZALOCK-START */
html .snav-zona .snav-mm-div{display:none!important}
html .snav-zona .snav-mm-item{position:relative;transition:color 160ms ease-out,background-color 160ms ease-out,border-color 160ms ease-out!important}
html .snav-zona .snav-mm-list{gap:8px}
html .snav-zona .snav-mm-item{height:auto;padding:12px 16px;border:1px solid #cbd5e1;border-radius:12px;font-size:16px!important}
html .snav-zona .snav-mm-item.is-hover{background:var(--color-accent-soft)!important;border-color:var(--color-accent-primary)!important;color:var(--color-accent-primary)!important;font-weight:500!important}
html .snav-zona .snav-mm-title{font-size:22px!important}
html .snav-zona .snav-mm-tags span{border:1px solid #cbd5e1!important;background:#fff!important;border-radius:10px!important;color:#0f172a!important}
@media (prefers-reduced-motion:reduce){html .snav-zona,html .snav-zona *,html .snav-zona *::before,html .snav-zona *::after{transition:none!important;transform:none!important}}
/* ZALOCK-END */
/* ZATUNE-START */
html .snav-zona .snav-mm-item svg{position:absolute;right:16px;top:50%;margin-top:-8px;width:16px;height:16px;color:#0f172a!important;pointer-events:none;flex:none}
html .snav-zona .snav-mm-item.is-hover svg,html .snav-zona .snav-mm-item:hover svg,html .snav-zona .snav-mm-item:focus-visible svg{color:var(--color-accent-primary)!important}
html .snav-zona .snav-mm-title svg{width:16px;height:16px;flex:none;color:inherit!important;stroke:currentColor!important}
html .snav-zona .snav-mm-img{border-radius:0!important;border:1px solid #e2e8f0!important}
html .snav-zona .snav-mm-img img{border-radius:0!important}
/* ZATUNE-END */
/* ZAMERGE-START */
html .snav-zona .snav-mm-list.snav-mm-list,html.light .snav-zona .snav-mm-list.snav-mm-list,html:not(.light) .snav-zona .snav-mm-list.snav-mm-list{display:flex!important;flex-direction:column!important;gap:0!important;border:1px solid #cbd5e1!important;border-radius:12px!important;overflow:hidden!important;background:#fff!important;align-self:start!important;min-height:0!important;max-height:none!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{display:flex!important;align-items:center!important;position:relative!important;min-height:58px!important;height:auto!important;margin:0!important;padding:0 16px 0 18px!important;border:0!important;border-radius:0!important;background:transparent!important;gap:0!important;font-size:16px!important;font-weight:500!important;color:#334155!important;text-decoration:none!important;box-sizing:border-box!important;transition:background-color 160ms ease-out,color 160ms ease-out!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover,html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible{background:var(--color-accent-soft)!important;color:var(--color-accent-primary)!important;font-weight:600!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg{position:absolute!important;right:16px!important;top:50%!important;margin-top:0!important;translate:0 -50%!important;transform:none!important;width:16px!important;height:16px!important;color:#94a3b8!important;pointer-events:none!important;flex:none!important;transition:translate 180ms cubic-bezier(0.22,1,0.36,1),color 160ms ease-out!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover svg,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover svg,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover svg,html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover svg,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover svg,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover svg,html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible svg,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible svg,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible svg{color:var(--color-accent-primary)!important;translate:3px -50%!important}
@media (prefers-reduced-motion:reduce){html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{transition:none!important}html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg{transition:none!important}}
html:not(.light) .snav-zona .snav-mm-list.snav-mm-list{border-color:#334155!important;background:#0f172a!important}
html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{color:#cbd5e1!important}
html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible{background:var(--color-accent-soft)!important;color:var(--color-accent-primary)!important}
/* ZAMERGE-END */
/* ZAFIX-START */
html .snav-menu.snav-menu.snav-zona,html.light .snav-menu.snav-menu.snav-zona,html:not(.light) .snav-menu.snav-menu.snav-zona{grid-template-columns:230px 1px minmax(0,1fr) 300px!important;column-gap:24px!important;width:920px!important;max-width:calc(100vw - 32px)!important;box-sizing:border-box!important}
html .snav-zona.snav-zona .snav-mm-side.snav-mm-side,html.light .snav-zona.snav-zona .snav-mm-side.snav-mm-side,html:not(.light) .snav-zona.snav-zona .snav-mm-side.snav-mm-side{min-width:230px!important;width:230px!important;max-width:230px!important}
html .snav-zona.snav-zona .snav-mm-list.snav-mm-list,html.light .snav-zona.snav-zona .snav-mm-list.snav-mm-list,html:not(.light) .snav-zona.snav-zona .snav-mm-list.snav-mm-list{min-width:230px!important;width:230px!important;max-width:230px!important;box-sizing:border-box!important}
@media (prefers-reduced-motion:reduce){html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{transition:none!important}
}html:not(.light) .snav-zona.snav-zona .snav-mm-list.snav-mm-list{border-color:#334155!important;background:#0f172a!important}
html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{color:#cbd5e1!important}
html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover{background:var(--color-accent-soft)!important;color:var(--color-accent-primary)!important}
/* ZAFIX-END */
/* ZALOCK2-START */
html .snav-zona.snav-zona .snav-mm-list.snav-mm-list,html.light .snav-zona.snav-zona .snav-mm-list.snav-mm-list,html:not(.light) .snav-zona.snav-zona .snav-mm-list.snav-mm-list{display:flex!important;flex-direction:column!important;gap:0!important;border:0!important;border-top:0!important;border-right:0!important;border-bottom:0!important;border-left:0!important;border-radius:0!important;background:transparent!important;border-block:0!important;box-shadow:none!important;background-image:none!important;padding:0!important;margin:0!important;min-width:230px!important;width:230px!important;max-width:230px!important;box-sizing:border-box!important;overflow:visible!important;align-self:start!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{display:flex!important;align-items:center!important;justify-content:flex-start!important;position:relative!important;min-height:52px!important;height:auto!important;margin:0!important;padding:0!important;border:0!important;border-top:0!important;border-right:0!important;border-bottom:0!important;border-left:0!important;border-block:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;background-image:none!important;color:#94a3b8!important;font-size:22px!important;font-weight:600!important;line-height:1.2!important;white-space:nowrap!important;text-decoration:none!important;gap:0!important;box-sizing:border-box!important;transition:color 160ms ease-out!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover{color:#0f172a!important;background:transparent!important;border-color:transparent!important;border-top:0!important;border-bottom:0!important;border-block:0!important;box-shadow:none!important;background-image:none!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:4px!important}
html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item svg{display:none!important;width:0!important;height:0!important;min-width:0!important;max-width:0!important;overflow:hidden!important}
@media (prefers-reduced-motion:reduce){html .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html.light .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{transition:none!important}
}html:not(.light) .snav-zona.snav-zona .snav-mm-list.snav-mm-list{border-color:transparent!important;background:transparent!important;box-shadow:none!important;background-image:none!important}
html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item{color:#64748b!important}
html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item.is-hover,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:focus-visible,html:not(.light) .snav-zona .snav-mm-list .snav-mm-item.snav-mm-item:hover{color:#f1f5f9!important;background:transparent!important;border-top:0!important;border-bottom:0!important;border-block:0!important;box-shadow:none!important;background-image:none!important}
/* ZALOCK2-END */
/* ZAARROW-START */
html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title svg,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title svg,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title svg{color:inherit!important;stroke:currentColor!important}
html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title.active svg,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title.active svg,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title.active svg,html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title.is-active svg,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title.is-active svg,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title.is-active svg,html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title:hover svg,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title:hover svg,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title:hover svg,html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title:focus-visible svg,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title:focus-visible svg,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-title.snav-mm-title:focus-visible svg{color:inherit!important;stroke:currentColor!important}
/* ZAARROW-END */
/* NAVCLICK-START */
html .snav-dd>.snav-link.snav-link,html.light .snav-dd>.snav-link.snav-link,html:not(.light) .snav-dd>.snav-link.snav-link{cursor:pointer!important;transition:color 160ms ease-out!important}
html .snav-dd.is-open>.snav-link.snav-link,html.light .snav-dd.is-open>.snav-link.snav-link,html:not(.light) .snav-dd.is-open>.snav-link.snav-link{color:var(--color-accent-primary)!important}
html .snav-dd>.snav-link.snav-link:focus-visible,html.light .snav-dd>.snav-link.snav-link:focus-visible,html:not(.light) .snav-dd>.snav-link.snav-link:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:4px!important}
@media (prefers-reduced-motion:reduce){html .snav-dd>.snav-link.snav-link,html.light .snav-dd>.snav-link.snav-link,html:not(.light) .snav-dd>.snav-link.snav-link{transition:none!important}}
/* NAVCLICK-END */
/* NAVANIM2-START */
html .snav-dd>.snav-link.snav-link,html.light .snav-dd>.snav-link.snav-link,html:not(.light) .snav-dd>.snav-link.snav-link{transition:color 200ms cubic-bezier(0.22,1,0.36,1)!important}
html .snav-dd>.snav-menu.snav-menu,html.light .snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd>.snav-menu.snav-menu{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transform:none!important;translate:0 -20px!important;animation:none!important;transition:opacity 360ms cubic-bezier(0.4, 0, 0.2, 1),translate 360ms cubic-bezier(0.4, 0, 0.2, 1),visibility 0s linear 360ms!important;will-change:auto!important}
html .snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.is-open>.snav-menu.snav-menu{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important;translate:0 0!important;animation:none!important;transition:opacity 480ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,translate 480ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,visibility 0s linear 0s!important;will-change:opacity,translate!important}
@media (prefers-reduced-motion:reduce){html .snav-dd>.snav-link.snav-link,html.light .snav-dd>.snav-link.snav-link,html:not(.light) .snav-dd>.snav-link.snav-link{transition:none!important}html .snav-dd>.snav-menu.snav-menu,html.light .snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd>.snav-menu.snav-menu{transition:none!important;translate:0 -20px!important;visibility:hidden!important;will-change:auto!important}html .snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.is-open>.snav-menu.snav-menu{opacity:1!important;visibility:visible!important;translate:0 0!important;will-change:auto!important}}
@media (hover:none){html .snav-dd>.snav-menu.snav-menu,html.light .snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd>.snav-menu.snav-menu{transition:opacity 360ms cubic-bezier(0.4, 0, 0.2, 1),translate 360ms cubic-bezier(0.4, 0, 0.2, 1),visibility 0s linear 360ms!important}html .snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.is-open>.snav-menu.snav-menu{transition:opacity 480ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,translate 480ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,visibility 0s linear 0s!important}}
/* NAVANIM2-END */
/* NAVSLIDE-START */
@keyframes snav-switch-content-in{from{opacity:0}to{opacity:1}}
html .snav-dd.snav-dd>.snav-menu.snav-menu,html.light .snav-dd.snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd>.snav-menu.snav-menu{opacity:1!important;visibility:hidden!important;pointer-events:none!important;transform:translateY(-24px)!important;translate:0 0!important;clip-path:inset(0 0 100% 0 round var(--snav-radius,8px))!important;animation:none!important;transition:transform 360ms cubic-bezier(0.4,0,1,1),clip-path 360ms cubic-bezier(0.4,0,1,1),visibility 0s linear 360ms!important;will-change:transform,clip-path!important;z-index:59!important}
html .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateY(0)!important;translate:0 0!important;clip-path:inset(0 0 0 0 round var(--snav-radius,8px))!important;animation:none!important;transition:transform 480ms cubic-bezier(0.22,1,0.36,1) 80ms,clip-path 480ms cubic-bezier(0.22,1,0.36,1) 80ms,visibility 0s linear 0s!important;will-change:transform,clip-path!important;z-index:60!important}
html nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu{opacity:1!important;visibility:hidden!important;pointer-events:none!important;transform:translateY(0)!important;translate:0 0!important;clip-path:inset(0 0 0 0 round var(--snav-radius,8px))!important;animation:none!important;transition:none!important;will-change:auto!important;z-index:59!important}
html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateY(0)!important;translate:0 0!important;clip-path:inset(0 0 0 0 round var(--snav-radius,8px))!important;animation:none!important;transition:none!important;will-change:auto!important;z-index:60!important}
html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu>*,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu>*,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu>*{animation:snav-switch-content-in 150ms linear both!important;transition:none!important}
html nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu>*,html.light nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu>*,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu>*{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce),(hover:none){html .snav-dd.snav-dd>.snav-menu.snav-menu,html.light .snav-dd.snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd>.snav-menu.snav-menu{opacity:1!important;visibility:hidden!important;pointer-events:none!important;transform:none!important;translate:0 0!important;clip-path:none!important;animation:none!important;transition:none!important;will-change:auto!important;z-index:59!important}html .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important;translate:0 0!important;clip-path:none!important;animation:none!important;transition:none!important;will-change:auto!important;z-index:60!important}html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu>*,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu>*,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu>*{animation:none!important;transition:none!important}}
/* NAVSLIDE-END */
/* ZAFADE-START */
html .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img,html.light .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img,html:not(.light) .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;border-radius:0!important;filter:saturate(.8)!important;animation:none!important;opacity:0!important;pointer-events:none!important;will-change:opacity!important;transition:opacity 260ms cubic-bezier(0.22,1,0.36,1)!important}
html .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img.is-active,html.light .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img.is-active,html:not(.light) .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img.is-active{opacity:1!important;pointer-events:auto!important}
html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto!important;grid-auto-flow:row!important;align-items:stretch!important;justify-items:stretch!important;width:100%!important;min-width:0!important;flex:1 1 auto!important}
html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item{grid-area:1/1!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;align-self:stretch!important;min-width:0!important;height:100%!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity 120ms ease-out,visibility 0s linear 120ms!important}
html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item.is-active,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item.is-active,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item.is-active{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transition:opacity 200ms ease-out 60ms,visibility 0s linear 0s!important}
@media (prefers-reduced-motion:reduce),(hover:none){html .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img,html.light .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img,html:not(.light) .snav-zona.snav-zona .snav-mm-img.snav-mm-img .snav-zona-img.snav-zona-img{transition:none!important}html .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item,html.light .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item,html:not(.light) .snav-zona.snav-zona .snav-mm-body.snav-mm-body .snav-mm-preview.snav-mm-preview .snav-mm-preview-item.snav-mm-preview-item{transition:none!important}}
/* ZAFADE-END */
/* NAVHOVLOCK-START */
html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link{position:relative!important;isolation:isolate!important;background:transparent!important;border-radius:0!important;color:#334155!important;opacity:1!important;transition:color 200ms cubic-bezier(0.22,1,0.36,1),opacity 200ms cubic-bezier(0.22,1,0.36,1)!important}
html .snav-nav.snav-nav .snav-dd.snav-dd:not(:hover):not(:focus-visible):not(.is-open)>.snav-link.snav-link,html.light .snav-nav.snav-nav .snav-dd.snav-dd:not(:hover):not(:focus-visible):not(.is-open)>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd:not(:hover):not(:focus-visible):not(.is-open)>.snav-link.snav-link{color:#334155!important;opacity:1!important}
html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::before,html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::before,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::before,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after{content:""!important;position:absolute!important;display:block!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:0!important;height:0!important;background:transparent!important;border-radius:0!important;opacity:0!important;scale:1 1!important;translate:0 0!important;transform:none!important;z-index:-1!important;pointer-events:none!important;box-shadow:none!important;transition:none!important}
@media (hover:hover){html .snav-nav.snav-nav:has(.snav-dd.snav-dd:hover) .snav-dd.snav-dd:not(:hover):not(:focus-visible):not(.is-open):not([aria-expanded="true"])>.snav-link.snav-link,html.light .snav-nav.snav-nav:has(.snav-dd.snav-dd:hover) .snav-dd.snav-dd:not(:hover):not(:focus-visible):not(.is-open):not([aria-expanded="true"])>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav:has(.snav-dd.snav-dd:hover) .snav-dd.snav-dd:not(:hover):not(:focus-visible):not(.is-open):not([aria-expanded="true"])>.snav-link.snav-link{opacity:0.45!important}}
html .snav-nav.snav-nav:has(.snav-dd.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open):not(:hover):not(:focus-visible):not([aria-expanded="true"])>.snav-link.snav-link,html.light .snav-nav.snav-nav:has(.snav-dd.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open):not(:hover):not(:focus-visible):not([aria-expanded="true"])>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav:has(.snav-dd.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open):not(:hover):not(:focus-visible):not([aria-expanded="true"])>.snav-link.snav-link{opacity:0.45!important}
@media (hover:hover){html .snav-nav.snav-nav .snav-dd.snav-dd:hover>.snav-link.snav-link,html.light .snav-nav.snav-nav .snav-dd.snav-dd:hover>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd:hover>.snav-link.snav-link{color:#0f172a!important;opacity:1!important}html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd:hover>.snav-link.snav-link{color:#f1f5f9!important}}
html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html.light .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible{color:#0f172a!important;opacity:1!important}
html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible{color:#f1f5f9!important}
@media (hover:none){html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html.light .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible{color:#0f172a!important;opacity:1!important}html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link[aria-expanded="true"],html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link:focus-visible{color:#f1f5f9!important}}
@media (prefers-reduced-motion:reduce){html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link{transition:none!important}}
/* NAVHOVLOCK-END */
/* NAVGAP-START */
@media (min-width:950px){html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after{content:""!important;position:absolute!important;display:block!important;inset:auto!important;top:0!important;right:-12px!important;bottom:auto!important;left:-12px!important;width:auto!important;height:100%!important;min-height:0!important;max-height:100%!important;background:transparent!important;border:0!important;border-radius:0!important;opacity:0!important;scale:1 1!important;translate:0 0!important;transform:none!important;z-index:0!important;pointer-events:auto!important;transition:none!important}}
@media (min-width:1200px){html .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after,html.light .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd>.snav-link.snav-link::after{right:-14px!important;left:-14px!important}}
/* NAVGAP-END */
/* NAVHOVERFIX-START */
html .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html.light .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu{pointer-events:none!important}
html .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu::before,html .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu::after,html.light .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu::before,html.light .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu::after,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu::before,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu::after{content:none!important;pointer-events:none!important}
html .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-menu.snav-menu::after,html.light .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-menu.snav-menu::after,html:not(.light) .snav-nav.snav-nav .snav-dd.snav-dd.is-open>.snav-menu.snav-menu::after{content:""!important;position:absolute!important;display:block!important;inset:auto!important;top:-28px!important;right:0!important;bottom:auto!important;left:0!important;width:auto!important;height:28px!important;min-height:0!important;max-height:28px!important;background:transparent!important;border:0!important;border-radius:0!important;opacity:0!important;scale:1 1!important;translate:0 0!important;transform:none!important;pointer-events:auto!important;transition:none!important;z-index:1!important}
/* NAVHOVERFIX-END */
  /* TNLOCK-START */
html .snav-menu.snav-about-panel.snav-about-panel,html.light .snav-menu.snav-about-panel.snav-about-panel,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel{box-sizing:border-box!important;width:700px!important;max-width:calc(100vw - 24px)!important;overflow-x:hidden!important;overflow-y:visible!important;display:grid!important;grid-template-columns:250px minmax(0,1fr)!important;gap:24px!important;align-items:stretch!important;padding:20px!important;border:1px solid #cbd5e1!important;border-radius:var(--snav-radius,8px)!important;background:#ffffff!important;box-shadow:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-media.snav-about-media,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-media.snav-about-media,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-media.snav-about-media{min-height:240px!important;overflow:hidden!important;border:1px solid #e2e8f0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-media img,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-media img,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-media img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;border-radius:0!important;transform:none!important;transition:transform 170ms ease-out!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-body.snav-about-body,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-body.snav-about-body,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-body.snav-about-body{display:flex!important;flex-direction:column!important;grid-template-columns:none!important;grid-auto-flow:row!important;gap:0!important;min-width:0!important;box-shadow:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-label.snav-about-label,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-label.snav-about-label,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-label.snav-about-label{order:0!important;grid-column:auto!important;grid-row:auto!important;margin-bottom:8px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#64748b!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row{order:0!important;grid-column:auto!important;grid-row:auto!important;grid-template-columns:none!important;display:flex!important;align-items:center!important;justify-content:space-between!important;box-sizing:border-box!important;position:relative!important;margin:0!important;padding:10px 28px 10px 0!important;border:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important;color:#0f172a!important;text-decoration:none!important;transition:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:last-child,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:last-child,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:last-child{border-bottom:0!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-text.snav-about-text,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-text.snav-about-text,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-text.snav-about-text{display:flex!important;flex-direction:row!important;align-items:center!important;gap:14px!important;min-width:0!important;padding-right:0!important;transform:none!important;translate:0 0!important;transition:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon{display:grid!important;place-items:center!important;box-sizing:border-box!important;flex:0 0 40px!important;width:40px!important;height:40px!important;min-width:40px!important;margin-top:0!important;padding:10px!important;border:0!important;border-radius:10px!important;background:#f1f5f9!important;color:#334155!important;transform:none!important;translate:0 0!important;transition:background-color 180ms ease-out,color 180ms ease-out,translate 220ms cubic-bezier(0.22,1,0.36,1)!important;will-change:background-color,color,translate!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-copy.snav-about-copy,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-copy.snav-about-copy,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-copy.snav-about-copy{display:flex!important;flex-direction:column!important;min-width:0!important;flex:1 1 auto!important;transform:none!important;translate:0 0!important;transition:translate 220ms cubic-bezier(0.22,1,0.36,1)!important;will-change:translate!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title{display:block!important;font-size:16px!important;font-weight:600!important;line-height:1.3!important;color:#0f172a!important;white-space:normal!important;transform:none!important;transition:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc{display:block!important;max-height:none!important;overflow:visible!important;opacity:1!important;font-size:13.5px!important;font-weight:400!important;line-height:1.45!important;color:#64748b!important;white-space:normal!important;text-align:left!important;transform:none!important;transition:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{display:block!important;position:absolute!important;right:4px!important;top:50%!important;margin-top:0!important;width:16px!important;height:16px!important;color:#0f172a!important;pointer-events:none!important;opacity:0!important;transform:none!important;rotate:-45deg!important;translate:0 -50%!important;will-change:opacity,rotate,translate!important;transition:opacity 160ms ease-out,rotate 220ms cubic-bezier(0.22,1,0.36,1),translate 220ms cubic-bezier(0.22,1,0.36,1)!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:2px!important}
@media (hover:hover){html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon{translate:4px 0!important;background:#0f172a!important;color:#fff!important}html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-copy.snav-about-copy,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-copy.snav-about-copy,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-copy.snav-about-copy,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-copy.snav-about-copy,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-copy.snav-about-copy,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-copy.snav-about-copy{translate:4px 0!important}html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow{opacity:1!important;rotate:0deg!important;translate:4px -50%!important}}
@media (hover:none){html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{opacity:0!important;rotate:0deg!important;translate:0 -50%!important}}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel{background:var(--snav-dark-bg,var(--snav-bg,#0f172a))!important;border-color:#334155!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-media.snav-about-media{border-color:#1e293b!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-label.snav-about-label{color:#94a3b8!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row{color:#f1f5f9!important;border-color:#1e293b!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title{color:#f1f5f9!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc{color:#94a3b8!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon{color:#cbd5e1!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{color:#f1f5f9!important;transform:none!important}
@media (hover:hover){html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon{background:#e2e8f0!important;color:#0f172a!important}}
@media (prefers-reduced-motion:reduce){html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-text.snav-about-text,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-text.snav-about-text,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-text.snav-about-text,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-copy.snav-about-copy,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-copy.snav-about-copy,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-copy.snav-about-copy,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{transition:none!important}}
  /* TNLOCK-END */
  /* TNICON-START */
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-icon.snav-about-icon{transition:none!important;will-change:auto!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,.snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,.snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,.snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon{background:#f1f5f9!important;color:#334155!important;transform:none!important;translate:0 0!important;transition:none!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-icon.snav-about-icon,.snav-about-row.snav-about-row:focus-visible .snav-about-icon.snav-about-icon{color:#cbd5e1!important;background:#f1f5f9!important;transform:none!important;translate:0 0!important;transition:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-text.snav-about-text,.snav-about-row.snav-about-row:focus-visible .snav-about-text.snav-about-text,.snav-about-row.snav-about-row:hover .snav-about-copy.snav-about-copy,.snav-about-row.snav-about-row:focus-visible .snav-about-copy.snav-about-copy,.snav-about-row.snav-about-row:hover .snav-about-title.snav-about-title,.snav-about-row.snav-about-row:focus-visible .snav-about-title.snav-about-title,.snav-about-row.snav-about-row:hover .snav-about-desc.snav-about-desc,.snav-about-row.snav-about-row:focus-visible .snav-about-desc.snav-about-desc,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-text.snav-about-text,.snav-about-row.snav-about-row:focus-visible .snav-about-text.snav-about-text,.snav-about-row.snav-about-row:hover .snav-about-copy.snav-about-copy,.snav-about-row.snav-about-row:focus-visible .snav-about-copy.snav-about-copy,.snav-about-row.snav-about-row:hover .snav-about-title.snav-about-title,.snav-about-row.snav-about-row:focus-visible .snav-about-title.snav-about-title,.snav-about-row.snav-about-row:hover .snav-about-desc.snav-about-desc,.snav-about-row.snav-about-row:focus-visible .snav-about-desc.snav-about-desc,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-about-text.snav-about-text,.snav-about-row.snav-about-row:focus-visible .snav-about-text.snav-about-text,.snav-about-row.snav-about-row:hover .snav-about-copy.snav-about-copy,.snav-about-row.snav-about-row:focus-visible .snav-about-copy.snav-about-copy,.snav-about-row.snav-about-row:hover .snav-about-title.snav-about-title,.snav-about-row.snav-about-row:focus-visible .snav-about-title.snav-about-title,.snav-about-row.snav-about-row:hover .snav-about-desc.snav-about-desc,.snav-about-row.snav-about-row:focus-visible .snav-about-desc.snav-about-desc{transform:none!important;translate:0 0!important;transition:none!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{opacity:0!important;transform:none!important;rotate:-45deg!important;translate:0 -50%!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,.snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,.snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,.snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow{opacity:0!important;transform:none!important;rotate:-45deg!important;translate:0 -50%!important}
@media (hover:none){html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{opacity:0!important;rotate:-45deg!important;translate:0 -50%!important}}
  /* TNICON-END */
  /* TNFINAL-START */
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-body.snav-about-body,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-body.snav-about-body,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-body.snav-about-body{isolation:isolate!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row{position:relative!important;isolation:isolate!important;padding:10px 28px 10px 0!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before{content:""!important;position:absolute!important;inset:0 -12px!important;background:#f8fafc!important;opacity:0!important;z-index:-1!important;border-radius:0!important;transition:opacity 160ms ease-out!important;pointer-events:none!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before{background:#1e293b!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title{color:#0f172a!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc{color:#64748b!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-title.snav-about-title{color:#f1f5f9!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-desc.snav-about-desc{color:#94a3b8!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{display:block!important;position:absolute!important;right:4px!important;top:50%!important;margin-top:0!important;width:16px!important;height:16px!important;color:#0f172a!important;opacity:0!important;pointer-events:none!important;transform:none!important;rotate:0deg!important;translate:0 -50%!important;transition:opacity 160ms ease-out,translate 220ms cubic-bezier(0.22,1,0.36,1)!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{color:#f1f5f9!important}
@media (hover:hover){
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover::before,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover::before,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover::before{opacity:1!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:hover .snav-tn-arrow.snav-tn-arrow{opacity:1!important;rotate:0deg!important;translate:4px -50%!important}
}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible::before,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible::before,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible::before{opacity:1!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible .snav-tn-arrow.snav-tn-arrow{opacity:1!important;rotate:0deg!important;translate:4px -50%!important}
html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row:focus-visible{outline:2px solid var(--color-accent-primary)!important;outline-offset:2px!important}
@media (hover:none){
html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{opacity:0!important;rotate:0deg!important;translate:0 -50%!important;transition:none!important}
}
@media (prefers-reduced-motion:reduce){html .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-about-row.snav-about-row::before{transition:none!important}html .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html.light .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel .snav-tn-arrow.snav-tn-arrow{transition:none!important}}
  /* TNFINAL-END */
  /* TNCARET-START */
html .snav-menu.snav-about-panel.snav-about-panel,html.light .snav-menu.snav-about-panel.snav-about-panel,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel{overflow:visible!important;overflow-x:visible!important;overflow-y:visible!important}
html .snav-menu.snav-about-panel.snav-about-panel::before,html.light .snav-menu.snav-about-panel.snav-about-panel::before,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel::before{content:""!important;display:block!important;position:absolute!important;top:-8px!important;left:var(--caret,50%)!important;width:14px!important;height:14px!important;background:#ffffff!important;border-left:1px solid var(--snav-bd)!important;border-top:1px solid var(--snav-bd)!important;border-radius:3px 0 0 0!important;transform:translateX(-50%) rotate(45deg)!important;pointer-events:none!important}
html:not(.light) .snav-menu.snav-about-panel.snav-about-panel::before{background:var(--snav-bg)!important;border-left-color:var(--snav-bd)!important;border-top-color:var(--snav-bd)!important}
  /* TNCARET-END */
 
/* NAVRADIUS-START */
html .snav-nav.snav-nav,html.light .snav-nav.snav-nav,html:not(.light) .snav-nav.snav-nav{--snav-radius:8px!important}
html .snav-dd.snav-dd>.snav-menu.snav-menu.snav-menu,html.light .snav-dd.snav-dd>.snav-menu.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd>.snav-menu.snav-menu.snav-menu{--snav-radius:8px!important;border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-menu--mega.snav-menu--mega,html.light .snav-menu.snav-menu--mega.snav-menu--mega,html:not(.light) .snav-menu.snav-menu--mega.snav-menu--mega{border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-preview-panel.snav-preview-panel,html.light .snav-menu.snav-preview-panel.snav-preview-panel,html:not(.light) .snav-menu.snav-preview-panel.snav-preview-panel{border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-pn-panel.snav-pn-panel,html.light .snav-menu.snav-pn-panel.snav-pn-panel,html:not(.light) .snav-menu.snav-pn-panel.snav-pn-panel{border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-zona.snav-zona,html.light .snav-menu.snav-zona.snav-zona,html:not(.light) .snav-menu.snav-zona.snav-zona{border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-duo-panel.snav-duo-panel,html.light .snav-menu.snav-duo-panel.snav-duo-panel,html:not(.light) .snav-menu.snav-duo-panel.snav-duo-panel{border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-about-panel.snav-about-panel,html.light .snav-menu.snav-about-panel.snav-about-panel,html:not(.light) .snav-menu.snav-about-panel.snav-about-panel{border-radius:var(--snav-radius,8px)!important}
html .snav-menu.snav-duo-panel.snav-duo-panel .snav-duo-shell.snav-duo-shell,html.light .snav-menu.snav-duo-panel.snav-duo-panel .snav-duo-shell.snav-duo-shell,html:not(.light) .snav-menu.snav-duo-panel.snav-duo-panel .snav-duo-shell.snav-duo-shell{border-radius:var(--snav-radius,8px)!important}
html .snav-dd.snav-dd>.snav-menu.snav-menu,html.light .snav-dd.snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd>.snav-menu.snav-menu{clip-path:inset(0 0 100% 0 round var(--snav-radius,8px))!important}
html .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:inset(0 0 0 0 round var(--snav-radius,8px))!important}
html nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu{clip-path:inset(0 0 0 0 round var(--snav-radius,8px))!important}
html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:inset(0 0 0 0 round var(--snav-radius,8px))!important}
@media (prefers-reduced-motion:reduce),(hover:none){html .snav-dd.snav-dd>.snav-menu.snav-menu,html.light .snav-dd.snav-dd>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd>.snav-menu.snav-menu{clip-path:none!important}html .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:none!important}html nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu{clip-path:none!important}html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:none!important}}
/* NAVRADIUS-END */
  /* CARETFIX-START */
  html .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:inset(-14px 0 0 0 round var(--snav-radius,8px))!important}
  html nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu{clip-path:inset(-14px 0 0 0 round var(--snav-radius,8px))!important}
  html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:inset(-14px 0 0 0 round var(--snav-radius,8px))!important}
  @media (prefers-reduced-motion:reduce),(hover:none){html .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu,html nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd.snav-dd.is-open>.snav-menu.snav-menu{clip-path:none!important}}
  html nav[data-switch="true"] .snav-dd[data-leaving="true"]>.snav-menu.snav-menu,html.light nav[data-switch="true"] .snav-dd[data-leaving="true"]>.snav-menu.snav-menu,html:not(.light) nav[data-switch="true"] .snav-dd[data-leaving="true"]>.snav-menu.snav-menu{visibility:hidden!important;opacity:0!important;pointer-events:none!important;transition:none!important}
  /* CARETFIX-END */
/* NAVGHOST-START */
html .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *,html .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::before,html .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::after,html.light .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *,html.light .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::before,html.light .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::after,html:not(.light) .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *,html:not(.light) .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::before,html:not(.light) .snav-nav.snav-nav:has(.snav-dd.is-open) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::after{visibility:hidden!important;opacity:0!important;pointer-events:none!important;animation:none!important;transition:none!important}
html .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *,html .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::before,html .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::after,html.light .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *,html.light .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::before,html.light .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::after,html:not(.light) .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *,html:not(.light) .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::before,html:not(.light) .snav-nav.snav-nav:not(:has(.snav-dd.is-open)) .snav-dd.snav-dd:not(.is-open)>.snav-menu.snav-menu.snav-menu *::after{visibility:hidden!important;pointer-events:none!important;animation:none!important;transition:visibility 0s linear 360ms!important}
/* NAVGHOST-END */

`;



let navInkMemo = null;
let navInkMemoAt = 0;

const karyaImgs = import.meta.glob(
  "../../assets/images/navbarSupports/karya-*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);
const karyaImgFor = (slug) => {
  const byName = (n) =>
    Object.entries(karyaImgs).find(
      ([p]) =>
        p
          .split("/")
          .pop()
          .replace(/\.[^.]+$/, "") === n,
    )?.[1];
  return byName("karya-" + slug) || byName("karya-menu") || null;
};

const karyaIcons = {
  "teknik-sipil-dan-kebumian": HardHat,
  "teknik-mesin": Cog,
  "teknik-elektro": Zap,
  akuntansi: Calculator,
  "administrasi-bisnis": Briefcase,
};

const KARYA_FALLBACK_IMG = null;
const karyaPanelImg = karyaImgFor("menu") || KARYA_FALLBACK_IMG;

function useNavInk(barRef, listRef, inkRef, deps) {
  const target = useRef({ x: 0, w: 0, show: 0 });
  const current = useRef({ x: 0, w: 0, show: 0 });
  const vel = useRef({ x: 0, w: 0 });
  const raf = useRef(null);
  const last = useRef(0);
  const first = useRef(true);

  const apply = () => {
    const el = inkRef.current;
    if (!el) return;
    const c = current.current;
    el.style.transform = `translate3d(${c.x}px,0,0)`;
    el.style.width = `${Math.max(c.w, 0)}px`;
    el.style.opacity = Math.min(Math.max(c.show, 0), 1).toFixed(3);
  };

  const tick = (now) => {
    const t = target.current,
      c = current.current,
      v = vel.current;
    // dt dalam detik, dibatasi supaya tidak meloncat saat tab sempat di-background
    const dt = Math.min((now - last.current) / 1000, 1 / 30);
    last.current = now;

    const STIFF = 190; // makin besar makin cepat
    const DAMP = 24; // makin kecil makin membal (kritis ≈ 27.6)
    v.x += (STIFF * (t.x - c.x) - DAMP * v.x) * dt;
    v.w += (STIFF * (t.w - c.w) - DAMP * v.w) * dt;
    c.x += v.x * dt;
    c.w += v.w * dt;
    c.show += (t.show - c.show) * (1 - Math.exp(-dt / 0.08));

    const settled =
      Math.abs(t.x - c.x) < 0.1 &&
      Math.abs(t.w - c.w) < 0.1 &&
      Math.abs(v.x) < 0.5 &&
      Math.abs(v.w) < 0.5 &&
      Math.abs(t.show - c.show) < 0.01;

    if (settled) {
      c.x = t.x;
      c.w = t.w;
      c.show = t.show;
      v.x = 0;
      v.w = 0;
      apply();
      raf.current = null;
      return;
    }
    apply();
    raf.current = requestAnimationFrame(tick);
  };

  const start = () => {
    if (raf.current != null) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  };

  const measure = useCallback(() => {
    const bar = barRef.current,
      list = listRef.current;
    if (!bar || !list) return;
    const el = list.querySelector(
      ".snav-link.is-active, .snav-link[aria-current='page']",
    );
    let next;
    if (!el || el.offsetParent === null) {
      next = { ...target.current, show: 0 };
    } else {
      const b = bar.getBoundingClientRect(),
        r = el.getBoundingClientRect();
      const pad = 0;
      // tanpa Math.round: biarkan subpixel supaya tidak bergetar
      next = {
        x: r.left - b.left - bar.clientLeft - pad,
        w: r.width + pad * 2,
        show: 1,
      };
    }
    target.current = next;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (first.current) {
      first.current = false;
      const recent = navInkMemo && performance.now() - navInkMemoAt < 1200;
      current.current = recent ? { ...navInkMemo } : { ...next };
      apply();
      if (recent && !reduce) start();
      else if (recent) {
        current.current = { ...next };
        apply();
      }
      return;
    }
    if (reduce) {
      current.current = { ...next };
      apply();
      return;
    }
    start();
  }, [barRef, listRef, inkRef]);

  useLayoutEffect(
    () => () => {
      navInkMemo = { ...current.current };
      navInkMemoAt = performance.now();
    },
    [],
  );

  useLayoutEffect(() => {
    measure();
  }, [measure, ...deps]);
  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (barRef.current) ro.observe(barRef.current);
    if (listRef.current) ro.observe(listRef.current);
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      if (raf.current != null) cancelAnimationFrame(raf.current);
      raf.current = null;
    };
  }, [measure]);
}

function NavImg({ item, className, Icon, imgStyle }) {
  if (!item || !item.src) {
    const emptyStyle = Icon
      ? {
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "color-mix(in srgb, var(--snav-a) 6%, white)",
        }
      : {
          width: "100%",
          height: "100%",
          background: "color-mix(in srgb, var(--snav-a) 10%, white)",
          border: "1px solid color-mix(in srgb, var(--snav-a) 20%, white)",
        };
    return (
      <div className={className} aria-hidden="true" style={emptyStyle}>
        {Icon && (
          <Icon
            size={40}
            strokeWidth={1.25}
            aria-hidden="true"
            style={{ color: "var(--snav-a)", opacity: 0.3 }}
          />
        )}
      </div>
    );
  }
  return (
    <img
      src={item.src}
      alt={item.alt}
      className={className}
      loading="lazy"
      decoding="async"
      draggable={false}
      style={{ width: "100%", height: "100%", objectFit: "cover", ...imgStyle }}
    />
  );
}

let navTimer = null;
let navClickLocked = false;

function NavDropdown({ id, label, items, groups, variant, activeMenu, onActivate }) {
  const isMega = Array.isArray(groups);
  const { pathname } = useLocation();
  const open = activeMenu === id;
  const [cur, setCur] = useState(0);
  const [karyaAktif, setKaryaAktif] = useState(0);
  const [karyaHover, setKaryaHover] = useState(null);
  const [penelitianAktif, setPenelitianAktif] = useState(0);
  const [tabPenelitian, setTabPenelitian] = useState(() => 0); // lazy initializer
  const [clickLocked, setClickLocked] = useState(false);
  const suppressFocusOpenRef = useRef(false);
  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const menuRef = useRef(null);
  const openedAtRef = useRef(0);
  const wasOpenRef = useRef(open);
  const leavingTimerRef = useRef(null);
  // ROUTEKARYA-START
  const activeIdx = isMega
    ? -1
    : variant === "preview"
      ? items.findIndex(
          (i) => pathname === i.href || pathname.startsWith(i.href + "/"),
        )
      : items.findIndex(
          (i) => pathname === i.to || pathname.startsWith(i.to + "/"),
        );
  // ROUTEKARYA-END
  const active =
    isMega || variant === "preview"
      ? pathname.startsWith("/karya")
      : activeIdx >= 0;
  const item = isMega ? null : items[cur] || items[0];
  const hasImg = !isMega && items.some((i) => i.img);

  const clearNavTimer = () => {
    if (navTimer) {
      clearTimeout(navTimer);
      navTimer = null;
    }
  };

  useEffect(() => {
    return () => {
      if (navTimer) {
        clearTimeout(navTimer);
        navTimer = null;
      }
      if (leavingTimerRef.current) clearTimeout(leavingTimerRef.current);
      navClickLocked = false;
    };
  }, []);

  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    const el = document.getElementById(`snav-trigger-${id}`)?.closest(".snav-dd");
    if (open) {
      openedAtRef.current = Date.now();
      if (leavingTimerRef.current) {
        clearTimeout(leavingTimerRef.current);
        leavingTimerRef.current = null;
      }
      el?.removeAttribute("data-leaving");
    } else if (
      wasOpen &&
      openedAtRef.current &&
      Date.now() - openedAtRef.current >= 200
    ) {
      if (el?.closest("nav")?.hasAttribute("data-switch")) {
        if (leavingTimerRef.current) clearTimeout(leavingTimerRef.current);
        el.setAttribute("data-leaving", "true");
        leavingTimerRef.current = setTimeout(() => {
          el.removeAttribute("data-leaving");
          leavingTimerRef.current = null;
        }, 200);
      }
    }
    wasOpenRef.current = open;
  }, [open, id]);

  const handleEnter = (e) => {
    if (e && e.currentTarget === menuRef.current && !open) return;
    clearNavTimer();
    const locked = navClickLocked;
    setClickLocked(locked);
    if (e && e.currentTarget && !e.currentTarget.matches(":hover")) return;
    const target = rootRef.current;
    const delay = locked ? 0 : (activeMenu === null || activeMenu === id ? 100 : 0);
    navTimer = setTimeout(() => {
      if (!target || !target.matches(":hover")) {
        navTimer = null;
        return;
      }
      if (locked) {
        setClickLocked(true);
        navClickLocked = true;
      }
      onActivate(id);
      navTimer = null;
    }, delay);
  };

  const handleLeave = () => {
    if (clickLocked) return;
    clearNavTimer();
    // DEBUG SEMENTARA
    const target = rootRef.current;
    // DEBUG SEMENTARA
    navTimer = setTimeout(() => {
      // DEBUG SEMENTARA
      if (target && target.matches(":hover")) return;
      if (activeMenu === id) onActivate(null);
      navTimer = null;
    }, 160);
  };

  const handleFocus = (e) => {
    if (suppressFocusOpenRef.current) return;
    setClickLocked(navClickLocked);
    // DEBUG SEMENTARA
    if (e.currentTarget.matches(":focus-visible")) {
      clearNavTimer();
      onActivate(id);
    }
  };

  const handleBlur = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    navClickLocked = false;
    setClickLocked(false);
    clearNavTimer();
    onActivate(null);
  };

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const b = btnRef.current,
        m = menuRef.current;
      if (!b || !m || !m.offsetParent) return;
      const br = b.getBoundingClientRect();
      const pr = m.offsetParent.getBoundingClientRect();
      const originLeft = pr.left + m.offsetParent.clientLeft;
      const barWidth = m.offsetParent.clientWidth;
      const panelWidth = m.offsetWidth;
      const center = br.left - originLeft + br.width / 2;
      const websiteCenter = window.innerWidth / 2;
      let panelLeft;
      if (variant === "preview") panelLeft = br.left - originLeft;
      else if (variant === "about") panelLeft = br.right - originLeft - panelWidth;
      else panelLeft = websiteCenter - originLeft - panelWidth / 2;
      panelLeft = Math.max(0, Math.min(panelLeft, barWidth - panelWidth));
      if (panelWidth >= barWidth) panelLeft = 0;
      let x = center - panelLeft;
      const caretInset = variant === "about" ? 24 + Math.ceil(14 * Math.SQRT1_2) : 20;
      x = Math.max(caretInset, Math.min(x, panelWidth - caretInset));
      m.style.setProperty("--panel-left", `${Math.round(panelLeft)}px`);
      m.style.setProperty("--caret", `${Math.round(x)}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open, variant]);

  useEffect(() => {
    if (!open) return;
    const down = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        const otherTrigger =
          e.target instanceof Element ? e.target.closest(".snav-dd") : null;
        if (otherTrigger) return;
        navClickLocked = false;
        setClickLocked(false);
        clearNavTimer();
        onActivate(null);
      }
    };
    const key = (e) => {
      if (e.key === "Escape") {
        navClickLocked = false;
        setClickLocked(false);
        clearNavTimer();
        onActivate(null);
        suppressFocusOpenRef.current = true;
        btnRef.current?.focus();
        suppressFocusOpenRef.current = false;
      }
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open, onActivate, id]);

  return (
    <div
      ref={rootRef}
      className={`snav-dd${open ? " is-open" : ""}`}
      onBlur={handleBlur}
    >
      <button
        type="button"
        ref={btnRef}
        className={`snav-link${active ? " is-active" : ""}`}
        id={`snav-trigger-${id}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={`snav-panel-${id}`}
        onFocus={handleFocus}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={() => {
          clearNavTimer();
          setClickLocked(true);
          navClickLocked = true;
          onActivate(id);
        }}
      >
        {label}
      </button>
      {isMega ? (
        <div className="snav-menu snav-menu--mega" id={`snav-panel-${id}`}
          aria-labelledby={`snav-trigger-${id}`}
          role="menu" ref={menuRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <div className="snav-mega-scroll">
            <div
              className={`snav-mega-layout${karyaPanelImg ? "" : " is-noimg"}`}
            >
              <div className="snav-mega-cols">
                {groups.map((g, i) => {
                  const Icon = karyaIcons[g.slug] || LayoutGrid;
                  return (
                    <section key={g.slug} className="snav-mega-col">
                      <div className="snav-mega-hd">
                        <span className="snav-mega-tile">
                          <Icon
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                        {i < groups.length - 1 && (
                          <span className="snav-mega-dots" aria-hidden="true">
                            <ChevronRight size={13} />
                          </span>
                        )}
                      </div>
                      <h3 className="snav-mega-name">{g.label}</h3>
                      <ul className="snav-mega-list">
                        {g.prodi.map((p) => (
                          <li key={p.slug}>
                            <NavLink
                              to={`/karya/produk-unggulan/${g.slug}?prodi=${p.slug}`}
                              role="menuitem"
                              className="snav-mega-link"
                              title={p.label}
                             
                            >
                              {p.label.replace(/^Teknologi\s+/, "")}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
              {karyaPanelImg && (
                <div className="snav-mega-media" aria-hidden="true">
                  <img
                    className="snav-mega-cimg"
                    src={karyaPanelImg}
                    alt=""
                    decoding="async"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ) : variant === "preview" ? (
        <div
          className="snav-menu snav-preview-panel"
          id={`snav-panel-${id}`}
          aria-labelledby={`snav-trigger-${id}`}
          role="menu"
          ref={menuRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          style={{
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            boxShadow:
              "0 16px 40px -12px rgba(15,23,42,0.22), 0 2px 6px rgba(15,23,42,0.06)",
          }}
        >
          <div className="snav-kl-list" onMouseLeave={() => setKaryaHover(null)}>
            {/* ROUTEKARYA */}
            {KARYA_MENU.map((it, i) => {
              const aktif = i === (karyaHover ?? activeIdx);
              return (
                <NavLink
                  key={it.key}
                  to={it.href}
                  role="menuitem"
                  onMouseEnter={() => { setKaryaAktif(i); setKaryaHover(i); }}
                  onFocus={() => { setKaryaAktif(i); setKaryaHover(i); }}
                 
                  className={`snav-pv-item${aktif ? " is-active" : ""}`}
                  style={{
                    outline: "none",
                    boxShadow: "none",
                  }}
                >
                  <span className="snav-kl-in">
                    <span className="snav-pv-text">
                      <span className="snav-pv-title">{it.title}</span>
                      <span className="snav-pv-desc">{it.desc}</span>
                    </span>
                  </span>
                  <ArrowRight className="snav-kl-harrow" size={16} strokeWidth={2} aria-hidden="true" />
                </NavLink>
              );
            })}
            {/* ROUTEKARYA */}
          </div>
          <Link
            to={KARYA_MENU[karyaAktif].href}
            role="menuitem"
           
            className="snav-pv-card"
          >
            <span className="snav-pv-media">
              {KARYA_MENU.map((it, i) => {
                const aktif = i === karyaAktif;
                return (
                  <span
                    key={it.key}
                    className="snav-pv-photo"
                    data-active={aktif ? "true" : "false"}
                    aria-hidden={!aktif}
                  >
                    {it.preview.src ? (
                      <img
                        src={it.preview.src}
                        alt={it.preview.alt}
                        decoding="async"
                        loading="eager"
                        draggable={false}
                      />
                    ) : (
                      <ImageIcon size={28} color="#94a3b8" aria-hidden="true" />
                    )}
                  </span>
                );
              })}
              <ArrowRight
                className="snav-pv-arrow"
                size={20}
                strokeWidth={2}
                aria-hidden="true"
                style={{
                  transform: "rotate(-45deg)",
                  transformOrigin: "center",
                  filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.55))",
                  transition: "transform 260ms cubic-bezier(.22,1,.36,1)",
                }}
              />
            </span>
            <span className="snav-pv-caps">
              {KARYA_MENU.map((it, i) => {
                const aktif = i === karyaAktif;
                return (
                  <span
                    key={it.key}
                    className="snav-pv-cap"
                    data-active={aktif ? "true" : "false"}
                    aria-hidden={!aktif}
                  >
                    <span className="snav-pv-name">{it.preview.title}</span>
                    <span className="snav-pv-prodi">{it.preview.tag}</span>
                  </span>
                );
              })}
            </span>
          </Link>
        </div>
      ) : variant === "about" ? (
        <div
          className="snav-menu snav-about-panel"
            id={`snav-panel-${id}`}
          aria-labelledby={`snav-trigger-${id}`}
          role="menu"
            ref={menuRef}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
          >
            <div className="snav-about-media">
              <NavImg item={NAV_IMG.tentang} />
            </div>
            <div className="snav-about-body">
              <div className="snav-about-label">TENTANG</div>
              {items.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  role="menuitem"
                 
                  className={({ isActive }) =>
                    `snav-about-row${isActive ? " is-active" : ""}`
                  }
                >
                  <div className="snav-about-text">
                    <it.ikon size={22} strokeWidth={1.5} aria-hidden="true" className="snav-about-icon" />
                    <div className="snav-about-copy">
                      <div className="snav-about-title">{it.label}</div>
                      <div className="snav-about-desc">{it.desc}</div>
                    </div>
                  </div>
                  <ArrowRight
                    className="snav-tn-arrow"
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </NavLink>
              ))}
            </div>
          </div>
      ) : variant === "duo" ? (
        <div className="snav-menu snav-duo-panel" id={`snav-panel-${id}`}
          aria-labelledby={`snav-trigger-${id}`}
          role="menu" ref={menuRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <div className="snav-duo-shell">
            <div className="snav-duo-grid">
              {items.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  role="menuitem"
                 
                  className="snav-duo-cell"
                >
                  <span className="snav-duo-title">{it.label}</span>
                  <span className="snav-duo-desc">{it.desc}</span>
                  <div className="snav-duo-media">
                    <span className="snav-duo-arrow" aria-hidden="true">
                      <ArrowRight size={16} className="snav-duo-arrow-icon" aria-hidden="true" />
                    </span>
                    <NavImg
                      item={
                        it.to === "/kemitraan"
                          ? NAV_IMG.kemitraan
                          : NAV_IMG.masalah
                      }
                      Icon={it.to === "/kemitraan" ? Handshake : FilePlus}
                      imgStyle={{borderRadius:0}}
                    />
                  </div>
                </NavLink>
              ))}
            </div>
            <div className="snav-duo-bar">
              <div className="snav-duo-bar-left">
                <span className="snav-duo-bar-icon" aria-hidden="true">
                  <FilePlus size={18} />
                </span>
                <div className="snav-duo-bar-text">
                  <span className="snav-duo-bar-title">
                    Siap berkolaborasi dengan Singgah?
                  </span>
                  <span className="snav-duo-bar-sub">
                    Dari masalah di lapangan, bisa lahir proyek yang berguna.
                  </span>
                </div>
              </div>
              <NavLink
                to="/pengajuan-masalah"
                className="snav-duo-bar-btn"
               
              >
                Wujudkan ide<span className="wi-suffix">mu</span>
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" className="snav-duo-btn-arrow" />
              </NavLink>
            </div>
          </div>
        </div>
      ) : variant === "kolom-media" ? (
        <div
          className="snav-menu snav-pn-panel"
          id={`snav-panel-${id}`}
          aria-labelledby={`snav-trigger-${id}`}
          role="menu"
          ref={menuRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <div className="snav-pn-tabs">
            <button
              type="button"
              role="tab"
              aria-selected={tabPenelitian === 0 ? "true" : "false"}
              onClick={() => {
                setTabPenelitian(0);
                setPenelitianAktif(0);
              }}
              className="snav-pn-tab"
              style={{ outline: "none" }}
            >
              <span className="snav-pn-tab-label">Penelitian</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tabPenelitian === 1 ? "true" : "false"}
              onClick={() => {
                setTabPenelitian(1);
                setPenelitianAktif(2);
              }}
              className="snav-pn-tab"
              style={{ outline: "none" }}
            >
              <span className="snav-pn-tab-label">PkM</span>
            </button>
          </div>

          <div className="snav-pn-body">
            {MENU_PENELITIAN.map((col, ci) => {
              const aktifTab = ci === tabPenelitian;
              return (
                <div
                  key={col.judul}
                  className="snav-pn-sub"
                  data-active={aktifTab ? "true" : "false"}
                >
                  <div className="snav-pn-list">
                    {col.items.map((it, ii) => {
                      const idx = ci === 0 ? ii : ii + 2;
                      return (
                        <NavLink
                          key={it.to}
                          to={it.to}
                          role="menuitem"
                          onMouseEnter={() => setPenelitianAktif(idx)}
                          onFocus={() => setPenelitianAktif(idx)}
                         
                          className="snav-pn-item"
                          data-active-item={penelitianAktif === idx ? "true" : "false"}
                          style={{ textDecoration: "none", outline: "none" }}
                        >
                          <div className="snav-pn-texts">
                            <div className="snav-pn-copy">
                              <span className="snav-pn-title">{it.label}</span>
                              <span className="snav-pn-desc">{it.desc}</span>
                            </div>
                          </div>
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="snav-pn-figure" aria-hidden="true">
            <img src={imgPenelitian} alt="" decoding="async" />
          </div>
        </div>
      ) : (
        <div
          className={`snav-menu${hasImg ? "" : " snav-menu--noimg"}${variant === "zona" ? " snav-zona" : ""}`}
          id={`snav-panel-${id}`}
          aria-labelledby={`snav-trigger-${id}`}
          role="menu"
          ref={menuRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <div
            className="snav-mm-side"
            style={{ gridColumn: "1", gridRow: "1" }}
          >
            <div className="snav-mm-label">{label}</div>
            <div className="snav-mm-list">
              {items.map((it, i) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  role="menuitem"
                  className={`snav-mm-item${i === cur ? " is-hover" : ""}`}
                  onMouseEnter={() => setCur(i)}
                  onFocus={() => setCur(i)}
                 
                >
                  <ArrowRight
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  {it.label}
                </NavLink>
              ))}
            </div>
          </div>
          {variant === "zona" && (
            <div
              className="snav-mm-div"
              aria-hidden="true"
              style={{ gridColumn: "2", gridRow: "1" }}
            />
          )}
          <div
            className="snav-mm-body"
            style={{
              gridColumn: variant === "zona" ? "3" : "2",
              gridRow: "1",
            }}
          >
            <div className="snav-mm-label">JELAJAHI</div>
            {variant === "zona" ? (
              <div className="snav-mm-preview">
                {items.map((it) => (
                  <div
                    key={it.to}
                    className={`snav-mm-preview-item${it.to === item.to ? " is-active" : ""}`}
                    aria-hidden={it.to === item.to ? undefined : "true"}
                  >
                    <NavLink
                      to={it.to}
                      className="snav-mm-title"
                      tabIndex={it.to === item.to ? 0 : -1}
                    >
                      {it.label}
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </NavLink>
                    {it.desc && <p className="snav-mm-desc">{it.desc}</p>}
                    {it.tags && it.tags.length > 0 && (
                      <div className="snav-mm-tags">
                        {it.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <>
                <NavLink
                  to={item.to}
                  className="snav-mm-title"
                  
                >
                  {item.label}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </NavLink>
                {item.desc && <p className="snav-mm-desc">{item.desc}</p>}
                {item.tags && item.tags.length > 0 && (
                  <div className="snav-mm-tags">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
          {hasImg && (
            <div
              className="snav-mm-img"
              aria-hidden="true"
              style={{
                gridColumn: variant === "zona" ? "4" : "3",
                gridRow: "1",
              }}
            >
              {variant === "zona" ? (
                items.map((it) => (
                  <img
                    key={it.to}
                    className={`snav-zona-img${it.to === item.to ? " is-active" : ""}`}
                    src={it.img}
                    alt=""
                    decoding="async"
                  />
                ))
              ) : (
                item.img && (
                  <img
                    key={item.to}
                    src={item.img}
                    alt=""
                    decoding="async"
                    loading="lazy"
                  />
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NavbarVisitor() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(false);
  const [accKaryaOpen, setAccKaryaOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const switchTimerRef = useRef(null);
  const activeMenuRef = useRef(null);

  const handleActivateMenu = (id) => {
    const prev = activeMenuRef.current;
      if (prev !== null && prev !== id && id !== null) {
    // CARETFIX-START
        listRef.current?.setAttribute("data-switch", "true");
        document
          .getElementById(`snav-trigger-${prev}`)
          ?.closest(".snav-dd")
          ?.setAttribute("data-leaving", "true");
    // CARETFIX-END
        if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
      switchTimerRef.current = setTimeout(() => {
        listRef.current?.removeAttribute("data-switch");
        switchTimerRef.current = null;
      }, 320);
    }
    activeMenuRef.current = id;
    setActiveMenu(id);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      navClickLocked = false;
      if (navTimer) {
        clearTimeout(navTimer);
        navTimer = null;
      }
      setActiveMenu(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  const [accKolabOpen, setAccKolabOpen] = useState(false);
  const [accTentangOpen, setAccTentangOpen] = useState(false);
  const [accPenelitianOpen, setAccPenelitianOpen] = useState(false);
  const navRef = useRef(null);
  const headerRef = useRef(null);
  const barRef = useRef(null);
  const listRef = useRef(null);
  const inkRef = useRef(null);
  useEffect(() => {
    const nav = listRef.current;
    return () => {
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
      nav?.removeAttribute("data-switch");
    };
  }, []);
  useEffect(() => {
    activeMenuRef.current = activeMenu;
    if (activeMenu === null) {
      if (switchTimerRef.current) {
        clearTimeout(switchTimerRef.current);
        switchTimerRef.current = null;
      }
      listRef.current?.removeAttribute("data-switch");
    }
  }, [activeMenu]);
  useNavInk(barRef, listRef, inkRef, [pathname]);
  useEffect(() => {
    applyNavbarFont();
  }, []);
  useEffect(() => {
    const dropImgs = [
      imgInformasi,
      imgKerjasama,
      imgPengajuanMasalah,
      imgKaryaUnggulan,
      imgPublikasi,
      imgPenelitian,
      imgTur,
      imgPemenang,
      imgDosen,
    ];
    const warm = () => {
      for (const src of dropImgs) {
        const im = new Image();
        im.decoding = "async";
        im.src = src;
      }
    };
    let idleId = null;
    let timeoutId = null;
    if (
      typeof window !== "undefined" &&
      typeof window.requestIdleCallback === "function"
    ) {
      idleId = window.requestIdleCallback(warm, { timeout: 1200 });
    } else {
      timeoutId = setTimeout(warm, 600);
    }
    return () => {
      if (
        idleId != null &&
        typeof window !== "undefined" &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId != null) clearTimeout(timeoutId);
    };
  }, []);
  const zonaAkademikItems = [
    {
      to: "/akademik/tur-virtual",
      label: "Tur Virtual",
      desc: "Keliling lab dan ruang kelas tanpa datang ke kampus",
      tags: ["Laboratorium", "Fasilitas"],
      img: imgTur,
    },
    {
      to: "/pemenang",
      label: "Prestasi",
      desc: "Catatan kemenangan mahasiswa di berbagai lomba",
      tags: ["Juara", "Penghargaan"],
      img: imgPemenang,
    },
    {
      to: "/dosen",
      label: "Dosen & Tendik",
      desc: "Dosen pengampu mata kuliah beserta bidang keahliannya",
      tags: ["Profil", "Bidang keahlian"],
      img: imgDosen,
    },
  ];
  const kolaborasiItems = [
    {
      to: "/kemitraan",
      label: "Kemitraan",
      desc: "Perusahaan dan instansi yang bekerja sama lewat Singgah",
    },
    {
      to: "/pengajuan-masalah",
      label: "Wujudkan Idemu",
      desc: "Punya persoalan di perusahaan atau instansi? Ajukan di sini",
    },
  ];
  const tentangItems = [
    {
      to: "/tentang/profil",
      label: "Profile",
      desc: "Prodi dalam ringkasan",
      ikon: GraduationCap,
    },
    {
      to: "/tentang/struktur-organisasi",
      label: "Struktur Organisasi",
      desc: "Susunan kepengurusan prodi",
      ikon: Network,
    },
    {
      to: "/about",
      label: "Informasi Singgah",
      desc: "Mengapa situs ini ada",
      ikon: Compass,
    },
    {
      to: "/berita",
      label: "Pengumuman",
      desc: "Info terbaru seputar prodi",
      ikon: Bell,
    },
    {
      to: "/faq",
      label: "FAQ",
      desc: "Daftar pertanyaan umum",
      ikon: CircleHelp,
    },
  ];
  const closeMenu = () => {
    setIsOpen(false);
    setAccOpen(false);
    setAccKaryaOpen(false);
    setAccKolabOpen(false);
    setAccTentangOpen(false);
    setAccPenelitianOpen(false);
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
        setAccOpen(false);
        setAccKaryaOpen(false);
        setAccKolabOpen(false);
        setAccTentangOpen(false);
        setAccPenelitianOpen(false);
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const setVar = () => {
      document.documentElement.style.setProperty(
        "--navbar-h",
        `${el.offsetHeight}px`,
      );
    };
    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);
  return (
    <header
      ref={(node) => {
        navRef.current = node;
        headerRef.current = node;
      }}
      className="fixed left-0 top-0 z-50 w-full px-3 min-[350px]:px-5 md:px-8 lg:px-10 xl:px-12 2xl:px-16"
    >
      <div
        ref={barRef}
        className="relative mx-auto mt-3 flex h-14 w-full max-w-[1700px] items-center justify-between rounded-xl px-3 min-[350px]:mt-5 sm:mt-6 md:mt-7 md:h-16 md:px-5 min-[950px]:grid min-[950px]:grid-cols-[1fr_auto_1fr] lg:px-6 2xl:mt-8 2xl:h-[72px] border border-slate-200 bg-white"
      >
        <NavLink
          to="/"
          onClick={closeMenu}
          className="flex items-center snav-link gap-2 min-[950px]:justify-self-start"
          style={{ paddingLeft: 0, paddingRight: 0 }}
        >
          <div className="flex shrink-0 items-center justify-center">
            <img
              src={logo}
              alt="Singgah Logo"
              width={512}
              height={512}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-6 w-6 object-contain md:h-[26px] md:w-[26px] 2xl:h-7 2xl:w-7"
            />
          </div>
          <div>
            <span
              style={{
                fontFamily: LOGO_BRAND.fontFamily,
                fontWeight: LOGO_BRAND.fontWeight,
                fontSize: LOGO_BRAND.fontSize,
                letterSpacing: LOGO_BRAND.letterSpacing,
                lineHeight: 1,
                color: "var(--snav-h)",
                WebkitFontSmoothing: "antialiased",
              }}
              className="block"
            >
              Singgah
            </span>
          </div>
        </NavLink>
        <nav
          ref={listRef}
          className="snav-nav hidden items-center justify-center font-medium min-[950px]:flex min-[950px]:justify-self-center min-[950px]:gap-6 min-[1200px]:gap-7"
        >
          <style>{SNAV_CSS}</style>
          <NavDropdown
            id="karya"
            label="Karya"
            items={KARYA_MENU}
            variant="preview"
            activeMenu={activeMenu}
            onActivate={handleActivateMenu}
          />

          <NavDropdown
            id="penelitian"
            label={NAMA_MENU_PENELITIAN}
            items={MENU_PENELITIAN.flatMap((c) => c.items)}
            variant="kolom-media"
            activeMenu={activeMenu}
            onActivate={handleActivateMenu}
          />
          <NavDropdown
            id="zona"
            label="Zona Akademik"
            items={zonaAkademikItems}
            variant="zona"
            activeMenu={activeMenu}
            onActivate={handleActivateMenu}
          />
          <NavDropdown
            id="kolaborasi"
            label="Kolaborasi"
            items={kolaborasiItems}
            variant="duo"
            activeMenu={activeMenu}
            onActivate={handleActivateMenu}
          />
          <NavDropdown id="tentang" label="Tentang" items={tentangItems} variant="about" activeMenu={activeMenu} onActivate={handleActivateMenu} />
        </nav>
        <div className="snav-auth min-[950px]:justify-self-end">
          <NavLink to="/login" onClick={closeMenu} className="snav-login">
            Masuk
          </NavLink>
          <NavLink to="/register" onClick={closeMenu} className="snav-cta">
            Daftar
          </NavLink>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`snav-burger min-[950px]:hidden${isOpen ? " is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          style={{ color: "#1B2A4A" }}
        >
          <span />
          <span />
          <span />
        </button>
        <span ref={inkRef} className="snav-ink" aria-hidden="true" />
      </div>
      <div
        className={`snav-mobile${isOpen ? " is-open" : ""} min-[950px]:hidden`}
      >
        <div className="snav-mobile-inner">
          <div
            className={`mx-auto max-w-[420px] mt-2 rounded-[14px] border border-[var(--snav-bd)] bg-[var(--snav-bg)] shadow-[0_2px_6px_-2px_var(--snav-sh)]`}
          >
            <nav
              className="relative flex flex-col p-3"
              style={{ color: "#1f2937" }}
            >
              <button
                type="button"
                className="snav-mlink flex items-center"
                onClick={() => setAccKaryaOpen((o) => !o)}
                aria-expanded={accKaryaOpen}
              >
                <LayoutGrid size={20} strokeWidth={1.75} />
                <span className="flex-1 text-left min-w-0">Karya</span>
                <ChevronDown
                  className={`snav-chev${accKaryaOpen ? " rotate-180" : ""}`}
                  size={16}
                  style={{ marginLeft: "auto" }}
                />
              </button>
              <div className={`snav-acc${accKaryaOpen ? " is-open" : ""}`}>
                <div>
                  {KARYA_MENU.map((it) => {
                    const Icon = it.icon || LayoutGrid;
                    return (
                      <NavLink
                        key={it.key}
                        to={it.href}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `snav-mlink-sub${isActive ? " is-active" : ""}`
                        }
                      >
                        <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                        {it.title}
                      </NavLink>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                className="snav-mlink flex items-center"
                onClick={() => setAccPenelitianOpen((o) => !o)}
                aria-expanded={accPenelitianOpen}
              >
                <FlaskConical size={20} strokeWidth={1.75} />
                <span className="flex-1 text-left min-w-0">
                  {NAMA_MENU_PENELITIAN}
                </span>
                <ChevronDown
                  className={`snav-chev${accPenelitianOpen ? " rotate-180" : ""}`}
                  size={16}
                  style={{ marginLeft: "auto" }}
                />
              </button>
              <div
                className={`snav-acc${accPenelitianOpen ? " is-open" : ""}`}
              >
                <div>
                  {MENU_PENELITIAN.map((col) => (
                    <div key={col.judul}>
                      <div
                        style={{
                          padding: "8px 12px 4px 48px",
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "#64748b",
                        }}
                      >
                        {col.judul}
                      </div>
                      {col.items.map((it) => (
                        <NavLink
                          key={it.to}
                          to={it.to}
                          onClick={closeMenu}
                          className={({ isActive }) =>
                            `snav-mlink-sub${isActive ? " is-active" : ""}`
                          }
                        >
                          {it.label}
                        </NavLink>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="snav-mlink flex items-center"
                onClick={() => setAccOpen((o) => !o)}
                aria-expanded={accOpen}
              >
                <GraduationCap size={20} strokeWidth={1.75} />
                <span className="flex-1 text-left min-w-0">Zona Akademik</span>
                <ChevronDown
                  className={`snav-chev${accOpen ? " rotate-180" : ""}`}
                  size={16}
                  style={{ marginLeft: "auto" }}
                />
              </button>
              <div className={`snav-acc${accOpen ? " is-open" : ""}`}>
                <div>
                  {zonaAkademikItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `snav-mlink-sub${isActive ? " is-active" : ""}`
                      }
                    >
                      {it.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="snav-mlink flex items-center"
                onClick={() => setAccKolabOpen((o) => !o)}
                aria-expanded={accKolabOpen}
              >
                <Handshake size={20} strokeWidth={1.75} />
                <span className="flex-1 text-left min-w-0">Kolaborasi</span>
                <ChevronDown
                  className={`snav-chev${accKolabOpen ? " rotate-180" : ""}`}
                  size={16}
                  style={{ marginLeft: "auto" }}
                />
              </button>
              <div className={`snav-acc${accKolabOpen ? " is-open" : ""}`}>
                <div>
                  {kolaborasiItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `snav-mlink-sub${isActive ? " is-active" : ""}`
                      }
                    >
                      {it.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="snav-mlink flex items-center"
                onClick={() => setAccTentangOpen((o) => !o)}
                aria-expanded={accTentangOpen}
              >
                <Info size={20} strokeWidth={1.75} />
                <span className="flex-1 text-left min-w-0">Tentang</span>
                <ChevronDown
                  className={`snav-chev${accTentangOpen ? " rotate-180" : ""}`}
                  size={16}
                  style={{ marginLeft: "auto" }}
                />
              </button>
              <div className={`snav-acc${accTentangOpen ? " is-open" : ""}`}>
                <div>
                  {tentangItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `snav-mlink-sub${isActive ? " is-active" : ""}`
                      }
                    >
                      {it.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <div
                style={{
                  height: 1,
                  background: "var(--snav-bd)",
                  margin: "8px 0",
                }}
              />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <NavLink to="/login" onClick={closeMenu} className="snav-mbtn">
                  Masuk
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={closeMenu}
                  className="snav-mbtn snav-mbtn-primary"
                >
                  Daftar
                </NavLink>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default NavbarVisitor;
