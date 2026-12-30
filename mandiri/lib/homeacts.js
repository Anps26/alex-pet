"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOME_ACTS = exports.POURED = void 0;
exports.toyMove = toyMove;
// What he does with his own things (furniture.ts). The bowl and the toy are not in these frames: the real ones stand in front of him, so there is never a second copy.
const gerak_1 = require("./gerak");
const rangka_1 = require("./rangka");
const act = (n, tempo, gambar) => ({ n, tempo, gambar });
// 0, up during [a, b], 1, down during [c, d].
const phase = (i, a, b, c, d) => (i <= a || i >= d ? 0 : i < b ? (i - a) / (b - a) : i <= c ? 1 : (d - i) / (d - c));
// A bag of food and a jug, tipped over the bowl. The bowl lies at columns 8-19 of his frame.
const BAG = ['....ooo....', '...occcoo..', '..occcccco.', '.orrrccccco', 'orwwrrccco.', 'orwrrrcco..', '.orrrccoo..', '..ooooo....'];
const JUG = ['....oooo...', '..oosssso..', '.osswsssso.', 'osswssssoo.', 'ossssssso.o', '.osssssoo.o', '..oooooo.oo'];
exports.POURED = 26; // from this tick on the bowl is full again
const pour = (thing, drop) => act(48, 1, (i, s) => {
    const u = phase(i, 2, 10, 34, 44) * s.e;
    const y = Math.round(16 - 13 * u);
    const flows = u === 1 && i > 12 && i < 34;
    const b = (0, rangka_1.rakit)({ hy: 1, fx: u > 0.4 ? 2 : 0, mata: u > 0.6 ? 'bawah' : i > 44 ? 'senang' : 'biasa', mulut: i > 30 ? 'jilatKanan' : 'biasa', kanan: [26, 17 - 5 * u] }, s);
    const falls = flows ? [0, 1, 2].map((k) => [15 + ((i + k) % 2), 8 + ((i * 2 + k * 3) % 7), drop]) : [];
    return u < 0.15 ? b : (0, rangka_1.tambah)(b, ...falls, [17, y, thing], [24, y + 5, gerak_1.PAW]);
});
exports.HOME_ACTS = {
    // Head down into the bowl, two bites, then he chews with his eyes shut.
    eatBowl: act(48, 2, (i, s) => {
        const j = i % 16;
        const hy = (0, gerak_1.di)([1, 2, 3, 4, 3, 4, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1], j);
        return (0, rangka_1.rakit)({ hy: Math.round(hy * s.e), mata: j < 8 ? 'bawah' : (0, gerak_1.di)(['setengah', 'senang', 'senang', 'senang', 'senang', 'senang', 'setengah', 'biasa'], j - 8), mulut: j > 1 && j < 7 ? (j % 2 ? 'mangap' : 'bicara') : j > 7 && j < 15 ? (0, gerak_1.di)(['kunyahKiri', 'kunyahKiri', 'kunyahKanan', 'kunyahKanan'], j) : 'biasa', pipi: j > 8 && j < 14, kuping: j > 2 && j < 7 ? 1 : 0 }, s);
    }),
    // Lapping: the tongue goes in and out, now and then he looks up and licks his lips.
    drinkBowl: act(40, 1, (i, s) => {
        const up = i > 29;
        return (0, rangka_1.rakit)({ hy: Math.round((up ? (0, gerak_1.di)([3, 2, 1, 1, 1, 1, 1, 1, 2, 2], i - 30) : 3 + (i % 4 < 2 ? 1 : 0)) * s.e), mata: up ? (i > 32 && i < 37 ? 'senang' : 'setengah') : 'bawah', mulut: up ? (0, gerak_1.di)(['biasa', 'jilatKiri', 'jilatKiri', 'jilatKanan', 'jilatKanan'], (i - 30) >> 1) : i % 4 < 2 ? 'lidah' : 'biasa' }, s);
    }),
    // Into the empty bowl, up at you, a tap on the rim, up at you again.
    emptyBowl: act(56, 1, (i, s) => {
        const down = phase(i, 0, 4, 16, 20), tap = i > 34 && i < 47;
        return (0, rangka_1.rakit)({ hy: Math.round(3 * down * s.e), mata: down > 0.4 ? 'bawah' : i > 20 && i < 34 ? 'berkaca' : tap ? 'bawah' : i > 47 && i < 52 ? 'setengah' : 'biasa', miring: i > 22 && i < 34 ? 1 : 0, mulut: i > 20 && i < 34 ? 'manyun' : 'biasa', kanan: tap ? [20, i % 6 < 3 ? 13 : 15] : undefined, kuping: i > 20 && i < 34 ? 1 : 0 }, s);
    }),
    pourFood: pour(BAG, ['cc', 'cc']),
    pourWater: pour(JUG, ['s', 's', 'w']),
    // His toy goes from paw to paw; where it is, `toyMove` tells.
    batToy: act(32, 1, (i, s) => {
        const x = toyMove(i)[0];
        return (0, rangka_1.rakit)({ hy: 2, fx: Math.round(x / 3), mata: i > 28 ? 'senang' : 'bawah', miring: x < -2 ? -1 : x > 2 ? 1 : 0, kuping: Math.abs(x) > 3 ? -1 : 0, ...(x < -1 ? { kiri: [5 + x, 15 + (0, gerak_1.ayun)(i, 8, 1)] } : x > 1 ? { kanan: [22 + x, 15 + (0, gerak_1.ayun)(i, 8, 1)] } : {}) }, s);
    }),
};
// Dots the toy has moved from its place at frame i.
function toyMove(i) { return [Math.round(5 * Math.sin((2 * Math.PI * i) / 32)), -Math.round(Math.abs(3 * Math.sin((2 * Math.PI * i) / 16)))]; }
