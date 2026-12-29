"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KOTAK_ENERGI = exports.BELUM_NGODING = exports.LAMA_NGOMEL = exports.BABAK = exports.MENIT_JEDA = exports.MENIT_ULANG = exports.MENIT_SEBELUM_NGOMEL = exports.ujungJalan = exports.iramanya = exports.IRAMA = exports.PELUANG_PINDAH = exports.menyambut = exports.dimunculkan = exports.menganggur = exports.LAMA_JEDOT = exports.LAJU_GELINDING = exports.LAMA_BALON = exports.SPESIAL = exports.menyapa = exports.LAMA_CELETUK = exports.MENIT_DITEMANI = exports.LAHIR = exports.DETIK = void 0;
exports.suasana = suasana;
exports.suasanaKini = suasanaKini;
exports.berkata = berkata;
exports.munculkan = munculkan;
exports.elus = elus;
exports.dipanggil = dipanggil;
exports.disuruh = disuruh;
exports.gelinding = gelinding;
exports.bercerita = bercerita;
exports.bubar = bubar;
exports.teruskan = teruskan;
exports.mendekat = mendekat;
exports.kegiatanTempat = kegiatanTempat;
exports.jalanSantai = jalanSantai;
exports.pilih = pilih;
exports.salam = salam;
exports.sambut = sambut;
exports.tumbuh = tumbuh;
exports.maju = maju;
exports.catat = catat;
exports.gabung = gabung;
exports.cek = cek;
exports.babak = babak;
exports.ucapanBabak = ucapanBabak;
exports.bangunkan = bangunkan;
exports.energiBar = energiBar;
const kebiasaan_1 = require("./kebiasaan");
const hati_1 = require("./hati");
const cerita_1 = require("./cerita");
const durasi_1 = require("./durasi");
Object.defineProperty(exports, "DETIK", { enumerable: true, get: function () { return durasi_1.DETIK; } });
const aksi_1 = require("./aksi");
const panggung_1 = require("./panggung");
const tempat_1 = require("./tempat");
const tanggal_1 = require("./tanggal");
const ucapan_1 = require("./ucapan");
const DUDUK = durasi_1.DURASI.duduk[0]; // detik; duduk paling singkat
exports.LAHIR = { aksi: 'duduk', sisa: DUDUK * durasi_1.DETIK, x: 0, arah: 1, energi: 80, lapar: 30, iseng: 40, kata: '*selonjoran* "santai~"', jedaCerita: 2 * 60 * durasi_1.DETIK };
// Orangnya dianggap masih di depan layar selama ini sejak prompt terakhirnya (atau sejak sesinya dibuka).
exports.MENIT_DITEMANI = 20;
function suasana(jam, hari, lain = {}) {
    return { jam, hari, bagian: (0, ucapan_1.bagian)(jam), waktu: lain.waktu ?? (0, kebiasaan_1.waktu)(jam), situasi: lain.situasi ?? [] };
}
function suasanaKini(kini, h = kebiasaan_1.BELUM_KENAL, dibuka = 0, hati = (0, hati_1.hatiHari)(kini)) {
    const d = new Date(kini);
    return { ditemani: kini - Math.max(h.terakhir, dibuka) < exports.MENIT_DITEMANI * 60_000, bolaHangat: kini < ucapan_1.BOLA_BASI, khusus: (0, tanggal_1.hariKhusus)(kini), ...suasana(d.getHours(), d.getDay(), { situasi: (0, kebiasaan_1.situasi)(h, kini, dibuka) }), hati };
}
// Senin lebih mager, Jumat sore lebih banyak tingkah.
function watakKini(s) {
    const w = hati_1.WATAK[s.hati ?? 'biasa'];
    if (s.khusus?.includes('senin'))
        return { ...w, diam: w.diam * 1.25, tingkah: w.tingkah * 0.6 };
    if (s.khusus?.includes('jumatSore'))
        return { ...w, diam: w.diam * 0.75, tingkah: w.tingkah + 0.15 };
    return w;
}
const batas = (n) => Math.max(0, Math.min(100, n));
const TANPA_CERITA = { pose: undefined, sisaPose: undefined, cerita: undefined };
exports.LAMA_CELETUK = 30; // tik: celetukan sehari-hari tampil 3 detik, lalu dia diam
// Gerakan dari kalimatnya diteruskan setelah balonnya hilang, supaya tidak rebahan cuma tiga detik.
// Sambil duduk: selama di tabel. Di tengah kegiatan lain: paling tidak satu putaran, lalu kegiatannya jalan.
function berkata(k, kata) {
    const baru = { ...k, kata, tampil: exports.LAMA_CELETUK, pose: undefined, sisaPose: undefined };
    const nama = (0, panggung_1.pilihLakon)({ gaya: k.aksi, mood: 'santai', kata });
    if (nama === (0, panggung_1.pilihLakon)({ gaya: k.aksi, mood: 'santai', kata: '' }) || (k.aksi !== 'duduk' && (0, aksi_1.lakonUntuk)(kata, k.aksi) === k.aksi) || nama === 'ngomong')
        return baru;
    const diTempat = k.aksi === 'duduk' && !aksi_1.LOKOMOSI.includes(nama);
    return { ...baru, pose: nama, sisaPose: diTempat ? (0, durasi_1.lamaKegiatan)(nama) : (0, durasi_1.lamaSelingan)(nama, exports.LAMA_CELETUK) };
}
// Sapaan waktu sesi dibuka.
const menyapa = (k, kata) => mulai(k, 'duduk', DUDUK, kata);
exports.menyapa = menyapa;
function mulai(k, aksi, detik, kata) {
    const baru = berkata({ ...k, ...TANPA_CERITA, aksi }, kata);
    const gerakan = baru.sisaPose ?? 0;
    const sisa = aksi === 'duduk' ? Math.max(detik * durasi_1.DETIK, gerakan && gerakan + 3 * durasi_1.DETIK) : detik * durasi_1.DETIK + gerakan;
    return { ...baru, sisa, spesial: undefined, bengong: undefined, jedot: undefined, target: undefined, rencana: undefined, riwayat: [...(k.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
}
// Kegiatan selain duduk dan jalan: lamanya dari tabel di durasi.ts.
const berkegiatan = (k, aksi, kata, acak) => mulai(k, aksi, (0, durasi_1.lamaKegiatan)(aksi, acak) / durasi_1.DETIK, kata);
// Celetukan khas mood hari ini, kalau ada untuk topik itu.
function khas(s, topik) {
    return s.hati && s.hati !== 'biasa' ? hati_1.UCAP_HATI[s.hati][topik] : undefined;
}
// Kalimat untuk satu kegiatan: keadaan sekarang, jamnya, harinya, atau yang umum.
function ucap(k, topik, s, acak) {
    if (topik === 'guling' && (0, tempat_1.basah)(s.di))
        return (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.BASAH }], s.bagian, k.riwayat ?? [], acak);
    const tema = ucapan_1.HARIAN[s.hari];
    const umum = ucapan_1.UMUM;
    const hari = { bobot: 15, isi: tema[topik] };
    const jam = { bobot: 45, isi: ucapan_1.PER_WAKTU[s.bagian][topik] };
    const sisanya = { bobot: 15, isi: umum[topik] };
    const grup = topik === 'elus' ? [hari, jam, sisanya] : [...s.situasi.map(n => ({ bobot: 30 / s.situasi.length, isi: ucapan_1.PER_SITUASI[n][topik] })), jam, hari, sisanya];
    // Hari istimewa cuma ikut menyelip, tidak mengambil alih.
    if (topik === 'sapa' || topik === 'santai')
        grup.push(...(s.khusus ?? []).map(h => ({ bobot: 25, isi: ucapan_1.HARI_KHUSUS[h][topik] })));
    if (topik === 'santai' && s.acara)
        grup.push({ bobot: 25, isi: ucapan_1.ACARA.santai });
    if (s.dekat && (topik === 'sapa' || topik === 'santai' || topik === 'elus'))
        grup.push({ bobot: 8 * s.dekat, isi: ucapan_1.DEKAT.slice(0, s.dekat).flatMap(d => d[topik]) });
    const mood = khas(s, topik);
    const semua = mood ? [{ bobot: 60, isi: mood }, ...grup] : grup;
    return (0, ucapan_1.pilihKata)(s.di ? semua.map(g => ({ ...g, isi: g.isi?.filter(x => (0, tempat_1.kataCocok)(x, s.di)) })) : semua, s.bagian, k.riwayat ?? [], acak);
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
        return berkegiatan(k, 'guling', exports.SPESIAL[k.spesial].balas, acak);
    return { ...mulai(k, 'duduk', DUDUK, ucap(k, 'elus', s, acak)), iseng: batas(k.iseng - 10) };
}
// Dipanggil namanya: duduk menghadap yang manggil, ngambeknya hilang. Kejadian spesial yang belum diklik tetap disimpan.
function dipanggil(k) {
    return { ...k, ...TANPA_CERITA, aksi: 'duduk', sisa: DUDUK * durasi_1.DETIK, kesal: undefined, tujuan: undefined, tampil: undefined };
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
        return { ...berkegiatan(k, main, (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.TINGKAH[main] }], s.bagian, k.riwayat ?? [], acak), acak), spesial: k.spesial, tujuan: undefined, tengah: undefined, tampil: exports.LAMA_BALON };
    }
    // Disuruh ke sobat: nongkrong di sana 2 menit, biar yang punya bisa kerja.
    const baru = { ...mulai(k, 'duduk', kesobat ? 120 : 15, kataSuruhan(k, jenis, s, acak)), spesial: k.spesial, tujuan: undefined, tengah: undefined, tampil: exports.LAMA_BALON };
    return diusir ? { ...baru, kesal: hati_1.WATAK[s.hati ?? 'biasa'].bete * durasi_1.DETIK } : baru;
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
// Kecenderungan per bagian waktu. lapar = ambang mulai makan (makin kecil makin gampang), sisanya peluang.
const SELERA = {
    subuh: { lapar: 65, bersih: 0.4, guling: 0.2 },
    pagi: { lapar: 55, bersih: 0.45, guling: 0.25 }, // sarapan, dandan
    siang: { lapar: 60, bersih: 0.3, guling: 0.2 }, // makan siang, malas gerak
    sore: { lapar: 65, bersih: 0.25, guling: 0.35 }, // jam main
    malam: { lapar: 55, bersih: 0.3, guling: 0.25 }, // makan malam
    tengahMalam: { lapar: 55, bersih: 0.35, guling: 0.1 }, // ngemil, mainnya jangan berisik
};
const kataGelinding = (k, jenis, s, acak) => (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.GELINDING[jenis] }], s.bagian, k.riwayat ?? [], acak);
// Gelinding satu arah, ke sisi yang lebih jauh, sampai kejedot. Sesudahnya lanjut kegiatan lain.
function gelinding(k, s, acak, jauh) {
    const x = Math.min(k.x, jauh);
    return { ...mulai({ ...k, x }, 'gelinding', 60, (0, tempat_1.basah)(s.di) ? ucap(k, 'guling', s, acak) : kataGelinding(k, 'mulai', s, acak)), kesal: undefined, tujuan: undefined, tengah: undefined, spesial: k.spesial, arah: x > jauh / 2 ? -1 : 1 };
}
exports.LAJU_GELINDING = 4; // kolom per tik
exports.LAMA_JEDOT = 18; // tik
// Satu tik gelinding: meluncur, atau diam sebentar habis kejedot.
function lanjutGelinding(k, s, acak, jauh) {
    if (k.jedot) {
        if (k.jedot > 1)
            return { ...k, jedot: k.jedot - 1 };
        return { ...mulai(k, 'duduk', DUDUK, kataGelinding(k, 'pusing', s, acak)), spesial: k.spesial };
    }
    const x = Math.max(0, Math.min(jauh, k.x + 4 * k.arah));
    if (k.arah === 1 ? x < jauh : x > 0)
        return { ...k, x };
    const kata = kataGelinding(k, 'jedot', s, acak);
    return { ...k, x, kata, jedot: exports.LAMA_JEDOT, tampil: exports.LAMA_BALON, riwayat: [...(k.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
}
// Tingkah iseng yang pantas saat ini. Joget lebih sering hari Jumat, kopi hanya pagi atau begadang.
function tingkah(k, s, acak, jauh) {
    const ngopi = s.bagian === 'pagi' || s.situasi.includes('begadang');
    const semua = ['bola', 'ngintip', 'kupu', 'kardus', 'joget', 'injak', 'kepentok', 'flip', ...(jauh > 0 ? ['gelinding'] : []), ...(s.hari === 5 ? ['joget', 'joget'] : []), ...(ngopi ? ['kopi', 'kopi'] : [])];
    const daftar = semua.filter(n => (0, tempat_1.cocok)(n, s.di));
    const t = daftar[Math.min(daftar.length - 1, Math.floor(acak() * daftar.length))];
    if (t === 'gelinding')
        return gelinding(k, s, acak, jauh);
    return berkegiatan(k, t, (0, ucapan_1.pilihKata)(t === 'bola' ? [{ bobot: 2, isi: ucapan_1.TINGKAH.bola }, { bobot: 3, isi: ucapan_1.BOLA_UMUM }, { bobot: 5, isi: s.bolaHangat ? ucapan_1.BOLA_TERKINI : undefined }] : [{ bobot: 1, isi: ucapan_1.TINGKAH[t] }], s.bagian, k.riwayat ?? [], acak), acak);
}
const tertidur = (k, s) => ({ ...k, ...TANPA_CERITA, aksi: 'tidur', sisa: 5 * 60 * durasi_1.DETIK, kata: 'z z Z', spesial: undefined, tampil: undefined, bengong: undefined, selimut: s.bagian === 'tengahMalam' || s.bagian === 'subuh' });
// ---------- cerita dan momen ----------
const keadaan = (k, s) => ({ waktu: s.waktu, ditemani: s.ditemani, bagian: s.bagian, hati: s.hati, khusus: s.khusus, dekat: s.dekat, di: s.di, energi: k.energi, lapar: k.lapar });
// Benar-benar menganggur: duduk, tidak sedang ngomong, bergerak, atau menunggu diklik.
// Kejadian otomatis hanya boleh masuk di sini; kegiatan lain, apalagi tidur, tidak pernah dipotong.
const menganggur = (k) => k.aksi === 'duduk' && k.tampil === 0 && !k.cerita && !k.pose && !k.kesal && !k.tujuan && k.spesial === undefined;
exports.menganggur = menganggur;
const JEDA_CERITA = 8 * 60 * durasi_1.DETIK;
function babakCerita(k, nama, ke, ganti) {
    const b = cerita_1.CERITA[nama].babak[ke];
    const kata = ganti ?? b.kata ?? '';
    // Kalimat titipan membawa gerakannya sendiri, supaya posenya tidak berganti waktu balonnya hilang.
    const pose = (ganti && (0, aksi_1.lakonUntuk)(ganti)) || b.pose;
    const baru = mulai(k, 'duduk', 0, kata);
    return { ...baru, sisa: (0, durasi_1.lamaKegiatan)(pose), pose, sisaPose: undefined, cerita: { nama, ke }, ...(kata ? {} : { riwayat: k.riwayat, tampil: 0 }) };
}
// Mulai satu cerita. `kata` menggantikan kalimat babak pertamanya.
function bercerita(k, nama, kata) {
    const c = cerita_1.CERITA[nama];
    const awal = { ...k, kesal: undefined, tujuan: undefined, tengah: undefined };
    if (!c.bobot)
        return babakCerita(awal, nama, 0, kata);
    return { ...babakCerita(awal, nama, 0, kata), jedaCerita: JEDA_CERITA, ceritaLalu: nama, iseng: batas(k.iseng - 20), lapar: batas(k.lapar - (c.kenyang ?? 0)), energi: batas(k.energi - (c.energi ? 3 : 0)) };
}
// Babak berikutnya, atau null kalau ceritanya habis.
function lanjutCerita(k, s) {
    if (!k.cerita || !(0, cerita_1.adaCerita)(k.cerita.nama))
        return null;
    const { nama, ke } = k.cerita;
    const c = cerita_1.CERITA[nama];
    if (ke + 1 < c.babak.length)
        return babakCerita(k, nama, ke + 1);
    return c.tidur ? tertidur(k, s) : null;
}
// Orangnya menyuruh sesuatu: yang sedang dikerjakan bubar dan tidak disambung, supaya tidak tersisa cuma sedetik. Yang tidur tetap tidur.
function bubar(k) {
    if (k.aksi === 'tidur')
        return k;
    if (k.spesial !== undefined)
        return { ...k, ...TANPA_CERITA };
    return { ...k, ...TANPA_CERITA, aksi: 'duduk', sisa: DUDUK * durasi_1.DETIK, kata: '', tampil: 0, kesal: undefined, tujuan: undefined, tengah: undefined, target: undefined, jedot: undefined, bengong: undefined };
}
// Dimunculkan orangnya: bangun, dan yang tadi dikerjakan ditinggal. Kejadian spesial yang belum diklik tetap menunggu.
const dimunculkan = (k) => (k.spesial !== undefined ? { ...k, ...TANPA_CERITA } : bubar(k.aksi === 'tidur' ? { ...k, aksi: 'duduk' } : k));
exports.dimunculkan = dimunculkan;
// Sudah masuk layar: menyapa.
const menyambut = (k, kata) => (k.spesial !== undefined || k.aksi === 'tidur' ? k : (0, exports.menyapa)(k, kata));
exports.menyambut = menyambut;
// Jawaban atau berita yang bergerak: jadwalnya berhenti selama balonnya tampil, lalu sisa gerakannya (menurut tabel) diteruskan.
function teruskan(k, nama, balon) {
    if (k.aksi === 'tidur')
        return k;
    const sisa = nama && nama !== 'ngomong' && !aksi_1.LOKOMOSI.includes(nama) ? (0, durasi_1.lamaKegiatan)(nama) - balon : 0;
    const diam = k.pose || k.cerita || k.aksi !== 'duduk' ? bubar(k) : k;
    return sisa > 0 ? { ...diam, pose: nama, sisaPose: sisa, sisa: Math.max(diam.sisa, sisa + 3 * durasi_1.DETIK) } : diam;
}
// Selagi duduk diam, sesekali satu gerakan tanpa kata. Duduknya diperpanjang kalau perlu, jadi tidak pernah terpotong.
function momen(k, s, acak) {
    const jeda = () => Math.round((12 + 15 * acak()) * watakKini(s).diam) * durasi_1.DETIK;
    if (!(0, exports.menganggur)(k))
        return k;
    if (k.jedaPose === undefined)
        return { ...k, jedaPose: jeda() };
    if (k.jedaPose > 0)
        return { ...k, jedaPose: k.jedaPose - 1 };
    const pose = (0, cerita_1.pilihMomen)(keadaan(k, s), k.poseLalu ?? [], acak);
    if (!pose)
        return k;
    const lama = (0, durasi_1.lamaKegiatan)(pose, acak);
    return { ...k, pose, sisaPose: lama, sisa: Math.max(k.sisa, lama + 3 * durasi_1.DETIK), jedaPose: jeda(), poseLalu: [...(k.poseLalu ?? []), pose].slice(-5) };
}
// Membawa pengingat: beberapa langkah ke arah yang lapang, lalu duduk.
function mendekat(k, jauh) {
    const x = Math.min(k.x, jauh);
    const target = x > jauh / 2 ? Math.max(0, x - JARAK_ENAK) : Math.min(jauh, x + JARAK_ENAK);
    return { ...mulai({ ...k, x }, 'jalan', 1, ''), riwayat: k.riwayat, target, arah: target > x ? 1 : -1, tampil: 0 };
}
// ---------- menurut latarnya ----------
const PELUANG_TEMPAT = 0.55;
const GAYA_TEMPAT = ['guling', 'kupu', 'kardus', 'jilat', 'ngintip', 'nguap'];
function lakukan(k, kata, acak) {
    const nama = (0, aksi_1.lakonUntuk)(kata);
    const gaya = GAYA_TEMPAT.find(g => g === nama);
    return { ...(gaya ? berkegiatan(k, gaya, kata, acak) : mulai(k, 'duduk', DUDUK, kata)), iseng: batas(k.iseng - 15) };
}
// Satu kegiatan khas tempatnya. Mengetik di meja kerja: berjalan ke mejanya dulu.
function kegiatanTempat(k, s, acak, jauh) {
    if (!s.di)
        return k;
    const kata = (0, ucapan_1.pilihKata)((0, tempat_1.kataTempat)(s.di), s.bagian, k.riwayat ?? [], acak);
    const [x, meja] = [Math.min(k.x, jauh), Math.min(jauh, s.di.meja ?? k.x)];
    if ((0, aksi_1.lakonUntuk)(kata) !== 'ngetik' || Math.abs(x - meja) <= panggung_1.DEKAT_MEJA)
        return lakukan(k, kata, acak);
    return { ...mulai({ ...k, x }, 'jalan', 1, ''), riwayat: k.riwayat, target: meja, rencana: kata, arah: meja > x ? 1 : -1, tampil: 0 };
}
// Memilih kegiatan berikutnya setelah yang sekarang selesai.
exports.PELUANG_PINDAH = 0.3;
const JARAK_JALAN = 12; // kolom; ruang jalannya paling tidak dua kali ini
const JARAK_ENAK = 30; // kolom = 3 detik jalan, kalau tempatnya cukup
function jalanSantai(k, acak, jauh) {
    const x = Math.min(k.x, jauh);
    const jarak = Math.min(JARAK_ENAK, Math.floor(jauh / 2));
    let target = Math.floor(acak() * (jauh + 1));
    if (Math.abs(target - x) < jarak)
        target = x < jauh / 2 ? x + jarak : x - jarak;
    target = Math.max(0, Math.min(jauh, target));
    return { ...mulai({ ...k, x }, 'jalan', 1, ''), riwayat: k.riwayat, target, arah: target > x ? 1 : -1, tampil: 0 };
}
// Irama hariannya. lelah = pasti tidur di bawah tenaga ini; di bawah kantuk, tidurnya berpeluang. iseng = ambang mulai main.
// boros = seberapa cepat tenaganya habis: saat fajar dan senja dia tahan lama.
// Selagi orangnya bekerja dia ikut melek, jam berapa pun; begitu orangnya pergi, kembali ke irama ini.
exports.IRAMA = {
    ditemani: { lelah: 12, kantuk: 0, tidur: 0, iseng: 60, tingkah: 0.8, boros: 0.3 },
    aktif: { lelah: 12, kantuk: 0, tidur: 0, iseng: 45, tingkah: 1.4, boros: 0.4 },
    santai: { lelah: 25, kantuk: 78, tidur: 0.6, iseng: 80, tingkah: 0.5, boros: 1 },
    lelap: { lelah: 25, kantuk: 88, tidur: 0.7, iseng: 85, tingkah: 0.4, boros: 1 },
};
const iramanya = (s) => exports.IRAMA[s.ditemani && s.waktu !== 'aktif' ? 'ditemani' : s.waktu];
exports.iramanya = iramanya;
function pilih(k, s, acak, jauh) {
    const selera = SELERA[s.bagian];
    const irama = (0, exports.iramanya)(s);
    const watak = watakKini(s);
    const disobat = s.buddy !== false && jauh > 0 && k.x >= jauh;
    const kata = (topik) => (disobat ? ucapsobat(k, topik, s, acak) : ucap(k, topik, s, acak));
    // Kebiasaan: bangun tidur nguap lalu bersih-bersih, habis makan juga bersih-bersih.
    if (k.aksi === 'tidur')
        return berkegiatan(k, 'nguap', ucap(k, 'nguap', s, acak), acak);
    if (k.aksi === 'nguap')
        return berkegiatan(k, 'ngulet', (0, ucapan_1.pilihKata)([{ bobot: 1, isi: ucapan_1.TINGKAH.ngulet }], s.bagian, k.riwayat ?? [], acak), acak);
    if (k.aksi === 'ngulet' || k.aksi === 'makan')
        return berkegiatan(k, 'jilat', ucap(k, 'bersih', s, acak), acak);
    // Habis berkegiatan, diam dulu sebentar sebelum yang berikutnya.
    if (k.aksi !== 'duduk' || k.cerita)
        return { ...k, ...TANPA_CERITA, aksi: 'duduk', sisa: (0, durasi_1.lamaDuduk)(acak(), watak.diam, 25), kata: '', tampil: 0, bengong: undefined };
    // Kebutuhan dulu.
    if (k.lapar > selera.lapar)
        return berkegiatan(k, 'makan', kata('makan'), acak);
    const ngantuk = k.energi < irama.lelah ||
        (k.energi < irama.kantuk && acak() < irama.tidur) ||
        (s.hati === 'males' && s.waktu !== 'aktif' && !s.ditemani && k.energi < 80 && acak() < 0.3);
    if (ngantuk)
        return tertidur(k, s);
    // Sesekali satu rangkaian cerita, kalau yang terakhir sudah lama.
    if (!k.jedaCerita && acak() < (s.hati === 'caper' || s.khusus?.includes('jumatSore') ? 0.6 : 0.35)) {
        const nama = (0, cerita_1.pilihCerita)(keadaan(k, s), k.ceritaLalu, acak);
        if (nama)
            return bercerita(k, nama);
    }
    if (s.di && acak() < PELUANG_TEMPAT)
        return kegiatanTempat(k, s, acak, jauh);
    // Baru main kalau iseng, atau memang jamnya aktif.
    if (k.iseng > irama.iseng || (s.waktu === 'aktif' && acak() < 0.65)) {
        const r = acak();
        if (r >= (s.buddy === false ? 0 : 0.15) && r < 0.45 && jauh >= JARAK_JALAN * 2)
            return { ...jalanSantai(k, acak, jauh), iseng: batas(k.iseng - 25) };
        if (r < 0.15 && jauh > 0 && s.buddy !== false) {
            const keKanan = k.x < jauh / 2;
            return { ...mulai(k, 'jalan', 1, ucapsobat(k, keKanan ? 'pergi' : 'pulang', s, acak)), arah: keKanan ? 1 : -1, iseng: batas(k.iseng - 25) };
        }
        // Sebagian isengnya jadi tingkah lain, supaya mainnya bukan ekor melulu.
        if (r >= 0.45 && r < 0.6)
            return tingkah({ ...k, iseng: batas(k.iseng - 25) }, s, acak, jauh);
        if (r < 1 - selera.guling)
            return berkegiatan(k, 'ekor', kata('ekor'), acak);
        return berkegiatan(k, 'guling', ucap(k, 'guling', s, acak), acak);
    }
    // Satu lemparan untuk bersih-bersih, tingkah iseng, atau cuma duduk.
    const r = acak();
    if (r >= selera.bersih && r < selera.bersih + watak.tingkah * irama.tingkah)
        return tingkah(k, s, acak, jauh);
    if (r < selera.bersih)
        return berkegiatan(k, 'jilat', ucap(k, 'bersih', s, acak), acak);
    // Cuma duduk, lama. Seringnya bengong natap yang punya.
    const d = acak();
    if (d >= 1 - exports.PELUANG_PINDAH && jauh >= JARAK_JALAN * 2)
        return jalanSantai(k, acak, jauh);
    const lama = (0, durasi_1.lamaDuduk)(d, watak.diam) / durasi_1.DETIK;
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
// Orangnya balik di tengah sesi. Kalau lagi tidur, biarkan.
function sambut(k, s, datang, acak) {
    if (k.aksi === 'tidur' || k.kesal || k.spesial !== undefined)
        return k;
    return mulai(k, 'duduk', DUDUK, salam(k, s, datang, acak));
}
// Tenaga, lapar, dan isengnya setelah `n` tik kegiatan yang sama.
function tumbuh(k, n, boros = 1) {
    const tidur = k.aksi === 'tidur';
    const main = k.aksi === 'ekor' || k.aksi === 'guling';
    return {
        ...k,
        energi: batas(k.energi + n * (tidur ? 0.035 : boros * (main || k.aksi === 'jalan' ? -0.025 : -0.012))),
        lapar: batas(k.lapar + n * (k.aksi === 'makan' ? -0.4 : tidur ? 0.005 : 0.02)),
        iseng: batas(k.iseng + n * (main ? -0.3 : tidur ? 0 : 0.05)),
        jedaCerita: Math.max(0, (k.jedaCerita ?? 0) - n),
    };
}
// Kolom tempat jalannya berakhir.
const ujungJalan = (k, jauh) => (k.target === undefined ? (k.arah === 1 ? jauh : 0) : Math.min(jauh, k.target));
exports.ujungJalan = ujungJalan;
// Satu tik kehidupan.
function maju(lama, s, acak, jauh) {
    const k = lama.tampil || lama.sisaPose ? { ...lama, ...(lama.tampil ? { tampil: lama.tampil - 1 } : {}), ...(lama.sisaPose ? { sisaPose: lama.sisaPose - 1 } : {}) } : lama;
    if (k.sisaPose === 0)
        k.pose = k.sisaPose = undefined; // salinan sendiri, jadi aman diubah
    // Lagi ngambek karena dibangunkan: jadwalnya berhenti dulu, lalu tidur lagi.
    if (k.kesal)
        return { ...k, kesal: k.kesal - 1 };
    let baru = { ...tumbuh(k, 1, (0, exports.iramanya)(s).boros), x: Math.min(k.x, jauh) };
    if (baru.aksi === 'gelinding')
        return lanjutGelinding(baru, s, acak, jauh);
    if (baru.aksi === 'jalan') {
        const x = Math.max(0, Math.min(jauh, baru.x + baru.arah));
        baru = { ...baru, x };
        const ujung = (0, exports.ujungJalan)(baru, jauh);
        const sampai = baru.arah === 1 ? x >= ujung : x <= ujung;
        if (!sampai) {
            if (!baru.tujuan || x !== baru.tengah)
                return baru;
            // Di tengah jalan: satu dumelan lagi.
            const kata = kataSuruhan(baru, baru.tujuan === 'sono' ? 'dumel' : baru.tujuan, s, acak);
            return { ...berkata(baru, kata), tampil: exports.LAMA_BALON, tengah: undefined, riwayat: [...(baru.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
        }
        if (baru.tujuan)
            return sampaiTujuan(baru, s, acak);
        if (baru.rencana && s.di?.meja !== undefined)
            return lakukan(baru, baru.rencana, acak);
        // Sampai di tempat pilihannya sendiri: duduk saja, tanpa komentar soal sobat.
        if (baru.target !== undefined)
            return { ...mulai(baru, 'duduk', DUDUK, ''), riwayat: baru.riwayat, tampil: 0 };
        if (s.buddy === false)
            return { ...mulai(baru, 'duduk', DUDUK, ''), riwayat: baru.riwayat, tampil: 0 };
        return mulai(baru, 'duduk', DUDUK, ucapsobat(baru, baru.arah === 1 ? 'sampai' : 'nyampe', s, acak));
    }
    baru = { ...baru, sisa: baru.sisa - 1 };
    if (baru.sisa > 0)
        return momen(baru, s, acak);
    return lanjutCerita(baru, s) ?? pilih(baru, s, acak, jauh);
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
// Catatan dari dua sesi digabung: yang terakhir aktif, dan omelan yang sudah keluar di mana pun tidak diulang.
function gabung(a, b) {
    const n = b;
    if (!n || ![n.mulai, n.terakhir, n.berikut, n.sampai].every(x => typeof x === 'number' && Number.isFinite(x)))
        return a;
    const c = n;
    const baru = c.terakhir > a.terakhir ? c : a;
    const hasil = { mulai: baru.mulai, terakhir: baru.terakhir, berikut: Math.max(a.berikut, c.berikut), sampai: Math.max(a.sampai, c.sampai) };
    return hasil.mulai === a.mulai && hasil.terakhir === a.terakhir && hasil.berikut === a.berikut && hasil.sampai === a.sampai ? a : hasil;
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
    const gerakan = (0, aksi_1.lakonUntuk)(kata);
    return { ...k, kesal: gerakan ? durasi_1.PERALIHAN + (0, durasi_1.satuPutaran)(gerakan) * Math.ceil((5 * durasi_1.DETIK) / (0, durasi_1.satuPutaran)(gerakan)) : 5 * durasi_1.DETIK, tampil: undefined, kata, riwayat: [...(k.riwayat ?? []), kata].slice(-ucapan_1.INGAT) };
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
    };
}
