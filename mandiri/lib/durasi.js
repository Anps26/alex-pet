"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.satuPutaran = exports.PERALIHAN = exports.DETIK = exports.jenisDurasi = exports.DURASI = void 0;
exports.lamaKegiatan = lamaKegiatan;
exports.lamaSelingan = lamaSelingan;
exports.lamaDuduk = lamaDuduk;
// Satu-satunya tabel lama kegiatan. Dipakai jadwal, babak cerita, momen, tanggapan kejadian, dan peragaan.
// Lamanya selalu putaran penuh animasinya, jadi tidak pernah terpotong di tengah gerakan.
const lakon_1 = require("./lakon");
// [paling singkat, paling lama] dalam detik. Tidur tidak ada di sini: diatur tenaganya di kucing.ts.
exports.DURASI = {
    rebah: [30, 60],
    betah: [30, 90], // di kardus, di balik selimut, berjemur
    duduk: [15, 40],
    makan: [15, 30],
    minum: [8, 12],
    dandan: [10, 20],
    main: [15, 30],
    guling: [6, 10],
    momen: [5, 10], // yang tidak disebut di JENIS
    singkat: [3, 5], // satu dua putaran: menguap, ngulet, melambai
};
const JENIS = {
    selonjor: 'rebah', gepeng: 'rebah', telentang: 'rebah', meringkuk: 'rebah', tidur: 'rebah',
    kardus: 'betah', selimut: 'betah', selimutan: 'betah', jemur: 'betah',
    diam: 'duduk', duduk: 'duduk', dudukManis: 'duduk', nyender: 'duduk', nyenderKanan: 'duduk', nyantai: 'duduk', roti: 'duduk', natap: 'duduk', ngetik: 'duduk', ngetikMeja: 'duduk', nunggu: 'duduk', jaga: 'duduk', jagaKibor: 'duduk',
    makan: 'makan', kunyah: 'makan', ngemil: 'makan',
    minum: 'minum', kopi: 'minum',
    jilat: 'dandan', usapMuka: 'dandan',
    bola: 'main', tendangBola: 'main', sundulBola: 'main', ekor: 'main', kejarEkor: 'main', kupu: 'main',
    readBook: 'duduk', phone: 'duduk', meditate: 'duduk', chess: 'main', guitar: 'main', formula: 'main', iceCream: 'minum', cook: 'minum', brushTeeth: 'dandan', mirror: 'dandan',
    swing: 'main', digSand: 'main', watchTv: 'main', paperBox: 'main', lampBask: 'rebah', railSit: 'main', batSock: 'main', scratch: 'dandan',
    guling: 'guling', breakdance: 'guling', muter: 'guling', gelinding: 'guling',
    nguap: 'singkat', ngulet: 'singkat', loncat: 'singkat', lompat: 'singkat', cap: 'singkat', lambai: 'singkat', tos: 'singkat', kupingNaik: 'singkat', balikBadan: 'singkat',
};
const jenisDurasi = (nama) => JENIS[nama] ?? 'momen';
exports.jenisDurasi = jenisDurasi;
exports.DETIK = 10; // tik
exports.PERALIHAN = 6; // ticks: letting go of one sitting pose and forming the next (TAHAP in panggung.ts)
const satuPutaran = (nama) => lakon_1.LAKON[nama].n * lakon_1.LAKON[nama].tempo;
exports.satuPutaran = satuPutaran;
// Lama satu kegiatan dalam tik. Lelucon sekali jadi: satu putaran apa adanya. Tanpa `acak`: yang paling singkat.
function lamaKegiatan(nama, acak = () => 0) {
    const putaran = (0, exports.satuPutaran)(nama);
    if (lakon_1.SEKALI.has(nama))
        return exports.PERALIHAN + putaran;
    const [a, b] = exports.DURASI[(0, exports.jenisDurasi)(nama)];
    const sedikit = Math.ceil((a * exports.DETIK) / putaran);
    const banyak = Math.max(sedikit, Math.floor((b * exports.DETIK) / putaran));
    return exports.PERALIHAN + putaran * Math.min(banyak, sedikit + Math.floor(acak() * (banyak - sedikit + 1)));
}
// Gerakan yang dibawa kalimat di tengah kegiatan lain: selama balonnya, dan paling tidak satu putaran.
// Rebahan dan sebangsanya tetap selama di tabel.
function lamaSelingan(nama, balon) {
    const jenis = (0, exports.jenisDurasi)(nama);
    if (lakon_1.SEKALI.has(nama) || jenis === 'rebah' || jenis === 'betah')
        return lamaKegiatan(nama);
    return exports.PERALIHAN + (0, exports.satuPutaran)(nama) * Math.ceil(balon / (0, exports.satuPutaran)(nama));
}
// Duduk biasa, menurut mood: yang mager lebih lama, yang caper lebih sebentar, tetap di dalam tabel.
function lamaDuduk(acak, diam, paling = exports.DURASI.duduk[1]) {
    const [a, b] = exports.DURASI.duduk;
    return Math.round(Math.max(a, Math.min(b, (a + acak * (paling - a)) * diam)) * exports.DETIK);
}
