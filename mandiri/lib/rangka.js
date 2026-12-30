"use strict";
// Rangka gambar manul: kepala, muka, badan, tangan, dan ekor sebagai bagian terpisah yang dirakit jadi satu bingkai.
// Semua potongannya diambil dari pose duduk yang asli, jadi proporsi dan warnanya selalu sama. Fungsi di sini murni.
Object.defineProperty(exports, "__esModule", { value: true });
exports.gelap = exports.ayunan = exports.cermin = void 0;
exports.tambah = tambah;
exports.kibas = kibas;
exports.kepalaDi = kepalaDi;
exports.rakit = rakit;
exports.ekorLengkung = ekorLengkung;
// 5x5, menempati baris 7-11. '.' = bulu di bawahnya.
const MATA = {
    biasa: ['.ooo.', 'oyyyo', 'ywkyy', 'ykkky', '.aaa.'],
    kiri: ['.ooo.', 'oyyyo', 'wkyyy', 'kkkyy', '.aaa.'],
    kanan: ['.ooo.', 'oyyyo', 'yywky', 'yykkk', '.aaa.'],
    atas: ['.ooo.', 'oywko', 'ykkky', 'yyyyy', '.aaa.'],
    atasKiri: ['.ooo.', 'owkyo', 'kkkyy', 'yyyyy', '.aaa.'],
    atasKanan: ['.ooo.', 'oyywk', 'yykkk', 'yyyyy', '.aaa.'],
    bawah: ['.ooo.', 'oyyyo', 'yyyyy', 'ywkyy', '.kkk.'],
    // The heavy lid is fur, so a sleepy eye reads as an eye and not as a black bar.
    setengah: ['.ooo.', 'ofhfo', 'ooooo', 'ykkky', '.aaa.'],
    hampir: ['.....', '.fff.', 'offfo', 'ookoo', '.aaa.'],
    tutup: ['.....', '.....', 'o...o', '.ooo.', '.....'],
    senang: ['.....', '..o..', '.o.o.', 'o...o', '.....'],
    rapat: ['.....', '.oo..', '...oo', '.oo..', '.....'],
    sipit: ['.....', 'ooooo', 'ywkyy', 'ooooo', '.....'],
    bulat: ['.ooo.', 'okkko', 'kwwkk', 'kwkkk', '.kkk.'],
    melotot: ['oyyyo', 'yyyyy', 'yywky', 'yykky', 'oyyyo'],
    berkaca: ['.ooo.', 'okkko', 'kwwkk', 'kkkwk', '.kkk.'],
    pusing: ['.....', 'o...o', '.o.o.', '..o..', '.o.o.'],
    nyala: ['.yyy.', 'yyyyy', 'yykyy', 'yykyy', '.yyy.'],
    cinta: ['.....', 'mm.mm', 'mmmmm', '.mmm.', '..m..'],
};
const HIDUNG = ['...wwww...', '.wwwppwww.'];
// 10 piksel lebar, baris 12-14 (baris keempat = dagu).
const MULUT = {
    biasa: ['wwwwoowwww', 'wwoowwooww', 'wwwwwwwwww'],
    bicara: ['wwwwoowwww', 'wwwokkowww', 'wwwwoowwww'],
    mangap: ['wwwkkkkwww', 'wwkkppkkww', 'wwwkkkkwww'],
    lebar: ['wwkkkkkkww', 'wkkkkkkkkw', 'wkkppppkkw', '.wkppppkw.'],
    senyum: ['wowwoowwow', 'wwoowwooww', 'wwwwwwwwww'],
    nyengir: ['oooooooooo', 'owwowwowwo', 'woooooooow'],
    manyun: ['wwwwoowwww', 'wwwoooowww', 'wwowwwwoww'],
    lidah: ['wwwwoowwww', 'wwoppppoww', 'wwwppppwww', '.lwwppwwl.'],
    gigi: ['wkkkkkkkkw', 'wkwkkkkwkw', 'wwkppppkww'],
    datar: ['wwwwoowwww', 'wwooooooww', 'wwwwwwwwww'],
    kunyahKiri: ['wwwwoowwww', 'woooowwwww', 'wwwwwwwwww'],
    kunyahKanan: ['wwwwoowwww', 'wwwwwoooow', 'wwwwwwwwww'],
    jilatKiri: ['wppwoowwww', 'wppowwooww', 'wwwwwwwwww'],
    sinis: ['wwwwoowwow', 'wwwwwwooww', 'wwwooowwww'],
    siul: ['wwwwoowwww', 'wwwwkkwwww', 'wwwwkkwwww'],
    jilatKanan: ['wwwwoowppw', 'wwoowwoppw', 'wwwwwwwwww'],
};
const ALIS = { galak: [[5, 5, 'oooo'], [7, 6, 'oooo'], [7, 7, 'ooooo']], sedih: [[8, 5, 'oo'], [6, 6, 'ooo']] };
// Kalau matanya menyipit atau terpejam, alisnya cukup satu garis tipis supaya tidak jadi gumpalan hitam.
const ALIS_TIPIS = { galak: [[6, 6, 'oo'], [8, 7, 'oo']], sedih: ALIS.sedih };
const KAKI_DEPAN = { kiri: [7, 17], kanan: [22, 17] };
const BAHU = { kiri: [8, 16], kanan: [21, 16] };
const TELAPAK = ['.ooo.', 'owwwo', 'owwwo', '.ooo.'];
const BANTALAN = ['.ooo.', 'owpwo', 'opppo', '.ooo.']; // raised beside the head: the pads show
const cermin = (pola) => pola.map(r => [...r].reverse().join(''));
exports.cermin = cermin;
const kosong = () => Array.from({ length: 20 }, () => Array(40).fill('.'));
const taruh = (k, x, y, c) => {
    if (c !== '.' && y >= 0 && y < 20 && x >= 0 && x < 40)
        k[y][x] = c;
};
function cap(k, x, y, pola) {
    pola.forEach((r, j) => [...r].forEach((c, i) => taruh(k, x + i, y + j, c)));
}
const jadi = (k) => k.map(r => r.join(''));
const buka = (b) => b.map(r => [...r]);
// Tempelan di atas bingkai jadi.
function tambah(b, ...isi) {
    const k = buka(b);
    for (const [x, y, pola] of isi)
        cap(k, Math.round(x), Math.round(y), pola);
    return jadi(k);
}
// Kepala tanpa muka, 29 kolom, baris 2-14.
function kepalaPolos(duduk, belakang) {
    return duduk.slice(2, 15).map((r, i) => {
        const y = i + 2;
        const isi = r.slice(0, y === 14 ? 28 : 29);
        if (y < 7)
            return isi;
        return isi.slice(0, 6) + (belakang && y % 3 === 0 ? 'ggdddggggddddgggdd' : 'g'.repeat(18)) + isi.slice(24);
    });
}
function kepala(o, duduk) {
    const k = kosong();
    cap(k, 0, 2, kepalaPolos(duduk, !!o.belakang));
    const fx = o.fx ?? 0;
    const fy = o.fy ?? 0;
    if (!o.belakang) {
        // Muka yang menoleh tidak boleh keluar dari garis pinggir kepala.
        const pasang = (x, y, pola) => pola.forEach((r, j) => [...r].forEach((c, i) => {
            const px = x + i + fx;
            if (px >= 4 && px <= 25)
                taruh(k, px, y + j + fy, c);
        }));
        // Cheek stripes, one of the things that make a manul a manul.
        pasang(5, 12, ['dd', '.dd']);
        pasang(23, 12, ['.dd', 'dd']);
        pasang(6, 7, MATA[o.mata ?? 'biasa']);
        pasang(19, 7, MATA[o.mataKanan ?? o.mata ?? 'biasa']);
        pasang(10, 10, HIDUNG);
        const mulut = MULUT[o.mulut ?? 'biasa'];
        pasang(10, 12, mulut);
        pasang(10, 15, [mulut[3] ?? '.lwwwwwwl.']);
        for (const [x, y, s] of o.alis ? (/setengah|hampir|sipit|tutup|senang|rapat/.test(o.mata ?? '') ? ALIS_TIPIS : ALIS)[o.alis] : []) {
            pasang(x, y, [s]);
            pasang(30 - x - s.length, y, [s]);
        }
        if (o.pipi)
            for (const x of [6, 21])
                pasang(x, 12, ['ppp']);
    }
    // Telinga: tiap sisi digeser sendiri, bagian bawahnya tetap menyambung.
    const telinga = (dari, sampai, n) => {
        if (!n)
            return;
        for (let x = dari; x <= sampai; x++) {
            const kolom = [2, 3, 4, 5].map(y => k[y][x]);
            if (n < 0)
                for (let y = 1; y < 5; y++)
                    k[y][x] = kolom[y - 1];
            else
                for (let y = 2; y <= 5; y++)
                    k[y][x] = y - n >= 2 ? kolom[y - n - 2] : y >= 4 && x > 7 && x < 22 ? kolom[y - 2] : '.';
        }
    };
    telinga(2, 8, o.kuping ?? 0);
    telinga(21, 27, o.kupingKanan ?? o.kuping ?? 0);
    return k;
}
// Miringnya kepala: tiap kolom turun atau naik. Mata dan hidung tetap utuh.
function turunKolom(x, m) {
    const jauh = Math.abs(x - 14.5);
    const besar = Math.abs(m) >= 2 ? (jauh > 4 ? 2 : jauh > 2 ? 1 : 0) : m && jauh > 3 ? 1 : 0;
    return besar * (x < 14.5 ? -1 : 1) * Math.sign(m);
}
// An arm: a furry curve from the shoulder to the paw, the elbow bent outwards and down. Shaded on its far side, one stripe above the wrist.
function lengan(k, [ax, ay], [bx, by]) {
    const jauh = Math.hypot(bx - ax, by - ay) || 1;
    const luar = bx < 14.5 ? -1 : 1;
    const siku = [(ax + bx) / 2 + luar * Math.min(2.5, jauh / 5), (ay + by) / 2 + Math.min(1.5, jauh / 8)];
    const lengkung = (u, n) => (1 - u) ** 2 * (n ? ay : ax) + 2 * u * (1 - u) * siku[n] + u * u * (n ? by : bx);
    const titik = Array.from({ length: 17 }, (_, i) => [lengkung(i / 16, 0), lengkung(i / 16, 1)]);
    for (let y = 0; y < 20; y++)
        for (let x = 0; x < 40; x++) {
            let d = 99;
            let di = 0;
            titik.forEach((t, i) => { const n = Math.hypot(x - t[0], y - t[1]); if (n < d)
                [d, di] = [n, i]; });
            const u = di / 16;
            const ujung = (1 - u) * jauh;
            if (d <= 1.45)
                taruh(k, x, y, u * jauh > 3 && ujung > 3 && ujung < 4.6 ? 'd' : (x - titik[di][0]) * luar > 0.8 ? 'f' : 'g');
            // No line near the shoulder, so the arm grows out of the body.
            else if (d <= 2.3 && (u * jauh > 3 || k[y][x] === '.'))
                taruh(k, x, y, 'o');
        }
    cap(k, Math.round(bx) - 2, Math.round(by) - 2, by < 12 && (bx < 5 || bx > 25) ? BANTALAN : TELAPAK);
}
const KAKI = {
    biasa: ['ohggollllllllllogggo', 'owwwo.oooooooo.owwwo', '.ooo............ooo.'],
    rapat: ['oggggggggggggggggggo', '.oggowwwoowwwoggggo.', '..oooooooooooooooo..'],
    lipat: ['oggggggggggggggggggo', 'ogggllllllllllllgggo', '.oooooooooooooooooo.'],
};
const DADA = ['offffflwwwwwwlfffffo', 'ohggggllllllllggggfo'];
const EKOR_MULAI = (y) => (y < 14 ? 29 : y === 14 ? 28 : 25);
// Ekor duduk mengibas: ujungnya bergeser paling jauh, pangkalnya tetap.
function kibas(baris, ayun) {
    if (!ayun)
        return baris;
    return baris.map((r, y) => {
        const jauh = y > 13 ? 0 : Math.round((ayun * (14 - Math.max(7, y))) / 7);
        if (!jauh)
            return r;
        const hasil = [...r.slice(0, 29).padEnd(40, '.')];
        for (let x = 29; x < 40; x++) {
            const c = r[x];
            if (c !== '.' && x + jauh < 40 && x + jauh >= 29)
                hasil[x + jauh] = c;
        }
        return hasil.join('');
    });
}
const AYUNAN = [0, 1, 2, 1, 0, -1, -2, -1];
const ayunan = (t, tempo = 4) => AYUNAN[Math.floor(t / tempo) % 8];
exports.ayunan = ayunan;
// Muka dan sikap kepala setelah peralihan dihitung.
function hitungMuka(p, e) {
    const skala = (n) => Math.round((n ?? 0) * e);
    // Mata dan mulut berganti di tengah peralihan; mata yang terpejam lewat setengah tertutup dulu.
    const mataKini = (m) => (e === 1 || !m ? m : e < 0.4 ? 'biasa' : /tutup|senang|rapat|sipit|hampir/.test(m) ? (e < 0.7 ? 'setengah' : m === 'sipit' ? m : 'hampir') : m);
    return {
        ...p,
        hx: skala(p.hx),
        hy: skala(p.hy),
        miring: skala(p.miring),
        fx: skala(p.fx),
        fy: skala(p.fy),
        mata: mataKini(p.mata),
        mataKanan: mataKini(p.mataKanan),
        mulut: e < 0.6 ? 'biasa' : p.mulut,
        alis: e < 0.6 ? undefined : p.alis,
        pipi: p.pipi && e >= 0.6,
        kuping: skala(p.kuping),
        kupingKanan: p.kupingKanan === undefined ? undefined : skala(p.kupingKanan),
        belakang: p.belakang && e >= 0.6,
    };
}
function pasangKepala(k, o, duduk, geserX, geserY) {
    const kep = kepala(o, duduk);
    for (let y = 0; y < 20; y++)
        for (let x = 0; x < 30; x++)
            taruh(k, x + (o.hx ?? 0) + geserX(y), y + (o.hy ?? 0) + geserY + turunKolom(x, o.miring ?? 0), kep[y][x]);
}
// Kepala duduk ditaruh di gambar lain, misalnya waktu rebahan.
function kepalaDi(b, p, dx, dy, s) {
    const k = buka(b);
    pasangKepala(k, hitungMuka(p, s.e), s.duduk, () => dx, dy);
    return jadi(k);
}
function rakit(p, s) {
    const { e } = s;
    const skala = (n) => Math.round((n ?? 0) * e);
    const naik = skala(p.naik);
    const bx = skala(p.bx);
    const condong = (p.condong ?? 0) * e;
    const geserBaris = (y) => bx + Math.round(((19 - y) * condong) / 17);
    const k = kosong();
    // Ekor paling belakang; ujungnya mengayun paling jauh, pangkalnya tetap.
    if (p.ekor !== 'tanpa') {
        const sumber = kibas(s.duduk, p.ekor ?? s.ekor);
        for (let y = 0; y < 20; y++)
            for (let x = EKOR_MULAI(y); x < 40; x++)
                taruh(k, x, y + naik, sumber[y][x]);
        taruh(k, 27, 14 + naik, 'o');
    }
    // Badan. Baris 11-14 biasanya tertutup kepala; kelihatan sebagai leher kalau kepalanya naik atau menyamping.
    const leher = 'o' + 'f'.repeat(18) + 'o';
    const badan = [leher, leher, leher, leher, ...DADA, ...KAKI[e < 0.6 ? 'biasa' : (p.kaki ?? 'biasa')]];
    badan.forEach((r, i) => cap(k, 5 + geserBaris(11 + i), 11 + i + naik, [r]));
    const angkat = (x) => {
        // Kaki yang jadi tangan tidak lagi menapak.
        for (let i = 0; i < 5; i++) {
            if (k[18 + naik])
                k[18 + naik][x + i + bx] = 'o';
            if (k[19 + naik])
                k[19 + naik][x + i + bx] = '.';
        }
    };
    if (p.kiri)
        angkat(5);
    if (p.kanan)
        angkat(20);
    pasangKepala(k, hitungMuka(p, e), s.duduk, geserBaris, naik);
    // Tangan di depan muka. Titiknya bergerak dari lantai ke tujuannya.
    for (const sisi of ['kiri', 'kanan']) {
        const ke = p[sisi];
        if (!ke)
            continue;
        const kaki = KAKI_DEPAN[sisi];
        lengan(k, [BAHU[sisi][0] + geserBaris(16), BAHU[sisi][1] + naik], [kaki[0] + bx + (ke[0] - kaki[0]) * e, kaki[1] + (ke[1] - kaki[1]) * e + naik]);
    }
    return jadi(k);
}
// Ekor belang yang dilengkungkan dari pangkal ke tujuan lewat satu titik kendali.
function ekorLengkung(b, dari, lewat, ke, ujung = 'k') {
    const k = buka(b);
    let jauh = 0;
    const titik = Array.from({ length: 25 }, (_, i) => {
        const u = i / 24;
        const f = (n) => (1 - u) ** 2 * dari[n] + 2 * u * (1 - u) * lewat[n] + u * u * ke[n];
        return { x: f(0), y: f(1), jauh: 0 };
    });
    titik.forEach((t, i) => {
        if (i)
            jauh += Math.hypot(t.x - titik[i - 1].x, t.y - titik[i - 1].y);
        t.jauh = jauh;
    });
    // Cukup kotak di sekitar lengkungnya, dan kuadrat jarak, supaya ringan.
    const tepi = (f, batas) => [Math.max(0, Math.floor(Math.min(...titik.map(f)) - 2.5)), Math.min(batas, Math.ceil(Math.max(...titik.map(f)) + 2.5))];
    const [x0, x1] = tepi(t => t.x, 39);
    const [y0, y1] = tepi(t => t.y, 19);
    for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
            let d = 99;
            let di = 0;
            for (const t of titik) {
                const n = (x - t.x) ** 2 + (y - t.y) ** 2;
                if (n < d)
                    [d, di] = [n, t.jauh];
            }
            if (d <= 2.56)
                taruh(k, x, y, jauh - di < 4 ? ujung : Math.floor(di / 2.5) % 2 ? 'd' : 'l');
            else if (d <= 6.25)
                taruh(k, x, y, 'o');
        }
    return jadi(k);
}
// Lampu mati: semua warna turun satu tingkat, matanya tetap menyala.
const REDUP = { g: 'd', h: 'd', f: 'd', a: 'y', l: 'd', w: 'g', p: 'e', c: 'e', r: 'e', m: 'r', s: 'n', b: 'n' };
const gelap = (b) => b.map(r => r.replace(/[ghfalwpcrmsb]/g, c => REDUP[c]));
exports.gelap = gelap;
