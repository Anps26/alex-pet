"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.kibas = exports.pening = exports.menoleh = exports.KEGIATAN = exports.melompat = exports.jongkok = exports.BINTANG = exports.MUG = exports.UAP = exports.BOLA = exports.NADA = exports.SERU = exports.PAW = exports.masuk = exports.tanda = exports.ayun = exports.di = exports.geser = exports.GERAK = void 0;
exports.gepeng = gepeng;
exports.rebahan = rebahan;
exports.keliling = keliling;
exports.bola = bola;
exports.bingkaiGelinding = bingkaiGelinding;
exports.denganEkor = denganEkor;
exports.kupuKupu = kupuKupu;
exports.telentang = telentang;
exports.berguling = berguling;
exports.gerak = gerak;
// Kegiatan sehari-hari dan tingkah iseng: tiap animasi dirakit dari rangka yang sama, supaya kepalanya tetap satu bentuk.
// Gambar 40x20 piksel; '.' tembus pandang. Fungsi di sini murni.
const rangka_1 = require("./rangka");
Object.defineProperty(exports, "kibas", { enumerable: true, get: function () { return rangka_1.kibas; } });
exports.GERAK = ['mikir', 'loncat', 'ngulet', 'bola', 'ngetik', 'joget', 'kaget', 'ngintip', 'kupu', 'kardus', 'kopi', 'selimut', 'guling', 'injak', 'kepentok', 'flip'];
const KOSONG = '.'.repeat(40);
// Geser seluruh gambar ke bawah (n positif) atau ke atas (n negatif).
const geser = (b, n) => b.map((_, i) => b[i - n] ?? KOSONG);
exports.geser = geser;
// Nilai dari tabel, dan ayunan bulat yang mulus.
const di = (tabel, i) => tabel[i % tabel.length];
exports.di = di;
const ayun = (i, n, a, mulai = 0) => Math.round(a * Math.sin((2 * Math.PI * (i + mulai)) / n));
exports.ayun = ayun;
// Tanda kecil (not, bintang, tanda tanya) baru muncul setelah posenya jadi.
const tanda = (s, b, ...isi) => (s.e === 1 ? (0, rangka_1.tambah)(b, ...isi) : b);
exports.tanda = tanda;
// Benda besar masuk dari pinggir selama peralihan.
const masuk = (s, jauh) => Math.round((1 - s.e) * jauh);
exports.masuk = masuk;
exports.PAW = ['.oooo.', 'owwwwo', 'owwwwo', '.oooo.'];
const TANYA = ['.yyy.', 'y...y', '...y.', '..y..', '.....', '..y..'];
exports.SERU = ['mm', 'mm', 'mm', 'mm', '..', 'mm'];
exports.NADA = ['..bbb', '..b.b', '..b..', 'bbb..', 'bbb..'];
const KIBOR = ['oooooooooooooooooooooooo', 'olwlwlwlwlwlwlwlwlwlwlwo', 'oddddddddddddddddddddddo', 'olwlwlwllllllllllwlwlwlo', 'oooooooooooooooooooooooo'];
exports.BOLA = [
    ['.ooo.', 'omwmo', 'owmwo', 'omwmo', '.ooo.'],
    ['.ooo.', 'owmwo', 'omwmo', 'owmwo', '.ooo.'],
];
const SAYAP = [
    ['bb...bb', 'bbbobbb', '.bbobb.', '..bob..'],
    ['.b...b.', '.bbobb.', '..bob..', '...o...'],
    ['...b...', '..bob..', '..bob..', '...o...'],
    ['.b...b.', '.bbobb.', '..bob..', '...o...'],
];
exports.UAP = [['.w..', '..w.', '.w..'], ['.w..', '.w..', '..w.'], ['..w.', '.w..', '..w.'], ['..w.', '..w.', '.w..']];
exports.MUG = ['ooooooo..', 'oeeeeeooo', 'ommmmmo.o', 'ommmmmooo', 'ommmmmo..', '.ooooo...'];
const KARDUS = [
    'oooooooooooooooooooooooooooooooo',
    'occccccccccccccccccccccccccccceo',
    'ocoooooooooooooooooooooooooooeeo',
    'occccccccccccccwwccccccccccceeeo',
    'occccccccccccccwwccccccccccceeeo',
    'occccccccccccccccccccccccccceeeo',
    'oooooooooooooooooooooooooooooooo',
];
const PANCI = ['...oooooooooo...', 'oooobbbbbbbboooo', 'owwobbbbbbbboooo', 'oooobbbbbbbboooo', '...obbbbbbbbo...', '...oooooooooo...'];
const MANGKUK = ['olllllllllllllo', 'orrrrrrrrrrrrro', '.orrrrrrrrrrro.', '..ooooooooooo..'];
const IKAN = ['bbbbbbbbkb', '.bbbbbbkb.', '..bbbbkb..', '...bbkb...'];
exports.BINTANG = ['.y.', 'yyy', '.y.'];
const DEBU = [['.ll.', 'llll'], ['l..l', '.ll.'], ['l...', '...l']];
const DUAR = ['y..y..y', '.y.y.y.', '..www..', 'yywwwyy', '..www..', '.y.y.y.', 'y..y..y'];
// ---------- potongan yang dipakai bersama ----------
// Gepengkan ke arah lantai, untuk mendarat dan berguling. balik = badannya terbalik.
function gepeng(b, f, balik = false) {
    const isi = b.slice(2);
    if (balik)
        isi.reverse();
    const tinggi = Math.max(1, Math.round(isi.length * f));
    return Array.from({ length: 20 }, (_, y) => (y < 20 - tinggi ? KOSONG : isi[Math.min(17, Math.floor(((y - (20 - tinggi) + 0.5) * 18) / tinggi))]));
}
// Merebah pelan-pelan sebelum gambar rebahan dipakai, dan sebaliknya.
const jongkok = (s, p = {}) => (0, rangka_1.rakit)({ hy: 4, mata: 'setengah', ...p }, s);
exports.jongkok = jongkok;
// Napas waktu rebahan: 0, setengah, penuh. Yang setengah hanya menaikkan bagian tengah punggung.
function rebahan(s, napas, muka, ujung = 0) {
    const [a, b] = [s.rebah[0], s.rebah[1]];
    const badan = napas >= 1 ? b : napas <= 0 ? a : a.map((r, y) => (y === 4 ? KOSONG : y < 8 ? b[y].slice(0, 13) + r.slice(13) : r));
    // Ujung ekornya berkedut naik satu piksel.
    const k = ujung ? badan.map((r, y) => (y < 13 || y > 17 ? r : r.slice(0, 12) + [...r.slice(12, 18)].map((c, i) => (badan[y + 1][12 + i] === '.' ? c : badan[y + 1][12 + i])).join('') + r.slice(18))) : badan;
    if (!muka)
        return k;
    // Ujung ekornya tetap di depan pipi.
    return (0, rangka_1.kepalaDi)(k, muka, 11, 3, { ...s, e: 1 }).map((r, y) => (y < 14 || y > 18 ? r : k[y].slice(0, 18) + r.slice(18)));
}
// Bintang berputar di atas kepala; yang di belakang kepala tidak digambar.
function keliling(s, b, i, n) {
    const isi = [0, 1, 2].flatMap((j) => {
        const a = (2 * Math.PI * (i / n + j / 3));
        return Math.sin(a) > -0.35 ? [[13 + 10 * Math.cos(a), 1.4 + 1.6 * Math.sin(a), exports.BINTANG]] : [];
    });
    return (0, exports.tanda)(s, b, ...isi);
}
const ANCANG = [
    { hy: 1 }, { hy: 2, mata: 'atas' }, { naik: -1, hy: 0 }, { naik: -2, mulut: 'senyum' }, { naik: -2, hy: -1, mulut: 'senyum' }, { naik: -2, hy: -1, mulut: 'senyum' }, { naik: -2, mulut: 'senyum' }, { naik: -1 }, { hy: 1 }, { hy: 2 }, { hy: 1 }, {},
];
const melompat = (i, s) => {
    const p = (0, exports.di)(ANCANG, i);
    const b = (0, rangka_1.rakit)(p, s);
    return p.naik ? (0, rangka_1.tambah)(b, [6 - p.naik, 19, ['d'.repeat(18 + 2 * p.naik)]]) : i === 8 || i === 9 ? (0, exports.tanda)(s, b, [0, 18, DEBU[0]], [26, 18, DEBU[0]]) : b;
};
exports.melompat = melompat;
// ---------- bola bulu, untuk gelinding dan salto ----------
// Badan digulung jadi bola bulu. Tiap piksel diputar balik ke koordinat bola, jadi putarannya mulus.
const R = 7.5;
const KUPING = [
    [[-7, -2.5], [-6.5, -8.5], [-1.5, -7]],
    [[7, -2.5], [6.5, -8.5], [1.5, -7]],
];
function diSegitiga(u, v, [a, b, c]) {
    const sisi = (p, q) => (u - q[0]) * (p[1] - q[1]) - (p[0] - q[0]) * (v - q[1]);
    const d = [sisi(a, b), sisi(b, c), sisi(c, a)];
    return !(d.some(n => n < 0) && d.some(n => n > 0));
}
// Warna bola di titik (u, v) sebelum diputar.
function warnaBola(u, v) {
    const r = Math.hypot(u, v);
    if (r > R) {
        if (!KUPING.some(k => diSegitiga(u, v, k)))
            return '.';
        return r > R + 2 ? 'o' : 'd';
    }
    if (r > R - 1)
        return 'o';
    const mata = Math.hypot(Math.abs(u) - 3, v + 1);
    if (mata < 0.9)
        return 'k';
    if (mata < 2)
        return 'y';
    if (Math.hypot(u, v - 1.8) < 0.9)
        return 'p';
    if ((u / 3.6) ** 2 + ((v - 3) / 2.4) ** 2 < 1)
        return Math.abs(u) < 1.6 && Math.abs(v - 3.6) < 0.6 ? 'k' : 'w';
    if (v > 2 && r > R - 2.8)
        return Math.floor((Math.atan2(v, u) + 7) * 3) % 2 ? 'd' : 'l';
    if (v < -3.5 && Math.floor((u + 21) / 2) % 2)
        return 'd';
    return 'g';
}
function bola(cx, sudut, gepengnya, cy = 10.5) {
    const cos = Math.cos(sudut);
    const sin = Math.sin(sudut);
    return Array.from({ length: 20 }, (_, y) => Array.from({ length: 40 }, (_, x) => {
        const dx = (x + 0.5 - cx) / gepengnya;
        const dy = y + 0.5 - cy;
        return warnaBola(dx * cos + dy * sin, dy * cos - dx * sin);
    }).join(''));
}
// Gelinding sampai nabrak pinggir layar. x dan jauh menentukan posisi bola di kanvas, supaya benar-benar menempel ke tepi.
function bingkaiGelinding(t, x, jauh, arah, jedot, d) {
    if (jedot) {
        if (jedot > 12) {
            // Penyok kena tembok, lalu mengembang lagi.
            const f = [0.75, 0.9, 0.8, 0.65, 0.6, 0.75][jedot - 13] ?? 0.75;
            const penyok = bola(arah === 1 ? 40 - R * f - 1 : R * f + 1, x / R, f, 12);
            return (0, rangka_1.tambah)(penyok, [arah === 1 ? 33 : 0, 1, DUAR]);
        }
        return pening(12 - jedot, { ...d, e: jedot > 11 ? 0.67 : 1, ekor: 0 });
    }
    const cx = 9 + 22 * (jauh > 0 ? Math.max(0, Math.min(1, x / jauh)) : 0);
    // Garis angin di belakang dan debu di bawahnya.
    const belakang = (n) => Math.round(cx - arah * (R + 3 + n)) - (arah === 1 ? 3 : 0);
    const angin = [[6, 0], [10, 3], [14, 1]].map(([y, g]) => [belakang(g + (t % 2)), y + 1, ['llll']]);
    return (0, rangka_1.tambah)(bola(cx, x / R, 1, 12), ...angin, [belakang(t % 3), 18, DEBU[t % 3]]);
}
// Kepala oleng memutar pelan, mata silang, bintang keliling.
const pening = (i, s) => keliling(s, (0, rangka_1.rakit)({ hx: (0, exports.ayun)(i, 18, 1.4), hy: 1 + (0, exports.ayun)(i, 18, 1, 4.5), mata: 'pusing', mulut: i % 18 < 9 ? 'datar' : 'biasa' }, s), i, 18);
exports.pening = pening;
// ---------- semua lakon ----------
const bolaDi = (i) => 12.5 - 8 * Math.cos((2 * Math.PI * i) / 24);
exports.KEGIATAN = {
    // Duduk biasa: berkedip sesekali lewat setengah terpejam. Ekornya mengibas pelan terus.
    diam: { n: 44, tempo: 1, sama: i => Math.min(i, 4), gambar: (i, s) => (0, rangka_1.rakit)({ mata: (0, exports.di)(['setengah', 'tutup', 'tutup', 'setengah', 'biasa'], Math.min(i, 4)) }, s) },
    // Langkah: empat bingkai asli, ekornya diayun sendiri supaya tidak kaku atau melompat.
    jalan: { n: 8, tempo: 2, gambar: (i, s) => (s.e < 1 ? (0, exports.menoleh)(s) : langkah(i, s)) },
    makan: {
        n: 64, tempo: 2,
        gambar: (i, s) => {
            const j = i % 16;
            const hy = (0, exports.di)([0, 1, 2, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0], j);
            const b = (0, rangka_1.rakit)({ hy, mata: j > 1 && j < 7 ? 'bawah' : (0, exports.di)(['biasa', 'biasa', 'setengah', 'senang', 'senang', 'senang', 'senang', 'setengah'], j), mulut: j === 2 || j === 3 ? 'mangap' : j === 4 ? 'bicara' : j > 5 && j < 15 ? (j % 4 < 2 ? 'kunyahKiri' : 'kunyahKanan') : 'biasa' }, s);
            // Ikannya habis sedikit demi sedikit, tepat waktu dicaplok.
            const sisa = Math.min(3, Math.floor(i / 16) + (j > 3 ? 1 : 0));
            const y = 16 + (0, exports.masuk)(s, 4);
            return (0, rangka_1.tambah)(b, ...(i >= 52 ? [] : [[9, y - 1, [IKAN[sisa]]]]), [7, y, MANGKUK]);
        },
    },
    // Tidur: napas empat tahap, ujung ekor berkedut dua kali tiap putaran.
    tidur: { n: 48, tempo: 1, sama: i => ((0, exports.di)([0, 0, 1, 2, 2, 1], Math.floor(i / 8)) * 2 + (i >= 34 && i < 42 && i % 4 < 2 ? 1 : 0)), gambar: (i, s) => (s.e < 1 ? (0, exports.jongkok)(s) : rebahan(s, Math.floor(i / 2) / 2, undefined, i % 2)) },
    selimut: {
        n: 48, tempo: 1, sama: i => (0, exports.di)([0, 0, 1, 2, 2, 1], Math.floor(i / 8)),
        gambar: (i, s) => {
            if (s.e < 1)
                return (0, exports.jongkok)(s);
            const kain = ['...ooooooooooooooo..', ...Array.from({ length: 7 }, (_, y) => `o${(y % 3 === 1 ? 's'.repeat(20) : 'nnsnnnsnnnsnnnsnnnsn').slice(0, 18)}o`), 'oooooooooooooooooooo'];
            return (0, rangka_1.tambah)(rebahan(s, i / 2), [0, i === 2 ? 10 : 11, i === 2 ? [...kain.slice(0, 2), ...kain.slice(1)] : kain]);
        },
    },
    // Menguap: mulut membuka bertahap sambil kepala mendongak, ditahan, lalu menutup dan mengecap.
    nguap: {
        n: 15, tempo: 2,
        gambar: (i, s) => (0, rangka_1.rakit)((0, exports.di)([
            { mata: 'setengah' }, { mata: 'setengah', mulut: 'bicara' }, { mata: 'tutup', mulut: 'mangap', hy: -1, kuping: 1 }, { mata: 'rapat', mulut: 'lebar', hy: -1, kuping: 1 }, { mata: 'rapat', mulut: 'lebar', hy: -2, kuping: 1 }, { mata: 'rapat', mulut: 'lebar', hy: -2, kuping: 2 },
            { mata: 'rapat', mulut: 'lebar', hy: -2, kuping: 2 }, { mata: 'rapat', mulut: 'lebar', hy: -1, kuping: 1 }, { mata: 'tutup', mulut: 'mangap', hy: -1 }, { mata: 'tutup', mulut: 'bicara' }, { mata: 'tutup', hy: 1 }, { mata: 'tutup', mulut: 'jilatKanan', hy: 1 }, { mata: 'setengah', mulut: 'jilatKiri' }, { mata: 'setengah' }, { mata: 'setengah' },
        ], i), s),
    },
    // Mandi: jilat telapak tiga kali, lalu telapaknya diusapkan ke pipi sampai telinga.
    jilat: {
        n: 24, tempo: 2,
        gambar: (i, s) => {
            if (i < 13) {
                const f = i % 4;
                return (0, rangka_1.rakit)({ kiri: [12, 15 - (0, exports.di)([0, 1, 1, 0], f)], hy: (0, exports.di)([0, 1, 1, 0], f), miring: -1, mata: 'tutup', mulut: f === 1 || f === 2 ? 'lidah' : 'datar' }, s);
            }
            const y = (0, exports.di)([13, 11, 9, 7, 6, 6, 8, 10, 12, 14, 15], i - 13);
            return (0, rangka_1.rakit)({ kiri: [(0, exports.di)([10, 8, 7, 6, 6, 6, 7, 7, 8, 10, 12], i - 13), y], miring: -1, hy: 1, mata: 'tutup', kuping: 0, mulut: 'biasa' }, s);
        },
    },
    // Ekornya melambai lebar dari tegak sampai rebah; matanya ikut, sesekali ditepuk.
    ekor: {
        n: 24, tempo: 1,
        gambar: (i, s) => {
            const a = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / 24); // 0 = tegak, 1 = rebah
            return denganEkor({ fx: Math.round(1 + a), mata: a < 0.5 ? 'kanan' : 'bawah', mulut: a > 0.8 ? 'senyum' : 'biasa', kuping: a > 0.8 ? -1 : 0 }, s, [33 + a, 18.5 - a], [35.5 + 0.8 * a, 5.5 + 10.5 * a]);
        },
    },
    // Dibangunkan: alis turun, telinga rebah, badan menegang, ekor mengibas cepat.
    ngambek: { n: 16, tempo: 1, gambar: (i, s) => (0, rangka_1.rakit)({ alis: 'galak', kuping: 1, hy: (0, exports.di)([0, 0, 1, 1], i >> 2), mulut: i > 5 && i < 12 ? 'gigi' : 'manyun', ekor: (0, exports.di)([0, 1, 2, 1, 0, -1, -2, -1], i) }, s) },
    // Garuk pipi sambil merem, tanda tanya naik turun.
    mikir: { n: 12, tempo: 2, gambar: (i, s) => (0, exports.tanda)(s, (0, rangka_1.rakit)({ kanan: [23, 11 + (0, exports.di)([0, 1, 0, -1], i)], miring: 1, mata: i < 9 ? 'tutup' : 'setengah', mulut: 'datar' }, s), [31, (0, exports.di)([0, 0, 1, 1, 1, 0], i >> 1), TANYA]) },
    loncat: { n: 12, tempo: 1, gambar: exports.melompat },
    // Kepala turun, kaki depan meluncur ke depan, menguap di ujung regangan, lalu balik lagi.
    ngulet: {
        n: 20, tempo: 2,
        gambar: (i, s) => {
            const hy = (0, exports.di)([0, 1, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 2, 1, 0, 0], i);
            const jauh = Math.round((hy / 4) * s.e * 3);
            const b = (0, rangka_1.rakit)({ hy, mata: hy > 1 ? (i > 5 && i < 13 ? 'rapat' : 'tutup') : 'setengah', mulut: i > 5 && i < 12 ? 'mangap' : i === 5 || i === 12 ? 'bicara' : 'biasa', kuping: i > 5 && i < 13 ? 1 : 0 }, s);
            return hy && s.e > 0.5 ? (0, rangka_1.tambah)(b, [3 - jauh, 16, exports.PAW], [20 + jauh, 16, exports.PAW]) : b;
        },
    },
    // Bola digulirkan bolak-balik antara dua kaki depan; matanya mengikuti.
    bola: {
        n: 24, tempo: 1,
        gambar: (i, s) => {
            const x = bolaDi(i);
            const kiri = x < 9;
            const b = (0, rangka_1.rakit)({ hy: 1, fx: Math.round((x - 12.5) / 5), mata: 'bawah', ...(kiri ? { kiri: [x - 0.5, 15] } : x > 16 ? { kanan: [x + 5, 15] } : {}) }, s);
            return (0, rangka_1.tambah)(b, [x, 15 + (0, exports.masuk)(s, 6), exports.BOLA[Math.floor(x / 2) % 2]]);
        },
    },
    ngetik: {
        n: 8, tempo: 1,
        gambar: (i, s) => {
            const turun = (0, exports.masuk)(s, 6);
            const b = (0, rangka_1.tambah)((0, rangka_1.rakit)({ mata: 'bawah', hy: (0, exports.di)([0, 0, 0, 0, 1, 1, 1, 1], i) }, s), [3, 15 + turun, KIBOR]);
            return (0, rangka_1.tambah)(b, [6, 14 - (0, exports.di)([0, 1, 2, 1, 0, 0, 0, 0], i) + turun, exports.PAW], [18, 14 - (0, exports.di)([0, 0, 0, 0, 0, 1, 2, 1], i) + turun, exports.PAW]);
        },
    },
    // Bergoyang kiri kanan, tangan naik bergantian mengikuti irama.
    joget: {
        n: 16, tempo: 1,
        gambar: (i, s) => {
            const a = Math.sin((2 * Math.PI * i) / 16);
            const b = (0, rangka_1.rakit)({ hx: Math.round(2 * a), hy: i % 8 < 4 ? 0 : 1, miring: Math.round(a), mata: 'senang', mulut: 'senyum', ekor: Math.round(2 * a), ...(a > 0.2 ? { kanan: [27, 17 - 9 * a] } : a < -0.2 ? { kiri: [3, 17 + 9 * a] } : {}) }, s);
            return (0, exports.tanda)(s, b, [31, (0, exports.di)([1, 1, 0, 0, 0, 1, 1, 1], i >> 1), exports.NADA]);
        },
    },
    // Melonjak, mata membelalak, telinga tegak, lalu gemetar sebentar.
    kaget: {
        n: 14, tempo: 1,
        gambar: (i, s) => {
            const naik = (0, exports.di)([-1, -2, -2, -2, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0], i);
            return (0, exports.tanda)(s, (0, rangka_1.rakit)({ naik, kuping: -1, mata: 'melotot', mulut: 'mangap', hy: i === 5 ? 1 : 0, hx: i > 6 && i < 12 ? (i % 2 ? 1 : 0) : 0, ekor: i % 2 ? 1 : 0 }, s), [32, i < 6 ? 0 : 1, exports.SERU]);
        },
    },
    // Muncul pelan dari bawah, lirik kiri kanan, kedip, lalu turun lagi.
    ngintip: {
        n: 30, tempo: 2,
        gambar: (i, s) => {
            const turun = (0, exports.di)([12, 10, 9, 8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 9, 10, 12, 13, 14, 14, 13], i);
            if (s.e < 1)
                return (0, exports.geser)((0, rangka_1.rakit)({ ekor: 'tanpa' }, { ...s, e: 1 }), Math.round(12 * s.e));
            const mata = i < 6 ? 'biasa' : i < 10 ? 'kiri' : i < 15 ? 'kanan' : i === 17 || i === 19 ? 'setengah' : i === 18 ? 'tutup' : 'biasa';
            const b = (0, exports.geser)((0, rangka_1.rakit)({ ekor: 'tanpa', mata, fx: i > 5 && i < 10 ? -1 : i > 9 && i < 15 ? 1 : 0 }, s), turun);
            const paw = Math.max(17, turun + 7);
            return (0, rangka_1.tambah)(b, [2, paw, exports.PAW], [21, paw, exports.PAW]);
        },
    },
    kupu: { n: 32, tempo: 2, serempak: true, gambar: (i, s) => kupuKupu((0, rangka_1.rakit)({ fx: (0, exports.ayun)(i, 32, 2, 4) > 0 ? 2 : 1, mata: 'atas', miring: (0, exports.ayun)(i, 32, 0.8), kuping: i % 16 < 3 ? -1 : 0, mulut: i % 16 > 11 ? 'bicara' : 'biasa' }, s), i, s) },
    // Duduk di dalam kardus: tenggelam pelan, nongol lagi, berkedip.
    kardus: {
        n: 32, tempo: 2,
        gambar: (i, s) => {
            const hy = (0, exports.di)([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0], i);
            const mata = i === 5 || i === 7 ? 'setengah' : i === 6 ? 'tutup' : hy === 3 ? (i < 20 ? 'kiri' : 'kanan') : 'biasa';
            const y = 13 + (0, exports.masuk)(s, 7);
            return (0, rangka_1.tambah)((0, rangka_1.rakit)({ ekor: s.e < 1 ? undefined : 'tanpa', hy, mata }, s), [0, y, KARDUS], [4, y - 1, exports.PAW], [19, y - 1, exports.PAW]);
        },
    },
    // Mug diangkat, diseruput, diturunkan lagi.
    kopi: {
        n: 30, tempo: 2,
        gambar: (i, s) => {
            const naik = (0, exports.di)([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0], i);
            const y = 14 - naik + (0, exports.masuk)(s, 6);
            const b = (0, rangka_1.rakit)({ mata: naik > 2 ? 'tutup' : naik ? 'setengah' : i > 21 ? 'senang' : 'bawah', hy: naik > 2 ? -1 + (i % 4 < 2 ? 0 : 1) : 0, mulut: i > 21 ? 'senyum' : 'biasa' }, s);
            const c = (0, rangka_1.tambah)(b, [11, y, exports.MUG], [7, y + 2, exports.PAW], [18, y + 2, exports.PAW]);
            return naik ? c : (0, exports.tanda)(s, c, [12, 11, exports.UAP[(i >> 1) % 4]]);
        },
    },
    // Rebah menyamping, terbalik, kaki menggapai, lalu bangun lagi.
    guling: { n: 28, tempo: 1, gambar: (i, s) => (s.e < 1 ? (0, exports.jongkok)(s) : berguling(i, s)) },
    // Ekor sendiri keinjak: kaki diangkat, BRAK, loncat, lalu ujungnya yang bengkak ditiup.
    injak: { n: 50, tempo: 1, gambar: (i, s) => keinjak(i, s) },
    // Panci jatuh ke kepala, mental ke samping, lalu pening dan mengusap benjol.
    kepentok: {
        n: 48, tempo: 1,
        gambar: (i, s) => {
            if (i < 6)
                return (0, rangka_1.tambah)((0, rangka_1.rakit)({ mata: i > 1 ? 'atas' : 'biasa', kuping: i > 2 ? 1 : 0 }, s), [7, -6 + i, PANCI]);
            if (i < 12) {
                const j = i - 6;
                const hy = (0, exports.di)([1, 3, 4, 3, 2, 1], j);
                const panci = j < 2 ? [7, hy - 1, PANCI] : [7 + 5 * (j - 1), (0, exports.di)([0, 0, -1, -2, -1, 1], j), PANCI];
                return (0, rangka_1.tambah)((0, rangka_1.rakit)({ hy, mata: 'rapat', mulut: 'gigi', kuping: 2 }, s), panci, ...(j < 3 ? [[2, 0, exports.BINTANG], [25, 0, exports.BINTANG]] : []));
            }
            const j = i - 12;
            const usap = Math.min(1, j / 4, (35 - j) / 4);
            const b = (0, rangka_1.rakit)({ hx: (0, exports.ayun)(j, 18, 1), hy: 1, mata: j < 18 ? 'pusing' : 'rapat', mulut: 'manyun', kanan: usap > 0.2 ? [22 - 4 * usap + (0, exports.ayun)(j, 6, 1), 17 - 12 * usap] : undefined }, s);
            return keliling(s, (0, rangka_1.tambah)(b, [13 + (0, exports.ayun)(j, 18, 1), 3, ['.pp.', 'pppp']]), j, 18);
        },
    },
    // Dari video "manul flip": rebahan, bangun, nyungsep kepala duluan, jungkir, mendarat telentang.
    flip: { n: 50, tempo: 1, gambar: (i, s) => (s.e < 1 ? (0, exports.jongkok)(s) : salto(i, s)) },
};
// Badan dengan ekor yang dilengkungkan bebas. Selama peralihan, lengkungnya bergerak dari bentuk ekor duduk.
function denganEkor(p, s, lewat, ke, lain = {}) {
    const b = (0, rangka_1.rakit)({ ...p, ekor: 'tanpa' }, s);
    if (s.e < 0.5)
        return (0, rangka_1.rakit)(p, s);
    const dari = (a, z) => [a[0] + (z[0] - a[0]) * s.e, a[1] + (z[1] - a[1]) * s.e];
    const lengkung = [[24, 17 + Math.round((p.naik ?? 0) * s.e)], dari([40, 18], lewat), dari([33.5, 8.5], ke), lain.ujung];
    return lain.depan ? (0, rangka_1.ekorLengkung)(b, ...lengkung) : (0, rangka_1.tambah)((0, rangka_1.ekorLengkung)(b.map(() => KOSONG), ...lengkung), [0, 0, b]);
}
// Peralihan ke jalan: mukanya menoleh dulu ke arah tujuan.
const menoleh = (s) => (0, rangka_1.rakit)({ fx: s.kiri ? -3 : 3, hx: s.kiri ? -1 : 2, hy: 1 }, s);
exports.menoleh = menoleh;
function langkah(i, s) {
    const kaki = s.jalan[i % 4];
    // Badan bingkai ke-4 sama dengan ke-2; ekornya memakai yang sejajar supaya tidak meloncat.
    const b = i % 4 === 3 ? kaki.map((r, y) => (y < 13 ? s.jalan[1][y] : r)) : kaki;
    const goyang = (0, exports.di)([0, 0, 1, 1, 0, 0, -1, -1], i);
    if (!goyang)
        return b;
    // Ujung ekor (kolom 0-6) naik turun satu piksel, pangkalnya diam.
    return b.map((r, y) => (y > 10 ? r : (b[y + goyang] ?? KOSONG).slice(0, 7) + r.slice(7)));
}
function kupuKupu(b, i, s) {
    const a = (2 * Math.PI * i) / 32;
    return (0, rangka_1.tambah)(b, [30 + 3 * Math.cos(a) + (0, exports.masuk)(s, 8), 1.5 + 1.5 * Math.sin(2 * a), SAYAP[i % 4]]);
}
// Telentang: kaki depan menggapai-gapai bergantian.
function telentang(i, s, muka = { mata: 'senang', mulut: 'senyum' }) {
    const b = gepeng((0, rangka_1.rakit)(muka, { ...s, e: 1 }), 1, true);
    return (0, rangka_1.tambah)(b, [4, 1 + (0, exports.ayun)(i, 12, 1), exports.PAW], [19, 1 - (0, exports.ayun)(i, 12, 1), exports.PAW]);
}
function berguling(i, s) {
    const senang = { mata: 'senang', mulut: 'senyum' };
    const berdiri = (f, condong) => gepeng((0, rangka_1.rakit)({ ...senang, condong }, s), f);
    if (i < 4)
        return berdiri((0, exports.di)([1, 0.9, 0.7, 0.5], i), (0, exports.di)([2, 4, 6, 6], i));
    if (i < 6)
        return gepeng(telentang(0, s), (0, exports.di)([0.5, 0.8], i - 4));
    if (i < 22)
        return telentang(i - 6, s);
    if (i < 24)
        return gepeng(telentang(0, s), (0, exports.di)([0.8, 0.5], i - 22));
    return berdiri((0, exports.di)([0.5, 0.7, 0.9, 1], i - 24), (0, exports.di)([-5, -4, -2, 0], i - 24));
}
function keinjak(i, s) {
    const dengan = (p, lewat, ke, ujung = 'k') => denganEkor(p, s, lewat, ke, { ujung });
    // Kaki diangkat pelan, ekornya tergeletak di lantai.
    if (i < 10) {
        const y = (0, exports.di)([16, 14, 12, 10, 9, 8, 8, 8, 8, 9], i);
        return dengan({ kanan: [Math.min(31, 22 + i * 1.5), y], mulut: 'senyum', mata: i > 5 ? 'kanan' : 'biasa' }, [30, 17], [37, 17]);
    }
    if (i < 14)
        return (0, rangka_1.tambah)(dengan({ kanan: [32, 16], mata: 'bulat', mulut: i > 11 ? 'bicara' : 'senyum' }, [30, 18], [37, 17]), ...(i > 11 ? [[35, 6, exports.SERU]] : []));
    if (i < 27) {
        const j = i - 14;
        const naik = (0, exports.di)([-1, -2, -2, -2, -1, 0, -1, -2, -2, -2, -1, 0, 0], j);
        return (0, rangka_1.tambah)(dengan({ naik, mata: 'melotot', mulut: 'lebar', kuping: -1 }, [33, 15 + naik], [32 + (j % 2), 6 + naik], 'm'), [37, 0, exports.SERU]);
    }
    // Ujungnya yang merah ditiup.
    const j = i - 27;
    const b = dengan({ fx: 3, mata: j % 12 < 6 ? 'setengah' : 'tutup', alis: 'sedih', mulut: j % 12 < 6 ? 'bicara' : 'biasa' }, [36, 17], [33, 8], j % 6 < 3 ? 'm' : 'p');
    return j % 12 < 6 ? (0, rangka_1.tambah)(b, [28 + (j % 3), 12, ['w.w']], [28 + ((j + 1) % 3), 14, ['.w']]) : (0, rangka_1.tambah)(b, [6, 12 + Math.floor((j % 12) / 3), ['b', 'b']]);
}
function salto(i, s) {
    if (i < 6)
        return rebahan(s, 0);
    if (i < 9)
        return (0, exports.jongkok)({ ...s, e: 1 }, { hy: 6 - (i - 4) * 1 });
    if (i < 13)
        return (0, rangka_1.rakit)({ hy: (0, exports.di)([1, 2, 3, 4], i - 9), condong: (0, exports.di)([0, 2, 4, 6], i - 9), mata: 'rapat' }, s);
    if (i < 27) {
        // Bola berputar satu putaran penuh di udara, naik lalu turun, berhenti tepat terbalik.
        const n = (i - 13) / 13;
        return bola(14 + 5 * Math.sin(Math.PI * n), 3 * Math.PI * n, 1, 12 - 3.5 * Math.sin(Math.PI * n));
    }
    if (i < 30)
        return (0, rangka_1.tambah)(gepeng(telentang(0, s, { mata: 'bulat' }), (0, exports.di)([0.7, 0.85, 1], i - 27)), [0, 17, DEBU[i - 27]], [30, 17, DEBU[i - 27]]);
    if (i < 46)
        return telentang(i - 30, s, { mata: i < 36 ? 'bulat' : i < 37 ? 'setengah' : 'tutup' });
    return i < 49 ? gepeng(telentang(0, s, { mata: 'tutup' }), (0, exports.di)([0.85, 0.65, 0.5], i - 46)) : (0, exports.jongkok)(s, { mata: 'tutup' });
}
// Satu bingkai apa adanya, tanpa simpanan; panggung.ts yang menyimpannya.
function gerak(nama, t, d) {
    const l = exports.KEGIATAN[nama];
    return l.gambar(Math.floor(t / l.tempo) % l.n, { ...d, e: 1, ekor: 0 });
}
