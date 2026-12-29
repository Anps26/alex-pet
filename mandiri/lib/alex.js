"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aksi_1 = require("./aksi");
const bahasa_1 = require("./bahasa");
const balon_1 = require("./balon");
const cerita_1 = require("./cerita");
const durasi_1 = require("./durasi");
const kebiasaan_1 = require("./kebiasaan");
const kenal_1 = require("./kenal");
const kucing_1 = require("./kucing");
const gerak_1 = require("./gerak");
const panggung_1 = require("./panggung");
const jawab_1 = require("./jawab");
const daftar_1 = require("./daftar");
const ingatan_1 = require("./ingatan");
const latar_1 = require("./latar");
const perintah_1 = require("./perintah");
const bahaya_1 = require("./bahaya");
const dekat_1 = require("./dekat");
const pengingat_1 = require("./pengingat");
const serius_1 = require("./serius");
const warna_1 = require("./warna");
const tanggal_1 = require("./tanggal");
const tirai_1 = require("./tirai");
const ucapan_1 = require("./ucapan");
const ukuran_1 = require("./ukuran");
const hati_1 = require("./hati");
const gambar_1 = require("./gambar");
const jawaban_1 = require("./jawaban");
const versi_1 = require("./versi");
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const BERKAS = path.join(os.homedir(), '.alex-pet.json');
// `pemilik` cuma nama dan panggilan; `disapa`, `dirayakan`, dan `ditanya` cuma tanggal. `ingatan` = cerita yang dia inget (lihat ingatan.ts).
let simpanan = {};
try {
    simpanan = JSON.parse(fs.readFileSync(BERKAS, 'utf8')) ?? {};
}
catch { }
const simpan = () => { try {
    fs.writeFileSync(BERKAS, JSON.stringify(simpanan), { mode: 0o600 });
}
catch { } };
function bahasaPerangkat() {
    let apple;
    if (process.platform === 'darwin')
        try {
            apple = execFileSync('defaults', ['read', '-g', 'AppleLocale'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString();
        }
        catch { }
    const env = [process.env.LC_ALL, process.env.LC_MESSAGES, process.env.LANG].filter((x) => x && !/^(C|POSIX)([._]|$)/.test(x));
    return (0, bahasa_1.pilihBahasa)([apple, ...env, Intl.DateTimeFormat().resolvedOptions().locale]);
}
let bahasa = simpanan.bahasa ?? bahasaPerangkat();
// Terminal tanpa truecolor (mis. Terminal bawaan macOS lama) pakai 256 warna.
// Windows tidak mengisi COLORTERM; di sana Node yang tahu dari versi Windows-nya.
const WINDOWS = process.platform === 'win32';
const TRUE = /truecolor|24bit/i.test(process.env.COLORTERM ?? '') || (WINDOWS && process.stdout.isTTY && process.stdout.getColorDepth() >= 24);
function sgr(hex, latar) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const kode = latar ? 48 : 38;
    if (TRUE)
        return `\x1b[${kode};2;${r};${g};${b}m`;
    const q = (v) => (v < 48 ? 0 : v < 114 ? 1 : Math.floor((v - 35) / 40));
    return `\x1b[${kode};5;${16 + 36 * q(r) + 6 * q(g) + q(b)}m`;
}
const LEBAR = gambar_1.DUDUK[0].length;
// Dua baris piksel jadi satu baris terminal; sel bersebelahan yang sewarna digabung.
function barisSel(atas, bawah) {
    let hasil = '';
    let warna = '';
    for (let x = 0; x < atas.length; x++) {
        const a = gambar_1.WARNA[atas[x]];
        const b = gambar_1.WARNA[bawah[x]];
        const kini = !a && !b ? '' : sgr((a ?? b), false) + (a && b ? sgr(b, true) : '');
        if (kini !== warna)
            hasil += (warna ? '\x1b[0m' : '') + kini;
        warna = kini;
        hasil += a ? '▀' : b ? '▄' : ' ';
    }
    return hasil + (warna ? '\x1b[0m' : '');
}
// Bingkai yang sama tidak diubah jadi teks dua kali.
const tercetak = new WeakMap();
function cetak(b) {
    const ada = tercetak.get(b);
    if (ada)
        return ada;
    const baru = Array.from({ length: b.length / 2 }, (_, y) => barisSel(b[y * 2], b[y * 2 + 1]));
    tercetak.set(b, baru);
    return baru;
}
const dibuka = Date.now();
let kebiasaan = (0, kebiasaan_1.rapikan)(simpanan.kebiasaan ?? kebiasaan_1.BELUM_KENAL, dibuka);
let pemilik = (0, kenal_1.bacaPemilik)(simpanan.pemilik) ?? kenal_1.BELUM_TAHU;
let tanggal = (0, tanggal_1.rapikanTanggal)(simpanan.tanggal);
const hariIni = () => new Date().toDateString();
// Versi mandiri tidak punya buddy Claude Code.
const s0 = () => {
    const serius = (0, jawaban_1.lagiSerius)(Date.now());
    return { ...(0, kucing_1.suasanaKini)(Date.now(), kebiasaan, dibuka), buddy: false, acara: !serius && (0, tanggal_1.acaraHariIni)(tanggal, Date.now()) !== null, dekat: serius ? 0 : (0, dekat_1.tingkatDekat)(dekat) };
};
let dekat = (0, dekat_1.rapikanDekat)(simpanan.dekat, kebiasaan.hari);
let naik = 0; // tingkat kedekatan yang belum diumumkan
let pengingat = (0, pengingat_1.rapikanPengingat)(simpanan.pengingat);
let menujuPengingat = false; // sedang berjalan mendekat sebelum bilang
let tagihan = null; // ditagih lagi sampai orangnya mengetik sesuatu
let k = (0, kucing_1.dimunculkan)({ ...kucing_1.LAHIR, kata: '' });
let ngoding = kucing_1.BELUM_NGODING;
let sesaat = null;
let peran = null; // lakon yang sedang main, termasuk peralihannya
let jawaban = null;
let antre = []; // balon berikutnya, tampil bergantian sesudah yang sekarang
let ingatan = (0, ingatan_1.bacaIngatan)(simpanan.ingatan, dibuka);
let nomorTanya = 0; // jawaban yang datang belakangan dari pertanyaan lama dibuang
let ketikan = '';
let intipEnergi = 0;
let t = 0;
const ukuran = () => ({ kolom: Math.max(1, process.stdout.columns || 80), baris: Math.max(1, process.stdout.rows || 24) });
const jauhnya = () => Math.max(0, ukuran().kolom - LEBAR);
const sembarang = (a) => a[Math.floor(Math.random() * a.length)];
const lamaTampil = (kata) => Math.max(5000, kata.length * 120);
// Jadwalnya berhenti selama balonnya tampil. Gerakan yang dibawa kalimatnya main satu putaran penuh.
// Kalimat dengan ` || ` jadi beberapa balon berurutan; `sesudah` ikut antre di belakangnya.
function bicara(semua, lama, ...sesudah) {
    const [kata, ...sisa] = [semua, ...sesudah].flatMap(s => s.split(jawaban_1.PISAH));
    antre = sisa;
    tampilkan(kata, lama ?? lamaTampil(kata));
}
function lanjutBalon() {
    const kata = antre.shift();
    tampilkan(kata, lamaTampil(kata));
}
const jadiUcapan = (kata) => (0, jawab_1.omongan)((0, tanggal_1.isiLabel)((0, kenal_1.sapaDia)((0, bahasa_1.terjemah)(kata, bahasa), pemilik.panggil), kata.includes('{l}') ? (0, tanggal_1.acaraHariIni)(tanggal, Date.now()) : null)).replaceAll('\0', '');
function tampilkan(kata, lama) {
    const { kolom, baris } = ukuran();
    const bagian = (0, ukuran_1.bagiBalon)(jadiUcapan(kata), kolom, ruangBadan(baris));
    if (bagian.length > 1) {
        kata = bagian[0];
        antre.unshift(...bagian.slice(1));
    }
    if (antre.length)
        lama = Math.max(3500, kata.length * 90); // masih ada lanjutannya
    const nama = (0, aksi_1.lakonUntuk)(kata);
    if (nama)
        lama = Math.max(lama, (durasi_1.PERALIHAN + (0, durasi_1.satuPutaran)(nama)) * 100);
    k = (0, kucing_1.teruskan)(k, nama, lama / 100);
    jawaban = { kata, sampai: Date.now() + lama };
}
function peragakan(g) {
    k = (0, kucing_1.bubar)(k);
    jawaban = null;
    antre = [];
    sesaat = { gerak: g, sampai: Date.now() + (0, durasi_1.lamaKegiatan)(g) * 100 };
}
// ---------- masuk dan keluar layar, lalu kenalan ----------
let tirai = (0, tirai_1.masuk)(0, LEBAR, ukuran().kolom, dibuka, Math.random);
let menunggu = null; // diketik selagi dia masih berjalan masuk
let kenalan = null;
let versiBaru = null; // diumumkan waktu dia menganggur
function simpanPemilik(baru) {
    pemilik = { nama: (0, kenal_1.rapikanNama)(baru.nama ?? pemilik.nama), panggil: (0, kenal_1.rapikanPanggilan)(baru.panggil ?? pemilik.panggil) };
    simpanan.pemilik = pemilik;
    simpan();
}
function mulaiKenalan() {
    // Baru dicatat kalau sudah dijawab (atau skip), jadi yang belum menjawab ditanya lagi lain kali.
    const kini = Date.now();
    kenalan = { tahap: 'halo', tanya: kini + 1000, sampai: kini + kenal_1.LAMA_TUNGGU };
    bicara(sembarang(ucapan_1.KENAL.halo), 4500, sembarang(ucapan_1.KENAL.halo2));
}
// Sekali saja, sesudah kenalan: dia bilang kalau bisa pindah tempat.
function kabarLatar() {
    if (simpanan.kabarLatar)
        return [];
    simpanan.kabarLatar = true;
    simpan();
    return [(0, jawaban_1.kalimat)('latar-kabar', pemakai())];
}
const pemakai = () => ({ bahasa, acak: Math.random, kini: new Date(), ingatan, nama: pemilik.nama || pemilik.panggil });
function simpanIngatan(baru) {
    simpanan.ingatan = ingatan = baru;
    simpan();
}
function terimaKenalan(teks) {
    if (!kenalan)
        return false;
    const b = (0, kenal_1.bacaBalasan)(teks, kenalan.tahap === 'halo' ? 'nama' : kenalan.tahap, false); // boleh menjawab sebelum ditanya
    if (!b)
        return false;
    // "mati", "sendirian", "takut": perasaan, bukan nama. Dijawab sebagai obrolan.
    if (!b.lewat && ((0, serius_1.cariSerius)(teks) || (0, bahaya_1.rawan)(teks) || (0, jawaban_1.kasar)(teks) || (0, perintah_1.bukanNama)(teks)))
        return false;
    const isi = b.nama ?? b.panggil;
    if (isi && isi === teks.trim() && /^\p{Ll}/u.test(isi) && (0, jawaban_1.topikObrolan)(isi))
        return false; // "gabut" bukan nama
    nomorTanya++;
    if (b.lewat || b.panggil !== undefined) {
        kenalan = null;
        if (b.lewat)
            return simpanPemilik({}), bicara(sembarang(ucapan_1.KENAL.lewat), 5000, ...kabarLatar()), true;
        simpanPemilik({ panggil: b.panggil === '=nama' ? pemilik.nama : b.panggil });
        return bicara(sembarang(ucapan_1.KENAL.beres), 5000, ...kabarLatar()), true;
    }
    simpanPemilik({ nama: b.nama });
    kenalan = { ...kenalan, tahap: 'panggil', sampai: Date.now() + kenal_1.LAMA_TUNGGU };
    bicara(sembarang(ucapan_1.KENAL.panggil), 20_000);
    return true;
}
function sampai(ini) {
    tirai = null;
    if (ini.arah === 'keluar')
        return tutup();
    const teks = menunggu;
    menunggu = null;
    if (teks !== null && (0, serius_1.krisis)(teks))
        return kirim(teks); // kalimat bahaya tidak menunggu kenalan
    // Belum kenal: kenalan dulu, ketikan selagi dia berjalan masuk tidak melompatinya.
    if (!simpanan.pemilik)
        return mulaiKenalan();
    if (teks !== null)
        return kirim(teks);
    const datang = (0, kebiasaan_1.kedatangan)(kebiasaan, dibuka);
    const pertama = simpanan.disapa !== hariIni();
    simpanan.disapa = hariIni();
    simpan();
    k = (0, kucing_1.menyambut)(k, datang || pertama ? (0, kucing_1.salam)(k, s0(), datang, Math.random) : sembarang(ucapan_1.MASUK));
}
let tanyaPergi = 0;
let daftar = null; // halaman `/list` yang sedang dibuka
function kirim(teks) {
    const kini = Date.now();
    const polos = teks.trim();
    const kecil = polos.toLowerCase();
    // Kalimat bahaya selalu dijawab duluan, apa pun yang sedang berlangsung.
    const jaga = (0, jawaban_1.sedangKrisis)(kini);
    const gawat = !!polos && ((0, serius_1.krisis)(polos) || !!jaga);
    let p = polos && !(0, serius_1.krisis)(polos) && !(0, jawaban_1.dijawabMain)(polos) ? (0, perintah_1.bacaPerintah)(polos) : null;
    // Sehabis kalimat bahaya dia tidak joget dan tidak langsung pergi. Bahasa, daftar, dan keluar tetap bisa.
    if (jaga && p && !['bahasa', 'keluar', 'daftar', 'pengingat'].includes(p.jenis))
        p = null;
    if (jaga && p?.jenis === 'daftar' && /^\W*(?:help|tolong|bantuan)/i.test(polos))
        p = null;
    const lembar = daftar;
    daftar = null;
    if ((!jaga && !(0, serius_1.krisis)(polos) && daftar_1.MINTA_DAFTAR.test(kecil)) || p?.jenis === 'daftar')
        daftar = 0;
    else if (lembar !== null && !polos) {
        const { kolom, baris } = ukuran();
        daftar = lembar + 1 < (0, daftar_1.halamanDaftar)(bahasa, 0, kolom, baris - 1).jumlah ? lembar + 1 : null;
    }
    if (lembar !== null || daftar !== null)
        bersihkan();
    if (daftar !== null)
        return gambar();
    if (!polos)
        return;
    if (p?.jenis === 'keluar') {
        if (jaga !== 'diri' || kini - tanyaPergi < 60_000 || tirai)
            return pamit();
        // Sekali saja ditahan sebentar. Ctrl+C selalu langsung menutup.
        tanyaPergi = kini;
        return bicara((0, jawaban_1.kalimat)('krisis-pergi', pemakai()), 15_000);
    }
    // Kalimat bahaya yang sudah diketik tidak ditimpa ketikan berikutnya.
    if (tirai) {
        if (!(menunggu && (0, serius_1.krisis)(menunggu)))
            menunggu = teks;
        return;
    }
    ngoding = (0, kucing_1.catat)(ngoding, kini);
    kebiasaan = (0, kebiasaan_1.pelajari)(kebiasaan, kini);
    simpanan.kebiasaan = kebiasaan;
    const tingkat = (0, dekat_1.tingkatDekat)(dekat);
    simpanan.dekat = dekat = (0, dekat_1.tambahDekat)(dekat, kini);
    if ((0, dekat_1.tingkatDekat)(dekat) > tingkat)
        naik = (0, dekat_1.tingkatDekat)(dekat);
    const ditagih = tagihan;
    tagihan = null;
    simpan();
    nomorTanya++;
    antre = [];
    if (ditagih && !gawat && !p && /^\W*(?:(?:udah|udh|sudah|dah|done|beres|kelar|iya|ya|ok|oke|sip|yes|yep|siap|lex|alex|bos|kok|nih|ya|makasih|thanks)\b\W*)+$/i.test(polos))
        return bicara((0, jawaban_1.kalimat)('ingat-beres', pemakai()), 5000);
    if (gawat && !p)
        kenalan = null;
    else {
        if (p && p.jenis !== 'nama' && p.jenis !== 'panggil')
            return jalankan(p, kini);
        if (terimaKenalan(polos))
            return;
        const nama = p ? { [p.jenis]: p.isi } : (0, perintah_1.bacaNama)(polos);
        if (nama)
            return namakan(nama);
        // `gerak kucek mata` atau `gesture tilt head`: aksi bebas seperti di balon.
        const bebas = /^\/?(?:gerak|gesture) +(.+)$/.exec(kecil)?.[1];
        const g = bebas ? ((0, bahasa_1.kenali)(bahasa_1.GERAK_EN, bebas) ?? (0, aksi_1.cocokkan)(bebas)) : null;
        if (g)
            return peragakan(g);
    }
    jawaban = null;
    sesaat = null; // gerakan sebelumnya berhenti supaya tidak menutupi *aksi* di balonnya
    k = (0, kucing_1.dipanggil)(k);
    const tanya = polos.replace(/^\/+/, '').replace(/^(?:(?:oi|woi|woy|hei|hey|halo|hai|hi|eh)[\s,]+)?(?:alexander|alex|lex)\b[\s,:!?.]*/i, '');
    if (!tanya) {
        peragakan('loncat');
        jawaban = { kata: sembarang(ucapan_1.NYAUT), sampai: kini + 5000 };
        return;
    }
    const hasil = (0, jawaban_1.obrol)(tanya, pemakai());
    if (hasil.ingatan)
        simpanIngatan(hasil.ingatan);
    const jawab = () => bicara(hasil.kata, Math.max(7000, hasil.kata.split(jawaban_1.PISAH)[0].length * 120), ...(hasil.susulan ? [hasil.susulan] : []));
    // Soal serius dan cerita langsung ditanggapi, tanpa "males mikir" dulu.
    if (hasil.serius || (0, serius_1.cariSerius)(tanya) || !(0, jawab_1.berbobot)(tanya))
        return jawab();
    // Selagi mikir, gerakannya ikut *aksi* di balonnya.
    bicara(sembarang(ucapan_1.MIKIR), 20_000);
    const nomor = nomorTanya;
    setTimeout(() => { if (nomor === nomorTanya && !tirai)
        jawab(); }, 1500);
}
function namakan(baru) {
    if (baru.nama || baru.panggil) {
        kenalan = null;
        simpanPemilik({ ...(baru.nama ? { nama: baru.nama } : {}), ...(baru.panggil ? { panggil: baru.panggil } : {}) });
        const x = baru.panggil ? pemilik.panggil || (bahasa === 'en' ? 'boss' : 'bos') : pemilik.nama;
        return bicara((0, jawaban_1.kalimat)(baru.panggil ? 'panggil-simpan' : 'nama-simpan', pemakai(), { x }), 6000);
    }
    bicara(bahasa === 'en' ? `name: ${pemilik.nama || '-'}. i call you ${pemilik.panggil || 'boss'}` : `nama: ${pemilik.nama || '-'}. gua panggil lu ${pemilik.panggil || 'bos'}`, 7000);
}
function jalankan(p, kini) {
    const en = bahasa === 'en';
    switch (p.jenis) {
        case 'bahasa':
            if (!p.pilih)
                return bicara(en ? 'type: speak indonesian, or speak english' : 'ketik: bahasa inggris, atau bahasa indonesia', 7000);
            if (p.pilih === 'auto')
                delete simpanan.bahasa;
            else
                simpanan.bahasa = p.pilih;
            bahasa = simpanan.bahasa ?? bahasaPerangkat();
            simpan();
            return bicara(bahasa === 'en' ? 'ok, english now' : 'oke, bahasa indonesia', 4000);
        case 'dekat': return bicara((0, jawaban_1.kalimat)(`dekat-${(0, dekat_1.tingkatDekat)(dekat)}`, pemakai(), { n: String(dekat.hari) }), 9000);
        case 'pengingat': return aturPengingat(p.suruhan, kini);
        case 'cuaca': {
            if (p.ke === 'terang') {
                cuaca = null;
                apiSampai = 0;
            }
            else if (p.ke === 'kembangapi')
                apiSampai = kini + 60_000;
            else
                cuaca = { jenis: p.ke, sampai: kini + LAMA_HUJAN * 60_000 };
            return bicara((0, jawaban_1.kalimat)(p.ke !== 'terang' && !terlihat ? 'cuaca-polos' : `cuaca-${p.ke}`, pemakai(), { n: String(LAMA_HUJAN) }), 7000);
        }
        case 'mood': return bicara(`mood: ${(0, hati_1.hatiHari)(kini)}`, 5000);
        case 'kenalan': return mulaiKenalan();
        case 'tanggal': {
            const hasil = (0, tanggal_1.perintahTanggal)(p.isi, tanggal, bahasa);
            if (hasil.baru) {
                simpanan.tanggal = tanggal = hasil.baru;
                if ((0, tanggal_1.acaraHariIni)(tanggal, kini) !== null)
                    delete simpanan.dirayakan;
                simpan();
            }
            const isi = (hasil.baris ? hasil.baris.slice(0, 8) : [hasil.teks]).join(', ');
            return bicara(isi, Math.max(7000, isi.length * 120));
        }
        case 'latar': {
            if (!p.ke)
                return bicara((0, jawaban_1.kalimat)('latar-pilihan', pemakai()), 12_000);
            simpanan.latar = p.ke;
            simpanan.kabarLatar = true;
            simpan();
            if (p.ke === 'auto')
                tempat = null;
            return bicara((0, jawaban_1.kalimat)(p.ke === 'auto' ? 'latar-auto' : p.ke === 'polos' ? 'latar-polos' : 'latar', pemakai(), p.ke === 'auto' || p.ke === 'polos' ? {} : { x: latar_1.NAMA_LATAR[p.ke][bahasa] }), 5000);
        }
        case 'cerita':
            if (p.nama && !cerita_1.RUTIN.includes(p.nama))
                return bicara(cerita_1.RUTIN.join(', '), 8000);
            jawaban = sesaat = null;
            k = (0, kucing_1.bercerita)(k, p.nama ?? sembarang(cerita_1.RUTIN));
            return;
        case 'gerak': return peragakan((0, jawab_1.peragaan)(`lex ${p.gerak}`) ?? p.gerak);
        case 'lakon': return peragakan(p.lakon);
    }
    jawaban = sesaat = null;
    if (p.jenis === 'energi')
        intipEnergi = kini + 6000;
    else if (p.jenis === 'elus')
        k = (0, kucing_1.elus)(k, s0(), Math.random);
    else if (p.jenis === 'bangun')
        k = (0, kucing_1.bangunkan)(k, s0(), Math.random);
    else if (p.jenis === 'pindah')
        k = (0, kucing_1.disuruh)(k, p.ke, s0(), Math.random, jauhnya());
}
// ---------- pengingat ----------
function simpanPengingat(baru) {
    simpanan.pengingat = pengingat = (0, pengingat_1.rapikanPengingat)(baru);
    simpan();
}
// Kata "bos" di isinya milik orangnya, bukan panggilan untuk dia: ditandai supaya sapaDia tidak menggantinya.
const sebutIsi = (isi) => (isi ? (0, ingatan_1.balik)(isi).replace(/\bbo(?=ss?\b)/gi, m => `${m}\0`) : bahasa === 'en' ? 'the thing you asked for' : 'yang tadi lu minta');
// Soal obat, bahaya, dan sejenisnya: diingatkan apa adanya, tanpa bercanda.
const lurusSoal = (isi, kini) => (0, jawaban_1.lagiSerius)(kini) || (0, bahaya_1.rawan)(isi) || !!(0, serius_1.cariSerius)(isi);
function aturPengingat(a, kini) {
    const en = bahasa === 'en';
    switch (a.aksi) {
        case 'pasang': {
            if ((0, ingatan_1.adaRahasia)(a.isi))
                return bicara((0, jawaban_1.kalimat)('rahasia-data', pemakai()), 9000);
            if (pengingat.length >= pengingat_1.BATAS_PENGINGAT)
                return bicara((0, jawaban_1.kalimat)('ingat-penuh', pemakai(), { n: String(pengingat_1.BATAS_PENGINGAT) }), 9000);
            simpanPengingat([...pengingat, { t: a.t, isi: a.isi }]);
            return bicara((0, jawaban_1.kalimat)(lurusSoal(a.isi, kini) ? 'ingat-simpan-lurus' : 'ingat-simpan', pemakai(), { w: (0, pengingat_1.sebutWaktu)(a.t, kini, en), x: sebutIsi(a.isi) }));
        }
        case 'gagal': return bicara((0, jawaban_1.kalimat)(`ingat-${a.sebab}`, pemakai()), 10_000);
        case 'bel':
            simpanan.bel = a.nyala;
            simpan();
            return bicara((0, jawaban_1.kalimat)(a.nyala ? 'bel-nyala' : 'bel-mati', pemakai()), 6000);
        case 'lihat': return daftarPengingat('ingat-daftar', kini);
        case 'batal': {
            const buang = (0, pengingat_1.pilihBatal)(pengingat, a.apa);
            if (!buang.length)
                return daftarPengingat('ingat-mana', kini);
            simpanPengingat(pengingat.filter(p => !buang.includes(p)));
            return bicara(buang.length > 1 ? (0, jawaban_1.kalimat)('ingat-batal-semua', pemakai()) : (0, jawaban_1.kalimat)('ingat-batal', pemakai(), { x: sebutIsi(buang[0].isi) }), 7000);
        }
    }
}
function daftarPengingat(judul, kini) {
    if (!pengingat.length)
        return bicara((0, jawaban_1.kalimat)('ingat-kosong', pemakai()), 9000);
    bicara((0, jawaban_1.kalimat)(judul, pemakai(), { n: String(pengingat.length) }), undefined, ...pengingat.map((p, i) => `${i + 1}. ${sebutIsi(p.isi)}: ${(0, pengingat_1.sebutWaktu)(p.t, kini, bahasa === 'en')}`));
}
// Yang jatuh tempo menunggu balon yang sedang dibaca selesai, lalu dia berjalan mendekat dan bilang.
// Selama kalimat bahaya masih dijaga, semuanya ditahan dulu; sesudahnya disampaikan apa adanya.
function cekPengingat(kini) {
    if ((0, jawaban_1.sedangKrisis)(kini)) {
        tagihan = null;
        return;
    }
    const tempo = (0, pengingat_1.jatuhTempo)(pengingat, kini);
    if (!tempo.length)
        menujuPengingat = false;
    const tagih = !tempo.length && tagihan && kini >= tagihan.berikut ? tagihan : null;
    if ((!tempo.length && !tagih) || jawaban || (0, kucing_1.babak)(ngoding, kini) >= 0 || (k.tampil && k.aksi !== 'jalan'))
        return;
    if (tagih) {
        if ((0, jawaban_1.lagiSerius)(kini)) {
            tagihan = null;
            return;
        }
        tagihan = tagih.sisa > 1 ? { ...tagih, sisa: tagih.sisa - 1, berikut: kini + 60_000 } : null;
        return bicara((0, jawaban_1.kalimat)('ingat-tagih', pemakai(), { x: sebutIsi(tagih.isi) }), 12_000);
    }
    if (!menujuPengingat) {
        menujuPengingat = true;
        sesaat = null;
        if (daftar !== null) {
            daftar = null;
            bersihkan();
        }
        k = (0, kucing_1.mendekat)((0, kucing_1.dimunculkan)(k), jauhnya());
        return;
    }
    if (k.aksi === 'jalan')
        return;
    menujuPengingat = false;
    const kata = tempo.map(p => {
        const telat = kini - p.t > pengingat_1.TELAT;
        return (0, jawaban_1.kalimat)(`ingat-${telat ? 'telat' : 'pas'}${lurusSoal(p.isi, kini) ? '-lurus' : ''}`, pemakai(), { x: sebutIsi(p.isi), w: (0, pengingat_1.sebutWaktu)(p.t, kini, bahasa === 'en') });
    });
    simpanPengingat(pengingat.filter(p => !tempo.includes(p)));
    const akhir = tempo.at(-1);
    if (kini - akhir.t <= pengingat_1.TELAT && !lurusSoal(akhir.isi, kini))
        tagihan = { isi: akhir.isi, sisa: 2, berikut: kini + 60_000 };
    if (simpanan.bel !== false && !(0, jawaban_1.lagiSerius)(kini))
        process.stdout.write('\x07');
    bicara(kata[0], 12_000, ...kata.slice(1));
}
// ---------- cuaca dan perayaan ----------
const LAMA_HUJAN = 10; // menit
const nanti = (a, b) => Date.now() + (a + Math.random() * (b - a)) * 60_000;
let cuaca = null;
let hujanBerikut = nanti(20, 60); // sesekali hujan sendiri; bukan cuaca sungguhan
let apiSampai = 0;
let terlihat = false; // langitnya kelihatan dari tempatnya sekarang
function hiasanKini(kini, malam) {
    if (cuaca && kini >= cuaca.sampai)
        cuaca = null;
    if ((0, jawaban_1.lagiSerius)(kini))
        return { cuaca: cuaca ? 'hujan' : undefined }; // tanpa petir dan tanpa pesta
    const tahun = (0, tanggal_1.tahunBaru)(kini) ?? undefined;
    const d = new Date(kini);
    const pergantian = d.getHours() === 0 ? d.getDate() === 1 && d.getMinutes() < 30 : d.getHours() === 23 && d.getDate() === 31 && d.getMinutes() >= 55;
    return { cuaca: cuaca?.jenis, tahun, ultah: (0, tanggal_1.soalUltah)((0, tanggal_1.acaraHariIni)(tanggal, kini)), api: kini < apiSampai || (tahun && pergantian) ? 2 : tahun && malam ? 1 : 0 };
}
// ---------- latar ----------
if (simpanan.latar && !latar_1.LATAR_SAH.includes(simpanan.latar))
    delete simpanan.latar;
let tempat = null; // yang sedang tampil waktu otomatis
let sejak = 0;
const JEDA_PINDAH = 10 * 60_000; // otomatisnya tidak bolak-balik
function latarKini(kini, tidur) {
    const mau = simpanan.latar ?? 'auto';
    if (mau === 'polos')
        return null;
    if (mau !== 'auto')
        return mau;
    const baru = (0, latar_1.latarOtomatis)(new Date(kini), tidur, !!(0, tanggal_1.tahunBaru)(kini) && !(0, jawaban_1.lagiSerius)(kini));
    if (!tempat || (baru !== tempat && kini - sejak >= JEDA_PINDAH && !jawaban)) {
        tempat = baru;
        sejak = kini;
    }
    return tempat;
}
function tik() {
    const kini = Date.now();
    t++;
    if (tirai) {
        if ((0, tirai_1.letak)(tirai, kini).selesai)
            sampai(tirai);
        return gambar();
    }
    if (jawaban && kini >= jawaban.sampai) {
        jawaban = null;
        if (antre.length)
            lanjutBalon();
    }
    if (sesaat && kini >= sesaat.sampai)
        sesaat = null;
    if (kenalan && kini >= kenalan.sampai)
        kenalan = null;
    else if (kenalan?.tahap === 'halo' && kini >= kenalan.tanya && !jawaban) {
        kenalan.tahap = 'nama';
        bicara(sembarang(ucapan_1.KENAL.nama), 20_000);
    }
    cekPengingat(kini);
    // Yang muncul sendiri (omelan, versi baru, hari istimewa) menunggu dia benar-benar menganggur.
    if (!jawaban && !sesaat && (0, kucing_1.menganggur)(k) && !(0, jawaban_1.lagiSerius)(kini) && !menujuPengingat) {
        ngoding = (0, kucing_1.cek)(ngoding, kini);
        if ((0, kucing_1.babak)(ngoding, kini) < 0) {
            if (versiBaru) {
                bicara(bahasa === 'en' ? `"version ${versiBaru} is out, git pull"` : `"ada versi ${versiBaru}, git pull ya"`, 15_000);
                versiBaru = null;
            }
            else if ((0, tanggal_1.acaraHariIni)(tanggal, kini) !== null && simpanan.dirayakan !== hariIni()) {
                simpanan.dirayakan = hariIni();
                simpan();
                k = (0, kucing_1.bercerita)(k, 'pesta', sembarang(ucapan_1.ACARA.rayakan));
            }
            else if ((0, tanggal_1.tahunBaru)(kini) === new Date(kini).getFullYear() && simpanan.tahunBaru !== (0, tanggal_1.tahunBaru)(kini)) {
                simpanan.tahunBaru = (0, tanggal_1.tahunBaru)(kini);
                simpan();
                k = (0, kucing_1.bercerita)(k, 'pesta', sembarang(ucapan_1.ACARA.tahunBaru));
            }
            else if (naik) {
                bicara((0, jawaban_1.kalimat)(`dekat-naik-${naik}`, pemakai()), 9000);
                naik = 0;
            }
            else if (kini >= hujanBerikut) {
                hujanBerikut = nanti(60, 150);
                if (terlihat && !cuaca && !(0, tanggal_1.tahunBaru)(kini)) {
                    cuaca = { jenis: Math.random() < 0.3 ? 'petir' : 'hujan', sampai: nanti(5, 10) };
                    bicara((0, jawaban_1.kalimat)('cuaca-mulai', pemakai()), 6000);
                }
            }
            else if (!simpanan.kabarLatar && simpanan.pemilik && !kenalan && kini - dibuka > 30_000) {
                bicara(kabarLatar()[0]);
            }
            else if (simpanan.ditanya !== hariIni() && kini - dibuka > 60_000 && !kenalan) {
                // Sehari paling banyak sekali, dan tidak tiap hari: menanyakan kabar cerita yang kemarin.
                simpanan.ditanya = hariIni();
                const lama = Math.random() < 0.5 ? (0, jawaban_1.tagih)(pemakai()) : null;
                if (lama) {
                    simpanIngatan(lama.ingatan);
                    bicara(lama.kata, 15_000);
                }
                else
                    simpan();
            }
        }
    }
    if ((0, kucing_1.babak)(ngoding, kini) < 0 && !jawaban && !sesaat)
        k = (0, kucing_1.maju)(k, s0(), Math.random, jauhnya());
    gambar();
}
const ruangBadan = (tinggi) => Math.max(1, tinggi - (tinggi >= ukuran_1.BENTUK.kepala.baris + 2 ? 2 : 1));
function gambar() {
    const kini = Date.now();
    const { kolom, baris: tinggi } = ukuran();
    if (ukuranLalu !== `${kolom}x${tinggi}`) {
        ukuranLalu = `${kolom}x${tinggi}`;
        bersihkan();
    } // jaga-jaga kalau kabar perubahan ukurannya terlewat
    const jauh = Math.max(0, kolom - LEBAR);
    if (daftar !== null) {
        const hal = (0, daftar_1.halamanDaftar)(bahasa, daftar, kolom, tinggi - 1).baris;
        const semua = [...hal, `> ${kolom > 4 ? ketikan.slice(-(kolom - 4)) : ''}\x1b[7m \x1b[0m`].slice(-tinggi);
        const kosong = Array(Math.max(0, tinggi - semua.length)).fill('');
        return tulis([...kosong, ...semua], kolom);
    }
    const layar = tirai && (0, tirai_1.paskan)(tirai, LEBAR, kolom); // sedang masuk atau keluar
    const jalan = layar ? (0, tirai_1.letak)(layar, kini) : null;
    const posisi = jalan?.x ?? Math.min(k.x, jauh);
    const i = layar ? -1 : (0, kucing_1.babak)(ngoding, kini);
    const galak = i < 0 ? null : { babak: i, kata: (0, kucing_1.ucapanBabak)(i, ngoding, kini) };
    const gaya = k.aksi;
    const tidur = !layar && gaya === 'tidur' && !k.kesal;
    const energi = (0, kucing_1.energiBar)(k.energi, tidur, t);
    // Huruf bawaan jendela cmd tidak punya kotak kecil dan petir; blok ini selalu ada.
    const bar = WINDOWS ? { ...energi, isi: '█'.repeat(energi.isi.length), kosong: '░'.repeat(energi.kosong.length) } : energi;
    const mentah = layar ? (jalan.pamit ? layar.kata : '') : jawaban ? jawaban.kata : galak ? galak.kata : k.tampil === 0 || sesaat ? '' : tidur ? 'z z Z' : k.kata;
    const dengkur = tidur && mentah === 'z z Z';
    const ucap = jadiUcapan(mentah);
    // Kotak ketik selalu ada; petunjuknya hilang duluan kalau layarnya pendek.
    const bantuan = tinggi >= ukuran_1.BENTUK.kepala.baris + 2; // sama dengan ruangBadan
    const tata = (0, ukuran_1.tataLetak)({ x: posisi, kolom, baris: ruangBadan(tinggi), teks: ucap, penting: !!jawaban, bar: !layar && (tidur || kini < intipEnergi) });
    const { isi, taruh, bentuk } = tata;
    const raut = tidur ? 'tidur' : !layar && (galak || k.kesal) ? 'marah' : isi.length ? 'ngomong' : 'biasa';
    const badan = [];
    const miring = (b) => `\x1b[3;38;5;146m${b}\x1b[0m`;
    if (bentuk === 'muka') {
        const { gambar: muka, kiri } = (0, tirai_1.potong)([(0, ukuran_1.gambarMuka)(raut, t)], tata.x, kolom);
        peran = null;
        badan.push(`${' '.repeat(kiri)}${sgr(gambar_1.WARNA.g, false)}${muka[0]}\x1b[0m${isi[0] ? ' '.repeat(balon_1.JARAK_BALON) + miring(isi[0]) : ''}`, ...isi.slice(1).map(b => ' '.repeat(taruh.balon) + miring(b)));
    }
    else {
        let bingkai;
        if (bentuk === 'kepala') {
            peran = null;
            bingkai = (0, ukuran_1.gambarKepala)(raut, t);
        }
        else if (galak || (!layar && gaya === 'gelinding' && !sesaat)) {
            peran = null;
            const drama = galak && kucing_1.BABAK[galak.babak].gambar;
            const [frames, tempo] = drama === 'tatap' ? [gambar_1.TATAPAN, 1] : drama === 'lirik' ? [gambar_1.LIRIK, 2] : [gambar_1.TERIAK, 1];
            bingkai = galak ? frames[Math.floor(t / tempo) % frames.length] : (0, gerak_1.bingkaiGelinding)(t, posisi, jauh, k.arah, k.jedot && (k.arah === 1 ? posisi < jauh : posisi > 0) ? Math.min(12, k.jedot) : k.jedot, panggung_1.DASAR);
        }
        else {
            const lakon = layar && !jalan.pamit
                ? (0, tirai_1.langkah)(layar)
                : (0, panggung_1.pilihLakon)({ gaya: layar ? 'duduk' : gaya, mood: 'santai', kata: mentah, kesal: !layar && !!k.kesal, selimut: !!k.selimut, bengong: !!k.bengong, menjawab: !!jawaban, kilat: layar ? undefined : sesaat?.gerak, pose: layar ? undefined : k.pose });
            ({ peran, gambar: bingkai } = (0, panggung_1.pentas)(peran, (0, panggung_1.sesuaiTempat)(lakon, posisi, jauh), layar ? (0, tirai_1.keKiri)(layar) : k.arah === -1, t));
        }
        const lokasi = bentuk === 'penuh' && kolom >= TEMPAT_MIN ? latarKini(kini, tidur) : null;
        if (!lokasi)
            terlihat = false;
        if (lokasi) {
            const tb = tinggi - (bantuan ? 2 : 1);
            const malam = (0, latar_1.malamkah)(new Date(kini).getHours());
            const latar = (0, latar_1.gambarLatar)(lokasi, malam, kolom, tb * 2, t, hiasanKini(kini, malam));
            terlihat = (0, latar_1.adaLangit)();
            const puncak = tb - bingkai.length / 2; // baris pertama badannya
            const petak = selLatar(latar).slice();
            // Yang dihitung ulang tiap kali hanya baris di belakang dia.
            const g = (0, latar_1.taruhDia)(latar, bingkai, tata.x, tb * 2 - bingkai.length, gambar_1.WARNA, malam);
            for (let y = Math.max(0, puncak - 1); y < tb; y++)
                petak[y] = petak[y].map((s, x) => {
                    const [i, j] = [y * 2 * kolom + x, (y * 2 + 1) * kolom + x];
                    return g.px[i] === latar.px[i] && g.px[j] === latar.px[j] ? s : selDari(g.px[i], g.px[j]);
                });
            if (isi.length) {
                const lebar = dengkur ? 5 : Math.max(...isi.map(b => b.length));
                // Di sampingnya, atau di atas kepalanya kalau layarnya sempit.
                const awal = taruh.samping === 'bawah' ? puncak - isi.length - (tata.bar ? 1 : 0) : puncak + Math.max(0, (bingkai.length / 2 - isi.length) >> 1);
                isi.forEach((b, i) => {
                    const y = Math.max(0, awal) + i;
                    if (petak[y])
                        petak[y] = petak[y].slice();
                    tempelTeks(petak[y], taruh.balon, '│ ', '\x1b[38;5;111m');
                    tempelTeks(petak[y], taruh.balon + balon_1.GARIS, (dengkur ? (0, balon_1.dengkuran)(t, taruh.samping === 'kiri') : b).padEnd(lebar), '\x1b[3;38;5;189m');
                });
            }
            if (tata.bar) {
                const [y, x] = [Math.max(0, puncak - 1), tata.x + 4];
                const baris = (petak[y] = petak[y].slice());
                tempelTeks(baris, x, ` ${bar.isi}`, sgr(bar.warna, false));
                tempelTeks(baris, x + 1 + bar.isi.length, bar.kosong, sgr('#565f89', false));
                tempelTeks(baris, x + 1 + bar.isi.length + bar.kosong.length, ` ${bar.persen} `, sgr(bar.warna, false));
            }
            badan.push(...petak);
        }
        else {
            const terlihat = (0, tirai_1.potong)(bingkai, tata.x, kolom);
            const sprite = cetak(terlihat.gambar);
            const samping = isi.length ? taruh.samping : null;
            const atas = Math.max(0, (sprite.length - isi.length) >> 1); // balon di tengah tinggi badannya
            const balon = isi.map(b => `\x1b[38;5;111m│ ${miring(dengkur ? (0, balon_1.dengkuran)(t, samping === 'kiri') : b)}`);
            if (tata.bar)
                badan.push(`${' '.repeat(tata.x + 4)}${sgr(bar.warna, false)}${WINDOWS ? '' : '⚡'}${bar.isi}${sgr('#565f89', false)}${bar.kosong}${sgr(bar.warna, false)} ${bar.persen}\x1b[0m`);
            sprite.forEach((b, y) => {
                const teks = isi[y - atas];
                if (samping === 'kiri' && teks !== undefined)
                    badan.push(' '.repeat(taruh.balon) + balon[y - atas] + ' '.repeat(Math.max(0, terlihat.kiri - taruh.balon - balon_1.GARIS - (dengkur ? 5 : teks.length))) + b);
                else
                    badan.push(' '.repeat(terlihat.kiri) + b + (samping === 'kanan' && teks !== undefined ? ' '.repeat(balon_1.JARAK_BALON) + balon[y - atas] : ''));
            });
            if (samping === 'bawah')
                badan.push(...balon.map(b => ' '.repeat(taruh.balon) + b));
        }
    }
    const petunjuk = bahasa === 'en' ? 'type list to see what he can do' : 'ketik list untuk tau dia bisa ngapain aja';
    const bawah = [`> ${kolom > 4 ? ketikan.slice(-(kolom - 4)) : ''}\x1b[7m \x1b[0m`, ...(bantuan ? [`\x1b[2m${petunjuk.slice(0, kolom - 1)}\x1b[0m`] : [])];
    const semua = [...badan, ...bawah].slice(-tinggi);
    const kosong = Array(tinggi - semua.length).fill('');
    tulis([...kosong, ...semua], kolom);
}
let layarLalu = [];
let ukuranLalu = '';
let kotor = true; // layar dihapus bersamaan dengan gambar berikutnya, jadi tidak pernah tampak kosong
function bersihkan() {
    layarLalu = [];
    kotor = true;
}
// Sel latar disimpan: yang warnanya tidak berubah dipakai lagi, jadi gerakan kecil tidak menghitung ulang seluruh layar.
let petakLalu = null;
const selDari = (a, b) => (a === b ? { gaya: warnaSel(a, true), huruf: ' ' } : { gaya: warnaSel(a, false) + warnaSel(b, true), huruf: '▀' });
function selLatar(k) {
    if (petakLalu?.k === k)
        return petakLalu.petak;
    const lama = petakLalu && petakLalu.k.lebar === k.lebar && petakLalu.k.tinggi === k.tinggi ? petakLalu : null;
    const petak = Array.from({ length: k.tinggi / 2 }, (_, y) => {
        const [i, j] = [y * 2 * k.lebar, (y * 2 + 1) * k.lebar];
        let baris = lama?.petak[y];
        let milik = false;
        if (!baris) {
            baris = new Array(k.lebar);
            milik = true;
        }
        for (let x = 0; x < k.lebar; x++) {
            if (lama && lama.k.px[i + x] === k.px[i + x] && lama.k.px[j + x] === k.px[j + x])
                continue;
            if (!milik) {
                baris = baris.slice();
                milik = true;
            }
            baris[x] = selDari(k.px[i + x], k.px[j + x]);
        }
        return baris;
    });
    petakLalu = { k, petak };
    return petak;
}
function tulis(semua, kolom) {
    let isi = '';
    semua.forEach((b, y) => {
        const lalu = layarLalu[y];
        if (b === lalu)
            return;
        if (typeof b === 'string') {
            // Tiap baris ditaruh di tempatnya, jadi baris yang pas selebar layar tidak melipat. Ekornya dihapus lewat `K` hanya kalau belum penuh.
            if (b !== lalu)
                isi += `\x1b[${y + 1};1H${b}${lebarnya(b) < kolom ? '\x1b[K' : ''}`;
            return;
        }
        const sama = (x) => Array.isArray(lalu) && (lalu[x] === b[x] || lalu[x]?.gaya === b[x].gaya && lalu[x]?.huruf === b[x].huruf);
        let gaya = '';
        let di = -1;
        for (let x = 0; x < b.length; x++) {
            if (sama(x))
                continue;
            if (di !== x)
                isi += `\x1b[${y + 1};${x + 1}H`;
            if (b[x].gaya !== gaya)
                isi += `\x1b[0m${(gaya = b[x].gaya)}`;
            isi += b[x].huruf;
            di = x + 1;
        }
        if (gaya)
            isi += '\x1b[0m';
    });
    layarLalu = semua;
    if (kotor) {
        isi = `\x1b[0m\x1b[2J${isi}`;
        kotor = false;
    }
    // ?2026: terminal yang mengenalnya menampilkan semuanya sekaligus; yang lain mengabaikannya.
    if (isi)
        process.stdout.write(`\x1b[?2026h${isi}\x1b[?2026l`);
}
const kode = new Map();
function warnaSel(c, latar) {
    const kunci = latar ? c : -c - 1;
    let s = kode.get(kunci);
    if (s === undefined)
        kode.set(kunci, (s = TRUE ? `\x1b[${latar ? 48 : 38};2;${c >> 16};${(c >> 8) & 255};${c & 255}m` : `\x1b[${latar ? 48 : 38};5;${(0, warna_1.ke256)(c)}m`));
    return s;
}
const PAPAN = warnaSel(0x1b1f2e, true); // alas balon di atas latar, supaya tulisannya selalu terbaca
function tempelTeks(b, x, teks, gaya) {
    if (b)
        [...teks].forEach((huruf, i) => { if (x + i >= 0 && x + i < b.length)
            b[x + i] = { gaya: PAPAN + gaya, huruf }; });
}
const TEMPAT_MIN = 56; // lebih sempit dari ini latarnya tidak terbaca lagi
const lebarnya = (b) => b.replace(/\x1b\[[\d;?]*[a-zA-Z]/g, '').length;
// Pamit dulu, berjalan keluar lewat tepi terdekat. Diminta lagi: langsung tutup.
function pamit() {
    if (tirai?.arah === 'keluar')
        return tutup();
    const kini = Date.now();
    const { kolom } = ukuran();
    nomorTanya++;
    kenalan = jawaban = sesaat = null;
    menunggu = null;
    antre = [];
    const x = tirai ? (0, tirai_1.letak)((0, tirai_1.paskan)(tirai, LEBAR, kolom), kini).x : null;
    tirai = (0, tirai_1.keluar)(x ?? Math.min(k.x, jauhnya()), LEBAR, kolom, kini, x === null ? sembarang(ucapan_1.PAMIT) : undefined);
}
function tutup() {
    simpan();
    process.stdout.write('\x1b[?7h\x1b[?25h\x1b[?1049l');
    if (process.stdin.isTTY)
        process.stdin.setRawMode(false);
    process.exit(0);
}
if (!process.stdout.isTTY || !process.stdin.isTTY) {
    console.log('Jalankan di terminal: node alex.js');
    process.exit(1);
}
process.stdout.write('\x1b[?1049h\x1b[?25l\x1b[?7l\x1b[2J');
process.stdout.on('resize', () => gambar());
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();
process.stdin.on('data', (d) => {
    if (d === '\x03' || d === '\x04')
        return tutup();
    if (d.startsWith('\x1b'))
        return;
    for (const c of d.replace(/\r\n/g, '\r')) { // tempelan dari Windows: satu Enter, bukan dua
        if (c === '\r' || c === '\n') {
            const teks = ketikan;
            ketikan = '';
            kirim(teks);
        }
        else if (c === '\x7f' || c === '\b')
            ketikan = [...ketikan].slice(0, -1).join('');
        else if (c >= ' ' && ketikan.length < 300)
            ketikan += c;
    }
});
process.on('SIGTERM', tutup);
// Cek versi baru sekali waktu dibuka. Tanpa internet: diam saja.
setTimeout(async () => {
    try {
        const r = await globalThis.fetch(versi_1.ALAMAT_VERSI, { signal: AbortSignal.timeout(5000) });
        const baru = r.ok ? (0, versi_1.versiDari)(await r.text()) : null;
        if (baru && (0, versi_1.lebihBaru)(baru, versi_1.VERSI))
            versiBaru = baru;
    }
    catch { }
}, 2000);
setInterval(tik, 100);
