"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aksi_1 = require("./aksi");
const bahasa_1 = require("./bahasa");
const kebiasaan_1 = require("./kebiasaan");
const kucing_1 = require("./kucing");
const gerak_1 = require("./gerak");
const panggung_1 = require("./panggung");
const jawab_1 = require("./jawab");
const ucapan_1 = require("./ucapan");
const hati_1 = require("./hati");
const gambar_1 = require("./gambar");
const jawaban_1 = require("./jawaban");
const versi_1 = require("./versi");
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const BERKAS = path.join(os.homedir(), '.alex-pet.json');
let simpanan = {};
try {
    simpanan = JSON.parse(fs.readFileSync(BERKAS, 'utf8'));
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
// Versi mandiri tidak punya buddy Claude Code.
const s0 = () => ({ ...(0, kucing_1.suasanaKini)(Date.now(), kebiasaan, dibuka), buddy: false });
let k = { ...kucing_1.LAHIR, kata: (0, kucing_1.salam)(kucing_1.LAHIR, s0(), (0, kebiasaan_1.kedatangan)(kebiasaan, dibuka), Math.random), tampil: kucing_1.LAMA_CELETUK * 2 };
let ngoding = kucing_1.BELUM_NGODING;
let sesaat = null;
let peran = null; // lakon yang sedang main, termasuk peralihannya
let jawaban = null;
let ketikan = '';
let intipEnergi = 0;
let t = 0;
let jauh = 40;
const sembarang = (a) => a[Math.floor(Math.random() * a.length)];
const bicara = (kata, lama) => { jawaban = { kata, sampai: Date.now() + lama }; };
const peragakan = (g, lama) => { sesaat = { gerak: g, sampai: Date.now() + lama }; };
function kirim(teks) {
    const kini = Date.now();
    ngoding = (0, kucing_1.catat)(ngoding, kini);
    kebiasaan = (0, kebiasaan_1.pelajari)(kebiasaan, kini);
    simpanan.kebiasaan = kebiasaan;
    simpan();
    const polos = teks.trim();
    const kecil = polos.toLowerCase();
    if (!polos)
        return;
    if (/^\/?(quit|exit|keluar|bye|dadah)$/.test(kecil))
        return keluar();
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
        sesaat = null;
        k = (0, kucing_1.disuruh)(k, ke, s0(), Math.random, jauh);
        return;
    }
    // `gerak kucek mata` atau `gesture tilt head`: aksi bebas seperti di balon.
    const bebas = /^\/?(?:gerak|gesture) +(.+)$/.exec(kecil)?.[1];
    const g = bebas ? ((0, bahasa_1.kenali)(bahasa_1.GERAK_EN, bebas) ?? (0, aksi_1.cocokkan)(bebas)) : ((0, jawab_1.peragaan)(bernama) ?? (0, bahasa_1.kenali)(bahasa_1.GERAK_EN, kecil));
    if (g)
        return peragakan(g, 8000);
    k = (0, kucing_1.dipanggil)(k);
    const tanya = polos.replace(/^(?:(?:oi|woi|hei|hey|halo)[\s,]+)?(?:alexander|alex|lex)\b[\s,:!?.]*/i, '');
    if (!tanya) {
        peragakan('loncat', 1800);
        return bicara(sembarang(ucapan_1.NYAUT), 5000);
    }
    const d = new Date(kini);
    const jam = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const hasil = (0, jawaban_1.jawabDaftar)(tanya, bahasa, Math.random, jam);
    const tampilkan = () => bicara(hasil, Math.max(7000, hasil.length * 120));
    if (!(0, jawab_1.berbobot)(tanya))
        return tampilkan();
    // Selagi mikir, gerakannya ikut *aksi* di balonnya.
    bicara(sembarang(ucapan_1.MIKIR), 20_000);
    setTimeout(tampilkan, 1500);
}
function tik() {
    const kini = Date.now();
    t++;
    if (jawaban && kini >= jawaban.sampai)
        jawaban = null;
    if (sesaat && kini >= sesaat.sampai)
        sesaat = null;
    ngoding = (0, kucing_1.cek)(ngoding, kini);
    if ((0, kucing_1.babak)(ngoding, kini) < 0 && !jawaban)
        k = (0, kucing_1.maju)(k, s0(), Math.random, jauh);
    gambar();
}
function gambar() {
    const kolom = process.stdout.columns || 80;
    const tinggi = process.stdout.rows || 24;
    jauh = Math.max(0, kolom - LEBAR - 1);
    const x = Math.min(k.x, jauh);
    const i = (0, kucing_1.babak)(ngoding, Date.now());
    const galak = i < 0 ? null : { babak: i, kata: (0, kucing_1.ucapanBabak)(i, ngoding, Date.now()) };
    const gaya = k.aksi;
    const tidur = gaya === 'tidur' && !k.kesal;
    const bar = (0, kucing_1.energiBar)(k.energi, tidur, t);
    const mentah = jawaban ? jawaban.kata : galak ? galak.kata : k.tampil === 0 || sesaat ? '' : tidur ? (k.energi < 100 ? `z Z ${bar.catatan}` : ['z', 'z Z', 'z Z z'][Math.floor(t / 8) % 3]) : k.kata;
    let bingkai;
    if (galak || (gaya === 'gelinding' && !sesaat)) {
        peran = null;
        const drama = galak && kucing_1.BABAK[galak.babak].gambar;
        const [frames, tempo] = drama === 'tatap' ? [gambar_1.TATAPAN, 1] : drama === 'lirik' ? [gambar_1.LIRIK, 2] : [gambar_1.TERIAK, 1];
        bingkai = galak ? frames[Math.floor(t / tempo) % frames.length] : (0, gerak_1.bingkaiGelinding)(t, k.x, jauh, k.arah, k.jedot, panggung_1.DASAR);
    }
    else {
        const lakon = (0, panggung_1.pilihLakon)({ gaya, mood: 'santai', kata: mentah, kesal: !!k.kesal, selimut: !!k.selimut, bengong: !!k.bengong, menjawab: !!jawaban, kilat: sesaat?.gerak });
        ({ peran, gambar: bingkai } = (0, panggung_1.pentas)(peran, lakon, k.arah === -1, t));
    }
    const ucap = (0, jawab_1.omongan)((0, bahasa_1.terjemah)(mentah, bahasa));
    // Jawaban panjang dibungkus lebih lebar daripada celetukan.
    const lebar = Math.min(ucap.length > ucapan_1.LEBAR_TEKS * 2 ? 44 : ucapan_1.LEBAR_TEKS, kolom - 4);
    const balon = (ucap ? (0, ucapan_1.bungkus)(ucap, lebar) : []).map(b => `\x1b[38;5;111m│ \x1b[3;38;5;146m${b}\x1b[0m`);
    const geser = ' '.repeat(Math.max(0, Math.min(x, kolom - lebar - 3)));
    const kepala = Array.from({ length: Math.max(0, 6 - balon.length) }, () => '').concat(balon.slice(0, 6).map(b => geser + b));
    const badan = cetak(bingkai).map(b => ' '.repeat(x) + b);
    if (tidur || Date.now() < intipEnergi)
        badan.unshift(' '.repeat(x + 4) + `${sgr(bar.warna, false)}⚡${bar.isi}${sgr('#565f89', false)}${bar.kosong}${sgr(bar.warna, false)} ${bar.persen}\x1b[0m`);
    const bantuan = bahasa === 'en' ? 'type to talk · come here · go away · roll · gelinding · /pet · /energy · /mood · /lang · /quit' : 'ketik buat ngobrol · sini · sono · guling · gelinding · /elus · /energi · /mood · /lang · /keluar';
    const bawah = [`> ${ketikan.slice(-(kolom - 4))}\x1b[7m \x1b[0m`, `\x1b[2m${bantuan.slice(0, kolom - 1)}\x1b[0m`];
    const semua = [...kepala, ...badan, ...bawah];
    const atas = Math.max(0, tinggi - semua.length);
    process.stdout.write('\x1b[H' + [...Array(atas).fill(''), ...semua].slice(-tinggi).map(b => b + '\x1b[K').join('\n') + '\x1b[J');
}
function keluar() {
    simpan();
    process.stdout.write('\x1b[?25h\x1b[?1049l');
    if (process.stdin.isTTY)
        process.stdin.setRawMode(false);
    process.exit(0);
}
if (!process.stdout.isTTY || !process.stdin.isTTY) {
    console.log('Jalankan di terminal: node alex.js');
    process.exit(1);
}
process.stdout.write('\x1b[?1049h\x1b[?25l\x1b[2J');
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();
process.stdin.on('data', (d) => {
    if (d === '\x03' || d === '\x04')
        return keluar();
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
process.on('SIGTERM', keluar);
// Cek versi baru sekali waktu dibuka. Tanpa internet: diam saja.
setTimeout(async () => {
    try {
        const r = await globalThis.fetch(versi_1.ALAMAT_VERSI, { signal: AbortSignal.timeout(5000) });
        const baru = r.ok ? (0, versi_1.versiDari)(await r.text()) : null;
        if (baru && (0, versi_1.lebihBaru)(baru, versi_1.VERSI))
            bicara(bahasa === 'en' ? `"version ${baru} is out, git pull"` : `"ada versi ${baru}, git pull ya"`, 15_000);
    }
    catch { }
}, 2000);
setInterval(tik, 100);
