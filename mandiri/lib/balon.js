"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dengkuran = exports.GARIS = exports.JARAK_BALON = void 0;
exports.letakBalon = letakBalon;
// Letak balon di sekitar badannya. Lebarnya ikut isinya, jadi teks pendek pun menempel ke dia di sisi mana saja.
exports.JARAK_BALON = 1; // kolom kosong antara balon dan gambarnya
exports.GARIS = 2; // garis kiri + spasi
function letakBalon(baris, posisi, lebarBadan, kolom) {
    const lebar = exports.GARIS + Math.max(0, ...baris.map(b => b.length));
    const jauh = Math.max(0, kolom - lebarBadan);
    const pakai = lebar + exports.JARAK_BALON;
    // Di sisi yang lapang. Terminal sempit: di bawahnya, tetap di dekat dia.
    if (posisi >= pakai && posisi > jauh / 2)
        return { samping: 'kiri', lebar, badan: posisi, balon: posisi - pakai };
    if (posisi + lebarBadan + pakai <= kolom)
        return { samping: 'kanan', lebar, badan: posisi, balon: posisi + lebarBadan + exports.JARAK_BALON };
    return { samping: 'bawah', lebar, badan: posisi, balon: Math.max(0, Math.min(posisi, kolom - lebar)) };
}
// Dengkurnya memanjang menjauhi dia: "z", "z z", "z z Z". Lebarnya tetap supaya tidak bergeser-geser.
const dengkuran = (t, kiri) => {
    const z = ['z', 'z z', 'z z Z'][Math.floor(t / 8) % 3];
    return kiri ? z.padStart(5) : z.padEnd(5);
};
exports.dengkuran = dengkuran;
