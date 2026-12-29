"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BERJALAN = exports.sesuaiTempat = exports.DEKAT_MEJA = exports.DASAR = void 0;
exports.pilihLakon = pilihLakon;
exports.bingkai = bingkai;
exports.pentas = pentas;
const aksi_1 = require("./aksi");
const gambar_1 = require("./gambar");
const lakon_1 = require("./lakon");
const rangka_1 = require("./rangka");
exports.DASAR = { duduk: gambar_1.DUDUK, jalan: gambar_1.JALAN, rebah: gambar_1.REBAH };
// Lelucon yang ceritanya sudah lengkap sendiri, tidak dipotong oleh kalimatnya.
const UTUH = ['injak', 'kepentok', 'flip', 'gelinding'];
// Aksi yang bisa dilakukan sambil jalan.
const SAMBIL = { ngos: 'jalanNgos', dumel: 'jalanDumel', manyun: 'jalanDumel', dengus: 'jalanDumel', buangMuka: 'jalanDumel', tendangBatu: 'jalanTendang', nguap: 'jalanNguap' };
function pilihLakon(a) {
    if (a.kilat)
        return a.kilat;
    const aksi = (0, aksi_1.lakonUntuk)(a.kata, a.gaya);
    if (a.gaya === 'jalan')
        return !aksi ? (a.pose ?? 'jalan') : aksi_1.LOKOMOSI.includes(aksi) ? aksi : (SAMBIL[aksi] ?? 'jalan');
    if (aksi && !UTUH.includes(a.gaya))
        return aksi;
    if (a.pose && !UTUH.includes(a.gaya))
        return a.pose;
    if (a.kesal)
        return 'ngambek';
    if (a.gaya === 'tidur')
        return a.selimut ? 'selimut' : 'tidur';
    if (a.gaya === 'duduk')
        return a.mood === 'kerja' && !a.bengong ? 'ngetik' : 'diam';
    return a.gaya;
}
// Dari meja kerja dia dianggap di depannya sampai sejauh ini (kolom).
exports.DEKAT_MEJA = 3;
// Mengetik di depan meja kerja menghadap monitornya; di tempat lain di keyboard-nya sendiri. `meja` = kolomnya, kalau mejanya ada.
// Bersandar hanya di tembok yang benar-benar ada: pinggir layar. Di tengah dia santai saja, tanpa tembok.
const sesuaiTempat = (nama, x, jauh, meja) => (nama === 'ngetik' && meja !== undefined && Math.abs(x - meja) <= exports.DEKAT_MEJA ? 'ngetikMeja' : nama !== 'nyender' ? nama : x <= 0 ? nama : x >= jauh ? 'nyenderKanan' : 'nyantai');
exports.sesuaiTempat = sesuaiTempat;
// ---------- simpanan bingkai ----------
const BATAS_SIMPAN = 400;
const simpanan = new Map();
exports.BERJALAN = new Set([...aksi_1.LOKOMOSI, 'bawaBola', 'intaiLaser', ...Object.values(SAMBIL)]);
function bingkai(nama, i, e, ekor, kiri) {
    const l = lakon_1.LAKON[nama];
    const j = l.sama ? l.sama(i) : i;
    const balik = kiri && exports.BERJALAN.has(nama);
    const kunci = `${nama} ${j} ${e} ${ekor} ${balik}`;
    const ada = simpanan.get(kunci);
    if (ada)
        return ada;
    const baru = l.gambar(j, { ...exports.DASAR, e, ekor, kiri: balik });
    const jadi = balik && e === 1 ? (0, rangka_1.cermin)(baru) : baru;
    if (simpanan.size >= BATAS_SIMPAN)
        simpanan.clear();
    simpanan.set(kunci, jadi);
    return jadi;
}
// ---------- peralihan ----------
// Tiap lakon dibentuk dalam dua tik dan dilepas dalam dua tik, jadi tidak pernah meloncat dari satu pose ke pose lain.
const TAHAP = [0.34, 0.67];
const saat = (p, t) => {
    const l = lakon_1.LAKON[p.nama];
    const u = t - p.mulai;
    const e = p.nama === 'diam' ? 1 : (TAHAP[Math.max(0, u)] ?? 1);
    return { i: l.serempak ? Math.floor(t / l.tempo) % l.n : Math.floor((Math.max(0, p.nama === 'diam' ? u : u - TAHAP.length) + (p.lewat ?? 0)) / l.tempo) % l.n, e };
};
// `tamat` = lakon sekali jadi yang sudah selesai: selama masih diminta, dia duduk biasa dan tidak mengulangnya.
function pentas(lama, diminta, kiri, t, lewat = 0) {
    if (lama && t < lama.mulai - TAHAP.length)
        lama = null; // detaknya mulai lagi dari awal
    const l = lakon_1.LAKON[diminta];
    const tamat = lama?.tamat === diminta || (lakon_1.SEKALI.has(diminta) && lama?.nama === diminta && t - lama.mulai - TAHAP.length + (lama.lewat ?? 0) >= l.n * l.tempo);
    // Sekali jalan, gayanya dipegang sampai berhenti: ucapan di tengah jalan tidak menggantinya.
    const main = lama && exports.BERJALAN.has(lama.nama) && exports.BERJALAN.has(diminta) ? lama.nama : diminta;
    const hasil = mainkan(lama, tamat ? 'diam' : main, kiri, t);
    const { tamat: _, ...awal } = hasil.peran;
    const peran = lewat > 0 && awal.nama !== lama?.nama && awal.nama !== 'diam' ? { ...awal, lewat } : awal;
    return { peran: tamat ? { ...peran, tamat: diminta } : peran, gambar: hasil.gambar };
}
function mainkan(lama, nama, kiri, t) {
    let p = lama;
    const arah = kiri && exports.BERJALAN.has(nama);
    if (!p || t < (p.lama?.sejak ?? p.mulai))
        p = { nama, kiri: arah, mulai: t - TAHAP.length };
    // Jalan itu mutlak: langsung melangkah, tanpa frame peralihan dari pose sebelumnya.
    else if (exports.BERJALAN.has(nama) && (p.nama !== nama || p.kiri !== arah))
        p = { nama, kiri: arah, mulai: t - TAHAP.length };
    else if (p.nama !== nama || p.kiri !== arah) {
        if (p.lama && t < p.mulai)
            p = { nama, kiri: arah, mulai: p.mulai, lama: p.lama };
        else {
            const { i, e } = saat(p, t - 1);
            const lepas = p.nama === 'diam' ? 0 : TAHAP.filter(n => n < e).length;
            p = { nama, kiri: arah, mulai: t + lepas, ...(lepas ? { lama: { nama: p.nama, kiri: p.kiri, i, e, sejak: t } } : {}) };
        }
    }
    const ekor = (0, rangka_1.ayunan)(t);
    if (p.lama && t < p.mulai)
        return { peran: p, gambar: bingkai(p.lama.nama, p.lama.i, TAHAP[p.mulai - t - 1], ekor, p.lama.kiri) };
    const { i, e } = saat(p, t);
    return { peran: p, gambar: bingkai(p.nama, i, e, ekor, p.kiri) };
}
