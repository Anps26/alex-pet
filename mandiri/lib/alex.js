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
// `pemilik` cuma nama dan panggilan; `disapa` dan `dirayakan` cuma tanggal.
let simpanan = {};
try {
    simpanan = JSON.parse(fs.readFileSync(BERKAS, 'utf8')) ?? {};
}
catch { }
const simpan = () => { try {
    fs.writeFileSync(BERKAS, JSON.stringify(simpanan));
}
catch { } };
function bahasaPerangkat() {
    let apple;
    try {
        apple = execFileSync('defaults', ['read', '-g', 'AppleLocale'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString();
    }
    catch { }
    const env = [process.env.LC_ALL, process.env.LC_MESSAGES, process.env.LANG].filter((x) => x && !/^(C|POSIX)([._]|$)/.test(x));
    return (0, bahasa_1.pilihBahasa)([apple, ...env, Intl.DateTimeFormat().resolvedOptions().locale]);
}
let bahasa = simpanan.bahasa ?? bahasaPerangkat();
// Terminal tanpa truecolor (mis. Terminal bawaan macOS lama) pakai 256 warna.
const TRUE = /truecolor|24bit/i.test(process.env.COLORTERM ?? '');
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
const s0 = () => ({ ...(0, kucing_1.suasanaKini)(Date.now(), kebiasaan, dibuka), buddy: false, acara: (0, tanggal_1.acaraHariIni)(tanggal, Date.now()) !== null });
let k = (0, kucing_1.dimunculkan)({ ...kucing_1.LAHIR, kata: '' });
let ngoding = kucing_1.BELUM_NGODING;
let sesaat = null;
let peran = null; // lakon yang sedang main, termasuk peralihannya
let jawaban = null;
let nomorTanya = 0; // jawaban yang datang belakangan dari pertanyaan lama dibuang
let ketikan = '';
let intipEnergi = 0;
let t = 0;
const ukuran = () => ({ kolom: Math.max(1, process.stdout.columns || 80), baris: Math.max(1, process.stdout.rows || 24) });
const jauhnya = () => Math.max(0, ukuran().kolom - LEBAR);
const sembarang = (a) => a[Math.floor(Math.random() * a.length)];
const lamaTampil = (kata) => Math.max(5000, kata.length * 120);
// Jadwalnya berhenti selama balonnya tampil. Gerakan yang dibawa kalimatnya main satu putaran penuh.
function bicara(kata, lama = lamaTampil(kata)) {
    const nama = (0, aksi_1.lakonUntuk)(kata);
    if (nama)
        lama = Math.max(lama, (durasi_1.PERALIHAN + (0, durasi_1.satuPutaran)(nama)) * 100);
    k = (0, kucing_1.teruskan)(k, nama, lama / 100);
    jawaban = { kata, sampai: Date.now() + lama };
}
function peragakan(g) {
    k = (0, kucing_1.bubar)(k);
    jawaban = null;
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
    simpanPemilik({}); // ditanya sekali saja; yang tidak dijawab tetap "bos"
    const kini = Date.now();
    kenalan = { tahap: 'halo', tanya: kini + 4000, sampai: kini + kenal_1.LAMA_TUNGGU };
    bicara(sembarang(ucapan_1.KENAL.halo), 4000);
}
function terimaKenalan(teks) {
    if (!kenalan || kenalan.tahap === 'halo')
        return false;
    const b = (0, kenal_1.bacaBalasan)(teks, kenalan.tahap, false);
    if (!b)
        return false;
    nomorTanya++;
    if (b.lewat || b.panggil !== undefined) {
        kenalan = null;
        if (b.lewat)
            return bicara(sembarang(ucapan_1.KENAL.lewat), 6000), true;
        simpanPemilik({ panggil: b.panggil === '=nama' ? pemilik.nama : b.panggil });
        return bicara(sembarang(ucapan_1.KENAL.beres), 7000), true;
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
    if (menunggu !== null) {
        const teks = menunggu;
        menunggu = null;
        if (!simpanan.pemilik)
            simpanPemilik({});
        return kirim(teks);
    }
    if (!simpanan.pemilik)
        return mulaiKenalan();
    const datang = (0, kebiasaan_1.kedatangan)(kebiasaan, dibuka);
    const pertama = simpanan.disapa !== hariIni();
    simpanan.disapa = hariIni();
    simpan();
    k = (0, kucing_1.menyambut)(k, datang || pertama ? (0, kucing_1.salam)(k, s0(), datang, Math.random) : sembarang(ucapan_1.MASUK));
}
let daftar = null; // halaman `/list` yang sedang dibuka
function kirim(teks) {
    const kini = Date.now();
    const polos = teks.trim();
    const kecil = polos.toLowerCase();
    const lembar = daftar;
    daftar = null;
    if (daftar_1.MINTA_DAFTAR.test(kecil))
        daftar = 0;
    else if (lembar !== null && !polos) {
        const { kolom, baris } = ukuran();
        daftar = lembar + 1 < (0, daftar_1.halamanDaftar)(bahasa, 0, kolom, baris - 1).jumlah ? lembar + 1 : null;
    }
    if (lembar !== null || daftar !== null)
        process.stdout.write('\x1b[2J');
    if (daftar !== null)
        return gambar();
    if (!polos)
        return;
    if (/^\/?(quit|exit|keluar|bye|dadah)$/.test(kecil))
        return pamit();
    if (tirai) {
        menunggu = teks;
        return;
    }
    ngoding = (0, kucing_1.catat)(ngoding, kini);
    kebiasaan = (0, kebiasaan_1.pelajari)(kebiasaan, kini);
    simpanan.kebiasaan = kebiasaan;
    simpan();
    const en = bahasa === 'en';
    if (terimaKenalan(polos))
        return;
    const bhs = /^\/?lang(?: (id|en|auto))?$/.exec(kecil);
    if (bhs) {
        if (bhs[1] === 'auto')
            delete simpanan.bahasa;
        else if (bhs[1])
            simpanan.bahasa = bhs[1];
        bahasa = simpanan.bahasa ?? bahasaPerangkat();
        simpan();
        return bicara(bahasa === 'en' ? 'ok, english now' : 'oke, bahasa indonesia', 4000);
    }
    if (/^\/?mood$/.test(kecil))
        return bicara(`mood: ${(0, hati_1.hatiHari)(kini)}`, 5000);
    nomorTanya++;
    if (/^\/(kenalan|meet)$/.test(kecil))
        return mulaiKenalan();
    const nama = /^\/(nama|name|panggil|call)(?: +(.+))?$/i.exec(polos);
    if (nama) {
        if (nama[2]) {
            kenalan = null;
            simpanPemilik(/^nam/i.test(nama[1]) ? { nama: nama[2] } : { panggil: nama[2] });
        }
        return bicara(en ? `name: ${pemilik.nama || '-'}. i call you ${pemilik.panggil || 'boss'}` : `nama: ${pemilik.nama || '-'}. gua panggil lu ${pemilik.panggil || 'bos'}`, 7000);
    }
    const tgl = /^\/(?:tanggal|date)(?: +(.+))?$/i.exec(polos);
    if (tgl) {
        const hasil = (0, tanggal_1.perintahTanggal)(tgl[1] ?? '', tanggal, bahasa);
        if (hasil.baru) {
            simpanan.tanggal = tanggal = hasil.baru;
            if ((0, tanggal_1.acaraHariIni)(tanggal, kini) !== null)
                delete simpanan.dirayakan;
            simpan();
        }
        const isi = (hasil.baris ?? [hasil.teks]).slice(0, 8).join(', ');
        return bicara(isi, Math.max(7000, isi.length * 120));
    }
    const cerita = /^\/(?:cerita|story)(?: +(\w+))?$/.exec(kecil);
    if (cerita) {
        if (cerita[1] && !cerita_1.RUTIN.includes(cerita[1]))
            return bicara(cerita_1.RUTIN.join(', '), 8000);
        jawaban = sesaat = null;
        k = (0, kucing_1.bercerita)(k, cerita[1] ?? sembarang(cerita_1.RUTIN));
        return;
    }
    jawaban = null;
    sesaat = null; // gerakan sebelumnya berhenti supaya tidak menutupi *aksi* di balonnya
    if (/^\/?(energi|energy)$/.test(kecil)) {
        intipEnergi = kini + 6000;
        return;
    }
    if (/^\/?(elus|pet)$/.test(kecil)) {
        k = (0, kucing_1.elus)(k, s0(), Math.random);
        return;
    }
    if (/^\/?(bangun|wake)( up)?$/.test(kecil)) {
        k = (0, kucing_1.bangunkan)(k, s0(), Math.random);
        return;
    }
    // Di sini semua ketikan memang buat dia, jadi namanya tidak wajib.
    const bernama = /\b(lex|alex|alexander)\b/i.test(polos) ? polos : `lex ${polos}`;
    const ke = (0, jawab_1.suruhan)(bernama) ?? (/\b(lex|alex)\b/i.test(polos) ? null : (0, jawab_1.suruhan)(polos));
    if (ke) {
        k = (0, kucing_1.disuruh)(k, ke, s0(), Math.random, jauhnya());
        return;
    }
    // `gerak kucek mata` atau `gesture tilt head`: aksi bebas seperti di balon.
    const bebas = /^\/?(?:gerak|gesture) +(.+)$/.exec(kecil)?.[1];
    const g = bebas ? ((0, bahasa_1.kenali)(bahasa_1.GERAK_EN, bebas) ?? (0, aksi_1.cocokkan)(bebas)) : ((0, jawab_1.peragaan)(bernama) ?? (0, bahasa_1.kenali)(bahasa_1.GERAK_EN, kecil));
    if (g)
        return peragakan(g);
    k = (0, kucing_1.dipanggil)(k);
    const tanya = polos.replace(/^(?:(?:oi|woi|hei|hey|halo)[\s,]+)?(?:alexander|alex|lex)\b[\s,:!?.]*/i, '');
    if (!tanya) {
        peragakan('loncat');
        jawaban = { kata: sembarang(ucapan_1.NYAUT), sampai: kini + 5000 };
        return;
    }
    const d = new Date(kini);
    const jam = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const hasil = (0, jawaban_1.jawabDaftar)(tanya, bahasa, Math.random, jam);
    const tampilkan = () => bicara(hasil, Math.max(7000, hasil.length * 120));
    if (!(0, jawab_1.berbobot)(tanya))
        return tampilkan();
    // Selagi mikir, gerakannya ikut *aksi* di balonnya.
    bicara(sembarang(ucapan_1.MIKIR), 20_000);
    const nomor = nomorTanya;
    setTimeout(() => { if (nomor === nomorTanya && !tirai)
        tampilkan(); }, 1500);
}
function tik() {
    const kini = Date.now();
    t++;
    if (tirai) {
        if ((0, tirai_1.letak)(tirai, kini).selesai)
            sampai(tirai);
        return gambar();
    }
    if (jawaban && kini >= jawaban.sampai)
        jawaban = null;
    if (sesaat && kini >= sesaat.sampai)
        sesaat = null;
    if (kenalan && kini >= kenalan.sampai)
        kenalan = null;
    else if (kenalan?.tahap === 'halo' && kini >= kenalan.tanya) {
        kenalan.tahap = 'nama';
        bicara(sembarang(ucapan_1.KENAL.nama), 20_000);
    }
    // Yang muncul sendiri (omelan, versi baru, hari istimewa) menunggu dia benar-benar menganggur.
    if (!jawaban && !sesaat && (0, kucing_1.menganggur)(k)) {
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
        }
    }
    if ((0, kucing_1.babak)(ngoding, kini) < 0 && !jawaban && !sesaat)
        k = (0, kucing_1.maju)(k, s0(), Math.random, jauhnya());
    gambar();
}
function gambar() {
    const kini = Date.now();
    const { kolom, baris: tinggi } = ukuran();
    const jauh = Math.max(0, kolom - LEBAR);
    if (daftar !== null) {
        const hal = (0, daftar_1.halamanDaftar)(bahasa, daftar, kolom, tinggi - 1).baris;
        const semua = [...hal, `> ${kolom > 4 ? ketikan.slice(-(kolom - 4)) : ''}\x1b[7m \x1b[0m`].slice(-tinggi);
        const kosong = Array(Math.max(0, tinggi - semua.length)).fill('');
        process.stdout.write([...kosong, ...semua].map((b, y) => `\x1b[${y + 1};1H${b}\x1b[K`).join(''));
        return;
    }
    const layar = tirai && (0, tirai_1.paskan)(tirai, LEBAR, kolom); // sedang masuk atau keluar
    const jalan = layar ? (0, tirai_1.letak)(layar, kini) : null;
    const posisi = jalan?.x ?? Math.min(k.x, jauh);
    const i = layar ? -1 : (0, kucing_1.babak)(ngoding, kini);
    const galak = i < 0 ? null : { babak: i, kata: (0, kucing_1.ucapanBabak)(i, ngoding, kini) };
    const gaya = k.aksi;
    const tidur = !layar && gaya === 'tidur' && !k.kesal;
    const bar = (0, kucing_1.energiBar)(k.energi, tidur, t);
    const mentah = layar ? (jalan.pamit ? layar.kata : '') : jawaban ? jawaban.kata : galak ? galak.kata : k.tampil === 0 || sesaat ? '' : tidur ? 'z z Z' : k.kata;
    const dengkur = tidur && mentah === 'z z Z';
    const ucap = (0, jawab_1.omongan)((0, tanggal_1.isiLabel)((0, kenal_1.sapaDia)((0, bahasa_1.terjemah)(mentah, bahasa), pemilik.panggil), mentah.includes('{l}') ? (0, tanggal_1.acaraHariIni)(tanggal, kini) : null));
    // Kotak ketik selalu ada; petunjuknya hilang duluan kalau layarnya pendek.
    const bantuan = tinggi >= ukuran_1.BENTUK.kepala.baris + 2;
    const tata = (0, ukuran_1.tataLetak)({ x: posisi, kolom, baris: Math.max(1, tinggi - (bantuan ? 2 : 1)), teks: ucap, penting: !!jawaban, bar: !layar && (tidur || kini < intipEnergi) });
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
        const terlihat = (0, tirai_1.potong)(bingkai, tata.x, kolom);
        const sprite = cetak(terlihat.gambar);
        const samping = isi.length ? taruh.samping : null;
        const atas = Math.max(0, (sprite.length - isi.length) >> 1); // balon di tengah tinggi badannya
        const balon = isi.map(b => `\x1b[38;5;111m│ ${miring(dengkur ? (0, balon_1.dengkuran)(t, samping === 'kiri') : b)}`);
        if (tata.bar)
            badan.push(`${' '.repeat(tata.x + 4)}${sgr(bar.warna, false)}⚡${bar.isi}${sgr('#565f89', false)}${bar.kosong}${sgr(bar.warna, false)} ${bar.persen}\x1b[0m`);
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
    const petunjuk = bahasa === 'en' ? '/list · type to talk · come here · go away · roll · /pet · /energy · /story · /date · /name · /mood · /lang · /quit' : '/list · ketik buat ngobrol · sini · sono · guling · /elus · /energi · /cerita · /tanggal · /nama · /mood · /lang · /keluar';
    const bawah = [`> ${kolom > 4 ? ketikan.slice(-(kolom - 4)) : ''}\x1b[7m \x1b[0m`, ...(bantuan ? [`\x1b[2m${petunjuk.slice(0, kolom - 1)}\x1b[0m`] : [])];
    const semua = [...badan, ...bawah].slice(-tinggi);
    const kosong = Array(tinggi - semua.length).fill('');
    // Tiap baris ditaruh di tempatnya, jadi baris yang pas selebar layar tidak melipat. Dihapus dulu ekornya lewat `K` hanya kalau belum penuh.
    process.stdout.write([...kosong, ...semua].map((b, y) => `\x1b[${y + 1};1H${b}${lebarnya(b) < kolom ? '\x1b[K' : ''}`).join(''));
}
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
process.stdout.on('resize', () => { process.stdout.write('\x1b[2J'); gambar(); });
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();
process.stdin.on('data', (d) => {
    if (d === '\x03' || d === '\x04')
        return tutup();
    if (d.startsWith('\x1b'))
        return;
    for (const c of d) {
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
