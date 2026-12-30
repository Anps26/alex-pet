"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REBAH = exports.down = exports.squash = exports.narrow = exports.cermin = exports.EMPTY = exports.standing = exports.gallop = exports.GALLOP = exports.TROT = exports.WALK = void 0;
exports.side = side;
exports.walk = walk;
exports.trot = trot;
exports.bellyUp = bellyUp;
exports.turning = turning;
exports.bridge = bridge;
// The other postures of his body: seen from the side (walking), on his back, and everything between two postures.
// The side view has joints: feet that stand still on the floor while the body passes over them. Pure functions, 40x20 dots, facing right.
const gambar_1 = require("./gambar");
Object.defineProperty(exports, "REBAH", { enumerable: true, get: function () { return gambar_1.REBAH; } });
const rangka_1 = require("./rangka");
Object.defineProperty(exports, "cermin", { enumerable: true, get: function () { return rangka_1.cermin; } });
const EMPTY = Array.from({ length: 20 }, () => '.'.repeat(40));
exports.EMPTY = EMPTY;
const grid = (b = EMPTY) => b.map(r => [...r]);
const done = (g) => g.map(r => r.join(''));
const put = (g, x, y, c) => { if (c !== '.' && g[y]?.[x] !== undefined)
    g[y][x] = c; };
