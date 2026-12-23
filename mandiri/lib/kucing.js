"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KOTAK_ENERGI = exports.BELUM_NGODING = exports.LAMA_NGOMEL = exports.BABAK = exports.MENIT_JEDA = exports.MENIT_ULANG = exports.MENIT_SEBELUM_NGOMEL = exports.PELUANG_PINDAH = exports.LAMA_BALON = exports.SPESIAL = exports.LAMA_CELETUK = exports.LAHIR = exports.DETIK = void 0;
exports.suasana = suasana;
exports.suasanaKini = suasanaKini;
exports.munculkan = munculkan;
exports.elus = elus;
exports.dipanggil = dipanggil;
exports.disuruh = disuruh;
exports.gelinding = gelinding;
exports.jalanSantai = jalanSantai;
exports.pilih = pilih;
exports.salam = salam;
exports.sambut = sambut;
exports.maju = maju;
exports.catat = catat;
exports.cek = cek;
exports.babak = babak;
exports.ucapanBabak = ucapanBabak;
exports.bangunkan = bangunkan;
exports.energiBar = energiBar;
const kebiasaan_1 = require("./kebiasaan");
const hati_1 = require("./hati");
const ucapan_1 = require("./ucapan");
exports.DETIK = 10;
exports.LAHIR = { aksi: 'duduk', sisa: 5 * exports.DETIK, x: 0, arah: 1, energi: 80, lapar: 30, iseng: 40, kata: '*selonjoran* "santai~"' };
function suasana(jam, hari, lain = {}) {
    return { jam, hari, bagian: (0, ucapan_1.bagian)(jam), waktu: lain.waktu ?? (0, kebiasaan_1.waktu)(jam), situasi: lain.situasi ?? [] };
}
function suasanaKini(kini, h = kebiasaan_1.BELUM_KENAL, dibuka = 0, hati = (0, hati_1.hatiHari)(kini)) {
    const d = new Date(kini);
    return { bolaHangat: kini < ucapan_1.BOLA_BASI, ...suasana(d.getHours(), d.getDay(), { waktu: (0, kebiasaan_1.waktu)(d.getHours(), h), situasi: (0, kebiasaan_1.situasi)(h, kini, dibuka) }), hati };
}
const batas = (n) => Math.max(0, Math.min(100, n));
exports.LAMA_CELETUK = 30; // tik: celetukan sehari-hari tampil 3 detik, lalu dia diam
function mulai(k, aksi, detik, kata) {
    return { ...k, aksi, sisa: detik * exports.DETIK, kata, spesial: undefined, tampil: exports.LAMA_CELETUK, bengong: undefined, jedot: undefined, target: undefined, riwayat: [...(k.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
}
// Celetukan khas mood hari ini, kalau ada untuk topik itu.
function khas(s, topik) {
    return s.hati && s.hati !== 'biasa' ? hati_1.UCAP_HATI[s.hati][topik] : undefined;
}
// Kalimat untuk satu kegiatan: keadaan sekarang, jamnya, harinya, atau yang umum.
function ucap(k, topik, s, acak) {
    const tema = ucapan_1.HARIAN[s.hari];
    const umum = ucapan_1.UMUM;
    const hari = { bobot: 15, isi: tema[topik] };
    const jam = { bobot: 45, isi: ucapan_1.PER_WAKTU[s.bagian][topik] };
    const sisanya = { bobot: 15, isi: umum[topik] };
    const grup = topik === 'elus' ? [hari, jam, sisanya] : [...s.situasi.map(n => ({ bobot: 30 / s.situasi.length, isi: ucapan_1.PER_SITUASI[n][topik] })), jam, hari, sisanya];
    const mood = khas(s, topik);
    return (0, ucapan_1.pilihKata)(mood ? [{ bobot: 60, isi: mood }, ...grup] : grup, s.bagian, k.riwayat ?? [], acak);
}
// Tanpa buddy (`buddy === false`), kalimat yang menyebutnya tidak pernah dipilih.
const tanpaBuddy = (isi, s) => (s.buddy === false ? isi.filter(x => !/sobat/i.test(String(x))) : isi);
function ucapsobat(k, topik, s, acak) {
    const malam = s.bagian === 'tengahMalam' ? ucapan_1.VINYL_MALAM[topik] : undefined;
    return (0, ucapan_1.pilihKata)([{ bobot: 50, isi: ucapan_1.VINYL[topik] }, { bobot: 50, isi: malam }], s.bagian, k.riwayat ?? [], acak);
}
// Kejadian spesial, sekali sehari, bergiliran. Nunggu diklik 2 menit.
exports.SPESIAL = [
    { kata: '*bawain pika* "buat lu, klik gua"', balas: '*nyengir* "dimakan ya!"' },
    { kata: '*bawa surat* "ada pesan, klik"', balas: '"lu udah keren hari ini"' },
    { kata: '*ngulurin paw* "tos dulu, klik"', balas: '*PLAK* "mantap, gas!"' },
    { kata: '*nahan sesuatu* "tebak, klik"', balas: '*nunjukin batu* "harta gua"' },
    { kata: '*guling manja* "perut gua, klik"', balas: '*HAP* "kena jebakan~"' },
    { kata: '*bawa gelas* "minum dulu, klik"', balas: '*glek* "air putih ya, bos"' },
];
function munculkan(k, i) {
    return { ...mulai(k, 'duduk', 120, exports.SPESIAL[i].kata), spesial: i, kesal: undefined, tampil: undefined };
}
// Dielus pas lagi bangun.
function elus(k, s, acak) {
    if (k.aksi === 'tidur' || k.kesal)
        return k;
    if (k.spesial !== undefined)
        return mulai(k, 'guling', 8, exports.SPESIAL[k.spesial].balas);
    return { ...mulai(k, 'duduk', 6, ucap(k, 'elus', s, acak)), iseng: batas(k.iseng - 10) };
}
// Dipanggil namanya: duduk menghadap yang manggil, ngambeknya hilang. Kejadian spesial yang belum diklik tetap disimpan.
function dipanggil(k) {
    return { ...k, aksi: 'duduk', sisa: 10 * exports.DETIK, kesal: undefined, tujuan: undefined, tampil: undefined };
}
function kataSuruhan(k, jenis, s, acak) {
    return (0, ucapan_1.pilihKata)([{ bobot: 1, isi: tanpaBuddy(ucapan_1.SURUHAN[jenis], s) }], s.bagian, k.riwayat ?? [], acak);
}
exports.LAMA_BALON = 25; // tik: tiap celetukan suruhan tampil 2,5 detik
// Sampai di tempat yang disuruh: kalau tadi diusir, bete dulu.
function sampaiTujuan(k, s, acak) {
    const diusir = k.tujuan === 'sono';
    const kesobat = k.tujuan === 'sobat';
    const jenis = kesobat ? 'sampaisobat' : diusir ? (acak() < 0.5 ? 'bete' : 'dumel') : acak() < 0.3 ? 'sampaiSini' : 'penasaran';
    // Disuruh main ke buddy padahal tidak ada: main sendiri di sana.
    if (k.tujuan === 'sobat' && s.buddy === false) {
        const main = acak() < 0.5 ? 'bola' : 'kardus';
        return { ...mulai(k, main, 30, (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.TINGKAH[main] }], s.bagian, k.riwayat ?? [], acak)), spesial: k.spesial, tujuan: undefined, tengah: undefined, tampil: exports.LAMA_BALON };
    }
    // Disuruh ke sobat: nongkrong di sana 2 menit, biar yang punya bisa kerja.
    const baru = { ...mulai(k, 'duduk', kesobat ? 120 : 15, kataSuruhan(k, jenis, s, acak)), spesial: k.spesial, tujuan: undefined, tengah: undefined, tampil: exports.LAMA_BALON };
    return diusir ? { ...baru, kesal: hati_1.WATAK[s.hati ?? 'biasa'].bete * exports.DETIK } : baru;
}
// "sini lex" jalan ke kiri, "sono lu" dan "sono ke sobat" jalan ke kanan.
function disuruh(k, ke, s, acak, jauh) {
    if (ke === 'gelinding')
        return gelinding(k, s, acak, jauh);
    // Disuruh rebahan: langsung rebah di tempat, semenit.
    if (ke === 'rebah')
        return { ...mulai(k, 'tidur', 60, 'z z Z'), kesal: undefined, tujuan: undefined, tengah: undefined, tampil: undefined, selimut: false, spesial: k.spesial };
    const sudah = ke === 'sini' ? k.x <= 0 : k.x >= jauh;
    const awal = { ...k, tujuan: ke, target: undefined, kesal: undefined, x: Math.min(k.x, jauh) };
    if (sudah)
        return sampaiTujuan(awal, s, acak);
    return { ...mulai(awal, 'jalan', 1, kataSuruhan(k, ke, s, acak)), spesial: k.spesial, arah: ke === 'sini' ? -1 : 1, tampil: exports.LAMA_BALON, tengah: Math.round((awal.x + (ke === 'sini' ? 0 : jauh)) / 2) };
}
// Kecenderungan per bagian waktu. lapar dan iseng = ambang mulai makan dan main (makin kecil makin gampang), sisanya peluang.
const SELERA = {
    subuh: { lapar: 65, iseng: 60, bersih: 0.4, guling: 0.2 },
    pagi: { lapar: 55, iseng: 55, bersih: 0.45, guling: 0.25 }, // sarapan, dandan
    siang: { lapar: 60, iseng: 65, bersih: 0.3, guling: 0.2 }, // makan siang, malas gerak
    sore: { lapar: 65, iseng: 45, bersih: 0.25, guling: 0.35 }, // jam main
    malam: { lapar: 55, iseng: 55, bersih: 0.3, guling: 0.25 }, // makan malam
    tengahMalam: { lapar: 55, iseng: 65, bersih: 0.35, guling: 0.1 }, // ngemil, mainnya jangan berisik
};
const kataGelinding = (k, jenis, s, acak) => (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.GELINDING[jenis] }], s.bagian, k.riwayat ?? [], acak);
// Gelinding satu arah, ke sisi yang lebih jauh, sampai kejedot. Sesudahnya lanjut kegiatan lain.
function gelinding(k, s, acak, jauh) {
    const x = Math.min(k.x, jauh);
    return { ...mulai({ ...k, x }, 'gelinding', 60, kataGelinding(k, 'mulai', s, acak)), kesal: undefined, tujuan: undefined, tengah: undefined, spesial: k.spesial, arah: x > jauh / 2 ? -1 : 1 };
}
// Satu tik gelinding: maju dua kolom, atau diam sebentar habis kejedot.
function lanjutGelinding(k, s, acak, jauh) {
    if (k.jedot) {
        if (k.jedot > 1)
            return { ...k, jedot: k.jedot - 1 };
        return { ...mulai(k, 'duduk', 5, kataGelinding(k, 'pusing', s, acak)), spesial: k.spesial };
    }
    const x = Math.max(0, Math.min(jauh, k.x + 4 * k.arah));
    if (k.arah === 1 ? x < jauh : x > 0)
        return { ...k, x };
    const kata = kataGelinding(k, 'jedot', s, acak);
    return { ...k, x, kata, jedot: 18, tampil: exports.LAMA_BALON, riwayat: [...(k.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
}
// Tingkah iseng yang pantas saat ini. Joget lebih sering hari Jumat, kopi hanya pagi atau begadang.
function tingkah(k, s, acak, jauh) {
    const ngopi = s.bagian === 'pagi' || s.situasi.includes('begadang');
    const daftar = ['bola', 'ngintip', 'kupu', 'kardus', 'joget', 'injak', 'kepentok', 'flip', ...(jauh > 0 ? ['gelinding'] : []), ...(s.hari === 5 ? ['joget', 'joget'] : []), ...(ngopi ? ['kopi', 'kopi'] : [])];
    const t = daftar[Math.min(daftar.length - 1, Math.floor(acak() * daftar.length))];
    if (t === 'gelinding')
        return gelinding(k, s, acak, jauh);
    return mulai(k, t, 9, (0, ucapan_1.pilihKata)(t === 'bola' ? [{ bobot: 2, isi: ucapan_1.TINGKAH.bola }, { bobot: 3, isi: ucapan_1.BOLA_UMUM }, { bobot: 5, isi: s.bolaHangat ? ucapan_1.BOLA_TERKINI : undefined }] : [{ bobot: 1, isi: ucapan_1.TINGKAH[t] }], s.bagian, k.riwayat ?? [], acak));
}
// Memilih kegiatan berikutnya setelah yang sekarang selesai.
exports.PELUANG_PINDAH = 0.3;
const JARAK_JALAN = 12; // kolom; lebih dekat dari ini tidak kelihatan pindah
function jalanSantai(k, acak, jauh) {
    const x = Math.min(k.x, jauh);
    let target = Math.floor(acak() * (jauh + 1));
    if (Math.abs(target - x) < JARAK_JALAN)
        target = x < jauh / 2 ? x + JARAK_JALAN * 2 : x - JARAK_JALAN * 2;
    target = Math.max(0, Math.min(jauh, target));
    return { ...mulai({ ...k, x }, 'jalan', 1, ''), riwayat: k.riwayat, target, arah: target > x ? 1 : -1, tampil: 0 };
}
function pilih(k, s, acak, jauh) {
    const selera = SELERA[s.bagian];
    const watak = hati_1.WATAK[s.hati ?? 'biasa'];
    const disobat = s.buddy !== false && jauh > 0 && k.x >= jauh;
    const kata = (topik) => (disobat ? ucapsobat(k, topik, s, acak) : ucap(k, topik, s, acak));
    // Kebiasaan: bangun tidur nguap lalu bersih-bersih, habis makan juga bersih-bersih.
    if (k.aksi === 'tidur')
        return mulai(k, 'nguap', 3, ucap(k, 'nguap', s, acak));
    if (k.aksi === 'nguap')
        return mulai(k, 'ngulet', 4, (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.TINGKAH.ngulet }], s.bagian, k.riwayat ?? [], acak));
    if (k.aksi === 'ngulet' || k.aksi === 'makan')
        return mulai(k, 'jilat', 10, ucap(k, 'bersih', s, acak));
    // Habis berkegiatan, diam dulu sebentar sebelum yang berikutnya.
    if (k.aksi !== 'duduk')
        return { ...k, aksi: 'duduk', sisa: Math.round((8 + Math.floor(acak() * 8)) * watak.diam) * exports.DETIK, kata: '', tampil: 0, bengong: undefined };
    // Kebutuhan dulu.
    if (k.lapar > selera.lapar)
        return mulai(k, 'makan', 30, kata('makan'));
    const ngantuk = k.energi < 25 ||
        (s.waktu === 'santai' && k.energi < 70 && acak() < 0.6) ||
        (s.waktu === 'lelap' && k.energi < 60 && acak() < 0.5) ||
        (s.situasi.includes('sepi') && k.energi < 75 && acak() < 0.4) || // tidak ada orang, tidur saja
        (s.hati === 'males' && k.energi < 75 && acak() < 0.3);
    if (ngantuk)
        return { ...k, aksi: 'tidur', sisa: 5 * 60 * exports.DETIK, kata: 'z z Z', spesial: undefined, tampil: undefined, bengong: undefined, selimut: s.bagian === 'tengahMalam' || s.bagian === 'subuh' };
    // Baru main kalau iseng, atau memang jamnya aktif.
    if (k.iseng > selera.iseng || (s.waktu === 'aktif' && acak() < 0.5)) {
        const r = acak();
        if (r >= (s.buddy === false ? 0 : 0.15) && r < 0.45 && jauh >= JARAK_JALAN * 2)
            return { ...jalanSantai(k, acak, jauh), iseng: batas(k.iseng - 25) };
        if (r < 0.15 && jauh > 0 && s.buddy !== false) {
            const keKanan = k.x < jauh / 2;
            return { ...mulai(k, 'jalan', 1, ucapsobat(k, keKanan ? 'pergi' : 'pulang', s, acak)), arah: keKanan ? 1 : -1, iseng: batas(k.iseng - 25) };
        }
        if (r < 1 - selera.guling)
            return mulai(k, 'ekor', 20, kata('ekor'));
        return mulai(k, 'guling', 10, ucap(k, 'guling', s, acak));
    }
    // Satu lemparan untuk bersih-bersih, tingkah iseng, atau cuma duduk.
    const r = acak();
    if (r >= selera.bersih && r < selera.bersih + watak.tingkah)
        return tingkah(k, s, acak, jauh);
    if (r < selera.bersih)
        return mulai(k, 'jilat', 10, ucap(k, 'bersih', s, acak));
    // Cuma duduk, lama. Seringnya bengong natap yang punya.
    const d = acak();
    if (d >= 1 - exports.PELUANG_PINDAH && jauh >= JARAK_JALAN * 2)
        return jalanSantai(k, acak, jauh);
    const lama = Math.round((25 + Math.floor(d * 30)) * watak.diam);
    if (d < 0.4)
        return mulai(k, 'duduk', lama, kata('santai'));
    return { ...mulai(k, 'duduk', lama, (0, ucapan_1.pilihKata)([{ bobot: 50, isi: khas(s, 'bengong') }, { bobot: 50, isi: ucapan_1.BENGONG }], s.bagian, k.riwayat ?? [], acak)), bengong: true };
}
// Sapaan saat sesi dibuka atau orangnya balik lagi.
function salam(k, s, datang, acak) {
    if (!datang || datang.jenis === 'hariBaru')
        return ucap(k, 'sapa', { ...s, situasi: [] }, acak);
    return (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.SAMBUTAN[datang.jenis] }], s.bagian, k.riwayat ?? [], acak).replace('{n}', String(datang.hari));
}
// Orangnya balik di tengah sesi. Kalau lagi tidur, cuma bangun untuk yang baru datang hari ini; jeda pendek tidak usah.
function sambut(k, s, datang, acak) {
    if (k.kesal || k.spesial !== undefined)
        return k;
    const kata = salam(k, s, datang, acak);
    if (k.aksi !== 'tidur')
        return mulai(k, 'duduk', 10, kata);
    return datang.jenis === 'balik' || datang.jenis === 'habisIstirahat' ? k : mulai(k, 'nguap', 6, kata);
}
// Satu tik kehidupan.
function maju(lama, s, acak, jauh) {
    const k = lama.tampil ? { ...lama, tampil: lama.tampil - 1 } : lama;
    // Lagi ngambek karena dibangunkan: jadwalnya berhenti dulu, lalu tidur lagi.
    if (k.kesal)
        return { ...k, kesal: k.kesal - 1 };
    const tidur = k.aksi === 'tidur';
    const main = k.aksi === 'ekor' || k.aksi === 'guling';
    let baru = {
        ...k,
        x: Math.min(k.x, jauh),
        energi: batas(k.energi + (tidur ? 0.035 : main || k.aksi === 'jalan' ? -0.025 : -0.012)),
        lapar: batas(k.lapar + (k.aksi === 'makan' ? -0.4 : tidur ? 0.005 : 0.02)),
        iseng: batas(k.iseng + (main ? -0.3 : tidur ? 0 : 0.05)),
    };
    if (baru.aksi === 'gelinding')
        return lanjutGelinding(baru, s, acak, jauh);
    if (baru.aksi === 'jalan') {
        const x = Math.max(0, Math.min(jauh, baru.x + baru.arah));
        baru = { ...baru, x };
        const ujung = baru.target === undefined ? (baru.arah === 1 ? jauh : 0) : Math.min(jauh, baru.target);
        const sampai = baru.arah === 1 ? x >= ujung : x <= ujung;
        if (!sampai) {
            if (!baru.tujuan || x !== baru.tengah)
                return baru;
            // Di tengah jalan: satu dumelan lagi.
            const kata = kataSuruhan(baru, baru.tujuan === 'sono' ? 'dumel' : baru.tujuan, s, acak);
            return { ...baru, kata, tampil: exports.LAMA_BALON, tengah: undefined, riwayat: [...(baru.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
        }
        if (baru.tujuan)
            return sampaiTujuan(baru, s, acak);
        // Sampai di tempat pilihannya sendiri: duduk saja, tanpa komentar.
        if (baru.target !== undefined)
            return { ...mulai(baru, 'duduk', 8, ''), riwayat: baru.riwayat, tampil: 0 };
        if (s.buddy === false)
            return { ...mulai(baru, 'duduk', 8, ''), riwayat: baru.riwayat, tampil: 0 };
        return mulai(baru, 'duduk', 8, ucapsobat(baru, baru.arah === 1 ? 'sampai' : 'nyampe', s, acak));
    }
    baru = { ...baru, sisa: baru.sisa - 1 };
    return baru.sisa > 0 ? baru : pilih(baru, s, acak, jauh);
}
// ---------- pengingat istirahat ----------
exports.MENIT_SEBELUM_NGOMEL = 60;
exports.MENIT_ULANG = 15; // kalau masih lanjut, ngomel lagi
exports.MENIT_JEDA = 10; // diam selama ini dianggap sudah istirahat
// Cerita omelannya, berurutan. Ubah kalimat atau lamanya di sini ({m} = lama ngoding dalam menit).
exports.BABAK = [
    { gambar: 'tatap', detik: 5, kata: '*melotot* "udah {m} menit"' },
    { gambar: 'lirik', detik: 5, kata: '*mewek* "mata lu ga capek?"' },
    { gambar: 'teriak', detik: 8, kata: '"ISTIRAHAT WOIII!!" *HISSS*' },
];
exports.LAMA_NGOMEL = exports.BABAK.reduce((n, b) => n + b.detik * 1000, 0);
const menit = (n) => n * 60_000;
exports.BELUM_NGODING = { mulai: 0, terakhir: 0, berikut: 0, sampai: 0 };
// Dipanggil tiap kali ada aktivitas (kirim prompt, giliran selesai).
function catat(n, kini) {
    const baru = n.terakhir === 0 || kini - n.terakhir > menit(exports.MENIT_JEDA);
    return baru ? { mulai: kini, terakhir: kini, berikut: kini + menit(exports.MENIT_SEBELUM_NGOMEL), sampai: 0 } : { ...n, terakhir: kini };
}
// Waktunya ngomel? Hanya kalau orangnya masih di depan layar.
function cek(n, kini) {
    if (n.terakhir === 0 || kini < n.berikut || kini - n.terakhir > menit(exports.MENIT_JEDA))
        return n;
    return { ...n, sampai: kini + exports.LAMA_NGOMEL, berikut: kini + menit(exports.MENIT_ULANG) };
}
// Babak yang sedang main (indeks BABAK), atau -1 kalau tidak sedang ngomel.
function babak(n, kini) {
    if (kini >= n.sampai)
        return -1;
    let lewat = kini - (n.sampai - exports.LAMA_NGOMEL);
    return exports.BABAK.findIndex(b => (lewat -= b.detik * 1000) < 0);
}
function ucapanBabak(i, n, kini) {
    const lama = Math.max(1, Math.round((kini - n.mulai) / 60_000));
    return exports.BABAK[i].kata.replace('{m}', String(lama));
}
// Dipencet pas lagi tidur: marah sebentar. Selain itu tidak terjadi apa-apa.
function bangunkan(k, s, acak) {
    if (k.aksi !== 'tidur' || k.kesal)
        return k;
    const kata = ucap(k, 'gerutu', s, acak);
    return { ...k, kesal: 5 * exports.DETIK, tampil: undefined, kata, riwayat: [...(k.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
}
// Energy bar di atas kepalanya. Waktu tidur dia mengisi ulang.
exports.KOTAK_ENERGI = 10;
function energiBar(energi, tidur, t) {
    const persen = Math.round(Math.max(0, Math.min(100, energi)));
    // Waktu tidur, kotak yang sedang diisi berkedip.
    const isi = Math.round((persen * exports.KOTAK_ENERGI) / 100);
    const tampak = Math.min(exports.KOTAK_ENERGI, isi + (tidur && persen < 100 && Math.floor(t / 5) % 2 ? 1 : 0));
    return {
        isi: '▰'.repeat(tampak),
        kosong: '▱'.repeat(exports.KOTAK_ENERGI - tampak),
        persen: `${persen}%`,
        warna: tidur ? '#7dcfff' : persen > 50 ? '#9ece6a' : persen > 20 ? '#e0af68' : '#f7768e',
        catatan: tidur ? `recharging energy${'.'.repeat(Math.floor(t / 5) % 4)}` : '',
    };
}
