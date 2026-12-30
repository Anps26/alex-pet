"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.memainkan = exports.melaju = exports.siap = exports.menetap = exports.BERJALAN = exports.sesuaiTempat = exports.DEKAT_MEJA = exports.DASAR = void 0;
exports.pilihLakon = pilihLakon;
exports.bingkai = bingkai;
exports.postureAt = postureAt;
exports.pentas = pentas;
exports.menggelinding = menggelinding;
const aksi_1 = require("./aksi");
const body_1 = require("./body");
const gambar_1 = require("./gambar");
const lakon_1 = require("./lakon");
const rangka_1 = require("./rangka");
const gerak_1 = require("./gerak");
exports.DASAR = { duduk: gambar_1.DUDUK, jalan: gambar_1.JALAN, rebah: gambar_1.REBAH };
// Lelucon yang ceritanya sudah lengkap sendiri, tidak dipotong oleh kalimatnya.
const UTUH = ['injak', 'kepentok', 'flip', 'gelinding'];
// Aksi yang bisa dilakukan sambil jalan.
const SAMBIL = { ngos: 'jalanNgos', dumel: 'jalanDumel', manyun: 'jalanDumel', dengus: 'jalanDumel', buangMuka: 'jalanDumel', tendangBatu: 'jalanTendang', nguap: 'jalanNguap' };
function pilihLakon(a) {
    if (a.kilat)
        return a.kilat;
    const aksi = (0, aksi_1.lakonUntuk)(a.kata, a.gaya);
    if (a.gaya === 'jalan')
        return !aksi ? (a.pose ?? 'jalan') : aksi_1.LOKOMOSI.includes(aksi) ? aksi : (SAMBIL[aksi] ?? 'jalan');
    if (aksi && !UTUH.includes(a.gaya))
        return aksi;
    if (a.pose && !UTUH.includes(a.gaya))
        return a.pose;
    if (a.kesal)
        return 'ngambek';
    if (a.gaya === 'tidur')
        return a.selimut ? 'selimut' : 'tidur';
    if (a.gaya === 'duduk')
        return a.mood === 'kerja' && !a.bengong ? 'ngetik' : 'diam';
    return a.gaya;
}
// Dari meja kerja dia dianggap di depannya sampai sejauh ini (kolom).
exports.DEKAT_MEJA = 3;
// Mengetik di depan meja kerja menghadap monitornya; di tempat lain di keyboard-nya sendiri. `meja` = kolomnya, kalau mejanya ada.
// Bersandar hanya di tembok yang benar-benar ada: pinggir layar. Di tengah dia santai saja, tanpa tembok.
const sesuaiTempat = (nama, x, jauh, meja, malam) => (nama === 'liatJendela' && malam === false ? 'windowDay' : nama === 'ngetik' && meja !== undefined && Math.abs(x - meja) <= exports.DEKAT_MEJA ? 'ngetikMeja' : nama !== 'nyender' ? nama : x <= 0 ? nama : x >= jauh ? 'nyenderKanan' : 'nyantai');
exports.sesuaiTempat = sesuaiTempat;
// How far a pose has formed, one tick each.
const TAHAP = [0.3, 0.55, 0.8];
// ---------- simpanan bingkai ----------
const BATAS_SIMPAN = 3000;
const simpanan = new Map();
exports.BERJALAN = new Set([...aksi_1.LOKOMOSI, 'bawaBola', 'intaiLaser', ...Object.values(SAMBIL)]);
function bingkai(nama, i, e, ekor, kiri, tiba = 1) {
    const l = lakon_1.LAKON[nama];
    const j = l.sama ? l.sama(i) : i;
    const balik = kiri && exports.BERJALAN.has(nama);
    const kunci = `${nama} ${j} ${e} ${ekor} ${balik} ${tiba}`;
    const ada = simpanan.get(kunci);
    if (ada)
        return ada;
    const baru = l.gambar(j, { ...exports.DASAR, e, ekor, kiri: balik, tiba });
    const jadi = balik ? (0, rangka_1.cermin)(baru) : baru;
    if (simpanan.size >= BATAS_SIMPAN)
        simpanan.clear();
    simpanan.set(kunci, jadi);
    return jadi;
}
const jembatan = new Map();
const bridgeTo = (p) => {
    let b = jembatan.get(p);
    if (!b)
        jembatan.set(p, (b = (0, body_1.bridge)(p, exports.DASAR, { ball: lakon_1.LAKON.gelinding.gambar(0, { ...exports.DASAR, e: 1, ekor: 0 }), close: gambar_1.TATAPAN[0] })));
    return b;
};
function postureAt(nama, i, kiri) {
    const { posture = 'sit' } = lakon_1.LAKON[nama];
    const p = typeof posture === 'function' ? posture(i) : posture;
    return p === 'side' ? (kiri ? 'left' : 'right') : p;
}
const down = (p, from) => Array.from({ length: Math.max(0, from) }, (_, j) => ({ ke: p, k: from - 1 - j }));
const up = (p, from) => bridgeTo(p).slice(from).map((_, j) => ({ ke: p, k: from + j }));
const FAST = 5; // frames in between: more than this and they are played at double speed
// The way out of a frame, up to (not including) the first posture it reaches, and that posture.
function walkOut(nama, i, kiri) {
    const { n } = lakon_1.LAKON[nama];
    for (let far = 0; far < n; far++)
        for (const j of [i + far, i - far]) {
            if (j < 0 || j >= n)
                continue;
            const at = postureAt(nama, j, kiri);
            if (!at)
                continue;
            const pace = far > FAST ? 2 : 1;
            const steps = [];
            for (let k = pace; k < far; k += pace)
                steps.push({ nama, i: j > i ? i + k : i - k, e: 1, kiri });
            if (far)
                steps.push({ nama, i: j, e: 1, kiri });
            return { steps, at };
        }
    return { steps: [], at: 'sit' };
}
// What comes in by itself (a blanket) moves in after he is down, and out before he gets up.
const TIBA = [0.15, 0.4, 0.7];
const arrive = (nama, i, kiri) => (lakon_1.LAKON[nama].arrives ? TIBA.map(tiba => ({ nama, i, e: 1, kiri, tiba })) : []);
function plan(dari, nama, kiri, cx) {
    if (cx !== undefined) {
        const n = Math.ceil(Math.abs(cx - gerak_1.BALL_AT) / 2.8);
        return [...Array.from({ length: n }, (_, j) => ({ cx: cx + ((gerak_1.BALL_AT - cx) * (j + 1)) / n })), ...plan({ nama: 'gelinding', i: 0, e: 1, kiri: false }, nama, kiri)];
    }
    const tujuan = postureAt(nama, 0, kiri) ?? 'sit';
    if ('cx' in dari)
        return plan(dari, nama, kiri, dari.cx);
    const bentuk = tujuan === 'sit' ? (nama === 'diam' ? [] : TAHAP.map(e => ({ nama, i: 0, e, kiri }))) : [...up(tujuan, 0), ...arrive(nama, 0, kiri)];
    if ('ke' in dari) {
        if (dari.ke === tujuan)
            return [...up(tujuan, dari.k + 1), ...arrive(nama, 0, kiri)];
        return [...down(dari.ke, dari.k), ...bentuk];
    }
    const lepas = (i, e) => (dari.nama === 'diam' ? [] : TAHAP.filter(x => x < e).reverse().map(x => ({ nama: dari.nama, i, e: x, kiri: dari.kiri })));
    if (dari.e < 1)
        return dari.nama === nama ? TAHAP.filter(x => x > dari.e).map(e => ({ nama, i: 0, e, kiri })) : [...lepas(dari.i, dari.e), ...bentuk];
    const { steps, at } = walkOut(dari.nama, dari.i, dari.kiri);
    const pergi = arrive(dari.nama, dari.i, dari.kiri).filter(x => 'tiba' in x && x.tiba < (dari.tiba ?? 1)).reverse();
    if (dari.nama === nama && at === tujuan && at !== 'sit' && dari.kiri === kiri)
        return arrive(nama, 0, kiri).filter(x => 'tiba' in x && x.tiba > (dari.tiba ?? 0));
    if (at === tujuan && at !== 'sit')
        return [...pergi, ...steps, ...arrive(nama, 0, kiri)];
    const last = steps.at(-1);
    return [...pergi, ...steps, ...(at === 'sit' ? lepas(last && 'nama' in last ? last.i : dari.i, 1) : down(at, bridgeTo(at).length)), ...bentuk];
}
const gambarStep = (s, ekor) => ('cx' in s ? (0, gerak_1.bola)(s.cx, (s.cx - gerak_1.BALL_AT) / 7.5, 1, 12) : 'ke' in s ? bridgeTo(s.ke)[s.k] : bingkai(s.nama, s.i, s.e, ekor, s.kiri, s.tiba));
const hitung = (p, t) => {
    const l = lakon_1.LAKON[p.nama];
    return Math.floor(l.serempak ? t / l.tempo : (Math.max(0, t - p.mulai) + (p.lewat ?? 0)) / l.tempo) % l.n;
};
const kini = (p, t) => (t < p.mulai ? p.antre[Math.max(0, t - p.sejak)] : { nama: p.nama, i: hitung(p, t), e: 1, kiri: p.kiri });
// He is already in this animation at frame i, for example after a scene that draws itself.
const menetap = (nama, t, i = 0) => ({ nama, kiri: false, mulai: t, sejak: t, antre: [], lewat: i * lakon_1.LAKON[nama].tempo });
exports.menetap = menetap;
// The transition is over: he may move across the screen.
const siap = (p, t) => !p || t >= p.mulai;
exports.siap = siap;
// `tamat` = lakon sekali jadi yang sudah selesai: selama masih diminta, dia duduk biasa dan tidak mengulangnya.
function pentas(lama, diminta, kiri, t, lewat = 0, gantiGaya = false) {
    if (lama && t < lama.sejak)
        lama = null; // detaknya mulai lagi dari awal
    const l = lakon_1.LAKON[diminta];
    const tamat = lama?.tamat === diminta || (lakon_1.SEKALI.has(diminta) && lama?.nama === diminta && t - lama.mulai + (lama.lewat ?? 0) >= l.n * l.tempo);
    // Sekali jalan, gayanya dipegang sampai berhenti: ucapan di tengah jalan tidak menggantinya.
    const nama = tamat ? 'diam' : !gantiGaya && lama && exports.BERJALAN.has(lama.nama) && exports.BERJALAN.has(diminta) ? lama.nama : diminta;
    const arah = kiri && exports.BERJALAN.has(nama);
    let peran;
    if (!lama)
        peran = { nama, kiri: arah, mulai: t, sejak: t, antre: [] };
    else if (lama.nama === nama && lama.kiri === arah)
        peran = lama;
    else {
        const antre = plan(kini(lama, Math.max(lama.sejak, t - 1)), nama, arah, lama.cx);
        peran = { nama, kiri: arah, sejak: t, mulai: t + antre.length, antre, ...(lewat > 0 && nama !== 'diam' ? { lewat } : {}) };
    }
    const { tamat: _, ...bersih } = peran;
    peran = tamat ? { ...bersih, tamat: diminta } : peran.tamat ? bersih : peran;
    return { peran, gambar: gambarStep(kini(peran, t), (0, rangka_1.ayunan)(t)) };
}
// He is walking and really on his way: only then does his column change. A walk that is still turning is not.
const melaju = (p, kiri, t) => !p || (exports.BERJALAN.has(p.nama) && p.kiri === kiri && t >= p.mulai - 1);
exports.melaju = melaju;
// The stage plays exactly this animation, not the way to it.
const memainkan = (p, nama, t) => !p || (p.nama === nama && t >= p.mulai) || p.tamat === nama;
exports.memainkan = memainkan;
// Rolling across the screen until he bumps into the edge, then dizzy. Curling up, rolling back from the wall and uncurling are transitions like all others.
function menggelinding(lama, o, t) {
    if (o.jedot && o.jedot <= 12)
        return pentas(lama, 'puyeng', false, t);
    const hasil = pentas(lama, 'gelinding', false, t);
    if (!(0, exports.siap)(hasil.peran, t))
        return hasil;
    const dekat = Math.min(1, (t - hasil.peran.mulai) / 8);
    return { peran: { ...hasil.peran, cx: (0, gerak_1.ballX)(o.x, o.jauh, dekat) }, gambar: (0, gerak_1.bingkaiGelinding)(t, o.x, o.jauh, o.arah, o.jedot, exports.DASAR, dekat) };
}
