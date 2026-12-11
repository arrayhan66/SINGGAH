import { useState } from "react";
import HEADER_BG from "../../../assets/images/bg-cover/header-produk-unggulan.jpg";
import DOORS_ALL from "../../../assets/images/bg-cover/colorful-door.jpg";
import "./KategoriSorotan.css";

const GEDUNG_VIRTUAL_HREF = "/hall";

export default function KategoriSorotan() {
  // KP-START
  const [kpStyle, setKpStyle] = useState("1"); // KP-TEMP
  const KP_NAMA = ["Tepi Penuh","Cetak Foto","Blok Biru","Tumpukan Cetak","Potong Miring","Bidik Sudut","Kusen Tebal","Menempel Pojok","Paspartu","Lengkung Kiri"];
  // KP-END
  return (
    <>
<section className="ke" data-ke="2" data-kp={kpStyle} aria-labelledby="kk-title" style={{ "--ke-bg": "url(" + HEADER_BG + ")" }}>
  
{/* KP-PICK-START */}
<div className="kp-pick" role="group" aria-label="Pilih gaya foto (sementara)">
  <span className="kp-pick-lbl">Gaya foto</span>
  <div className="kp-pick-row">
    {KP_NAMA.map((n, i) => (
      <button key={n} type="button" className={"kp-pick-b" + (kpStyle === String(i + 1) ? " is-on" : "")} aria-pressed={kpStyle === String(i + 1)} title={n} onClick={() => setKpStyle(String(i + 1))}>{i + 1}</button>
    ))}
  </div>
  <span className="kp-pick-name">{KP_NAMA[Number(kpStyle) - 1]}</span>
</div>
{/* KP-PICK-END */}
<div className="ke-grid">
    <div className="ke-photo" aria-hidden="true"><img className="ke-photo-img" src={DOORS_ALL} alt="" /></div>
    <div className="ke-copy">
      <p className="ke-kicker">Karya mahasiswa</p>
      <h2 id="kk-title" className="ke-title">Jelajahi karya dari <em>setiap bidang.</em></h2>
      <p className="ke-desc">Temukan karya mahasiswa menurut bidangnya, dari web dan game sampai IoT dan AI.</p>
    </div>
    <a className="ke-cta" href={GEDUNG_VIRTUAL_HREF}>Mulai Eksplorasi</a>
  </div>
</section>
    </>
  );
}
