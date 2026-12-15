import PUB_ILMIAH_1 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-1.jpg";
import PUB_ILMIAH_2 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-2.jpg";
import PUB_ILMIAH_3 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-3.png";
import PUB_ILMIAH_4 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-4.jpg";
import PUB_ILMIAH_5 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-5.jpg";
import PUB_ILMIAH_6 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-6.jpg";
import PUB_ILMIAH_7 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-7.jpg";
import PUB_ILMIAH_8 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-8.webp";
import PUB_ILMIAH_9 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-9.jpg";
import PUB_ILMIAH_10 from "../../assets/images/penelitian-pkm/pub-ilmiah-dummy/pub-ilmiah-10.jpg";

export const FOTO_PUB_ILMIAH = [
  PUB_ILMIAH_1,
  PUB_ILMIAH_2,
  PUB_ILMIAH_3,
  PUB_ILMIAH_4,
  PUB_ILMIAH_5,
  PUB_ILMIAH_6,
  PUB_ILMIAH_7,
  PUB_ILMIAH_8,
  PUB_ILMIAH_9,
  PUB_ILMIAH_10,
];

export const NAMA_FOTO_PUB_ILMIAH = [
  "pub-ilmiah-1.jpg",
  "pub-ilmiah-2.jpg",
  "pub-ilmiah-3.png",
  "pub-ilmiah-4.jpg",
  "pub-ilmiah-5.jpg",
  "pub-ilmiah-6.jpg",
  "pub-ilmiah-7.jpg",
  "pub-ilmiah-8.webp",
  "pub-ilmiah-9.jpg",
  "pub-ilmiah-10.jpg",
];

export function fotoUntukIndex(i) {
  const idx = ((i % FOTO_PUB_ILMIAH.length) + FOTO_PUB_ILMIAH.length) % FOTO_PUB_ILMIAH.length;
  return FOTO_PUB_ILMIAH[idx];
}

export function namaFotoUntukIndex(i) {
  const idx = ((i % NAMA_FOTO_PUB_ILMIAH.length) + NAMA_FOTO_PUB_ILMIAH.length) % NAMA_FOTO_PUB_ILMIAH.length;
  return NAMA_FOTO_PUB_ILMIAH[idx];
}
