// CATHEADER-START
export default function KaryaKategoriCard(props) {
  const category = props.category || {};
  const large = props.large === true;
  const nomor = props.nomor == null ? null : String(props.nomor).padStart(2, "0");
  const fotoSrc = props.fotoSrc || null;

  return (
    <div className={large ? "kk-card kk-card--large" : "kk-card"}>
      <div className="kk-photo">
        {fotoSrc ? <img className="kk-img" src={fotoSrc} alt="" /> : null}
      </div>
      <div className="kk-info">
        <span className="kk-eyebrow">Bidang {nomor || ""}</span>
        <h3 className="kk-name">{category.name}</h3>
        <p className="kk-sub">{category.desc || ""}</p>
      </div>
    </div>
  );
}
// CATHEADER-END
