// stock.js
import { dataMentah } from "./data.js";

// Proses status stok
const stokDiolah = dataMentah.stok.map(item => {
  let status = "Aman";

  if (item.qty <= item.safety) {
    status = "Menipis";
  }
  if (item.qty === 0) {
    status = "Habis";
  }

  return {
    ...item,
    status,
    nilaiStok: item.qty * item.harga
  };
});

// Hitung total nilai stok
const totalNilaiStok = stokDiolah.reduce((acc, item) => acc + item.nilaiStok, 0);

// Index pencarian cepat kode buku → detail
const mapKodeBuku = {};
stokDiolah.forEach(item => {
  mapKodeBuku[item.kode] = item;
});

//upbjj

const daerah = dataMentah.upbjjList.map(item => {
  return{ ...item};
});

const kategori = dataMentah.kategoriList.map(item => {
  return{ ...item};
});

// Ekspor
export default {
  ...dataMentah,
  stokDiolah,
  totalNilaiStok,
  mapKodeBuku,
  daerah,
  kategori
};
