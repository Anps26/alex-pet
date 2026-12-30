"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ACTS = void 0;
// New acts of a lazy genius: one entry per act, built from the same rig as the rest (rangka.ts, body.ts).
// Rules: the last frame joins the first, nothing moves more than a little per frame, and things (props) slide in with the pose (`masuk`).
const body_1 = require("./body");
const gerak_1 = require("./gerak");
const rangka_1 = require("./rangka");
const act = (n, tempo, gambar) => ({ n, tempo, gambar });
// 0, up during [a, b], 1, down during [c, d].
const phase = (i, a, b, c, d) => (i <= a || i >= d ? 0 : i < b ? (i - a) / (b - a) : i <= c ? 1 : (d - i) / (d - c));
const soft = (u) => 0.5 - 0.5 * Math.cos(Math.PI * u);
const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const NO_ENDS = { ball: [], close: [] };
const when = (ok, ...list) => (ok ? list : []);
// ---------- things ----------
const BOARD = ['oooooooooooooo', 'owwddwwddwwddo', 'oddwwddwwddwwo', 'oooooooooooooo'];
const KING = ['.y.', 'yyy', '.w.', '.w.', 'www'];
const PAWN = ['.k.', '.k.', 'kkk'];
// E = mc2 in chalk, on two lines, written column by column.
const CHALK = [['www....', 'w...ww.', 'ww.....', 'w...ww.', 'www....'], ['w.w.wwy', 'www.w..', 'w.w.w..', 'w.w.w..', 'w.w.ww.']];
const slate = (upTo) => ['ooooooooooo', ...CHALK.flatMap((l, j) => ['onnnnnnnnno', ...l.map(r => `on${[...r].map((c, x) => (x + j * 7 < upTo && c !== '.' ? c : 'n')).join('')}no`)]), 'eeeeeeeeeee'];
const BOOK = ['ooooooooooooooooo', 'owwwwwwwowwwwwwwo', 'owlllllwowlllllwo', 'owwwwwwwowwwwwwwo', 'owlllllwowlllllwo', 'orrrrrrrrrrrrrrro'];
const GLASSES = ['ooooooo.....ooooooo', 'o.....o.....o.....o', 'o.....ooooooo.....o', 'o.....o.....o.....o', 'o.....o.....o.....o', 'o.....o.....o.....o', 'ooooooo.....ooooooo'];
const PHONE = ['ooooooo', 'osssbso', 'osbsbso', 'osssbso', 'osbbbso', 'osssbso', 'ooooooo'];
const MIRROR = ['..ooooo..', '.osssswo.', 'osssswsso', 'ossswssso', 'osswsssso', '.oswssso.', '..ooooo..', '...eee...', '...eee...'];
const CROWN = ['y...y...y', 'yy.yyy.yy', 'yyyyyyyyy', 'yryybyyry'];
const UMBRELLA = ['..............oo..............', '.........oooooooooooo.........', '.....ooommmmmwwwwmmmmmooo.....', '...oommmmmmwwwwwwwwmmmmmmoo...', '..ommmmmmmwwwwwwwwwwmmmmmmmo..', '.oooooooooooooooooooooooooooo.'];
const BRUSH = ['wwww......', 'sssssssss.'];
const TELESCOPE = ['............ooo', '........ooooddo', '....oooodddddoo', 'oooodddddoooo..', 'odddooooo......', 'ooooo..........'];
const CONE = ['.pppp.', 'pppppp', 'pwpppp', 'cccccc', '.cecc.', '.ccec.', '..cc..'];
const GUITAR = ['ooooo...............', 'occcoo..........oooo', 'occcccoooooooooooeeo', 'occkkcceeeeeeeeeeeeo', 'occkkccoooooooooooo.', 'occcccoo............', 'ooooooo.............'];
const PAN = ['oooooooooooo.......', 'oddddddddddooooooo.', '.oddddddddo.oooooo.', '..oooooooo.........'];
const PAN_LEFT = PAN.map(r => [...r].reverse().join(''));
const FISH = ['s...sss..', 'ss.sssss.', '.ssssskss', 'ss.sssss.', 's...sss..'];
const NOTE2 = ['b.', 'b.', 'bb', 'bb'];
// ---------- melting ----------
// Sagging: the lower the body, the wider it runs out; two eyes stay above the puddle.
function puddle(u, s, eyes) {
    const b = (0, rangka_1.rakit)({ hy: Math.round(4 * Math.min(1, u * 1.6)), mata: eyes, mulut: u > 0.5 ? 'datar' : 'biasa', kuping: u > 0.3 ? 2 : 1, kaki: 'lipat' }, s);
    if (u < 0.35 || s.e < 1)
        return b;
    const v = (u - 0.35) / 0.65;
    const f = 0.85 - 0.3 * v;
    const low = (0, body_1.squash)((0, rangka_1.rakit)({ hy: 4, mata: 'tutup', mulut: 'datar', kuping: 2, kaki: 'lipat', ekor: 'tanpa' }, s), f);
    const wide = 26 + 2 * Math.round(5 * v);
    const x = Math.max(0, 15 - (wide >> 1) - 1);
    const lid = eyes === 'tutup' ? ['ggggg', 'ooooo', 'ggggg'] : ['ooooo', 'ykkky', 'gaaag'];
    const y = Math.round(20 - 9.5 * f);
    return (0, rangka_1.tambah)(low, [x, 17, [`.${'o'.repeat(wide)}.`, `o${'h'.repeat(3)}${'g'.repeat(wide - 6)}${'h'.repeat(3)}o`, 'o'.repeat(wide + 2)]], [2, 17, ['hhggggggggggggggggggggggghh']], [6, y, lid], [19, y, lid]);
}
const melted = (i) => soft(phase(i, 3, 18, 36, 53));
exports.ACTS = {
    // Too hot, or too Monday: he melts, blinks from the puddle, and pulls himself together.
    melt: { ...act(56, 1, (i, s) => {
            const u = melted(i);
            return (0, rangka_1.tambah)(puddle(u, s, i === 27 || i === 28 ? 'tutup' : 'setengah'), ...when(u > 0.2 && i < 36 && s.e === 1, [2, 6 + (i % 8), ['b', 'b']], [28, 4 + ((i + 4) % 8), ['b', 'b']]));
        }), posture: i => (melted(i) < 0.35 ? 'sit' : null) },
    // Paw to the forehead, a swoon, flat on his back. One eye checks who is watching.
    faint: {
        ...act(80, 1, (i, s) => {
            if (i < 16)
                return (0, rangka_1.rakit)({ kanan: mix([22, 17], [20, 6], soft(Math.min(1, i / 6))), fy: -1, hx: i > 8 ? Math.round(2 * Math.sin((i - 8) * 0.8)) : 0, mata: i < 4 ? 'biasa' : 'tutup', alis: 'sedih', mulut: i > 5 && i < 12 ? 'mangap' : 'manyun', miring: i > 6 ? 1 : 0 }, s);
            const way = (0, body_1.bridge)('belly', s, NO_ENDS);
            if (i < 22)
                return way[i - 16];
            if (i < 73) {
                const peek = i > 40 && i < 54;
                return (0, body_1.bellyUp)(0, s, { mata: 'tutup', mataKanan: peek ? (i < 42 || i > 51 ? 'setengah' : i < 47 ? 'kiri' : 'kanan') : 'tutup', mulut: i < 40 ? 'jilatKanan' : 'datar' }, 0);
            }
            return i < 79 ? way[78 - i] : (0, rangka_1.rakit)({ mata: 'setengah' }, s);
        }),
        posture: i => (i < 16 || i > 78 ? 'sit' : i > 21 && i < 73 ? 'belly' : null),
    },
    // Bored genius: looks away, moves one piece, the other king falls over.
    chess: act(64, 1, (i, s) => {
        const push = phase(i, 18, 24, 27, 33);
        const x = 15 + 5 * soft(phase(i, 23, 27, 60, 63));
        const down = i > 29 && i < 60;
        const y = (0, gerak_1.masuk)(s, 7);
        const b = (0, rangka_1.rakit)({ hy: 1, mata: i < 16 ? (i === 7 || i === 8 ? 'tutup' : 'setengah') : i < 34 ? 'bawah' : i < 56 ? 'setengah' : 'biasa', fx: i > 33 && i < 56 ? -1 : 0, mulut: i > 33 && i < 56 ? 'sinis' : 'datar', kiri: push > 0 ? mix([7, 17], [12, 14], soft(push)) : undefined }, s);
        return (0, rangka_1.tambah)(b, [8, 16 + y, BOARD], [x - 3, 13 + y, PAWN], ...(down ? [[19, 14 + y, ['..w..', 'yyww.', '.yw..'].slice(1)]] : [[19, 11 + y, KING]]), ...when(i > 30 && i < 40 && s.e === 1, [31, 1, ['y.y', '.y.', 'y.y']]));
    }),
    // Writes a formula, feels watched, wipes it out and looks innocent.
    formula: act(76, 1, (i, s) => {
        const w = i < 8 ? 0 : i < 34 ? Math.floor((i - 7) / 1.8) : i < 46 ? 14 : Math.max(0, 14 - (i - 45) * 2);
        const at = Math.min(13, w);
        const hand = [30 + (at % 7), 5 + (at > 6 ? 6 : 0) + (0, gerak_1.ayun)(i, 4, 1)];
        const writing = i > 6 && i < 34;
        const wiping = i > 45 && i < 54;
        const b = (0, rangka_1.rakit)({ fx: i < 34 ? 2 : i < 40 ? 0 : wiping ? 1 : -1, hx: i < 34 ? 1 : 0, mata: i < 34 ? 'kanan' : i < 46 ? 'bulat' : wiping ? 'biasa' : i % 14 < 7 ? 'atasKiri' : 'kiri', kuping: i > 33 && i < 46 ? -1 : 0, mulut: i > 53 ? 'siul' : 'datar', ...(writing || wiping ? { kanan: hand } : {}) }, s);
        return (0, rangka_1.tambah)(b, [29 + (0, gerak_1.masuk)(s, 12), 0, slate(w)], ...when(writing || wiping, [hand[0] - 2, hand[1], gerak_1.PAW]), ...when(i > 55 && i < 70 && s.e === 1, [24 + ((i - 56) >> 3), 6 - ((i - 56) >> 2), NOTE2]));
    }),
    // Reading glasses, eyes along the lines, a page turns, one look over the rim.
    readBook: act(64, 1, (i, s) => {
        const line = i % 16;
        const over = i > 47 && i < 58;
        const turn = i > 30 && i < 37;
        const y = 14 + (0, gerak_1.masuk)(s, 7);
        const b = (0, rangka_1.rakit)({ hy: 1, fx: over ? 0 : line < 5 ? -1 : line < 11 ? 0 : 1, mata: over ? (i === 52 ? 'setengah' : 'biasa') : 'bawah', mulut: 'datar' }, s);
        const page = turn ? [[13 + (33 - i), y - 1 - (i === 33 || i === 34 ? 1 : 0), ['ww', 'lw', 'ww', 'lw', 'ww']]] : [];
        return (0, rangka_1.tambah)(b, [5, 7 + 1 + (over ? 3 : 0) - (0, gerak_1.masuk)(s, 8), GLASSES], [6, y, BOOK], ...page, [4, y + 2, gerak_1.PAW], [20, y + 2, gerak_1.PAW]);
    }),
    // In the dark, only his face is lit. The thumb scrolls. One more video.
    phone: act(60, 1, (i, s) => {
        const flick = i % 15;
        const b = (0, rangka_1.rakit)({ hy: 2, mata: i === 40 || i === 41 ? 'tutup' : i > 36 && i < 45 ? 'setengah' : 'bawah', mulut: i > 48 && i < 56 ? 'senyum' : 'datar', kuping: 1 }, s);
        const dark = s.e < 0.6 ? b : (0, rangka_1.gelap)(b).map((r, y) => (y < 7 || y > 18 ? r : [...r].map((c, x) => (x > 7 && x < 22 && b[y][x] !== '.' && 'ghfwl'.includes(b[y][x]) ? (b[y][x] === 'w' || b[y][x] === 'l' ? 's' : c) : c)).join('')));
        const screen = PHONE.map((r, y) => (y === 0 || y === 6 ? r : `o${(PHONE[1 + ((y - 1 + (flick < 4 ? flick : 4) + Math.floor(i / 15)) % 5)] ?? r).slice(1)}`));
        const y = 14 + (0, gerak_1.masuk)(s, 6);
        return (0, rangka_1.tambah)(dark, [11, y, screen], [7, y + 2, gerak_1.PAW], [17, y + 3 - (flick < 4 ? flick : flick < 7 ? 7 - flick : 0) * 0.6, gerak_1.PAW]);
    }),
    // Little lights in the dark; one lands on his nose and he goes cross-eyed.
    fireflies: act(80, 1, (i, s) => {
        const land = phase(i, 34, 42, 58, 64);
        const fly = (n) => [19 + 17 * Math.sin((2 * Math.PI * (i + n * 27)) / 80), 4 + 3.4 * Math.sin((4 * Math.PI * (i + n * 13)) / 80)];
        const first = mix(fly(0), [14, 10], soft(land));
        const [x] = fly(0);
        const eyes = land > 0.6 ? 'bulat' : x > 24 ? 'atasKanan' : x < 12 ? 'atasKiri' : 'atas';
        const b = (0, rangka_1.rakit)({ fx: land > 0.6 ? 0 : Math.round((x - 19) / 9), mata: eyes, kuping: land > 0.6 ? -1 : 0, mulut: land > 0.9 ? 'bicara' : 'senyum', hy: land > 0.6 ? 1 : 0 }, s);
        const light = (p, on) => [p[0], p[1], on ? ['.y.', 'ywy', '.y.'] : ['...', '.y.', '...']];
        return (0, gerak_1.tanda)(s, b, light(fly(1), i % 20 < 13), light(fly(2), (i + 8) % 20 < 13), light(first, land > 0.6 || i % 16 < 11));
    }),
    // It tickles... it goes away... it does not.
    sneeze: act(48, 1, (i, s) => {
        if (i < 26) {
            const up = i < 10 ? 0 : (i - 10) / 15;
            return (0, rangka_1.rakit)({ hy: -Math.round(2 * up), fy: up > 0.4 ? -1 : 0, mata: i < 10 ? (i % 6 < 3 ? 'biasa' : 'sipit') : i < 18 ? 'setengah' : 'rapat', mulut: i < 10 ? 'datar' : i < 18 ? 'bicara' : 'mangap', kuping: up > 0.5 ? 1 : 0, hx: i < 10 && i % 4 < 2 ? 1 : 0 }, s);
        }
        const j = i - 26;
        const b = (0, rangka_1.rakit)({ hy: (0, gerak_1.di)([2, 4, 4, 3, 2, 2, 1, 1, 1, 0], Math.min(9, j)), mata: j < 7 ? 'rapat' : j < 17 ? 'melotot' : 'biasa', mulut: j < 4 ? 'lebar' : 'manyun', alis: j > 6 ? 'galak' : undefined, kuping: j < 5 ? 2 : 0 }, s);
        return (0, gerak_1.tanda)(s, b, ...when(j < 9, [8 - j, 15, ['l.l', '.ll']], [18 + j, 15, ['l.l', 'll.']], [12, Math.min(18, 16 + (j >> 1)), ['s.s.s', '.s.s.']]));
    }),
    // Hik. He pretends nothing happened. Hik.
    hiccup: act(60, 1, (i, s) => {
        const j = i % 20;
        const hop = j > 11 && j < 16;
        return (0, gerak_1.tanda)(s, (0, rangka_1.rakit)({ naik: j === 12 || j === 14 ? -1 : j === 13 ? -2 : 0, hy: j === 11 || j === 15 ? 1 : 0, mata: hop ? 'melotot' : j > 15 ? 'sipit' : i < 20 ? 'biasa' : 'setengah', mulut: hop ? 'bicara' : 'datar', alis: i > 34 && !hop ? 'galak' : undefined, kuping: hop ? -1 : 0, pipi: i > 38 }, s), ...when(hop || j === 16, [30 + (j - 12) / 2, 6 - (j - 12), ['.bb.', 'b..b', '.bb.']]));
    }),
    // A hand mirror: left side, right side, the good side, a wink.
    mirror: act(56, 1, (i, s) => {
        const side = i < 12 ? 2 : i < 26 ? 1 : 3;
        const wink = i > 36 && i < 46;
        const b = (0, rangka_1.rakit)({ kanan: [28, 12], fx: side, miring: i < 12 ? 0 : i < 26 ? -1 : 1, mata: 'kanan', mataKanan: wink ? 'senang' : 'kanan', mulut: i > 28 ? 'senyum' : 'biasa', pipi: i > 32, hy: i > 25 && i < 50 ? -1 : 0 }, s);
        return (0, rangka_1.tambah)(b, [28 + (0, gerak_1.masuk)(s, 10), 2, MIRROR], [26 + (0, gerak_1.masuk)(s, 10), 10, gerak_1.PAW], ...when(wink && s.e === 1, [37, 1, i % 4 < 2 ? gerak_1.BINTANG : ['...', '.y.', '...']]));
    }),
    // The crown comes down by itself, naturally. A small royal wave.
    crown: act(64, 1, (i, s) => {
        const y = i < 10 ? -5 + i * 0.7 : i > 58 ? 1.4 - (i - 58) : 1.4;
        const hit = i === 9 || i === 10;
        const wave = phase(i, 24, 30, 50, 56);
        const hy = (hit ? 1 : 0) + (i > 12 && i < 56 ? -1 : 0);
        const b = (0, rangka_1.rakit)({ hy, mata: i < 9 ? 'atas' : i < 22 ? 'tutup' : i === 40 ? 'tutup' : 'setengah', mulut: i > 12 ? 'sinis' : 'biasa', ...(wave ? { kanan: [22 + 6 * soft(wave) + (wave === 1 ? (0, gerak_1.ayun)(i, 8, 1.4) : 0), 17 - 9 * soft(wave)] } : {}) }, s);
        return (0, gerak_1.tanda)(s, b, [10, y + (i > 9 && i < 58 ? hy : 0), CROWN], ...when(i > 12 && i < 22, [31, 1, gerak_1.BINTANG], [2, 3, ['y']]));
    }),
    // Drops bounce off the umbrella; he checks with one paw whether it is worth it.
    umbrella: act(48, 1, (i, s) => {
        const test = phase(i, 14, 20, 28, 34);
        const y = -(0, gerak_1.masuk)(s, 9);
        const b = (0, rangka_1.rakit)({ hy: 4, kiri: test ? mix([7, 17], [2, 12], soft(test)) : undefined, mata: test > 0.5 ? 'kiri' : i > 34 && i < 44 ? 'setengah' : 'atas', mulut: i > 34 && i < 44 ? 'manyun' : 'datar', kuping: 2 }, s);
        const drop = (x, n) => { const k = (i + n) % 12; return k < 6 ? [x, k - 6, ['b', 'b']] : [x + (x < 15 ? -(k - 6) : k - 6) / 2, k - 6 > 3 ? 1 : 0, ['b']]; };
        return (0, rangka_1.tambah)(b, [26, 5 + y, Array.from({ length: 11 }, () => 'e')], [0, 1 + y, UMBRELLA], [24, 12, gerak_1.PAW], ...(s.e === 1 ? [drop(6, 0), drop(13, 5), drop(20, 9), drop(26, 3), [33, (i * 2) % 18, ['b', 'b']], [36, (i * 2 + 9) % 18, ['b', 'b']]] : []));
    }),
    // Left, right, foam, and a grin that shines.
    brushTeeth: act(64, 1, (i, s) => {
        const done = i > 43;
        const x = Math.round(2 * Math.sin((2 * Math.PI * i) / 8));
        const b = (0, rangka_1.rakit)({ kanan: done ? mix([25, 13], [22, 17], Math.min(1, (i - 43) / 4)) : [24 + x, 13], mata: done ? (i > 47 && i < 60 ? 'senang' : 'biasa') : i % 32 < 16 ? 'atas' : 'setengah', mulut: 'nyengir' }, s);
        const foam = !done && i > 8 ? [[9 + (i % 4 < 2 ? 0 : 1), 14, ['wwsw', 'swww']], [16, 15 + (i > 24 ? 1 : 0), ['wsw']]] : [];
        return (0, rangka_1.tambah)(b, ...foam, ...(done ? [] : [[14 + x + (0, gerak_1.masuk)(s, 12), 13, BRUSH], [22 + x + (0, gerak_1.masuk)(s, 12), 11, gerak_1.PAW]]), ...when(i > 48 && i < 58 && s.e === 1, [18, 11, i % 4 < 2 ? ['.w.', 'www', '.w.'] : ['...', '.w.', '...']]));
    }),
    // One eye at the glass. A star falls and he saw it first.
    telescope: act(72, 1, (i, s) => {
        const back = i > 44 && i < 64;
        const b = (0, rangka_1.rakit)({ fx: 2, hx: back ? 0 : 1, fy: -1, mata: i < 46 ? 'tutup' : back ? 'bulat' : 'biasa', mataKanan: back ? 'bulat' : 'atasKanan', mulut: back ? 'bicara' : 'datar', kanan: [27, 12], kuping: back ? -1 : 0 }, s);
        const x = 25 + (0, gerak_1.masuk)(s, 14) + (back ? 1 : 0);
        return (0, rangka_1.tambah)(b, [31 + (0, gerak_1.masuk)(s, 10), 11, ['..oo..', '..oo..', '.o..o.', '.o..o.', 'o....o', 'o....o', 'o....o', 'o....o']], [x, 6, TELESCOPE], [25, 11, gerak_1.PAW], ...(s.e === 1 ? [[35, 0, i % 16 < 9 ? gerak_1.BINTANG : ['...', '.y.', '...']], [4, 1, i % 12 < 7 ? ['w'] : ['.']], ...when(i > 36 && i < 46, [22 - (i - 36), (i - 36) >> 1, ['..y', 'ww.']])] : []));
    }),
    // Floating, eyes shut. One of them is not.
    meditate: act(96, 1, (i, s) => {
        const up = Math.round(2 + 1.4 * Math.sin((2 * Math.PI * i) / 48));
        const lift = -Math.round(up * s.e);
        const peek = i > 56 && i < 72;
        const b = (0, rangka_1.rakit)({ naik: lift, kaki: 'lipat', kiri: [5, 15 + lift], kanan: [24, 15 + lift], mata: 'tutup', mataKanan: peek ? (i < 59 || i > 69 ? 'setengah' : i < 65 ? 'kiri' : 'kanan') : 'tutup', mulut: 'datar' }, s);
        const r = (i % 32) / 32;
        return (0, gerak_1.tanda)(s, b, [7 + up, 19, ['d'.repeat(16 - 2 * up)]], [14 - 10 * r, 1 - r, ['s']], [15 + 10 * r, 1 - r, ['s']], [31, 5 - 5 * r, ['s', '.', 's']]);
    }),
    // Lick, lick, aw. Brain freeze. Lick.
    iceCream: act(72, 1, (i, s) => {
        const cold = i > 34 && i < 54;
        const lick = !cold && i % 10 < 5;
        const b = (0, rangka_1.rakit)({ kanan: [23, 15], kiri: cold ? [10, 5] : undefined, hy: lick ? 1 : 0, mata: cold ? 'rapat' : i > 53 && i < 60 ? 'setengah' : lick ? 'tutup' : 'bawah', mulut: cold ? 'gigi' : lick ? 'lidah' : 'senyum', hx: cold ? i % 2 : 0, kuping: cold ? 2 : 0 }, s);
        return (0, rangka_1.tambah)(b, [16 + (0, gerak_1.masuk)(s, 14), 12, CONE], [18 + (0, gerak_1.masuk)(s, 14), 17, gerak_1.PAW], ...when(cold && s.e === 1, [31, 1, ['s.s', '.s.', 's.s']], [35, 5, ['.s.', 'sss', '.s.']]));
    }),
    // Four soft strums and one far too dramatic chord.
    guitar: act(64, 1, (i, s) => {
        const big = i > 47 && i < 60;
        const strum = big ? (i < 51 ? -3 : 1) : (0, gerak_1.ayun)(i, 8, 1.6);
        const y = 12 + (0, gerak_1.masuk)(s, 8);
        const b = (0, rangka_1.rakit)({ miring: big ? -1 : (0, gerak_1.ayun)(i, 32, 1), hy: big ? -1 : i % 16 < 8 ? 0 : 1, fy: big ? -1 : 0, mata: big ? 'rapat' : i % 32 < 24 ? 'tutup' : 'setengah', mulut: big ? 'lebar' : 'senyum' }, s);
        return (0, rangka_1.tambah)(b, [6, y, GUITAR], [8, y + 2 + strum, gerak_1.PAW], [22, y + 1, gerak_1.PAW], ...(s.e === 1 ? [[30 + (i % 16) / 4, 7 - (i % 16) / 2, gerak_1.NADA], ...when(big, [1, 3, gerak_1.NADA], [35, 1, gerak_1.BINTANG])] : []));
    }),
    // Clap. ... Clap. ... Clap.
    slowClap: act(60, 1, (i, s) => {
        const j = i % 20;
        const u = soft(phase(j, 4, 10, 12, 19));
        return (0, gerak_1.tanda)(s, (0, rangka_1.rakit)({ kiri: [9 + 3.5 * u, 14], kanan: [20 - 3.5 * u, 14], mata: i > 45 ? 'sipit' : 'setengah', mulut: i > 32 ? 'sinis' : 'datar', hy: u > 0.9 ? 1 : 0 }, s), ...when(j === 10 || j === 11 || j === 12, [4, 12, ['yy']], [23, 12, ['yy']]));
    }),
    // All the way round. Both of them. Then the sigh.
    eyeRoll: act(40, 1, (i, s) => {
        const eyes = (0, gerak_1.di)(['setengah', 'biasa', 'kiri', 'atasKiri', 'atasKiri', 'atas', 'atas', 'atas', 'atasKanan', 'atasKanan', 'kanan', 'kanan', 'bawah', 'setengah', 'setengah', 'tutup', 'tutup', 'tutup', 'setengah', 'setengah'], i >> 1);
        const sigh = i > 27 && i < 37;
        return (0, gerak_1.tanda)(s, (0, rangka_1.rakit)({ mata: eyes, hy: i > 8 && i < 18 ? -1 : sigh ? 2 : 0, fx: i > 3 && i < 9 ? -1 : i > 15 && i < 23 ? 1 : 0, mulut: 'manyun', kuping: sigh ? 1 : 0 }, s), ...when(sigh, [20 + (i - 28), 14, ['.ll', 'lll']]));
    }),
    // The fish flips in the pan. Once it lands on his head. That was the plan.
    cook: act(72, 1, (i, s) => {
        const j = i % 24;
        const toss = j > 5 && j < 18 ? (j - 5) / 13 : 0;
        const last = i > 47;
        const onHead = last && i > 58;
        const pan = 13 - (j === 5 || j === 6 ? 2 : j === 4 ? -1 : 0);
        const y = pan - 3 - (toss ? Math.round(12 * Math.sin(Math.PI * toss)) : 0);
        const b = (0, rangka_1.rakit)({ kanan: [25, 14], fx: onHead ? 0 : 2, mata: onHead ? (i < 64 ? 'atas' : 'setengah') : toss ? 'atasKanan' : 'kanan', mulut: onHead ? 'datar' : 'senyum', hy: i > 58 && i < 61 ? 2 : 0 }, s);
        const fish = onHead ? [10, (i < 61 ? 2 : 0) - 1 - (i > 68 ? (i - 68) * 1.5 : 0), FISH] : last && toss > 0.3 ? [27 - 17 * Math.min(1, (toss - 0.3) / 0.5), Math.max(-4, y), FISH] : [27, y, j % 8 < 4 || !toss ? FISH : gepengFish(toss)];
        const x = (0, gerak_1.masuk)(s, 16);
        return (0, rangka_1.tambah)(b, [21 + x, pan, PAN_LEFT], [30 + x, 17, ['.rr..rr.', 'ryyrryyr', 'yyyyyyyy']], [23, pan, gerak_1.PAW], ...(s.e === 1 || !last ? [[fish[0] + (onHead ? 0 : x), fish[1], fish[2]]] : []));
    }),
};
// The fish seen from its side while it turns in the air.
const gepengFish = (u) => (Math.floor(u * 8) % 2 ? FISH.slice(1, 4) : [...FISH].reverse());
