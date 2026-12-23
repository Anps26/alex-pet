"use strict";
// Animasi tambahan. Semuanya dirakit dari pose duduk dan rebahan, supaya kepalanya tetap sama.
// Gambar 40x20 piksel; '.' tembus pandang. Fungsi di sini murni.
Object.defineProperty(exports, "__esModule", { value: true });
exports.GERAK = void 0;
exports.merem = merem;
exports.bingkaiGelinding = bingkaiGelinding;
exports.kibas = kibas;
exports.kedutEkor = kedutEkor;
exports.gerak = gerak;
exports.GERAK = ['mikir', 'loncat', 'ngulet', 'bola', 'ngetik', 'joget', 'kaget', 'ngintip', 'kupu', 'kardus', 'kopi', 'selimut', 'guling', 'injak', 'kepentok', 'flip'];
const KOSONG = '.'.repeat(40);
function tempel(baris, x, y, pola) {
    return baris.map((r, i) => {
        const p = pola[i - y];
        return p ? [...r].map((c, j) => (p[j - x] && p[j - x] !== '.' ? p[j - x] : c)).join('') : r;
    });
}
const cermin = (pola) => pola.map(r => [...r].reverse().join(''));
// Geser seluruh gambar ke bawah (n positif) atau ke atas (n negatif).
const geser = (b, n) => b.map((_, i) => b[i - n] ?? KOSONG);
// Mata dipejamkan: garis di tengah kelopak. turun = berapa baris kepalanya sudah digeser.
function merem(b) {
    const mata = b.findIndex(r => r.includes('y'));
    if (mata < 0)
        return b;
    return b.map((r, i) => {
        if (i < mata - 1 || i >= mata + 4)
            return r;
        const tutup = (s) => s.replace(/[oywk]/g, i === mata + 1 ? 'o' : 'g');
        return r.slice(0, 6) + tutup(r.slice(6, 11)) + r.slice(11, 19) + tutup(r.slice(19, 24)) + r.slice(24);
    });
}
// Kepala (14 baris teratas, tanpa buntut) digeser menyamping.
function miring(b, dx) {
    return b.map((r, i) => {
        if (i >= 14 || dx === 0)
            return r;
        const kepala = r.slice(0, 28);
        const baru = dx > 0 ? '.'.repeat(dx) + kepala.slice(0, 28 - dx) : kepala.slice(-dx) + '.'.repeat(-dx);
        const sisa = r.slice(28);
        return (baru + sisa).slice(0, 40);
    });
}
const PAW = ['.oooo.', 'owwwwo', 'owwwwo', '.oooo.'];
const CAKAR = ['.ooo.', 'owwwo', 'owwwo', 'ogggo', 'ogggo'];
const MANGAP = ['.kkkk.', 'kkppkk', '.kkkk.'];
const TANYA = ['.yyy.', 'y...y', '...y.', '..y..', '.....', '..y..'];
const SERU = ['mm', 'mm', 'mm', 'mm', '..', 'mm'];
const NADA = ['..bbb', '..b.b', '..b..', 'bbb..', 'bbb..'];
const KIBOR = ['oooooooooooooooooooooooo', 'olwlwlwlwlwlwlwlwlwlwlwo', 'oddddddddddddddddddddddo', 'olwlwlwllllllllllwlwlwlo', 'oooooooooooooooooooooooo'];
const BOLA = ['.ooo.', 'omwmo', 'owmwo', 'omwmo', '.ooo.'];
const SAYAP = [
    ['bb...bb', 'bbbobbb', '.bbobb.', '..bob..'],
    ['..b.b..', '..bbb..', '...b...', '.......'],
];
// Badan tanpa ekor, supaya ekornya bisa digambar di tempat lain.
const tanpaEkor = (baris) => baris.map((r, y) => (y < 6 ? r : y < 14 ? r.slice(0, 29).padEnd(40, '.') : (r.slice(0, 25) + 'o').padEnd(40, '.')));
const EKOR_LANTAI = ['oooooooooooooo.', 'ggddggddggkkkko', 'llddllddllkkkko', 'oooooooooooooo.'];
const EKOR_GEPENG = ['...........ooo.', '..........okkko', 'ooooooooookkkko', 'gdgdgdgdgdgoooo'];
const EKOR_BERDIRI = [
    '......ooo...', '.....ommmo..', '.....omwmo..', '.....ommmo..', '.....okkko..', '.....oddo...', '....ogggo...', '....oddo....', '...ogggo....', '...oddo.....', '..ogggo.....', '.ogddo......', 'ogggo.......', 'oooo........',
];
const KAKI_ANGKAT = ['......ooo.', '.....owwwo', '....ogwwwo', '...ogggoo.', '..ogggo...', '.ogggo....', 'ogggo.....'];
const KAKI_INJAK = ['oooo......', 'oggggo....', '.oggggo...', '..ogggooo.', '...ogowwwo', '....owwwwo'];
const PANCI = ['...oooooooooo...', 'oooobbbbbbbboooo', 'owwobbbbbbbboooo', 'oooobbbbbbbboooo', '...obbbbbbbbo...', '...oooooooooo...'];
const UAP = [['.w..', '..w.', '.w..'], ['..w.', '.w..', '..w.']];
const MUG = ['ooooooo..', 'oeeeeeooo', 'ommmmmo.o', 'ommmmmooo', 'ommmmmo..', '.ooooo...'];
const KARDUS = [
    'oooooooooooooooooooooooooooooooo',
    'occccccccccccccccccccccccccccceo',
    'ocoooooooooooooooooooooooooooeeo',
    'occccccccccccccwwccccccccccceeeo',
    'occccccccccccccwwccccccccccceeeo',
    'occccccccccccccccccccccccccceeeo',
    'oooooooooooooooooooooooooooooooo',
];
// Cakar kiri diangkat: yang menapak dihilangkan supaya tidak jadi tiga.
const angkatKiri = (b) => tempel(b.map((r, i) => (i === 19 ? r.slice(0, 6) + '...' + r.slice(9) : r)), 6, 18, ['ooooo']);
const angkatKanan = (b) => tempel(b.map((r, i) => (i === 19 ? r.slice(0, 21) + '...' + r.slice(24) : r)), 19, 18, ['ooooo']);
// Seluruh badan dimiringkan (kepala ikut): makin ke atas makin jauh gesernya. Positif = ke kanan.
const condong = (b, miringnya) => b.map((r, i) => {
    const dx = Math.round(((19 - i) * miringnya) / 18);
    return dx >= 0 ? ('.'.repeat(dx) + r).slice(0, 40) : (r.slice(-dx) + '.'.repeat(-dx)).slice(0, 40);
});
// Telentang: seluruh gambar duduk dibalik, jadi kaki di atas dan telinga di bawah, tanpa sambungan leher.
const telentang = (duduk) => [KOSONG, KOSONG, ...duduk.slice(2).reverse()];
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
function bola(cx, sudut, gepeng) {
    const cos = Math.cos(sudut);
    const sin = Math.sin(sudut);
    return Array.from({ length: 20 }, (_, y) => Array.from({ length: 40 }, (_, x) => {
        const dx = (x + 0.5 - cx) / gepeng;
        const dy = y + 0.5 - 10.5;
        return warnaBola(dx * cos + dy * sin, dy * cos - dx * sin);
    }).join(''));
}
const BINTANG = ['.y.', 'yyy', '.y.'];
const DUAR = ['y..y..y', '.y.y.y.', '..www..', 'yywwwyy', '..www..', '.y.y.y.', 'y..y..y'];
// Gelinding sampai nabrak pinggir layar. x dan jauh menentukan posisi bola di kanvas, supaya benar-benar menempel ke tepi.
function bingkaiGelinding(t, x, jauh, arah, jedot, duduk) {
    if (jedot) {
        if (jedot > 12) {
            const penyok = bola(arah === 1 ? 40 - R * 0.6 - 1 : R * 0.6 + 1, x / R, 0.65);
            return tempel(penyok, arah === 1 ? 33 : 0, 1, DUAR);
        }
        const i = Math.floor(t / 2) % 3;
        return tempel(tempel(merem(duduk), 7 + i * 4, 0, BINTANG), 19 - i * 4, 1, BINTANG);
    }
    const cx = 9 + 22 * (jauh > 0 ? Math.max(0, Math.min(1, x / jauh)) : 0);
    let gambar = bola(cx, x / R, 1);
    // Garis angin di belakang dan debu di bawahnya.
    const belakang = (n) => Math.round(cx - arah * (R + 3 + n)) - (arah === 1 ? 3 : 0);
    for (const [y, geserNya] of [[6, 0], [10, 3], [14, 1]])
        gambar = tempel(gambar, belakang(geserNya + (t % 2)), y, ['llll']);
    return tempel(gambar, belakang(t % 3), 18, t % 2 ? ['.ll.', 'l..l'] : ['l...', '..ll']);
}
// Ekor duduk mengibas: ujungnya bergeser paling jauh, pangkalnya tetap. `tempo` = tik per langkah, disamakan dengan irama gerakannya.
function kibas(baris, t, tempo) {
    const arah = [0, 1, 0, -1][Math.floor(t / tempo) % 4];
    if (!arah)
        return baris;
    return baris.map((r, y) => {
        const jauh = y < 6 || y > 13 ? 0 : y <= 10 ? 2 * arah : arah;
        if (!jauh)
            return r;
        const hasil = [...r.slice(0, 29).padEnd(40, '.')];
        for (let x = 29; x < 40; x++) {
            const c = r[x];
            if (c !== '.' && x + jauh < 40 && (x + jauh >= 29 || hasil[x + jauh] === '.'))
                hasil[x + jauh] = c;
        }
        return hasil.join('');
    });
}
// Waktu tidur: sesekali ujung ekornya berkedut, naik satu piksel.
function kedutEkor(baris, t) {
    if (Math.floor(t / 4) % 8 > 1)
        return baris;
    return baris.map((r, y) => (y < 13 || y > 17 ? r : r.slice(0, 12) + [...r.slice(12, 20)].map((c, i) => (baris[y + 1][12 + i] === '.' ? c : baris[y + 1][12 + i])).join('') + r.slice(20)));
}
// Irama ekor tiap gerakan (tik per langkah); yang tidak disebut memakai 5.
const IRAMA = { joget: 3, kaget: 1, loncat: 2, ngetik: 4, bola: 3, kupu: 3, ngulet: 8, selimut: 10, mikir: 6 };
function gerak(nama, t, d) {
    // injak punya gambar ekornya sendiri.
    const duduk = nama === 'injak' ? d.duduk : kibas(d.duduk, t, IRAMA[nama] ?? 5);
    const f = (tempo, n) => Math.floor(t / tempo) % n;
    switch (nama) {
        case 'mikir': {
            // Garuk pipi sambil merem, tanda tanya berkedip.
            const b = tempel(angkatKanan(merem(duduk)), 20, 9 + f(2, 2), cermin(CAKAR));
            return f(6, 2) ? tempel(b, 31, 0, TANYA) : b;
        }
        case 'loncat': {
            const tinggi = [0, -1, -2, -2, -1, 0][f(1, 6)];
            const b = geser(duduk, tinggi);
            return tinggi < 0 ? tempel(b, 6, 19, ['dddddddddddddddddd']) : b;
        }
        case 'ngulet': {
            // Kepala turun, kaki depan diluruskan, sambil nguap.
            const turun = 2 + f(8, 2);
            const kepala = tempel(merem(duduk.slice(0, 14)), 12, 12, MANGAP);
            const b = duduk.map((r, i) => {
                const k = kepala[i - turun];
                return k ? [...r].map((c, j) => (j < 28 ? (k[j] === '.' ? (i < 14 ? '.' : c) : k[j]) : c)).join('') : i < 14 ? '.'.repeat(28) + r.slice(28) : r;
            });
            return tempel(tempel(b, 0, 16, PAW), 22, 16, PAW);
        }
        case 'bola': {
            const x = [5, 8, 11, 14, 17, 20, 17, 14, 11, 8][f(2, 10)];
            const b = x < 10 ? tempel(angkatKiri(duduk), 4, 13, CAKAR) : x > 16 ? tempel(angkatKanan(duduk), 21, 13, cermin(CAKAR)) : duduk;
            return tempel(b, x, 15, BOLA);
        }
        case 'ngetik': {
            const b = tempel(duduk, 3, 15, KIBOR);
            const kiri = f(2, 2);
            return tempel(tempel(b, 6, kiri ? 13 : 14, PAW), 18, kiri ? 14 : 13, PAW);
        }
        case 'joget': {
            const i = f(3, 4);
            const b = miring(duduk, [-1, 0, 2, 0][i]);
            const c = i < 2 ? tempel(angkatKiri(b), 0, 12, CAKAR) : tempel(angkatKanan(b), 24, 12, cermin(CAKAR));
            return tempel(c, 31, i % 2, NADA);
        }
        case 'kaget': {
            // Melompat kecil, mata membelalak, mulut terbuka.
            const bulat = duduk.map((r, i) => (i >= 8 && i <= 10 ? r.replace(/k/g, (c, j) => (j % 13 === 9 ? c : 'y')) : r));
            const b = geser(tempel(bulat, 12, 12, MANGAP), f(1, 2) ? -2 : -1);
            return tempel(b, 33, 1, SERU);
        }
        case 'ngintip': {
            // Cuma telinga dan mata yang nongol dari bawah.
            const turun = [10, 7, 6, 6, 6, 7][f(6, 6)];
            const b = geser(duduk.map((r, i) => (i < 14 ? r.slice(0, 28) + '.'.repeat(12) : KOSONG)), turun);
            return tempel(tempel(f(6, 6) === 3 ? merem(b) : b, 3, 17, PAW), 20, 17, PAW);
        }
        case 'kupu': {
            const [x, y] = [[31, 0], [29, 1], [27, 0], [29, 2], [32, 1], [33, 0]][f(3, 6)];
            return tempel(duduk, x, y, SAYAP[f(1, 2)]);
        }
        case 'kardus': {
            const turun = f(12, 3) === 2 ? 1 : 0;
            const kepala = geser(duduk.map((r, i) => (i < 14 ? r.slice(0, 28) + '.'.repeat(12) : KOSONG)), turun);
            const b = tempel(f(12, 3) === 1 ? merem(kepala) : kepala, 0, 13, KARDUS);
            return tempel(tempel(b, 4, 12, PAW), 19, 12, PAW);
        }
        case 'kopi': {
            const seruput = f(10, 3) === 2;
            const y = seruput ? 11 : 14;
            const b = tempel(seruput ? merem(duduk) : duduk, 11, y, MUG);
            const c = tempel(tempel(b, 7, y + 2, PAW), 18, y + 2, PAW);
            return seruput ? c : tempel(c, 12, 11, UAP[f(3, 2)]);
        }
        case 'guling': {
            const senang = merem(duduk);
            const balik = telentang(senang);
            // Kaki depan menggapai-gapai di udara, bergantian.
            const kaki = (y) => tempel(tempel(balik, 5, y, PAW), 19, 1 - y, PAW);
            return [condong(duduk, 4), condong(senang, 9), kaki(0), kaki(1), condong(senang, -3), duduk][f(3, 6)];
        }
        case 'injak': {
            // Ekor digelar di lantai, kaki diangkat tinggi, BRAK diinjek: loncat, lalu niup ujungnya yang bengkak.
            const fase = f(5, 10);
            const badan = tanpaEkor(duduk);
            if (fase < 2)
                return tempel(tempel(badan, 24, 15, EKOR_LANTAI), 22, 8 - f(2, 2), KAKI_ANGKAT);
            if (fase === 2)
                return tempel(tempel(tempel(badan, 24, 15, EKOR_GEPENG), 23, 12, KAKI_INJAK), 34, 7, SERU);
            if (fase < 6) {
                const tinggi = fase === 4 ? -3 : -2;
                const kaget = tempel(geser(tempel(badan, 12, 12, MANGAP), tinggi), 37, 0, SERU);
                return tempel(kaget, 26, 4 + f(1, 2), EKOR_BERDIRI);
            }
            return tempel(tempel(tempel(merem(badan), 26, 6, EKOR_BERDIRI), 7, 10 + f(3, 3), ['b', 'b']), 33, 2 + f(2, 2), UAP[0]);
        }
        case 'kepentok': {
            // Panci jatuh ke kepala, gepeng sebentar, lalu keliling bintang.
            const fase = f(6, 6);
            if (fase < 2)
                return tempel(duduk, 7, fase === 0 ? -3 : 0, PANCI);
            if (fase === 2)
                return tempel(geser(merem(duduk), 2), 7, 1, PANCI);
            const i = f(2, 3);
            const pusing = merem(duduk);
            return tempel(tempel(tempel(pusing, 6 + i * 3, 0, BINTANG), 20 - i * 3, 1, BINTANG), 13, 3, ['.pp.', 'pppp']);
        }
        case 'flip': {
            // Dari video "manul flip": rebahan, bangun, nyungsep kepala duluan, jungkir, mendarat telentang.
            const i = t % 46;
            if (i < 8)
                return d.rebah[0];
            if (i < 11)
                return geser(duduk, 1);
            if (i < 14)
                return condong(geser(merem(duduk), 3), 7);
            if (i < 26) {
                const n = Math.floor((i - 14) / 2);
                const putar = bola(13 + n * 2, ((n + 1) * Math.PI) / 3, 1);
                return geser(putar, [-1, -2, -2, -2, -1, 0][n]);
            }
            const balik = telentang(i < 38 ? duduk : merem(duduk));
            // Mendarat: debu di kiri-kanan. Lalu kaki menggapai, lalu pasrah.
            if (i < 29)
                return tempel(tempel(geser(balik, 1), 0, 17, ['.ll.', 'llll']), 30, 17, ['.ll.', 'llll']);
            const y = i < 38 ? f(2, 2) : 1;
            return tempel(tempel(balik, 5, y, PAW), 19, i < 38 ? 1 - y : 1, PAW);
        }
        case 'selimut': {
            const b = d.rebah[f(15, d.rebah.length)];
            const lebar = 'nnsnnnsnnnsnnnsnnnsn';
            const kain = ['...ooooooooooooooo..', ...Array.from({ length: 7 }, (_, i) => `o${(i % 3 === 1 ? 's'.repeat(20) : lebar).slice(0, 19)}o`), '.ooooooooooooooooooo.'];
            return tempel(b, 0, 11 - f(15, 2), kain);
        }
    }
}
