"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DASAR = void 0;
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
    if (a.gaya === 'jalan' && !a.menjawab)
        return !aksi ? 'jalan' : aksi_1.LOKOMOSI.includes(aksi) ? aksi : (SAMBIL[aksi] ?? 'jalan');
    if (aksi && !UTUH.includes(a.gaya))
        return aksi;
    if (a.kesal)
        return 'ngambek';
    if (a.gaya === 'tidur')
        return a.selimut ? 'selimut' : 'tidur';
    if (a.gaya === 'duduk' || a.gaya === 'jalan')
        return a.mood === 'kerja' && !a.bengong ? 'ngetik' : 'diam';
    return a.gaya;
}
// ---------- simpanan bingkai ----------
const BATAS_SIMPAN = 400;
const simpanan = new Map();
const BERJALAN = new Set([...aksi_1.LOKOMOSI, ...Object.values(SAMBIL)]);
function bingkai(nama, i, e, ekor, kiri) {
    const l = lakon_1.LAKON[nama];
    const j = l.sama ? l.sama(i) : i;
    const balik = kiri && BERJALAN.has(nama);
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
    return { i: l.serempak ? Math.floor(t / l.tempo) % l.n : Math.floor(Math.max(0, p.nama === 'diam' ? u : u - TAHAP.length) / l.tempo) % l.n, e };
};
function pentas(lama, nama, kiri, t) {
    let p = lama;
    const arah = kiri && BERJALAN.has(nama);
    if (!p || t < (p.lama?.sejak ?? p.mulai))
        p = { nama, kiri: arah, mulai: t - TAHAP.length };
    else if (p.nama !== nama || p.kiri !== arah) {
        if (p.lama && t < p.mulai)
            p = { ...p, nama, kiri: arah };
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