const mix = (a, b, u) => a + (b - a) * u;
const between = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
// ---------- side view ----------
const HEAD = gambar_1.JALAN[0].slice(2, 14).map(r => r.slice(23)); // 17 x 12
// Eyes and mouth painted over the head sprite; '-' = fur.
const EYES = {
    open: [], // as drawn
    half: ['fff---fff', 'ooogggooo', 'ykkwwwykk'],
    shut: ['---------', '---------', 'ooowwwooo'],
    glad: ['-o-----o-', 'o-o---o-o', '---www---'],
    wide: ['yyygggyyy', 'ykyggykyy', 'yyywwwyyy'],
};
const MOUTHS = { plain: [], open: ['wkkw', 'wwww'], wide: ['kkkkk', 'kpppk', 'wkkkw'], tongue: ['wkkw', '.pp.', '.pp.'] };
function sideHead(eye, mouth) {
    const h = HEAD.map(r => [...r]);
    EYES[eye].forEach((r, y) => [...r].forEach((c, x) => { h[4 + y][4 + x] = c === '-' ? 'g' : c; }));
    MOUTHS[mouth].forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.')
        h[8 + y][(mouth === 'wide' ? 6 : 7) + x] = c; }));
    return h.map(r => r.join(''));
}
// A leg: thigh, knee, foot. `back` = hind leg, its knee points backwards.
function leg(g, hip, foot, far, back) {
    const [fx, fy] = [Math.round(foot[0]), Math.round(foot[1])];
    const knee = [(hip[0] + fx) / 2 + (back ? -1 : 1) * Math.max(0, 17 - fy + 0.3) * 0.6, (hip[1] + fy) / 2];
    const at = (u) => between(between(hip, knee, u), between(knee, [fx, fy], u), u);
    const line = Array.from({ length: 13 }, (_, i) => at(i / 12));
    for (let y = Math.floor(hip[1]) - 1; y <= fy + 1; y++)
        for (let x = 0; x < 40; x++) {
            const p = line.reduce((a, b) => (Math.hypot(x - b[0], y - b[1]) < Math.hypot(x - a[0], y - a[1]) ? b : a));
            const d = Math.hypot(x - p[0], y - p[1]);
            if (d <= 1.5)
                put(g, x, y, far ? 'd' : x - p[0] < -0.8 ? 'h' : x - p[0] > 0.8 ? 'f' : 'g');
            else if (d <= 2.2 && (g[y]?.[x] === '.' || y > hip[1] + 1))
                put(g, x, y, 'o');
        }
    const paw = ['.oooo.', far ? 'ollllo' : 'owwwwo', '.oooo.'];
    paw.forEach((r, j) => [...r].forEach((c, i) => { if (j || c !== 'o')
        put(g, fx - 2 + i, fy + j - 1 + 1, c); }));
    // The shin runs into the paw without a line.
    for (let x = fx - 1; x <= fx + 1; x++)
        put(g, x, fy, far ? 'd' : 'g');
}
const HOME = [[12, 18], [23, 18], [15, 18], [26, 18]];
function side(o) {
    const drop = (o.bob ?? 0) + (o.low ?? 0);
    const s = o.stretch ?? 0;
    const [hx, hy] = o.head ?? [0, 0];
    const [tx, ty] = o.tail ?? [0, 0];
    const g = grid((0, rangka_1.ekorLengkung)(EMPTY, [12 - s, 10 + drop], [6 - s, 13 + drop + ty * 0.3], [3.5 - s + tx, 5.5 + drop + ty]));
    const hips = [[12 - s, 12 + drop], [23 + s, 12 + drop], [15 - s, 12 + drop], [25 + s, 12 + drop]];
    const feet = o.feet.map(([x, y], i) => [HOME[i][0] + x + (i % 2 ? s : -s), Math.min(18, 17 + y + (y ? 0 : 1)) - 0]);
    leg(g, hips[2], feet[2], true, true);
    leg(g, hips[3], feet[3], true, false);
    // Torso: a rounded back with stripes, a light belly.
    const [x0, x1] = [9 - s, 27 + s];
    for (let y = 5; y < 16; y++)
        for (let x = 0; x < 40; x++) {
            const t = y - drop;
            const inset = t === 6 ? 3 : t === 7 ? 1 : t === 13 ? 1 : 0;
            if (t < 6 || t > 14 || x < x0 + inset - 1 || x > x1 - inset + 1)
                continue;
            const edge = t === 14 || x === x0 + inset - 1 || x === x1 - inset + 1 || t === 6;
            if (edge) {
                if (g[y][x] === '.' || t === 14 || t === 6)
                    put(g, x, y, t === 14 && (x < x0 + 1 || x > x1 - 1) ? '.' : 'o');
            }
            else
                put(g, x, y, t === 7 ? 'h' : t < 10 && (x - Math.round(x0)) % 4 === 3 && x < 25 + s ? 'd' : t > 10 && x > x0 + 4 && x < x1 - 4 ? 'l' : t === 13 ? 'f' : 'g');
        }
    leg(g, hips[0], feet[0], false, true);
    leg(g, hips[1], feet[1], false, false);
    sideHead(o.eye ?? 'open', o.mouth ?? 'plain').forEach((r, y) => [...r].forEach((c, x) => put(g, Math.round(23 + s + hx) + x, Math.round(2 + drop + hy) + y, c)));
    return done(g);
}
// One paw during a gait. p = place in its cycle (0-1), stand = share of the cycle on the floor, travel = dots it moves while standing.
const paw = (p, stand, travel, lift) => {
    const q = ((p % 1) + 1) % 1;
    if (q < stand)
        return [travel / 2 - (travel * q) / stand, 0];
    const u = (q - stand) / (1 - stand);
    return [-travel / 2 + travel * (0.5 - 0.5 * Math.cos(Math.PI * u)), -lift * Math.sin(Math.PI * u)];
};
// Walk: 12 frames of one tick, one dot a tick, so a standing paw never slides. Hind, front, hind, front, a quarter apart.
exports.WALK = 12;
function walk(i, o = {}) {
    const u = i / exports.WALK;
    const p = (n) => paw(u + n, 0.6, 7.2, o.lift ?? 2.4);
    const wave = Math.sin(4 * Math.PI * u + 0.6);
    const [hx, hy] = o.head ?? [0, 0];
    return side({ ...o, feet: [p(0), p(0.75), p(0.5), p(0.25)], bob: wave > 0.5 ? 1 : 0, head: [hx, hy + (Math.sin(4 * Math.PI * u - 0.6) > 0.6 ? 0 : -(wave > 0.5 ? 1 : 0))], tail: [0, 1.4 * Math.sin(2 * Math.PI * u) + (o.tail?.[1] ?? 0)] });
}
// Trot: 8 frames, two paws at a time.
exports.TROT = 8;
function trot(i, o = {}) {
    const u = i / exports.TROT;
    const p = (n) => paw(u + n, 0.5, 7, o.lift ?? 3);
    return side({ ...o, feet: [p(0), p(0.5), p(0.5), p(0)], bob: i % 4 === 1 ? 1 : i % 4 === 3 ? -1 : 0, tail: [0, Math.sin(2 * Math.PI * u)] });
}
// Gallop: gathered, push off, stretched in the air, landing.
exports.GALLOP = 6;
const G = [
    { feet: [[5, 0], [-5, 0], [5, 0], [-4, 0]], stretch: -1, bob: 0, tail: [1, 2] },
    { feet: [[2, 0], [-2, -3], [3, 0], [0, -3]], stretch: 0, bob: 0, tail: [0, 1] },
    { feet: [[-3, 0], [4, -4], [-2, 0], [5, -3]], stretch: 1, bob: -1, tail: [-1, 0] },
    { feet: [[-5, -3], [6, -3], [-4, -2], [7, -2]], stretch: 1, bob: -2, tail: [-1, -1] },
    { feet: [[-3, -4], [4, 0], [-1, -4], [6, 0]], stretch: 1, bob: -1, tail: [0, 0] },
    { feet: [[2, -3], [-1, 0], [3, -3], [1, 0]], stretch: 0, bob: 0, tail: [1, 1] },
];
const gallop = (i, o = {}) => side({ ...G[i % exports.GALLOP], ...(o.eye ? { eye: o.eye } : {}), ...(o.mouth ? { mouth: o.mouth } : {}), ...(o.low ? { low: o.low } : {}) });
exports.gallop = gallop;
const standing = (o = {}) => side({ ...o, feet: [[0, 0], [0, 0], [0, 0], [0, 0]] });
exports.standing = standing;
// ---------- lying and on his back ----------
const flip = (b) => [...b].reverse();
// A mound of fur: used for the belly and for a body on its way to the floor.
function mound(g, cx, base, rx, ry, belly) {
    for (let y = 0; y < 20; y++)
        for (let x = 0; x < 40; x++) {
            if (y > base)
                continue;
            const d = Math.hypot((x - cx) / rx, (y - base) / ry);
            const line = Math.hypot((x - cx) / (rx + 1), (y - base) / (ry + 1));
            if (line > 1)
                continue;
            if (d > 1 || y === base)
                put(g, x, y, 'o');
            else if (belly && Math.hypot((x - cx) / (rx * 0.62), (y - base + ry * 0.62) / (ry * 0.55)) < 1)
                put(g, x, y, y < base - ry * 0.8 ? 'w' : 'l');
            else
                put(g, x, y, !belly && d > 0.45 && (x + 40 - Math.round(cx)) % 4 === 1 && y < base - ry * 0.4 ? 'd' : Math.hypot((x - cx) / (rx - 1), (y - base) / (ry - 1)) > 1 && y < base - 2 ? 'h' : 'g');
        }
}
const PAD = ['.ooo.', 'owpwo', 'opppo', 'owwwo', 'ogggo', 'ogggo'];
// On his back, belly up: the head hangs upside down at the right, four paws in the air. i = tick of the kicking.
function bellyUp(i, s, face = { mata: 'senang', mulut: 'senyum' }, kick = 1) {
    const wave = (n) => Math.round(kick * Math.sin((2 * Math.PI * (i + n)) / 12));
    const g = grid((0, rangka_1.ekorLengkung)(EMPTY, [6, 17], [1, 17.5], [1.5, 9 + wave(3)]));
    const paws = (list) => list.forEach(([x, y]) => PAD.forEach((r, j) => [...r].forEach((c, k) => put(g, x + k, y + j, c))));
    paws([[9 + wave(6), 4], [18 + wave(0), 3]]);
    mound(g, 14, 19, 12, 11, true);
    paws([[4 + wave(3), 7 + (wave(3) > 0 ? 1 : 0)], [13 + wave(9), 6 - (wave(9) > 0 ? 1 : 0)]]);
    const head = flip((0, rangka_1.kepalaDi)(EMPTY, face, 0, 0, { ...s, e: 1 }));
    return (0, rangka_1.tambah)(done(g), [11, 2, head.map(r => r.slice(0, 29))]);
}
const SIT_TAIL = [[24, 17], [40, 18], [33.5, 8.5]];
const POINTS = (a, b, u) => a.map((p, i) => between(p, b[i], u));
// Sitting (0) to lying (1): he folds his legs, the body spreads out to the left, the head comes down on his paws.
function lying(u, s) {
    const g = u < 0.5 ? grid((0, rangka_1.ekorLengkung)(EMPTY, ...POINTS(SIT_TAIL, [[26, 18], [32, 19], [36, 17]], u * 2))) : grid();
    mound(g, mix(15, 11.5, u), 19, mix(10, 11, u), mix(9, 13, u), false);
    const b = u > 0.6 ? (0, rangka_1.ekorLengkung)(done(g), [2, 17], [6, 17.5], [mix(9, 16, u), 17]) : done(g);
    return (0, rangka_1.kepalaDi)(b, { hy: 0, mata: 'setengah', kuping: u > 0.3 ? 1 : 0 }, Math.round(mix(0, 11, u)), Math.round(mix(2, 3, u)), { ...s, e: 1 });
}
// Sitting (0) to standing sideways (1), facing right or left: the head narrows and moves over, the body comes out behind it, the tail swings round.
// `back` = the same with his back to us.
function turning(u, left, s, back = false) {
    const dir = left ? -1 : 1;
    const at = (x) => (left ? 39 - x : x);
    const tail = [[at(mix(16, 12, u)), 13], [at(mix(8, 5, u)), 15], [at(mix(8, 3.5, u)), mix(12, 6, u)]];
    const g = u > 0.5 ? grid((0, rangka_1.ekorLengkung)(EMPTY, ...tail)) : left ? grid((0, rangka_1.ekorLengkung)(EMPTY, ...POINTS(SIT_TAIL, [[24, 14], [35, 16], [34, 7]], u * 2))) : grid((0, rangka_1.ekorLengkung)(EMPTY, ...POINTS(SIT_TAIL, [[24, 17], [28, 18], [30, 15]], u * 2)));
    // Body and legs between the two shapes.
    const [a, b] = left ? [mix(5, at(28), u), mix(24, at(9), u)] : [mix(5, 9, u), mix(24, 28, u)];
    const legs = left ? [[7, at(26)], [22, at(12)], [12, at(23)], [18, at(15)]] : [[7, 12], [22, 23], [10, 15], [21, 26]];
    legs.slice(2).forEach(([x, y]) => leg(g, [mix(x, y, u), 13], [mix(x, y, u), 18], true, false));
    for (let y = 6; y < 17; y++)
        for (let x = Math.round(a); x <= Math.round(b); x++) {
            const top = mix(9, 6, u);
            if (y < top || (y < top + 1 && (x < a + 2 || x > b - 2)) || y > mix(17, 14, u))
                continue;
            const edge = y < top + 1 || y > mix(16, 13, u) || x === Math.round(a) || x === Math.round(b);
            put(g, x, y, edge ? 'o' : y < top + 2 ? 'h' : y > 10 && x > a + 5 && x < b - 5 ? 'l' : 'g');
        }
    legs.slice(0, 2).forEach(([x, y]) => leg(g, [mix(x, y, u), 13], [mix(x, y, u), 18], false, false));
    // The front view of the head, squeezed a little further with every step.
    const front = (0, rangka_1.kepalaDi)(EMPTY, { fx: 3 * dir, mata: left ? 'kiri' : 'kanan', belakang: back }, 0, 0, { ...s, e: 1 });
    const wide = Math.round(mix(29, 19, u));
    const x0 = Math.round(left ? mix(0, 0, u) : mix(0, 21, u));
    for (let y = 0; y < 20; y++)
        for (let x = 0; x < wide; x++)
            put(g, x0 + x, y + (u < 0.5 ? 1 : 0), front[y][Math.min(28, Math.floor(((x + 0.5) * 29) / wide))]);
    return done(g);
}
const squash = (b, f) => {
    const tall = Math.max(1, Math.round(18 * f));
    return Array.from({ length: 20 }, (_, y) => (y < 20 - tall ? EMPTY[0] : b[2 + Math.min(17, Math.floor(((y - (20 - tall) + 0.5) * 18) / tall))]));
};
exports.squash = squash;
const narrow = (b, f, cx) => b.map(r => Array.from({ length: 40 }, (_, x) => r[Math.floor(cx + (x + 0.5 - cx) / f)] ?? '.').join(''));
exports.narrow = narrow;
const down = (b, n) => b.map((_, i) => b[i - n] ?? EMPTY[0]);
exports.down = down;
const zoom = (b, f, cx) => Array.from({ length: 20 }, (_, y) => Array.from({ length: 40 }, (_, x) => b[Math.floor(19.5 - (19.5 - y) / f)]?.[Math.floor(cx + (x - cx) / f)] ?? '.').join(''));
// The frames from sitting to a posture, in order. Backwards they lead out of it.
// `ends` = the first frame of the posture for those that grow out of a picture (ball, close-up).
const turned = (left, s) => [0.2, 0.45, 0.7, 0.92].map(u => turning(u, left, s));
function bridge(to, d, ends) {
    const s = { ...d, e: 1, ekor: 0 };
    switch (to) {
        case 'sit': return [];
        case 'lie': return [(0, rangka_1.rakit)({ hy: 2, mata: 'setengah', kaki: 'lipat' }, s), lying(0.2, s), lying(0.45, s), lying(0.7, s), lying(0.9, s)];
        case 'right':
        case 'left': return [(0, rangka_1.rakit)({ fx: to === 'left' ? -2 : 2, hy: 1, mata: to === 'left' ? 'kiri' : 'kanan' }, s), ...turned(to === 'left', s)];
        case 'back': return [...[0.2, 0.5, 0.8].map(u => turning(u, false, s)), ...[0.8, 0.5, 0.2].map(u => turning(u, false, s, true))];
        case 'belly': return [(0, rangka_1.rakit)({ hy: 2, mata: 'senang' }, s), lying(0.3, s), lying(0.6, s), squash(lying(0.9, s), 0.8), squash(bellyUp(0, s), 0.7), squash(bellyUp(0, s), 0.88)];
        case 'ball': return [(0, rangka_1.rakit)({ hy: 3, mata: 'rapat', kaki: 'lipat' }, s), squash((0, rangka_1.rakit)({ hy: 3, mata: 'rapat', kaki: 'lipat', ekor: 'tanpa' }, s), 0.85), narrow(squash((0, rangka_1.rakit)({ hy: 3, mata: 'rapat', kaki: 'lipat', ekor: 'tanpa' }, s), 0.78), 0.72, 14.5), squash(ends.ball, 0.75), squash(ends.ball, 0.9)];
        case 'away': return [3, 6, 9].map(n => (0, rangka_1.tambah)((0, rangka_1.ekorLengkung)(EMPTY, [24, 17 + n], [40, 18 + n], [33.5 - n / 3, 8.5 + n * 1.5]), [0, 0, down((0, rangka_1.rakit)({ ekor: 'tanpa', mata: n > 8 ? 'setengah' : 'biasa' }, s), n)]));
        case 'close': return [(0, rangka_1.rakit)({ hy: 1, fx: 0 }, s), zoom(ends.close, 0.76, 15), zoom(ends.close, 0.84, 17), zoom(ends.close, 0.92, 19)];
    }
}
