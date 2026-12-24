"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isiLabel = exports.rapikanLabel = exports.BATAS_TANGGAL = void 0;
exports.hariKhusus = hariKhusus;
exports.bacaTanggal = bacaTanggal;
exports.rapikanTanggal = rapikanTanggal;
exports.acaraHariIni = acaraHariIni;
exports.sebutTanggal = sebutTanggal;
exports.perintahTanggal = perintahTanggal;
function hariKhusus(kini) {
    const d = new Date(kini);
    const [hari, jam] = [d.getDay(), d.getHours()];
    const akhirBulan = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    return [
        ...(hari === 1 && jam >= 4 && jam < 18 ? ['senin'] : []),
        ...(hari === 5 && jam >= 15 && jam < 21 ? ['jumatSore'] : []),
        ...(d.getDate() > akhirBulan - 3 ? ['gajian'] : []), // tiga hari terakhir
    ];
}
exports.BATAS_TANGGAL = 30;
const BATAS_LABEL = 30;
const HARI = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const dua = (n) => String(n).padStart(2, '0');
// "12-31" = 31 Desember. "31-12" juga dimengerti karena bulan 31 tidak ada.
function bacaTanggal(teks) {
    const m = /^(\d{1,2})[-/](\d{1,2})$/.exec(teks);
    if (!m)
        return null;
    const [a, b] = [Number(m[1]), Number(m[2])];
    const [bulan, hari] = a > 12 ? [b, a] : [a, b];
    return bulan >= 1 && hari >= 1 && hari <= (HARI[bulan - 1] ?? 0) ? `${dua(bulan)}-${dua(hari)}` : null;
}
// Namanya tampil di balon: tanda bintang dan kutip dibuang supaya tidak dikira petunjuk gerak.
const rapikanLabel = (teks) => teks.replace(/[^\p{L}\p{N} .,!'&()+/:-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, BATAS_LABEL).trim();
exports.rapikanLabel = rapikanLabel;
function rapikanTanggal(nilai) {
    if (!Array.isArray(nilai))
        return [];
    const hasil = new Map();
    for (const x of nilai) {
        const tgl = typeof x?.tgl === 'string' ? bacaTanggal(x.tgl) : null;
        const label = typeof x?.label === 'string' ? (0, exports.rapikanLabel)(x.label) : '';
        if (tgl && label)
            hasil.set(tgl, { tgl, label });
    }
    return [...hasil.values()].sort((a, b) => a.tgl.localeCompare(b.tgl)).slice(0, exports.BATAS_TANGGAL);
}
// Nama hari ini di daftar, atau null. 29 Februari dirayakan 28 Februari kalau bukan tahun kabisat.
function acaraHariIni(daftar, kini) {
    const d = new Date(kini);
    const cari = (tgl) => daftar.find(x => x.tgl === tgl)?.label;
    const kini2 = `${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
    const kabisat = new Date(d.getFullYear(), 2, 0).getDate() === 29;
    return cari(kini2) ?? (kini2 === '02-28' && !kabisat ? cari('02-29') : undefined) ?? null;
}
// Isi {l} di balon. Kata yang lebih lebar dari balon dipecah.
const isiLabel = (teks, label) => teks.replace('{l}', () => (label ?? '').replace(/\S{18}(?=\S)/g, '$& '));
exports.isiLabel = isiLabel;
const BULAN = {
    id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
function sebutTanggal(tgl, bahasa) {
    const [bulan, hari] = tgl.split('-').map(Number);
    const nama = BULAN[bahasa][bulan - 1];
    return bahasa === 'en' ? `${nama} ${hari}` : `${hari} ${nama}`;
}
// `12-31 tahun baru` mendaftar, `hapus 12-31` menghapus, kosong melihat daftarnya. `baru` hanya ada kalau daftarnya berubah.
function perintahTanggal(isi, daftar, bahasa = 'id') {
    const en = bahasa === 'en';
    const [satu = '', ...sisa] = isi.trim().split(/\s+/);
    if (!satu) {
        if (!daftar.length)
            return { teks: en ? 'No dates yet. Add one: /manul date 12-31 new year' : 'Belum ada tanggal. Tambah: /manul tanggal 12-31 tahun baru' };
        return { teks: en ? `${daftar.length} date(s). Remove one: remove 12-31` : `${daftar.length} tanggal. Menghapus: hapus 12-31`, baris: daftar.map(t => `${sebutTanggal(t.tgl, bahasa)}: ${t.label}`) };
    }
    const hapus = /^(?:hapus|buang|remove|delete)$/i.test(satu);
    const tgl = bacaTanggal(hapus ? (sisa[0] ?? '') : satu);
    if (!tgl)
        return { teks: en ? 'Write the date as month-day: 12-31 new year, or remove 12-31' : 'Tulis bulan-tanggal: 12-31 tahun baru, atau hapus 12-31' };
    const kapan = sebutTanggal(tgl, bahasa);
    const tanpa = daftar.filter(t => t.tgl !== tgl);
    if (hapus)
        return tanpa.length === daftar.length ? { teks: en ? `Nothing on ${kapan}.` : `Tidak ada apa-apa di ${kapan}.` } : { teks: en ? `Removed: ${kapan}.` : `Dihapus: ${kapan}.`, baru: tanpa, tgl };
    const label = (0, exports.rapikanLabel)(sisa.join(' '));
    if (!label)
        return { teks: en ? `What is on ${kapan}? Example: ${satu} new year` : `${kapan} hari apa? Contoh: ${satu} tahun baru` };
    if (tanpa.length >= exports.BATAS_TANGGAL)
        return { teks: en ? `That is the limit: ${exports.BATAS_TANGGAL} dates.` : `Sudah penuh: paling banyak ${exports.BATAS_TANGGAL} tanggal.` };
    return { teks: en ? `Noted: ${kapan}, ${label}.` : `Dicatat: ${kapan}, ${label}.`, baru: rapikanTanggal([...tanpa, { tgl, label }]), tgl };
}
