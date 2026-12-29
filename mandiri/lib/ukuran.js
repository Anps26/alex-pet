"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gambarMuka = exports.tinggiTata = exports.pilihBentuk = exports.ruangBaris = exports.BENTUK = void 0;
exports.tinggiPohon = tinggiPohon;
exports.kolomBentuk = kolomBentuk;
exports.tataLetak = tataLetak;
exports.bagiBalon = bagiBalon;
exports.gambarKepala = gambarKepala;
// Ukuran dia di layar: menyesuaikan lebar dan tinggi yang benar-benar ada, jadi tempatnya tidak pernah perlu digulir. Semua batasnya di BENTUK.
// Kalau tempatnya kurang: baris energi dan balon di bawahnya dulu yang hilang, lalu tinggal kepala, lalu satu baris muka.
const panggung_1 = require("./panggung");
const balon_1 = require("./balon");
const rangka_1 = require("./rangka");
const ucapan_1 = require("./ucapan");
// Paling sedikit kolom dan baris terminal untuk tiap bentuk; sekaligus ukuran gambarnya.
exports.BENTUK = {
    penuh: { kolom: 40, baris: 10 },
    kepala: { kolom: 30, baris: 6 }, // mengintip dari balik kotak ketik
    muka: { kolom: 7, baris: 1 }, // satu baris: (=·ω·=) "teksnya"
};
const URUTAN = ['penuh', 'kepala', 'muka'];
const SISA_LAYAR = 12; // di luar mode fullscreen: baris yang ditinggalkan untuk kotak ketik dan percakapannya
const LEBAR_BALON = [ucapan_1.LEBAR_TEKS, 32, 44, 60]; // dilebarkan hanya kalau barisnya kebanyakan
const BARIS_MUKA = 3;
// Di mode fullscreen `maxRows` sudah berarti tempat yang tersisa; di luar itu isinya tinggi terminal.
const ruangBaris = (maxRows, isFullscreen, tetangga = 0) => Math.max(1, (isFullscreen === false ? maxRows - SISA_LAYAR : maxRows) - tetangga);
exports.ruangBaris = ruangBaris;
// Baris plugin lain (misalnya /buddy di terminal sempit) berbagi tempat yang sama di atas kotak ketik, jadi tingginya dikurangkan dulu.
function tinggiPohon(p) {
    if (typeof p === 'string')
        return p.split('\n').length;
    if (Array.isArray(p))
        return p.reduce((n, anak) => n + tinggiPohon(anak), 0);
    const { type, props = {}, children = [] } = (p ?? {});
    const angka = (...nama) => nama.map(n => props[n]).find((v) => typeof v === 'number') ?? 0;
    if (!type || type === 'engine' || props.display === 'none' || props.position === 'absolute')
        return 0;
    if (type !== 'Box')
        return angka('height', 'rows') || Math.max(1, ...children.map(tinggiPohon));
    const anak = children.map(tinggiPohon);
    const isi = String(props.flexDirection ?? 'row').startsWith('column') ? anak.reduce((a, b) => a + b, 0) + angka('rowGap', 'gap') * Math.max(0, anak.length - 1) : Math.max(0, ...anak);
    const tepi = angka('paddingTop', 'paddingY', 'padding') + angka('paddingBottom', 'paddingY', 'padding') + angka('marginTop', 'marginY', 'margin') + angka('marginBottom', 'marginY', 'margin') + (props.borderStyle ? 2 : 0);
    return (angka('height') || Math.max(isi, angka('minHeight'))) + tepi;
}
const pilihBentuk = (kolom, baris) => URUTAN.find(b => kolom >= exports.BENTUK[b].kolom && baris >= exports.BENTUK[b].baris) ?? 'muka';
exports.pilihBentuk = pilihBentuk;
// Kolomnya di jadwal dihitung untuk badan penuh. Yang lebih kecil menempel di tepi yang sama, dan menembus tepi pada saat yang sama.
function kolomBentuk(x, lebar, kolom) {
    const penuh = exports.BENTUK.penuh.kolom;
    const jauh = Math.max(0, kolom - penuh);
    const sisa = Math.max(0, kolom - lebar);
    if (lebar === penuh)
        return x;
    if (x < 0)
        return Math.round((x * lebar) / penuh);
    if (x > jauh)
        return Math.round(sisa + ((x - jauh) * (kolom - sisa)) / Math.max(1, kolom - jauh));
    return jauh > 0 ? Math.round((x / jauh) * sisa) : 0;
}
// Kata yang lebih lebar dari barisnya dipecah, jadi tidak ada baris yang kepanjangan.
const susun = (teks, lebar) => (0, ucapan_1.bungkus)(teks, lebar).flatMap(b => b.match(new RegExp(`.{1,${lebar}}`, 'gu')) ?? []);
// Baris terminal yang dipakai semuanya.
const tinggiTata = (t) => (t.bentuk === 'muka' ? Math.max(1, t.isi.length) : exports.BENTUK[t.bentuk].baris + (t.bar ? 1 : 0) + (t.taruh.samping === 'bawah' ? t.isi.length : 0));
exports.tinggiTata = tinggiTata;
// `penting` = jawaban untuk orangnya: kalau balonnya tidak muat, dia yang mengecil. Celetukan biasa cukup tidak ditampilkan.
function tataLetak(p) {
    const awal = (0, exports.pilihBentuk)(p.kolom, p.baris);
    for (const bentuk of URUTAN.slice(URUTAN.indexOf(awal))) {
        if (bentuk === 'muka')
            break;
        const { kolom: lebar, baris: tinggi } = exports.BENTUK[bentuk];
        const x = kolomBentuk(p.x, lebar, p.kolom);
        const diLayar = Math.max(0, Math.min(x, p.kolom - lebar));
        const letak = (isi) => (0, balon_1.letakBalon)(isi, diLayar, lebar, p.kolom);
        const sisa = p.baris - tinggi;
        const jadi = (isi, taruh) => ({ bentuk, x, lebar, isi, taruh, bar: p.bar && sisa - (taruh.samping === 'bawah' ? isi.length : 0) >= 1 });
        if (!p.teks)
            return jadi([], letak([]));
        for (const l of LEBAR_BALON) {
            const isi = susun(p.teks, l);
            const taruh = letak(isi);
            if (isi.length <= tinggi && taruh.samping !== 'bawah')
                return jadi(isi, taruh);
        }
        for (const l of LEBAR_BALON) {
            const isi = susun(p.teks, Math.max(1, Math.min(l, p.kolom - balon_1.GARIS)));
            const { lebar: n } = letak(isi);
            if (isi.length <= sisa)
                return jadi(isi, { samping: 'bawah', lebar: n, badan: diLayar, balon: Math.max(0, Math.min(diLayar, p.kolom - n)) });
        }
        if (!p.penting)
            return jadi([], letak([]));
    }
    // Satu baris: muka, lalu teksnya di kanannya.
    const lebar = exports.BENTUK.muka.kolom;
    const muat = p.kolom - lebar - balon_1.JARAK_BALON;
    let isi = p.teks && muat >= 8 ? susun(p.teks, muat) : [];
    const paling = p.penting ? p.baris : Math.min(BARIS_MUKA, p.baris); // jawaban boleh memakai semua baris yang ada
    if (isi.length > paling)
        isi = [...isi.slice(0, paling - 1), `${isi[paling - 1].slice(0, muat - 2)}..`];
    const teks = Math.max(0, ...isi.map(b => b.length));
    const x = kolomBentuk(p.x, lebar, p.kolom);
    const geser = isi.length ? Math.max(0, Math.min(x, p.kolom - lebar - balon_1.JARAK_BALON - teks)) : x;
    return { bentuk: 'muka', x: geser, lebar, bar: false, isi, taruh: { samping: 'kanan', lebar: teks, badan: geser, balon: geser + lebar + balon_1.JARAK_BALON } };
}
// Jawaban yang tidak muat dalam satu balon dibagi jadi beberapa, bukan dipotong.
function bagiBalon(teks, kolom, baris) {
    const tata = tataLetak({ x: 0, kolom, baris, teks, penting: true, bar: false });
    const muat = kolom - exports.BENTUK.muka.kolom - balon_1.JARAK_BALON;
    if (tata.bentuk !== 'muka' || muat < 8)
        return [teks];
    const semua = susun(teks, muat);
    const hasil = [];
    for (let i = 0; i < semua.length; i += baris)
        hasil.push(semua.slice(i, i + baris).join(' '));
    return hasil;
}
const kedip = (t) => t % 44 < 3;
// Kepalanya saja, dari telinga sampai dagu: sisanya tersembunyi di balik kotak ketik.
const kepala = new Map();
function gambarKepala(raut, t) {
    const mata = raut === 'tidur' || (raut !== 'marah' && kedip(t)) ? 'tutup' : 'biasa';
    const mulut = raut === 'marah' ? 'gigi' : raut === 'ngomong' && t % 8 < 4 ? 'bicara' : 'biasa';
    const napas = raut === 'tidur' && t % 32 > 15 ? 1 : 0;
    const kunci = `${raut} ${mata} ${mulut} ${napas}`;
    const ada = kepala.get(kunci);
    if (ada)
        return ada;
    const b = (0, rangka_1.rakit)({ mata, mulut, hy: napas, alis: raut === 'marah' ? 'galak' : undefined, ekor: 'tanpa' }, { ...panggung_1.DASAR, e: 1, ekor: 0 });
    const { kolom, baris } = exports.BENTUK.kepala;
    const jadi = b.slice(2, 2 + baris * 2).map(r => r.slice(0, kolom));
    kepala.set(kunci, jadi);
    return jadi;
}
const gambarMuka = (raut, t) => (raut === 'tidur' || (raut !== 'marah' && kedip(t)) ? '(=-ω-=)' : raut === 'marah' ? '(=òωó=)' : raut === 'ngomong' && t % 8 < 4 ? '(=·o·=)' : '(=·ω·=)');
exports.gambarMuka = gambarMuka;
