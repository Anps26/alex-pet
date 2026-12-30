"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.langkah = exports.keKiri = exports.paskan = exports.dashFrame = exports.deepen = exports.LAMA_PAMIT = exports.PALING_LAMA = void 0;
exports.masuk = masuk;
exports.keluar = keluar;
exports.letak = letak;
exports.potong = potong;
// Masuk dan keluar layar: dia berjalan menembus tepi, dan bagian yang di luar layar dipotong. Hanya gambar di sesi ini; jadwalnya tidak ikut berubah.
const dash_1 = require("./dash");
exports.PALING_LAMA = 28; // tik: 2,8 detik; layar lebar ditempuh lebih cepat, bukan lebih lama
const LAJU = 1.6; // kolom per tik
const JEDA_BALIK = 3;
exports.LAMA_PAMIT = 12; // tik
const lamanya = (jarak) => Math.max(1, Math.min(exports.PALING_LAMA, Math.ceil(jarak / LAJU)));
const luar = (sisi, lebar, kolom) => (sisi === 'kiri' ? -lebar : kolom);
// Masuk dari tepi terdekat; kalau dua-duanya hampir sama jauh, bergantian. `dari` diisi kalau dia dipanggil lagi di tengah jalan keluar.
function masuk(ke, lebar, kolom, kini, acak, dari) {
    const [kiri, kanan] = [ke + lebar, kolom - ke];
    const sisi = dari !== undefined ? (dari <= ke ? 'kiri' : 'kanan') : Math.abs(kiri - kanan) <= Math.max(20, kolom * 0.3) ? (acak() < 0.5 ? 'kiri' : 'kanan') : kiri < kanan ? 'kiri' : 'kanan';
    const awal = dari ?? luar(sisi, lebar, kolom);
    return { arah: 'masuk', sisi, dari: awal, ke, mulai: kini, jeda: 0, tik: lamanya(Math.abs(ke - awal)) };
}
// Keluar lewat tepi terdekat dari tempatnya terlihat sekarang.
function keluar(dari, lebar, kolom, kini, kata) {
    const sisi = dari + lebar <= kolom - dari ? 'kiri' : 'kanan';
    const ke = luar(sisi, lebar, kolom);
    return { arah: 'keluar', sisi, dari, ke, mulai: kini, jeda: kata ? exports.LAMA_PAMIT : JEDA_BALIK, tik: lamanya(Math.abs(ke - dari)), ...(kata ? { kata } : {}) };
}
// The same arrival or exit through the distance: he stays in his column and gets bigger or smaller.
const deepen = (t) => ({ ...t, deep: true, jeda: t.kata ? t.jeda : 0, tik: t.arah === 'masuk' ? dash_1.DASH_TICKS - dash_1.BACK_FROM : dash_1.GONE_FROM + 4 });
exports.deepen = deepen;
// The frame of the dash an arrival has reached.
const dashFrame = (t, kini) => Math.min(dash_1.DASH_TICKS - 1, dash_1.BACK_FROM + Math.max(0, Math.floor((kini - t.mulai) / 100)));
exports.dashFrame = dashFrame;
// Lebar layarnya berubah di tengah jalan: tepi yang dituju ikut tepi yang sekarang. `roomy` = he fits in full; without that room there is no distance either.
const paskan = (t, lebar, kolom, roomy = true) => ({ ...t, deep: !!t.deep && roomy, ke: t.arah === 'keluar' ? luar(t.sisi, lebar, kolom) : Math.min(t.ke, Math.max(0, kolom - lebar)) });
exports.paskan = paskan;
function letak(t, kini) {
    const n = Math.max(0, (kini - t.mulai) / 100);
    const maju = Math.min(1, Math.max(0, n - t.jeda) / t.tik);
    return { x: t.deep ? (t.arah === 'masuk' ? t.ke : t.dari) : Math.round(t.dari + (t.ke - t.dari) * maju), pamit: !!t.kata && n < t.jeda - 2, selesai: n >= t.jeda + t.tik };
}
const keKiri = (t) => !t.deep && t.ke < t.dari;
exports.keKiri = keKiri;
const langkah = (t) => (t.deep ? 'dash' : Math.abs(t.ke - t.dari) / t.tik > 3 ? 'lari' : 'lariKecil');
exports.langkah = langkah;
// Bagian gambar yang ada di dalam layar. Tidak dilipat dan tidak dipepet; yang di luar tepi memang tidak kelihatan.
function potong(gambar, x, kolom) {
    const lebar = gambar[0].length;
    if (x >= 0 && x + lebar <= kolom)
        return { gambar, kiri: x };
    const [a, b] = [Math.min(lebar, Math.max(0, -x)), Math.max(0, Math.min(lebar, kolom - x))];
    return { gambar: gambar.map(r => (b > a ? r.slice(a, b) : '')), kiri: b > a ? Math.max(0, x) : 0 };
}
