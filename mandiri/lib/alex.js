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
const history_1 = require("./history");
const latar_1 = require("./latar");
const perintah_1 = require("./perintah");
const tempat_1 = require("./tempat");
const bahaya_1 = require("./bahaya");
const dekat_1 = require("./dekat");
const pengingat_1 = require("./pengingat");
const presence_1 = require("./presence");
const items_1 = require("./items");
const maksud_1 = require("./maksud");
const games_1 = require("./games");
const serius_1 = require("./serius");
const conversation_thread_1 = require("./conversation-thread");
const warna_1 = require("./warna");
const tanggal_1 = require("./tanggal");
const furniture_1 = require("./furniture");
const lakon_1 = require("./lakon");
const pieces_1 = require("./pieces");
const buttons_1 = require("./buttons");
const schedule_1 = require("./schedule");
const homeacts_1 = require("./homeacts");
const home_1 = require("./home");
const news_1 = require("./news");
const needs_1 = require("./needs");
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
// Selama dia di desktop, yang menulis datanya aplikasi desktop.
const simpan = () => { if (!diLuar)
    try {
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
    const spots = (0, furniture_1.spotsOf)(furniture());
    return { ...(0, kucing_1.suasanaKini)(Date.now(), kebiasaan, dibuka), away: (0, items_1.awayActs)(atHand), spots, empty: spots.length ? emptyBowls() : [], di: serius ? undefined : diTempat(Date.now()), buddy: false, acara: !serius && (0, tanggal_1.acaraHariIni)(tanggal, Date.now()) !== null, dekat: serius ? 0 : (0, dekat_1.tingkatDekat)(dekat) };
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
// ---------- his furniture (furniture.ts) ----------
// Only where he fits in full; the smaller forms and the desktop have none.
function furniture() {
    const { kolom, baris } = ukuran();
    const tb = ruangBadan(baris);
    if (!room)
        return [];
    // A toy that was taken somewhere else is not on the floor here.
    return (0, furniture_1.furnish)(tampak, kolom, tb * 2, tampak === 'kerja' ? (0, latar_1.deskFrom)(kolom, tb * 2) : undefined, setup).filter(p => (p.kind !== 'ball' && p.kind !== 'toy') || barang.here(p.kind, 'home'));
}
// ---------- the things he carries around (items.ts) ----------
// The desktop app stands in for this (desktop/engine.js): its floor is another one, and it does the walking.
const barang = (0, items_1.createItems)();
// Here to use: lying at home, or already in his paws.
const atHand = (item) => barang.carrying() === item || barang.here(item, 'home');
// Asked for something that is elsewhere: he walks off, and comes back with it.
let fetching = null;
function fetch(item, then) {
    if (tirai || (0, jawaban_1.lagiSerius)(Date.now()))
        return;
    if (barang.fetch)
        return barang.fetch(item, then);
    const line = (0, items_1.fetchLine)(item, barang.where(item), bahasa);
    akhiriMain();
    jawaban = sesaat = null;
    antre = [];
    fetching = { item, then };
    tirai = (0, tirai_1.keluar)(Math.min(k.x, jauhnya()), LEBAR, ukuran().kolom, Date.now(), line);
}
const REFRESH = 3 * 60 * 60_000;
const newSetup = (now, want) => ({ seed: Math.floor(Math.random() * 1e9), want, slot: (0, schedule_1.slotAt)(new Date(now).getHours()), since: now });
let setup = newSetup(Date.now());
let setupFor = null;
const setups = new Map(); // where he only just was, nothing has changed
function rearrange(now) {
    if (tampak !== setupFor) {
        setups.set(setupFor, { ...setup, left: now });
        const old = setups.get(tampak);
        setup = old && now - (old.left ?? 0) < 60_000 ? old : newSetup(now, wish?.kind);
        setupFor = tampak;
        return;
    }
    const busy = mounted || moving || tirai || permainan || wish || jawaban || (trip && trip !== 'done') || k.aksi !== 'duduk' || k.pose;
    if (!busy && t % 10 === 0 && (setup.slot !== (0, schedule_1.slotAt)(new Date(now).getHours()) || now - setup.since > REFRESH)) {
        // Big things may appear behind him, nothing in front of him: another choice, or later, when he sits somewhere else.
        const [before, there] = [setup, furniture()];
        for (let n = 0; n < 8; n++) {
            setup = newSetup(now);
            if (!(0, furniture_1.inHisWay)(furniture(), k.x, there))
                return;
        }
        setup = before;
    }
}
// Asked for something of a place: he goes to that place, the thing is there, and he uses it.
let wish = null;
let visit = null;
function grantWish(now) {
    if (!wish || tirai || permainan)
        return;
    const { kind, act, since } = wish;
    if (furniture().some(p => p.kind === kind)) {
        wish = null;
        k = (0, kucing_1.errand)(k, act, kind, s0(), Math.random);
    }
    else if (now - since > 2000) {
        wish = null;
        k = (0, kucing_1.errand)(k, act, kind, s0(), Math.random);
    } // no room for it here
    else if (tampak === null || tampak === (0, furniture_1.placeOf)(kind)) {
        // What he sits on stays where it is.
        const at = mounted ?? (0, furniture_1.pieceAt)(furniture(), k.x);
        const pinned = { ...setup, want: kind, pin: at ? at : undefined };
        setup = pinned;
        if (!furniture().some(p => p.kind === kind))
            setup = { ...pinned, pin: undefined };
    }
}
// The thing he is using moves with him, and comes to rest when he lets go of it.
let moving = null;
let slid = 0; // columns he went down the slide
function move(things) {
    const at = (0, furniture_1.pieceAt)(things, k.x);
    const kind = at && (0, pieces_1.isLocal)(at.kind) ? at.kind : null;
    const about = kind && pieces_1.LOCAL[kind].motion;
    if (kind && about && peran && peran.nama === pieces_1.PLAYS[kind] && t >= peran.mulai) {
        const { n } = lakon_1.LAKON[peran.nama];
        const i = t - peran.mulai;
        moving = { kind, m: about(lakon_1.SEKALI.has(peran.nama) ? Math.min(i, n - 1) : i % n, Math.min(1, 0.55 + 0.25 * Math.floor(i / 28))) };
        return;
    }
    if (!moving)
        return;
    const { dx, dy, f } = moving.m;
    if (moving.kind === 'slide' && dx) {
        slid = dx;
        moving = dy ? { kind: 'slide', m: { dx: 0, dy, f: 0 } } : null;
        return;
    }
    const m = { dx: Math.sign(dx) * Math.max(0, Math.abs(dx) - 1), dy: Math.max(0, dy - 2), f: t % 2 ? f : Math.max(0, f - 1) };
    moving = m.dx || m.dy || m.f ? { kind: moving.kind, m } : null;
}
// Off the slide he is where it ends.
function landed() {
    if (!slid)
        return;
    k = { ...k, x: Math.min(jauhnya(), k.x + slid), ...(k.pose === 'slide' ? { pose: undefined, sisaPose: undefined, sisa: Math.min(k.sisa, 30) } : {}) };
    slid = 0;
}
let room = false; // the last picture showed him in full, so his things too
let mounted = null; // the bed or sofa he is in, or getting out of
let step = 0; // how far: 0 = on the floor
const NOT_IN_BED = new Set(['kardus', 'kulkas', 'guling', 'breakdance', 'flip', 'nongol', 'ngetikMeja', 'nyender', 'nyenderKanan', 'pemanasan', 'cook', 'kejarEkor', 'ekor', 'eatBowl', 'drinkBowl', 'bola', 'batToy', 'tendangBola', 'sundulBola']);
const restful = (n) => { const p = (0, panggung_1.postureAt)(n, 0, false); return !panggung_1.BERJALAN.has(n) && !NOT_IN_BED.has(n) && (p === 'sit' || p === 'lie' || p === 'belly' || p === 'back'); };
// Up and down in a few ticks; he only walks off once he is down.
function climb() {
    const at = !tirai && !permainan && k.aksi !== 'jalan' && k.aksi !== 'gelinding' && k.pose !== 'dash' && (!peran || restful(peran.nama)) ? (0, furniture_1.pieceAt)(furniture(), k.x) : undefined;
    if (at?.lift && (!mounted || step === 0 || mounted.kind === at.kind)) {
        mounted = at;
        step = Math.min(furniture_1.HOP.length - 1, step + 1);
    }
    else if (step > 0)
        step--;
    if (!step)
        mounted = null;
}
const lifted = () => (mounted ? Math.round(mounted.lift * furniture_1.HOP[step]) : 0);
// How full the bowls are: `needs` in the shared file, see needs.ts.
let shownLevels = null; // the bowls fill up bit by bit
const emptyBowls = () => { const n = (0, needs_1.levels)(simpanan.needs); return ['food', 'water'].filter(x => n[x] < needs_1.HELPS); };
function fill(name, byHimself = false) {
    simpanan.needs = (0, needs_1.filled)(simpanan.needs, name, byHimself);
    simpan();
}
function easeLevels() {
    const n = (0, needs_1.levels)(simpanan.needs);
    if (!shownLevels)
        shownLevels = { food: n.food, water: n.water };
    for (const x of ['food', 'water'])
        shownLevels[x] += Math.max(-8, Math.min(8, n[x] - shownLevels[x]));
}
const paint = (malam, hidden) => ({ moving: moving ?? undefined, night: malam, food: (0, needs_1.fillFor)(shownLevels?.food ?? 100), water: (0, needs_1.fillFor)(shownLevels?.water ?? 100), hidden: hidden ? [hidden] : undefined });
// He came home because he needs something: straight to it. Afterwards he may go out again by himself.
let trip = null;
let outAgain = 0; // when, or 0 = whenever he feels like it (presence.ts)
function topUp(name) {
    simpanan.needs = (0, needs_1.toppedUp)(simpanan.needs, name);
    simpan();
}
let pouredAt = -1;
function comeHomeFor(what) {
    trip = what;
    const kata = sembarang(what === 'nap' ? ucapan_1.PERABOT.homeSleep : what === 'food' ? ucapan_1.PERABOT.homeFood : ucapan_1.PERABOT.homeWater);
    bicara(kata, 3000);
    if (what === 'nap')
        k = { ...k, energi: Math.min(k.energi, 20) };
}
// The next thing on such a trip, once he has said why he is here.
function carryOn() {
    const s = s0();
    if (trip === 'nap') {
        trip = 'done';
        k = (0, kucing_1.toSpot)(k, (0, kucing_1.disuruh)(k, 'rebah', s, Math.random, jauhnya()), s);
    }
    else if (trip === 'food' || trip === 'water') {
        const what = trip;
        if (!s.spots.length) {
            topUp(what);
            k = (0, kucing_1.errand)(k, what === 'food' ? 'makan' : 'minum', what, s, Math.random);
        }
        else
            k = (0, kucing_1.errand)(k, what === 'food' ? 'pourFood' : 'pourWater', what, s, Math.random, sembarang(ucapan_1.PERABOT.pour));
        trip = 'done';
    }
    else {
        const more = (0, needs_1.lowest)((0, needs_1.levels)(simpanan.needs), needs_1.LOW);
        trip = null;
        simpanan.needs = (0, needs_1.levels)(simpanan.needs); // without `trip`: it is over
        simpan();
        if (more)
            comeHomeFor(more);
        else if (Math.random() < 0.5)
            outAgain = Date.now() + (3 + Math.random() * 5) * 60_000;
    }
}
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
// No *kicks the ball* when the ball is elsewhere.
const withoutAway = (kata) => kata.replace(/\*[^*"]{1,60}\*\s*/g, s => { const item = (0, items_1.needsFor)((0, aksi_1.lakonUntuk)(s) ?? undefined); return item && !atHand(item) ? '' : s; }) || (kata && (bahasa === 'en' ? '*whistles*' : '*siul*'));
const jadiUcapan = (kata) => (0, jawab_1.omongan)((0, tanggal_1.isiLabel)((0, kenal_1.sapaDia)(withoutAway((0, bahasa_1.terjemah)(kata, bahasa)), pemilik.panggil), kata.includes('{l}') ? (0, tanggal_1.acaraHariIni)(tanggal, Date.now()) : null)).replaceAll('\0', '');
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
    const item = (0, items_1.needsFor)(g);
    if (item && !atHand(item))
        return fetch(item, () => peragakan(g));
    k = (0, kucing_1.bubar)(k);
    jawaban = null;
    antre = [];
    if (home_1.LOUNGES.has(g)) {
        sesaat = null;
        k = (0, kucing_1.lounge)((0, kucing_1.dimunculkan)(k), s0(), Math.random, undefined, g, '');
        return;
    }
    const toy = Object.keys(pieces_1.PLAYS).find(x => pieces_1.PLAYS[x] === g);
    if (toy) {
        sesaat = null;
        k = (0, kucing_1.dimunculkan)(k);
        const place = (0, furniture_1.placeOf)(toy);
        if (place && tampak && tampak !== place)
            visit = { place, until: Date.now() + JEDA_PINDAH };
        wish = { kind: toy, act: g, since: Date.now() };
        return;
    }
    // Something he has a place for: there, and not in thin air.
    const spot = (0, home_1.spotFor)(g, s0().bagian, s0().spots);
    if (spot) {
        sesaat = null;
        k = (0, kucing_1.errand)((0, kucing_1.dimunculkan)(k), g, spot.kind, s0(), Math.random, '');
        return;
    }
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
// Datanya berganti: dibaca lagi waktu dia pulang dari desktop. Dipakai juga oleh desktop/engine.js.
function pakaiSimpanan(baru) {
    simpanan = baru;
    if (rowWish !== null)
        setRow(rowWish);
    rowWish = null;
    if (simpanan.latar && !latar_1.LATAR_SAH.includes(simpanan.latar))
        delete simpanan.latar;
    kebiasaan = (0, kebiasaan_1.rapikan)(simpanan.kebiasaan ?? kebiasaan_1.BELUM_KENAL, Date.now());
    pemilik = (0, kenal_1.bacaPemilik)(simpanan.pemilik) ?? kenal_1.BELUM_TAHU;
    tanggal = (0, tanggal_1.rapikanTanggal)(simpanan.tanggal);
    dekat = (0, dekat_1.rapikanDekat)(simpanan.dekat, kebiasaan.hari);
    pengingat = (0, pengingat_1.rapikanPengingat)(simpanan.pengingat);
    ingatan = (0, ingatan_1.bacaIngatan)(simpanan.ingatan, Date.now());
    bahasa = simpanan.bahasa ?? bahasaPerangkat();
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
    if (fetching) {
        // Out of sight he picks it up, and the way back is the same walk.
        const { item, then, back } = fetching;
        if (!back) {
            barang.pickUp(item);
            fetching.back = true;
            tirai = (0, tirai_1.masuk)(Math.min(k.x, jauhnya()), LEBAR, ukuran().kolom, Date.now(), Math.random);
            return;
        }
        fetching = null;
        barang.putDown('home');
        // Something typed on the way comes first.
        const teks = menunggu;
        menunggu = null;
        return teks !== null ? kirim(teks) : atHand(item) ? then() : undefined; // it could not be written down: he does not go round in circles
    }
    if (keDesktop) {
        keDesktop = false;
        simpan();
        diLuar = true;
        hadir.setShowing(false); // baru sekarang dia boleh muncul di desktop
        return bersihkan();
    }
    if (ini.arah === 'keluar')
        return tutup();
    barang.putDown('home');
    const teks = menunggu;
    menunggu = null;
    if (teks?.trim() && (0, jawaban_1.needsCare)(teks.trim(), Date.now()))
        return kirim(teks); // kalimat bahaya tidak menunggu kenalan
    // Belum kenal: kenalan dulu, ketikan selagi dia berjalan masuk tidak melompatinya.
    if (!simpanan.pemilik)
        return mulaiKenalan();
    if (teks !== null)
        return kirim(teks);
    if (dariLuar) {
        dariLuar = false;
        const need = (0, jawaban_1.lagiSerius)(Date.now()) ? null : (0, needs_1.tripOf)(simpanan.needs) ?? (0, needs_1.lowest)((0, needs_1.levels)(simpanan.needs), needs_1.LOW);
        if (need)
            return comeHomeFor(need);
        k = (0, kucing_1.menyambut)(k, sembarang(ucapan_1.LUAR.pulang));
        return;
    }
    const datang = (0, kebiasaan_1.kedatangan)(kebiasaan, dibuka);
    const pertama = simpanan.disapa !== hariIni();
    simpanan.disapa = hariIni();
    simpan();
    k = (0, kucing_1.menyambut)(k, datang || pertama ? (0, kucing_1.salam)(k, s0(), datang, Math.random) : sembarang(ucapan_1.MASUK));
}
// ---------- rumah dan desktop (lihat presence.ts) ----------
// Tanpa aplikasi desktop dan tanpa Claude Code semua ini diam: tidak ada berkas yang ditulis dan tidak ada yang berubah.
const hadir = (0, presence_1.createPresence)('home');
let adaDesktop = false;
let joined = false; // the desktop app or Claude Code can have him too: only then the presence files matter
let diLuar = false; // dia sedang di desktop; di sini cuma rumahnya
let keDesktop = false; // sedang berjalan keluar, ke desktop
let dariLuar = false; // baru pulang, belum menyapa
let dipanggilPulang = 0; // kapan dipanggil, supaya catatannya berganti
function cekRumah() {
    adaDesktop = (0, presence_1.desktopCommand)() !== null;
    const ada = adaDesktop || hadir.otherAlive('claude');
    if (ada && !joined && !diLuar)
        hadir.setShowing(true); // aplikasinya baru saja dipasang, atau Claude Code baru dibuka
    joined = ada || diLuar;
    if (!joined)
        return;
    hadir.tick();
    const boleh = hadir.mayShow();
    if (diLuar) {
        if (boleh)
            pulang(); // desktopnya ditutup atau macet juga berarti pulang
        else if (hadir.where() === 'claude' && !hadir.otherAlive() && reminderDue())
            panggilPulang(); // over there he can not tell you
    }
    else if (!boleh && !tirai && !(0, jawaban_1.sedangKrisis)(Date.now()))
        pergi();
    else if (!tirai && !permainan && t % 50 === 0 && !jawaban && !sesaat && !kenalan && daftar === null && !ketikan && !pengingat.some(p => p.t < Date.now() + 60_000) && (0, kucing_1.menganggur)(k) && !(0, jawaban_1.lagiSerius)(Date.now()) && (outAgain ? Date.now() > outAgain && hadir.otherAlive() : hadir.restless())) {
        outAgain = 0;
        hadir.claim('out');
        pergi();
    }
}
function reminderDue() {
    try {
        return (0, pengingat_1.jatuhTempo)((0, pengingat_1.rapikanPengingat)(JSON.parse(fs.readFileSync(BERKAS, 'utf8'))?.pengingat), Date.now()).length > 0;
    }
    catch {
        return false;
    }
}
// Now and then he comes and goes through the distance instead of the edge (dash.ts). Only where he fits in full, and not when things are serious.
const roomy = () => (0, ukuran_1.tataLetak)({ x: 0, kolom: ukuran().kolom, baris: ruangBadan(ukuran().baris), teks: '', penting: false, bar: false }).bentuk === 'penuh';
const perhapsDeep = (jalan) => (roomy() && !barang.carrying() && !(0, jawaban_1.lagiSerius)(Date.now()) && Math.random() < 0.5 ? (0, tirai_1.deepen)(jalan) : jalan);
// Berjalan keluar lewat tepi terdekat; sesudah tidak kelihatan, giliran desktopnya (lihat sampai).
function pergi() {
    nomorTanya++;
    // What he is playing with goes along.
    const busyWith = permainan?.jenis === 'ball' ? 'ball' : (0, items_1.needsFor)(peran?.nama);
    if (busyWith && barang.here(busyWith, 'home'))
        barang.pickUp(busyWith);
    fetching = null;
    akhiriMain();
    kenalan = jawaban = sesaat = tagihan = null;
    antre = [];
    if (daftar !== null) {
        daftar = null;
        bersihkan();
    }
    keDesktop = true;
    trip = null;
    tirai = perhapsDeep((0, tirai_1.keluar)(Math.min(k.x, jauhnya()), LEBAR, ukuran().kolom, Date.now(), (0, jawaban_1.lagiSerius)(Date.now()) ? undefined : sembarang(hadir.where() === 'claude' ? ucapan_1.LUAR.toClaude : ucapan_1.LUAR.pergi)));
}
function pulang(darurat = false) {
    let isi = {};
    try {
        isi = JSON.parse(fs.readFileSync(BERKAS, 'utf8')) ?? {};
    }
    catch (e) {
        // Sedang setengah ditulis: coba lagi sedetik kemudian, supaya data lama tidak menimpa yang baru.
        if (e.code !== 'ENOENT') {
            if (!darurat)
                return;
            isi = simpanan;
        }
    }
    diLuar = false;
    dariLuar = true;
    dipanggilPulang = 0;
    pakaiSimpanan(isi);
    hadir.settle();
    hadir.setShowing(true);
    k = (0, kucing_1.dimunculkan)({ ...k, x: Math.min(k.x, jauhnya()) });
    peran = null;
    tirai = perhapsDeep((0, tirai_1.masuk)(k.x, LEBAR, ukuran().kolom, Date.now(), Math.random));
    bersihkan();
}
function panggilPulang() {
    dipanggilPulang = Date.now();
    hadir.claim('home');
}
function mainKeDesktop() {
    if ((0, presence_1.desktopCommand)() === null)
        return bicara(sembarang(ucapan_1.LUAR.belum), 7000);
    if (!hadir.otherAlive() && !(0, presence_1.launchDesktop)())
        return bicara(sembarang(ucapan_1.LUAR.belum), 7000);
    joined = adaDesktop = true;
    hadir.setShowing(true);
    hadir.claim('out');
    pergi();
}
function moveToClaude() {
    if (!hadir.otherAlive('claude'))
        return bicara(sembarang(ucapan_1.LUAR.noClaude), 7000);
    joined = true;
    hadir.setShowing(true);
    hadir.claim('claude');
    pergi();
}
// Mengetik di rumah yang kosong. true = sudah ditangani.
function kirimKeRumahKosong(polos) {
    if (polos && (0, jawaban_1.needsCare)(polos, Date.now())) {
        // Kalimat bahaya dijawab saat itu juga, tanpa menunggu dia berjalan pulang.
        panggilPulang();
        pulang(true);
        tirai = null;
        dariLuar = false;
        return false;
    }
    if (!polos)
        return daftar === null;
    if (daftar_1.MINTA_DAFTAR.test(polos.toLowerCase()))
        return false;
    const p = (0, perintah_1.bacaPerintah)(polos);
    if (p?.jenis === 'keluar')
        return tutup(), true;
    if (p?.jenis === 'daftar')
        return false;
    if ((0, serius_1.cariSerius)(polos) || (0, bahaya_1.rawan)(polos))
        menunggu = polos; // dijawab begitu dia sampai
    const wish = menunggu ? null : (0, maksud_1.readIntent)(polos, { at: 'home' });
    if (wish?.intent === 'claude' && hadir.otherAlive('claude'))
        hadir.claim('claude'); // from the desktop straight on
    if (wish?.intent === 'out' && hadir.otherAlive('out'))
        hadir.claim('out');
    if (menunggu || (0, maksud_1.readIntent)(polos, { at: 'out' })?.intent === 'home' || (p?.jenis === 'pindah' && p.ke === 'sini'))
        panggilPulang();
    if (daftar !== null) {
        daftar = null;
        bersihkan();
    }
    return gambar(), true;
}
let tanyaPergi = 0;
let terucap = ''; // balon terakhir yang tampil
let daftar = null; // halaman `/list` yang sedang dibuka
function kirim(teks) {
    const kini = Date.now();
    const polos = teks.trim();
    if (diLuar && kirimKeRumahKosong(polos))
        return;
    if (outAgain)
        outAgain = Math.max(outAgain, kini + 5 * 60_000); // not in the middle of a talk
    const kecil = polos.toLowerCase();
    // Kalimat bahaya selalu dijawab duluan, apa pun yang sedang berlangsung.
    const jaga = (0, jawaban_1.sedangKrisis)(kini);
    const bahaya = !!polos && (0, jawaban_1.needsCare)(polos, kini);
    const gawat = !!polos && (bahaya || !!jaga);
    let p = polos && !bahaya && !(0, jawaban_1.dijawabMain)(polos) ? (0, perintah_1.bacaPerintah)(polos) : null;
    // Sehabis kalimat bahaya dia tidak joget dan tidak langsung pergi. Bahasa, daftar, dan keluar tetap bisa.
    if (jaga && p && !['bahasa', 'keluar', 'daftar', 'pengingat'].includes(p.jenis))
        p = null;
    if (p && ['latar', 'gerak', 'lakon', 'pindah', 'santai'].includes(p.jenis) && (0, maksud_1.forSomeoneElse)(polos))
        p = null; // "pak, balik ke kantor dulu ya"
    if (jaga && p?.jenis === 'daftar' && /^\W*(?:help|tolong|bantuan)/i.test(polos))
        p = null;
    const lembar = daftar;
    daftar = null;
    if ((!jaga && !bahaya && daftar_1.MINTA_DAFTAR.test(kecil)) || p?.jenis === 'daftar')
        daftar = 0;
    else if (lembar !== null && !polos) {
        const { kolom, baris } = ukuran();
        daftar = lembar + 1 < (0, daftar_1.halamanDaftar)(bahasa, 0, kolom, baris - 1, adaDesktop).jumlah ? lembar + 1 : null;
    }
    if (lembar !== null || daftar !== null)
        bersihkan();
    if (daftar !== null || diLuar)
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
    if (fetching && (bahaya || (0, serius_1.cariSerius)(polos) || (0, bahaya_1.rawan)(polos)))
        fetching = tirai = null; // this does not wait until he is back with his ball
    if (tirai) {
        if (!(menunggu && (0, jawaban_1.needsCare)(menunggu, kini)))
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
    // Maksud kalimatnya dibaca duluan (maksud.ts). Pengingat tetap pengingat, soal serius tetap soal serius.
    if (!gawat && !(0, jawaban_1.lagiSerius)(kini) && !(0, jawaban_1.dijawabMain)(polos) && p?.jenis !== 'pengingat' && permintaan(polos, kini))
        return;
    if (permainan && (gawat || p || (0, serius_1.cariSerius)(polos) || (0, bahaya_1.rawan)(polos)))
        akhiriMain();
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
    if (hasil.ingatan && (0, ingatan_1.soalIngat)(tanya)?.jenis === 'lupa-semua')
        (0, history_1.clearHistory)(); // the saved chats too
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
            suasanaBaru = p.ke !== 'kembangapi';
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
            visit = wish = null;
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
        case 'gerak':
            peragakan((0, jawab_1.peragaan)(`lex ${p.gerak}`) ?? p.gerak);
            if (p.gerak === 'guling' && !(0, jawaban_1.lagiSerius)(kini) && (0, tempat_1.basah)(diTempat(kini)))
                jawaban = { kata: sembarang(ucapan_1.BASAH), sampai: kini + 4000 };
            return;
        case 'lakon': return peragakan(p.lakon);
        case 'isi': {
            kenalan = jawaban = sesaat = null;
            antre = [];
            if (p.apa !== 'water')
                fill('food');
            if (p.apa !== 'food')
                fill('water');
            const what = p.apa === 'water' ? 'water' : 'food';
            const kata = sembarang(what === 'food' ? ucapan_1.PERABOT.thanksFood : ucapan_1.PERABOT.thanksWater);
            k = (0, kucing_1.errand)((0, kucing_1.dimunculkan)(k), what === 'food' ? 'makan' : 'minum', what, s0(), Math.random, kata);
            return;
        }
    }
    jawaban = sesaat = null;
    if (p.jenis === 'energi')
        intipEnergi = kini + 6000;
    else if (p.jenis === 'elus')
        k = (0, kucing_1.elus)(k, s0(), Math.random);
    else if (p.jenis === 'bangun')
        k = (0, kucing_1.bangunkan)(k, s0(), Math.random);
    else if (p.jenis === 'santai')
        k = (0, kucing_1.lounge)((0, kucing_1.dimunculkan)(k), s0(), Math.random, p.di);
    else if (p.jenis === 'pindah' && p.ke === 'rebah')
        k = (0, kucing_1.toSpot)(k, (0, kucing_1.disuruh)(k, 'rebah', s0(), Math.random, jauhnya()), s0());
    else if (p.jenis === 'pindah')
        k = (0, kucing_1.disuruh)(k, p.ke, s0(), Math.random, jauhnya(), roomy() && !(0, jawaban_1.lagiSerius)(kini) && (!!p.deep || Math.random() < 0.5));
}
let permainan = null;
let bidikan = null; // yang sedang tampil dari adegannya
let ditanyai = null; // "maksud lu ...?" atau ajakan main, menunggu "iya"
// ---------- news (news.ts) ----------
let newsAt = Date.now() + (15 + Math.random() * 25) * 60_000;
const toldNews = new Set();
const asWritten = (s) => s.replace(/\bbo(?=ss?\b)/gi, m => `${m}\0`); // "bos" in a headline is somebody else
function tellNews(kini) {
    const all = (0, news_1.readNews)(bahasa, kini).filter(n => n.kind === 'headline');
    const fresh = all.filter(n => !toldNews.has(n.text));
    const lines = (fresh.length ? fresh : all).slice(0, 2);
    if (!lines.length)
        return bicara((0, jawaban_1.kalimat)('berita-kosong', pemakai()), 8000);
    const [first, ...rest] = lines.map(n => { toldNews.add(n.text); return (0, jawaban_1.kalimat)('berita', pemakai(), { w: (0, news_1.newsTime)(n.t, bahasa, kini), x: asWritten(n.text) }); });
    bicara(first, undefined, ...rest);
}
let ajakBerikut = Date.now() + (40 + Math.random() * 60) * 60_000;
const skor = { dapet: 0, lolos: 0, ketemu: 0, menang: 0 }; // selama program terbuka saja
const DI_SINI = ['out', 'claude', 'ball', 'hide', 'laser', 'treat', 'stop'];
const DI_DESKTOP = ['climb', 'hunt', 'bigger', 'smaller', 'normal', 'mischief on', 'mischief off', 'putback'];
// true = sudah ditangani.
function permintaan(polos, kini) {
    const tadi = ditanyai;
    ditanyai = null;
    if (tadi && kini < tadi.sampai && (0, maksud_1.saysYes)(polos))
        return turuti(tadi.intent), true;
    if (permainan?.tahap === 'tunggu' && (0, maksud_1.saysYes)(polos))
        return mulaiMain(permainan.jenis), true;
    if (permainan?.tahap === 'ngumpet') {
        const n = (0, games_1.readGuess)(polos, permainan.tempat);
        if (n !== null)
            return tebakTempat(n), true;
        if (/^\W*(?:(?:gua|gue|gw|oke?|yah|i) )?(?:nyerah|give up)\b/i.test(polos))
            return muncul(false), true;
    }
    if (!permainan && !kenalan && (0, news_1.asksNews)(polos))
        return tellNews(kini), true;
    const m = (0, maksud_1.readIntent)(polos, { at: 'home', game: permainan?.jenis ?? null });
    if (!m)
        return false;
    if (DI_DESKTOP.includes(m.intent) && adaDesktop && !m.unsure)
        return bicara((0, jawaban_1.kalimat)('main-cuma-desktop', pemakai()), 7000), true;
    if (!DI_SINI.includes(m.intent))
        return false;
    if (m.unsure) {
        // Yang juga topik obrolan dijawab sebagai obrolan. Sisanya ditanya sekali.
        if (kenalan || (0, jawaban_1.topikObrolan)(polos))
            return false;
        ditanyai = { intent: m.intent, sampai: kini + 60_000 };
        return bicara((0, jawaban_1.kalimat)(`tanya-${m.intent}`, pemakai()), 12_000), true;
    }
    return turuti(m.intent), true;
}
function turuti(apa) {
    if (apa === 'out')
        return mainKeDesktop();
    if (apa === 'claude')
        return moveToClaude();
    if (apa === 'stop')
        return berhentiMain();
    mulaiMain(apa);
}
const panggung = () => {
    const { kolom, baris } = ukuran();
    return { width: kolom, high: Math.max(0, ruangBadan(baris) * 2 - 20), x: Math.min(k.x, jauhnya()), random: Math.random, place: tampak };
};
function mulaiMain(jenis) {
    const { kolom, baris } = ukuran();
    kenalan = sesaat = null;
    if ((0, ukuran_1.tataLetak)({ x: 0, kolom, baris: ruangBadan(baris), teks: '', penting: false, bar: false }).bentuk !== 'penuh' || (jenis === 'hide' && kolom < TEMPAT_MIN))
        return bicara((0, jawaban_1.kalimat)('main-sempit', pemakai()), 6000);
    if (jenis !== 'treat' && k.energi < 25)
        return akhiriMain(), bicara((0, jawaban_1.kalimat)('main-capek', pemakai(), { n: String(Math.round(k.energi)) }), 7000);
    if (jenis === 'ball' && !atHand('ball'))
        return fetch('ball', () => mulaiMain('ball'));
    akhiriMain();
    k = (0, kucing_1.dimunculkan)({ ...k, kesal: undefined, tujuan: undefined });
    k = jenis === 'treat' ? { ...k, energi: Math.min(100, k.energi + 6), lapar: Math.max(0, k.lapar - 30) } : { ...k, energi: Math.max(0, k.energi - 4) };
    if (jenis === 'treat')
        fill('food');
    ajakBerikut = nanti(45, 120);
    const s = panggung();
    const tempat = jenis === 'hide' ? (0, games_1.hiding)(s) : undefined;
    permainan = { jenis, tahap: 'main', tempat, coba: 0, sampai: 0, adegan: jenis === 'ball' ? (0, games_1.throwBall)(s) : jenis === 'laser' ? (0, games_1.chaseLaser)(s) : jenis === 'treat' ? (0, games_1.dropTreat)(s) : (0, games_1.goHide)(s, tempat) };
    bicara((0, jawaban_1.kalimat)(`main-${NAMA_MAIN[jenis]}-mulai`, pemakai()), 2500);
}
const NAMA_MAIN = { ball: 'bola', hide: 'umpet', laser: 'laser', treat: 'camilan' };
const pilihanTempat = (h) => h.spots.map(p => p[bahasa]).join(', ');
function tebakTempat(n) {
    const g = permainan;
    if (n < 0)
        return bicara((0, jawaban_1.kalimat)('main-umpet-bukan', pemakai(), { x: pilihanTempat(g.tempat) }), 6000);
    if (n === g.tempat.answer)
        return muncul(true);
    if (++g.coba >= 2)
        return muncul(false);
    g.adegan = (0, games_1.stayHidden)(panggung(), g.tempat, n);
    g.sampai = Date.now() + 75_000;
    bicara((0, jawaban_1.kalimat)('main-umpet-salah', pemakai()), 5000);
}
function muncul(ketemu, kata = ketemu ? 'main-umpet-ketemu' : 'main-umpet-menang') {
    const g = permainan;
    if (ketemu)
        skor.ketemu++;
    else
        skor.menang++;
    permainan = { ...g, tahap: 'main', ketemu, adegan: (0, games_1.comeOut)(panggung(), g.tempat, ketemu) };
    bicara((0, jawaban_1.kalimat)(kata, pemakai()), 6000);
}
function langkahMain(kini) {
    const g = permainan;
    if (g.tahap === 'tunggu') {
        if (kini > g.sampai)
            permainan = bidikan = null;
        return;
    }
    if (g.tahap === 'ngumpet' && kini > g.sampai)
        return muncul(false, 'main-umpet-lama');
    const r = g.adegan.next(!bidikan?.act || (0, panggung_1.memainkan)(peran, bidikan.act, t));
    if (!r.done) {
        bidikan = r.value;
        return;
    }
    if (g.jenis === 'hide' && g.ketemu === undefined) {
        permainan = { ...g, tahap: 'ngumpet', sampai: kini + 75_000, adegan: (0, games_1.stayHidden)(panggung(), g.tempat) };
        return bicara((0, jawaban_1.kalimat)('main-umpet-siap', pemakai(), { x: pilihanTempat(g.tempat) }), 9000);
    }
    if (bidikan)
        k = { ...k, x: Math.max(0, Math.min(jauhnya(), Math.round(bidikan.x))) };
    // Bolanya tetap di depannya selama dia menunggu dilempar lagi.
    bidikan = g.jenis === 'ball' && r.value !== 'lost' ? { x: k.x, act: 'dudukManis', props: [[Math.min(ukuran().kolom - 5, k.x + 30), 15, gerak_1.BOLA[0]]] } : null;
    permainan = { ...g, tahap: 'tunggu', adegan: null, sampai: kini + 25_000 };
    sesudahMain(g.jenis, r.value);
}
function sesudahMain(jenis, hasil) {
    if (jenis === 'laser' || jenis === 'treat')
        return bicara((0, jawaban_1.kalimat)(`main-${NAMA_MAIN[jenis]}-habis`, pemakai()), 7000);
    if (jenis === 'ball') {
        if (hasil === 'lost')
            skor.lolos++;
        else
            skor.dapet++;
        bicara((0, jawaban_1.kalimat)(`main-bola-${hasil === 'lost' ? 'lolos' : hasil === 'midair' ? 'udara' : 'dapet'}`, pemakai()), 6000, ...((skor.dapet + skor.lolos) % 3 === 0 ? [(0, jawaban_1.kalimat)('main-bola-skor', pemakai(), { n: String(skor.dapet), m: String(skor.lolos) })] : []));
    }
    else if (skor.ketemu + skor.menang > 1)
        bicara((0, jawaban_1.kalimat)('main-umpet-skor', pemakai(), { n: String(skor.ketemu), m: String(skor.menang) }), 6000);
}
function berhentiMain() {
    akhiriMain();
    bicara((0, jawaban_1.kalimat)('main-udahan', pemakai()), 5000);
}
// Berhenti di tempat, tanpa kata. Kalau sedang ngumpet, dia muncul lagi di tempatnya semula.
function akhiriMain() {
    if (bidikan?.act)
        k = { ...k, x: Math.max(0, Math.min(jauhnya(), Math.round(bidikan.x))) };
    permainan = bidikan = null;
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
        akhiriMain();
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
    if (visit && (tidur || (kini > visit.until && !moving && !mounted)))
        visit = null;
    if (visit)
        return visit.place;
    if (mau !== 'auto')
        return mau;
    const toBed = k.aksi === 'jalan' && k.nanti?.aksi === 'tidur'; // the bed he goes to is the one in his room
    const baru = (0, latar_1.latarOtomatis)(new Date(kini), tidur || toBed, !!(0, tanggal_1.tahunBaru)(kini) && !(0, jawaban_1.lagiSerius)(kini));
    if (!tempat || (baru !== tempat && (toBed || (kini - sejak >= JEDA_PINDAH && !jawaban && (tidur || !(0, furniture_1.pieceAt)(furniture(), k.x)?.lift))))) {
        tempat = baru;
        sejak = kini;
    }
    return tempat;
}
// Yang benar-benar tampil di belakangnya; null = polos atau layarnya terlalu sempit.
let tampak = null;
let suasanaBaru = false; // tempat atau cuacanya baru berganti: begitu menganggur dia langsung menyesuaikan
function diTempat(kini) {
    if (!tampak)
        return undefined;
    const { kolom, baris } = ukuran();
    return { tempat: tampak, malam: (0, latar_1.malamkah)(new Date(kini).getHours()), cuaca: cuaca && kini < cuaca.sampai ? cuaca.jenis : undefined, meja: tampak === 'kerja' ? (0, latar_1.kolomMeja)(kolom, ruangBadan(baris) * 2) : undefined };
}
function tik() {
    const kini = Date.now();
    t++;
    if (t % 10 === 0)
        cekRumah();
    if (diLuar)
        return gambar();
    easeLevels();
    landed();
    rearrange(Date.now());
    grantWish(Date.now());
    climb();
    if (tirai) {
        // Leaving: he only sets off once he is on his feet and turned.
        if (tirai.arah === 'keluar' && kini - tirai.mulai >= (tirai.jeda - 0.5) * 100 && nantiDulu(step > 0 || (tirai.deep ? !(0, panggung_1.memainkan)(peran, 'dash', t + 1) : !(0, panggung_1.melaju)(peran, (0, tirai_1.keKiri)(tirai), t + 1))))
            tirai = { ...tirai, mulai: tirai.mulai + (kini - tikLalu) };
        tikLalu = kini;
        if ((0, tirai_1.letak)(tirai, kini).selesai)
            sampai(tirai);
        return gambar();
    }
    // Interrupted on the way, or left over from a crash: down it goes.
    if (t % 10 === 0 && barang.carrying() && (!joined || hadir.mayShow()))
        barang.putDown('home');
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
    if (permainan && (0, jawaban_1.lagiSerius)(kini))
        akhiriMain();
    if (permainan)
        langkahMain(kini);
    // Yang muncul sendiri (omelan, versi baru, hari istimewa) menunggu dia benar-benar menganggur.
    if (!jawaban && !sesaat && !permainan && (0, kucing_1.menganggur)(k) && !(0, jawaban_1.lagiSerius)(kini) && !menujuPengingat) {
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
            else if (trip) {
                carryOn();
            }
            else if (furniture().length && !kenalan && s0().waktu !== 'lelap' && (0, needs_1.remark)(simpanan.needs, kini)) {
                // Low: he looks into the bowl, then at you. Once in a few hours; when it is empty he helps himself (kucing.ts).
                const need = (0, needs_1.remark)(simpanan.needs, kini);
                simpanan.needs = { ...(0, needs_1.levels)(simpanan.needs, kini), told: kini };
                simpan();
                k = (0, kucing_1.errand)(k, 'emptyBowl', need, s0(), Math.random, sembarang(need === 'food' ? ucapan_1.PERABOT.emptyFood : ucapan_1.PERABOT.emptyWater));
            }
            else if (naik) {
                bicara((0, jawaban_1.kalimat)(`dekat-naik-${naik}`, pemakai()), 9000);
                naik = 0;
            }
            else if (kini >= hujanBerikut) {
                hujanBerikut = nanti(60, 150);
                if (terlihat && !cuaca && !(0, tanggal_1.tahunBaru)(kini)) {
                    cuaca = { jenis: Math.random() < 0.3 ? 'petir' : 'hujan', sampai: nanti(5, 10) };
                    suasanaBaru = true;
                    bicara((0, jawaban_1.kalimat)('cuaca-mulai', pemakai()), 6000);
                }
            }
            else if (!simpanan.kabarLatar && simpanan.pemilik && !kenalan && kini - dibuka > 30_000) {
                bicara(kabarLatar()[0]);
            }
            else if (kini >= ajakBerikut && !kenalan) {
                // Sesekali dia yang mengajak. Cukup dijawab "iya".
                ajakBerikut = nanti(45, 120);
                if (k.energi >= 55 && !ketikan && s0().ditemani) {
                    const jenis = sembarang([...(atHand('ball') ? ['ball', 'ball'] : []), 'hide', 'laser']);
                    ditanyai = { intent: jenis, sampai: kini + 120_000 };
                    bicara((0, jawaban_1.kalimat)(`main-ajak-${jenis}`, pemakai()), 12_000);
                }
            }
            else if (kini >= newsAt && !kenalan) {
                newsAt = nanti(25, 60);
                const remark = !ketikan && s0().ditemani ? (0, news_1.readNews)(bahasa, kini).find(n => n.kind === 'remark' && !toldNews.has(n.text)) : undefined;
                if (remark) {
                    toldNews.add(remark.text);
                    bicara(remark.text, 9000);
                }
            }
            else if (suasanaBaru && tampak && !kenalan) {
                suasanaBaru = false;
                k = (0, kucing_1.kegiatanTempat)(k, s0(), Math.random, jauhnya());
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
    if ((0, kucing_1.babak)(ngoding, kini) < 0 && !jawaban && !sesaat && !permainan) {
        // While he is still getting up, turning or curling up, his feet stay where they are.
        const x = k.x;
        if (!(k.pose === 'dash' && nantiDulu(!(0, panggung_1.memainkan)(peran, 'dash', t))))
            k = (0, kucing_1.maju)(k, s0(), Math.random, jauhnya());
        if (k.x !== x && !k.jedot && Math.abs(k.x - x) < 9 && nantiDulu(step > 0 || (k.aksi === 'gelinding' ? !(0, panggung_1.memainkan)(peran, 'gelinding', t) : k.aksi === 'jalan' && !(0, panggung_1.melaju)(peran, k.arah === -1, t))))
            k = { ...k, x };
        // The bag is over the bowl: full again.
        if ((k.pose === 'pourFood' || k.pose === 'pourWater') && peran && peran.mulai !== pouredAt && (0, panggung_1.memainkan)(peran, k.pose, t) && t - peran.mulai >= homeacts_1.POURED) {
            pouredAt = peran.mulai;
            const bowl = k.pose === 'pourFood' ? 'food' : 'water';
            if (trip)
                topUp(bowl);
            else
                fill(bowl, true);
        }
    }
    tikLalu = kini;
    gambar();
}
// He waits at most this many ticks for a transition, so he can never get stuck.
let tertahan = 0;
let tikLalu = Date.now();
const nantiDulu = (perlu) => (perlu ? tertahan++ < 40 : ((tertahan = 0), false));
const MARAH = { tatap: 'stare', lirik: 'teary', teriak: 'scream' };
// The rows below him: the input line, the hint, and the row with buttons where he still fits in full above it.
const rowFits = (kolom, tinggi) => kolom >= buttons_1.MIN_WIDTH && tinggi >= ukuran_1.BENTUK.penuh.baris + 3;
const ruangBadan = (tinggi) => Math.max(1, tinggi - (tinggi >= ukuran_1.BENTUK.kepala.baris + 2 ? 2 : 1) - (rowFits(ukuran().kolom, tinggi) ? 1 : 0));
// ---------- the button row (buttons.ts) ----------
let row = null; // as it is on the screen
let focus = null; // chosen with the keyboard
const presses = new Map();
let mouse = false;
// The mouse is only ours while there is something to click: otherwise text can be selected as always.
function useMouse(on) {
    if (mouse !== on)
        process.stdout.write((mouse = on) ? buttons_1.MOUSE_ON : buttons_1.MOUSE_OFF);
}
function moodNow() {
    const kini = Date.now();
    return kenalan ? 'busy' : diLuar ? 'out' : (0, jawaban_1.lagiSerius)(kini) || (0, jawaban_1.sedangKrisis)(kini) ? 'serious' : permainan ? 'game' : k.aksi === 'tidur' && !k.kesal ? 'asleep' : 'awake';
}
function drawRow(kolom, tinggi) {
    if (!rowFits(kolom, tinggi)) {
        row = focus = null;
        useMouse(false);
        return null;
    }
    const open = simpanan.buttons !== false;
    const n = (0, needs_1.levels)(simpanan.needs);
    const parts = (0, buttons_1.layRow)({ width: kolom, lang: bahasa, mood: moodNow(), open, levels: { food: n.food, water: n.water, energy: k.energi }, plain: WINDOWS });
    row = { y: tinggi - 3, parts };
    if (focus && !(0, buttons_1.buttonsOf)(parts).includes(focus))
        focus = null;
    useMouse(open);
    let [s, x] = ['', 0];
    for (const p of parts) {
        s += ' '.repeat(p.x - x);
        x = p.x + p.text.length;
        if (p.as === 'button')
            s += `${sgr(p.id === focus ? '#7aa2f7' : '#3b4261', true)}${sgr(p.id === focus ? '#1a1b26' : '#c0caf5', false)}${p.text}\x1b[0m`;
        else
            s += `${sgr(p.as === 'label' ? '#a9b1d6' : p.as === 'rest' ? '#565f89' : p.level > 50 ? '#9ece6a' : p.level > 20 ? '#e0af68' : '#f7768e', false)}${p.text}\x1b[0m`;
    }
    return s;
}
let rowWish = null;
function setRow(open) {
    if (open)
        delete simpanan.buttons;
    else
        simpanan.buttons = false;
}
function press(id) {
    if (id === 'fold') {
        setRow(simpanan.buttons === false);
        if (diLuar)
            rowWish = simpanan.buttons !== false; // the desktop writes the file now: once he is back
        else
            simpan();
        return gambar();
    }
    const n = presses.get(id) ?? 0;
    presses.set(id, n + 1);
    kirim((0, buttons_1.saysOf)(id, bahasa, n));
}
function onInput(e) {
    const ids = row && daftar === null ? (0, buttons_1.buttonsOf)(row.parts) : [];
    const at = focus ? ids.indexOf(focus) : -1;
    if (e.type === 'quit')
        return tutup();
    if (e.type === 'click') {
        const id = row && daftar === null && e.y === row.y ? (0, buttons_1.buttonAt)(row.parts, e.x) : undefined;
        focus = null;
        if (id)
            press(id);
    }
    else if (e.type === 'tab' || (e.type === 'right' && focus))
        focus = at < 0 ? (ids[1] ?? ids[0] ?? null) : ids[at + 1] ?? (e.type === 'tab' ? null : focus);
    else if (e.type === 'backTab' || (e.type === 'left' && focus))
        focus = at < 0 ? (ids.at(-1) ?? null) : ids[at - 1] ?? (e.type === 'backTab' ? null : focus);
    else if (e.type === 'escape')
        focus = null;
    else if (e.type === 'enter') {
        if (focus)
            return press(focus);
        const teks = ketikan;
        ketikan = '';
        kirim(teks);
    }
    else if (e.type === 'erase') {
        focus = null;
        ketikan = [...ketikan].slice(0, -1).join('');
    }
    else if (e.type === 'text') {
        focus = null;
        if (ketikan.length < 300)
            ketikan += e.text;
    }
}
function gambar() {
    const kini = Date.now();
    const { kolom, baris: tinggi } = ukuran();
    const sizeNow = `${kolom}x${tinggi}`, resized = ukuranLalu !== sizeNow;
    if (resized) {
        ukuranLalu = sizeNow;
        bersihkan();
    } // jaga-jaga kalau kabar perubahan ukurannya terlewat
    const jauh = Math.max(0, kolom - LEBAR);
    if (daftar !== null) {
        row = focus = null;
        useMouse(false);
        const hal = (0, daftar_1.halamanDaftar)(bahasa, daftar, kolom, tinggi - 1, adaDesktop).baris;
        const semua = [...hal, `> ${kolom > 4 ? ketikan.slice(-(kolom - 4)) : ''}\x1b[7m \x1b[0m`].slice(-tinggi);
        const kosong = Array(Math.max(0, tinggi - semua.length)).fill('');
        return tulis([...kosong, ...semua], kolom);
    }
    if (diLuar)
        return gambarRumahKosong(kini, kolom, tinggi);
    room = (0, ukuran_1.pilihBentuk)(kolom, ruangBadan(tinggi)) === 'penuh' && (0, ukuran_1.tataLetak)({ x: 0, kolom, baris: ruangBadan(tinggi), teks: '', penting: false, bar: false }).bentuk === 'penuh';
    stayAtHisPlace(resized);
    const layar = tirai && (0, tirai_1.paskan)(tirai, LEBAR, kolom, (0, ukuran_1.pilihBentuk)(kolom, ruangBadan(tinggi)) === 'penuh'); // sedang masuk atau keluar
    const jalan = layar ? (0, tirai_1.letak)(layar, kini) : null;
    const main = layar ? null : bidikan;
    // Selagi ngumpet, balonnya di tengah: tempatnya tidak boleh ketahuan.
    const posisi = jalan?.x ?? (main ? (main.act ? Math.round(main.x) : jauh >> 1) : Math.min(k.x, jauh));
    const i = layar || permainan ? -1 : (0, kucing_1.babak)(ngoding, kini);
    const galak = i < 0 ? null : { babak: i, kata: (0, kucing_1.ucapanBabak)(i, ngoding, kini) };
    const gaya = k.aksi;
    const tidur = !layar && !main && gaya === 'tidur' && !k.kesal;
    const energi = (0, kucing_1.energiBar)(k.energi, tidur, t);
    // Huruf bawaan jendela cmd tidak punya kotak kecil dan petir; blok ini selalu ada.
    const bar = WINDOWS ? { ...energi, isi: '█'.repeat(energi.isi.length), kosong: '░'.repeat(energi.kosong.length) } : energi;
    const mentah = layar ? (jalan.pamit ? layar.kata : '') : jawaban ? jawaban.kata : galak ? galak.kata : k.tampil === 0 || sesaat ? '' : tidur ? 'z z Z' : k.kata;
    const dengkur = tidur && mentah === 'z z Z';
    const ucap = jadiUcapan(mentah);
    // "lu udah makan?" dari dia sendiri: jawabannya nanti dicocokkan ke situ.
    if (!layar && !dengkur && ucap !== terucap) {
        terucap = ucap;
        (0, conversation_thread_1.heAsked)(ucap, kini);
    }
    // Kotak ketik selalu ada; petunjuknya hilang duluan kalau layarnya pendek.
    const tata = (0, ukuran_1.tataLetak)({ x: posisi, kolom, baris: ruangBadan(tinggi) - Math.ceil(lifted() / 2), teks: ucap, penting: !!jawaban, bar: !layar && (tidur || kini < intipEnergi) });
    const { isi, taruh, bentuk } = tata;
    const raut = tidur ? 'tidur' : !layar && (galak || k.kesal) ? 'marah' : isi.length ? 'ngomong' : 'biasa';
    const badan = [];
    const pieces = furniture();
    const miring = (b) => `\x1b[3;38;5;146m${b}\x1b[0m`;
    if (bentuk === 'muka') {
        const { gambar: muka, kiri } = (0, tirai_1.potong)([(0, ukuran_1.gambarMuka)(raut, t)], tata.x, kolom);
        peran = null;
        badan.push(`${' '.repeat(kiri)}${sgr(gambar_1.WARNA.g, false)}${muka[0]}\x1b[0m${isi[0] ? ' '.repeat(balon_1.JARAK_BALON) + miring(isi[0]) : ''}`, ...isi.slice(1).map(b => ' '.repeat(taruh.balon) + miring(b)));
    }
    else {
        const lokasi = bentuk === 'penuh' && kolom >= TEMPAT_MIN ? latarKini(kini, tidur) : null;
        let bingkai;
        if (bentuk === 'kepala') {
            peran = null;
            bingkai = (0, ukuran_1.gambarKepala)(raut, t);
        }
        else if (main && !main.act) {
            peran = null;
            bingkai = TAK_TAMPAK;
        }
        else if (!galak && !layar && !main && gaya === 'gelinding' && !sesaat) {
            ;
            ({ peran, gambar: bingkai } = (0, panggung_1.menggelinding)(peran, { x: posisi, jauh, arah: k.arah, jedot: k.jedot && (k.arah === 1 ? posisi < jauh : posisi > 0) ? Math.min(12, k.jedot) : k.jedot }, t));
        }
        else {
            if (!peran && layar?.deep && layar.arah === 'masuk')
                peran = (0, panggung_1.menetap)('dash', t, (0, tirai_1.dashFrame)(layar, kini));
            const wanted = layar && !jalan.pamit
                ? (0, tirai_1.langkah)(layar)
                : main ? main.act
                    : galak ? MARAH[kucing_1.BABAK[galak.babak].gambar]
                        : (0, panggung_1.pilihLakon)({ gaya: layar ? 'duduk' : gaya, mood: 'santai', kata: mentah, kesal: !layar && !!k.kesal, selimut: !!k.selimut, bengong: !!k.bengong, menjawab: !!jawaban, kilat: layar ? undefined : sesaat?.gerak, pose: layar ? undefined : k.pose });
            const wants = (0, items_1.needsFor)(wanted);
            const lakon = main ? wanted : wants && !atHand(wants) ? 'siul' : (0, home_1.atHome)(wanted, layar ? undefined : (0, furniture_1.pieceAt)(pieces, posisi)?.kind, pieces);
            ({ peran, gambar: bingkai } = (0, panggung_1.pentas)(peran, (0, panggung_1.sesuaiTempat)(lakon, posisi, jauh, lokasi === 'kerja' ? (0, latar_1.kolomMeja)(kolom, ruangBadan(tinggi) * 2) : undefined, (0, latar_1.malamkah)(new Date(kini).getHours())), layar ? (0, tirai_1.keKiri)(layar) : main ? !!main.left : k.arah === -1, t, 0, !!main));
        }
        if (!lokasi)
            terlihat = false;
        if (lokasi !== tampak) {
            tampak = lokasi;
            suasanaBaru = !!lokasi && !wish;
            rearrange(kini);
        }
        const carried = layar ? barang.carrying() : null;
        if (lokasi || (bentuk === 'penuh' && (main || pieces.length || carried))) {
            const tb = ruangBadan(tinggi);
            const malam = (0, latar_1.malamkah)(new Date(kini).getHours());
            const things = furniture();
            const kosong = lokasi ? (0, latar_1.gambarLatar)(lokasi, malam, kolom, tb * 2, t, { ...hiasanKini(kini, malam), own: things.length > 0 }) : kanvasPolos(kolom, tb * 2);
            // His things are part of the picture; what stands in front of him is copied over him again below.
            const held = main ? (permainan?.jenis === 'ball' ? 'ball' : null) : (0, home_1.holds)(peran?.nama);
            if (!main)
                move(things);
            const cat = paint(malam, held);
            const isian = things.length ? furnished(kosong, things, cat) : kosong;
            const latar = (0, latar_1.pudar)(isian, `${lokasi} ${malam} ${things.map(p => p.kind + p.left)}`, t);
            const using = moving && (moving.kind === 'slide' || (0, furniture_1.pieceAt)(things, k.x)?.kind === moving.kind) ? moving.m : null;
            const naikNya = lifted() + (using?.dy ?? 0);
            const papan = lokasi || main ? PAPAN : '\x1b[0m';
            if (lokasi)
                terlihat = (0, latar_1.adaLangit)();
            const puncak = tb - bingkai.length / 2 - Math.ceil(naikNya / 2); // baris pertama badannya
            const petak = selLatar(latar).slice();
            // Yang dihitung ulang tiap kali hanya baris di belakang dia.
            const g = (0, latar_1.taruhDia)(latar, bingkai, tata.x + (using?.dx ?? slid), tb * 2 - bingkai.length - naikNya, gambar_1.WARNA, malam, !!lokasi || !!main);
            if (things.length && !['close', 'ball'].includes(peran ? (0, panggung_1.postureAt)(peran.nama, 0, false) ?? '' : ''))
                for (const p of (0, furniture_1.inFront)(latar, things, cat, things.find(x => x.kind === (mounted?.kind ?? (using ? moving.kind : undefined))), mounted ? step / (furniture_1.HOP.length - 1) : 1))
                    g.px[p] = latar.px[p];
            const toy = held === 'toy' && things.find(p => p.kind === 'toy');
            if (toy)
                (0, furniture_1.drawMoved)(g, toy, cat, ...((0, panggung_1.memainkan)(peran, 'batToy', t) ? (0, homeacts_1.toyMove)((t - peran.mulai) % 32) : [0, 0]));
            for (const [x, y, pola] of main?.props ?? [])
                tempelBenda(g, Math.round(x), tb * 2 - 20 + Math.round(y), pola);
            // In his paws while he walks in or out.
            if (carried)
                tempelBenda(g, Math.round(tata.x) + ((0, tirai_1.keKiri)(layar) ? 1 : LEBAR - 8), tb * 2 - items_1.PICTURES[carried].length - 3, items_1.PICTURES[carried]);
            for (let y = main ? 0 : Math.max(0, puncak - 2); y < tb; y++)
                petak[y] = petak[y].map((s, x) => {
                    const [i, j] = [y * 2 * kolom + x, (y * 2 + 1) * kolom + x];
                    return g.px[i] === latar.px[i] && g.px[j] === latar.px[j] ? s : selDari(g.px[i], g.px[j]);
                });
            if (isi.length) {
                const lebar = dengkur ? 5 : Math.max(...isi.map(b => b.length));
                // Di sampingnya, atau di atas kepalanya kalau layarnya sempit.
                const awal = taruh.samping === 'bawah' ? puncak - isi.length - (tata.bar ? 1 : 0) : (0, furniture_1.clearRow)(things, taruh.balon, taruh.balon + balon_1.GARIS + lebar, tb, isi.length, puncak, puncak + Math.max(0, (bingkai.length / 2 - isi.length) >> 1));
                isi.forEach((b, i) => {
                    const y = Math.max(0, awal) + i;
                    if (petak[y])
                        petak[y] = petak[y].slice();
                    tempelTeks(petak[y], taruh.balon, '│ ', '\x1b[38;5;111m', papan);
                    tempelTeks(petak[y], taruh.balon + balon_1.GARIS, (dengkur ? (0, balon_1.dengkuran)(t, taruh.samping === 'kiri') : b).padEnd(lebar), '\x1b[3;38;5;189m', papan);
                });
            }
            if (tata.bar) {
                const [y, x] = [Math.max(0, puncak - 1), tata.x + 4];
                const baris = (petak[y] = petak[y].slice());
                tempelTeks(baris, x, ` ${bar.isi}`, sgr(bar.warna, false), papan);
                tempelTeks(baris, x + 1 + bar.isi.length, bar.kosong, sgr('#565f89', false), papan);
                tempelTeks(baris, x + 1 + bar.isi.length + bar.kosong.length, ` ${bar.persen} `, sgr(bar.warna, false), papan);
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
    tulisDenganKotak(badan, bahasa === 'en' ? 'type list to see what he can do, Tab for the buttons' : 'ketik list untuk tau dia bisa ngapain aja, Tab buat tombolnya', kolom, tinggi);
}
// The background with his things in it, made once for as long as neither changes.
let furnishedLast = null;
function furnished(from, things, o) {
    const key = `${things.map(p => `${p.kind}${p.left}${p.look}`)} ${o.night} ${o.food} ${o.water} ${o.hidden} ${o.moving && Object.values(o.moving.m)}`;
    if (furnishedLast?.from !== from || furnishedLast.key !== key)
        furnishedLast = { key, from, k: (0, furniture_1.drawFurniture)(from, things, o) };
    return furnishedLast.k;
}
// Another window size moves his furniture: he stays in or at the thing he was using. When he sleeps, also in another room.
let usedLast = null;
function stayAtHisPlace(resized) {
    if (tirai || permainan || k.aksi === 'jalan') {
        usedLast = null;
        return;
    }
    const pieces = furniture();
    const now = (0, furniture_1.pieceAt)(pieces, k.x);
    // Asleep he belongs in bed, also when the window was too small for one in between.
    const asleep = k.aksi === 'tidur';
    const kind = asleep ? (pieces.find(p => p.kind === 'nest') ?? pieces.find(p => p.kind === 'couch'))?.kind : usedLast?.kind;
    if (kind && kind !== now?.kind && (resized || (asleep && usedLast && usedLast.place !== tampak))) {
        const same = pieces.find(p => p.kind === kind);
        if (same)
            k = { ...k, x: same.x };
        if (same && mounted)
            mounted = same;
    }
    const at = (0, furniture_1.pieceAt)(pieces, k.x);
    usedLast = at ? { kind: at.kind, place: tampak } : null;
}
const TAK_TAMPAK = Array(20).fill('.'.repeat(LEBAR));
const TANPA_WARNA = -1; // warna latar terminalnya sendiri
let polosLalu = null;
const kanvasPolos = (lebar, tinggi) => (polosLalu?.lebar === lebar && polosLalu.tinggi === tinggi ? polosLalu : (polosLalu = { lebar, tinggi, px: new Int32Array(lebar * tinggi).fill(TANPA_WARNA) }));
const WARNA_BENDA = Object.fromEntries(Object.entries(games_1.COLORS).map(([h, c]) => [h, parseInt(c.slice(1), 16)]));
function tempelBenda({ lebar, tinggi, px }, x, y, pola) {
    pola.forEach((r, j) => { for (let i = 0; i < r.length; i++) {
        const c = WARNA_BENDA[r[i]];
        if (c !== undefined && x + i >= 0 && x + i < lebar && y + j >= 0 && y + j < tinggi)
            px[(y + j) * lebar + x + i] = c;
    } });
}
// Tempatnya tetap hidup, dia tidak ada; catatannya di bawah tengah.
function gambarRumahKosong(kini, kolom, tinggi) {
    const en = bahasa === 'en';
    const jalan = dipanggilPulang && kini - dipanggilPulang < 30_000;
    const catatan = (jalan ? (en ? 'on his way home..' : 'lagi jalan pulang..') : hadir.where() === 'claude' ? (en ? 'over at claude code' : 'lagi di claude code') : en ? 'out playing' : 'lagi main di luar').slice(0, Math.max(0, kolom - 3));
    const ruang = ruangBadan(tinggi);
    const lokasi = kolom >= TEMPAT_MIN && ruang >= ukuran_1.BENTUK.penuh.baris ? latarKini(kini, false) : null;
    const x = Math.max(0, (kolom - catatan.length - 2) >> 1);
    let badan = [' '.repeat(x) + `\x1b[2;3m${catatan}\x1b[0m`];
    if (lokasi) {
        const tb = ruangBadan(tinggi);
        const malam = (0, latar_1.malamkah)(new Date(kini).getHours());
        room = true;
        tampak = lokasi;
        badan = selLatar(furnished((0, latar_1.gambarLatar)(lokasi, malam, kolom, tb * 2, t, { ...hiasanKini(kini, malam), own: furniture().length > 0 }), furniture(), paint(malam, null))).slice();
        const baris = (badan[tb - 2] = badan[tb - 2].slice());
        tempelTeks(baris, x, ` ${catatan} `, '\x1b[3;38;5;189m');
    }
    tulisDenganKotak(badan, en ? 'type come home to call him, quit to close' : 'ketik pulang buat manggil dia, keluar buat nutup', kolom, tinggi);
}
function tulisDenganKotak(badan, petunjuk, kolom, tinggi) {
    const bantuan = tinggi >= ukuran_1.BENTUK.kepala.baris + 2;
    const buttons = drawRow(kolom, tinggi);
    const bawah = [...(buttons === null ? [] : [buttons]), `> ${kolom > 4 ? ketikan.slice(-(kolom - 4)) : ''}\x1b[7m \x1b[0m`, ...(bantuan ? [`\x1b[2m${petunjuk.slice(0, kolom - 1)}\x1b[0m`] : [])];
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
const KOSONG = { gaya: '', huruf: ' ' };
let petakLalu = null;
const selDari = (a, b) => (a === TANPA_WARNA || b === TANPA_WARNA ? (a === b ? KOSONG : a === TANPA_WARNA ? { gaya: warnaSel(b, false), huruf: '▄' } : { gaya: warnaSel(a, false), huruf: '▀' }) : a === b ? { gaya: warnaSel(a, true), huruf: ' ' } : { gaya: warnaSel(a, false) + warnaSel(b, true), huruf: '▀' });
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
function tempelTeks(b, x, teks, gaya, alas = PAPAN) {
    if (b)
        [...teks].forEach((huruf, i) => { if (x + i >= 0 && x + i < b.length)
            b[x + i] = { gaya: alas + gaya, huruf }; });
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
    fetching = null;
    antre = [];
    const x = tirai ? (0, tirai_1.letak)((0, tirai_1.paskan)(tirai, LEBAR, kolom), kini).x : null;
    const jalan = (0, tirai_1.keluar)(x ?? Math.min(k.x, jauhnya()), LEBAR, kolom, kini, x === null ? sembarang(ucapan_1.PAMIT) : undefined);
    tirai = x === null ? perhapsDeep(jalan) : jalan;
}
function tutup() {
    simpan();
    if (joined)
        hadir.close();
    useMouse(false);
    process.stdout.write('\x1b[?7h\x1b[?25h\x1b[?1049l');
    if (process.stdin.isTTY)
        process.stdin.setRawMode(false);
    process.exit(0);
}
if (!process.stdout.isTTY || !process.stdin.isTTY) {
    console.log('Jalankan di terminal: node alex.js');
    process.exit(1);
}
// Dibuka = dipanggil ke sini. Kalau dia sedang di desktop, tunggu dia sampai rumah dulu.
adaDesktop = (0, presence_1.desktopCommand)() !== null;
if ((joined = adaDesktop || hadir.otherAlive('claude'))) {
    panggilPulang();
    if (hadir.mayShow())
        hadir.setShowing(true);
    else {
        diLuar = true;
        tirai = null;
    }
}
if (tirai)
    tirai = perhapsDeep(tirai);
process.stdout.write('\x1b[?1049h\x1b[?25l\x1b[?7l\x1b[2J');
process.stdout.on('resize', () => gambar());
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();
let unfinished = ''; // the start of a key or click whose end has not come in yet
let settling;
process.stdin.on('data', (d) => {
    clearTimeout(settling);
    const { events, rest } = (0, buttons_1.readInput)(unfinished + d);
    unfinished = rest;
    for (const e of events)
        onInput(e);
    if (rest)
        settling = setTimeout(() => { const last = (0, buttons_1.settle)(unfinished); unfinished = ''; last.forEach(onInput); }, 150);
});
process.on('SIGTERM', tutup);
process.on('SIGHUP', tutup);
// Whatever ends the program: the mouse belongs to the terminal again.
process.on('exit', () => useMouse(false));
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
setTimeout(jawaban_1.warmUp, 1200);
