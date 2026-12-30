"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PLAY_ACTS = void 0;
// What he does with the things of one place (pieces.ts). The thing itself is never in these frames: it is drawn as furniture and moves along, tick for tick, with `motion` there.
const gerak_1 = require("./gerak");
const rangka_1 = require("./rangka");
const act = (n, gambar) => ({ n, tempo: 1, gambar });
const wave = (i, n) => Math.sin((2 * Math.PI * i) / n);
const SHEET = ['wwwww', 'wlllw', 'wwwww'];
exports.PLAY_ACTS = {
    // Holds the ropes and leans into it.
    swing: act(56, (i, s) => (0, rangka_1.rakit)({ kiri: [2, 9], kanan: [21, 9], condong: Math.round(2 * wave(i, 28)), hy: -1, mata: i % 28 > 6 && i % 28 < 22 ? 'senang' : 'biasa', mulut: 'senyum', kuping: wave(i, 28) > 0.5 ? 1 : 0 }, s)),
    // Up the ladder, a look down, second thoughts, wheee.
    slide: act(60, (i, s) => {
        if (i < 6)
            return (0, rangka_1.rakit)({ mata: 'atas' }, s);
        if (i < 22)
            return (0, rangka_1.rakit)(i % 6 < 3 ? { kiri: [3, 7], kanan: [21, 13], mata: 'atas', miring: -1 } : { kiri: [3, 13], kanan: [21, 7], mata: 'atas', miring: 1 }, s);
        if (i < 35)
            return (0, rangka_1.rakit)({ mata: i < 30 ? 'bawah' : 'bulat', mulut: i < 30 ? 'datar' : 'biasa', hy: i > 31 ? 1 : 0, kuping: -1 }, s);
        if (i < 47)
            return (0, rangka_1.rakit)({ kiri: [1, 4], kanan: [24, 4], mata: 'senang', mulut: 'mangap', condong: -2, kuping: 1 }, s);
        return (0, rangka_1.rakit)({ hy: i < 50 ? 2 : 0, mata: i < 51 ? 'tutup' : 'senang', mulut: 'senyum' }, s);
    }),
    // Both paws, then he looks at the castle and is proud.
    digSand: act(96, (i, s) => {
        const digs = i < 70, k = i % 8 < 4;
        const grains = digs ? [0, 1, 2].map((n) => { const u = ((i + n * 3) % 8) / 8; return [Math.round(3 - n - 3 * u), Math.round(12 - 18 * u * (1 - u) - n), ['c']]; }) : [];
        return (0, rangka_1.tambah)((0, rangka_1.rakit)(digs ? { hy: 2, mata: 'bawah', mulut: 'senyum', kiri: [4, k ? 13 : 16], kanan: [20, k ? 16 : 13] } : { mata: i < 84 ? 'kanan' : 'senang', mulut: 'senyum', fx: i < 84 ? 1 : 0 }, s), ...(s.e === 1 ? grains : []));
    }),
    // Looks at you, not at the pot. The pot has an accident. He sets it up again; nobody saw anything.
    knockPot: act(96, (i, s) => {
        const paw = (i > 17 && i < 27) || (i > 33 && i < 42) ? [1, 11] : i > 80 && i < 90 ? [1, 14] : undefined;
        return (0, rangka_1.rakit)({ ...(paw ? { kiri: paw } : {}), mata: i < 14 ? 'kiri' : i < 42 ? 'biasa' : i < 52 ? 'bulat' : i < 66 ? 'atas' : i < 90 ? 'kiri' : 'biasa', mulut: i > 41 && i < 52 ? 'mangap' : 'biasa', fx: i < 14 || (i > 66 && i < 90) ? -2 : 0, kuping: i > 41 && i < 52 ? -1 : 0 }, s);
    }),
    // The left one, the right one, the left one.
    scratch: act(48, (i, s) => {
        const on = i > 3 && i < 36, k = i % 4 < 2;
        return (0, rangka_1.rakit)(on ? { kiri: [0, k ? 4 : 9], kanan: [6, k ? 9 : 4], condong: -3, fx: -2, hy: -1, mata: 'senang', mulut: 'senyum', kuping: 1 } : { fx: -1, mata: i > 42 ? 'biasa' : 'kiri', mulut: 'senyum' }, s);
    }),
    // A pika documentary, then a fish. He has opinions on both.
    watchTv: act(124, (i, s) => (0, rangka_1.rakit)({ fx: -2, hy: 1, mata: i % 31 === 14 ? 'tutup' : i > 60 && i < 70 ? 'bulat' : 'kiri', mulut: i > 60 && i < 70 ? 'mangap' : i > 86 && i < 106 ? 'senyum' : 'biasa', kuping: i > 58 && i < 74 ? -1 : 0, ...(i < 7 || i > 116 ? { kiri: [2, 12] } : {}) }, s)),
    // Two rounds on the office chair, and the room goes on for a moment.
    spinChair: {
        n: 84, tempo: 1, posture: (i) => (i < 13 || i > 59 ? 'sit' : (i - 12) % 24 > 10 && (i - 12) % 24 < 14 ? 'back' : null),
        gambar: (i, s) => (i < 12 || s.e < 1 ? (0, rangka_1.rakit)({ hy: 1, mulut: 'senyum' }, s) : i < 60 ? ((i - 12) % 24 > 10 && (i - 12) % 24 < 14 ? (0, rangka_1.rakit)({ belakang: true, hy: 1 }, s) : (0, gerak_1.PUTAR)(((i - 12) % 24) / 6, s)) : (0, rangka_1.rakit)({ mata: i < 76 ? 'pusing' : 'biasa', mulut: 'senyum', condong: Math.round(2 * wave(i, 12)), hy: 1 }, s)),
    },
    // One nudge at a time, and all the while he looks you in the eye.
    pushMug: act(104, (i, s) => {
        const push = i > 13 && i < 36 ? Math.min(4, (i - 14) / 5) : 4;
        const kiri = (i > 11 && i < 40) || (i > 46 && i < 54) ? [Math.round(Math.max(0, 5 - push)), 7] : i > 86 && i < 101 ? [1, Math.round(12 - Math.min(5, (i - 86) / 2))] : undefined;
        return (0, rangka_1.rakit)({ ...(kiri ? { kiri } : {}), mata: i < 8 ? 'kiri' : i > 54 && i < 62 ? 'bawah' : i > 86 && i < 100 ? 'kiri' : i === 44 ? 'tutup' : 'biasa', mulut: i > 62 && i < 80 ? 'senyum' : 'datar', fx: i < 8 || (i > 54 && i < 62) ? -2 : 0, kuping: i > 52 && i < 60 ? 1 : 0 }, s);
    }),
    // He sits on the archive. Now and then a page has to go.
    paperBox: act(80, (i, s) => {
        const j = i % 40, u = (j - 14) / 16, left = i < 40;
        const page = u > 0 && u < 1 ? [[Math.round(14 + (left ? -14 : 16) * u), Math.round(10 - 26 * u * (1 - u) - 4 * u), SHEET]] : [];
        return (0, rangka_1.tambah)((0, rangka_1.rakit)({ hy: 1, mata: j > 12 && j < 30 ? 'atas' : j === 36 ? 'tutup' : 'setengah', mulut: 'senyum', ...(j > 10 && j < 18 ? (left ? { kiri: [2, 8] } : { kanan: [24, 8] }) : {}) }, s), ...(s.e === 1 ? page : []));
    }),
    // The best sun is the one with a switch.
    lampBask: { n: 96, tempo: 1, posture: 'lie', gambar: (i, s) => (s.e < 1 ? (0, gerak_1.jongkok)(s) : (0, rangka_1.tambah)((0, gerak_1.rebahan)(s, (0, gerak_1.di)([0, 0, 0.5, 1, 1, 0.5], Math.floor(i / 8)), { mata: i > 70 && i < 88 ? 'setengah' : 'senang', mulut: 'senyum', kuping: i % 48 > 40 ? 1 : 0 }, i % 24 > 19 ? 1 : 0), [13, 16, gerak_1.PAW])) },
    // Tail for balance. It is not always enough.
    railSit: act(72, (i, s) => {
        const slips = i > 40 && i < 54;
        return (0, rangka_1.rakit)(slips ? { condong: Math.round(4 * wave(i - 40, 7)), mata: 'bulat', mulut: 'datar', kuping: -1, kiri: [0, 7], kanan: [25, 7], ekor: i % 4 < 2 ? 2 : -2 } : { mata: i < 14 ? 'kiri' : i < 28 ? 'kanan' : i > 58 ? 'setengah' : 'bawah', mulut: i > 56 ? 'senyum' : 'biasa', fx: i < 14 ? -1 : i < 28 ? 1 : 0 }, s);
    }),
    // Percussive maintenance.
    fixAntenna: act(80, (i, s) => {
        const j = i % 40;
        return (0, rangka_1.rakit)({ ...(j > 5 && j < 12 ? { kiri: [0, 3 + (j % 3)] } : {}), mata: j < 26 || j > 33 ? 'kiri' : 'biasa', fx: j < 26 ? -2 : 0, miring: j > 12 && j < 24 ? -1 : 0, mulut: j > 26 && j < 34 ? 'senyum' : 'biasa', kuping: j > 8 && j < 16 ? -1 : 0 }, s);
    }),
    // The sock started it.
    batSock: act(48, (i, s) => {
        const j = i % 24, hits = j > 4 && j < 10;
        return (0, rangka_1.rakit)({ ...(hits ? { kiri: [0, 6 + (j % 2)] } : j < 5 ? { kiri: [3, 11] } : {}), hy: j < 5 ? 2 : 0, mata: hits ? 'bulat' : 'kiri', mulut: hits ? 'mangap' : 'biasa', fx: -2, kuping: -1, condong: hits ? -2 : 0 }, s);
    }),
};
