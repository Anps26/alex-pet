"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PLAYS = exports.ENDS = exports.isLocal = exports.LOCAL = exports.Pad = exports.STILL = void 0;
exports.STILL = { dx: 0, dy: 0, f: 0 };
class Pad {
    w;
    h;
    g;
    f;
    near = false; // what is painted now stands in front of him
    constructor(w, h) {
        this.w = w;
        this.h = h;
        this.g = Array.from({ length: h }, () => Array(w).fill('.'));
        this.f = this.g.map(r => r.map(() => false));
    }
    dot(x, y, c) { if (this.g[y]?.[x] !== undefined) {
        this.g[y][x] = c;
        this.f[y][x] = this.near && c !== '.';
    } }
    box(x, y, w, h, c) { for (let j = y; j < y + h; j++)
        for (let i = x; i < x + w; i++)
            this.dot(i, j, c); }
    // Rounded box with an outline, a light top edge and a dark lower edge.
    soft(x, y, w, h, c, light = c, dark = c) {
        for (let j = 0; j < h; j++)
            for (let i = 0; i < w; i++) {
                const [ex, ey] = [Math.min(i, w - 1 - i), Math.min(j, h - 1 - j)];
                if (ex + ey < 1)
                    continue;
                this.dot(x + i, y + j, ex === 0 || ey === 0 || (ex === 1 && ey === 1 && h > 4) ? 'o' : j === 1 ? light : j === h - 2 ? dark : c);
            }
    }
    rows(x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.')
        this.dot(x + i, y + j, c); })); }
    line(x0, y0, x1, y1, c, thick = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++)
        this.box(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 1, thick, c); }
    art() { return { rows: this.g.map(r => r.join('')), front: this.f }; }
}
exports.Pad = Pad;
const wave = (phase, n) => Math.sin((2 * Math.PI * phase) / n);
const clamp = (u) => Math.max(0, Math.min(1, u));
const during = (i, a, b) => clamp((i - a) / (b - a));
// ---------- garden ----------
function swing({ dx, dy }) {
    const p = new Pad(38, 30);
    for (const [top, foot] of [[4, 0], [33, 36]]) {
        p.line(top - 1, 1, foot - 1, 29, 'o');
        p.line(top + 2, 1, foot + 2, 29, 'o');
        p.line(top, 1, foot, 29, 'E');
        p.line(top + 1, 1, foot + 1, 29, 'F');
    }
    p.box(2, 0, 34, 4, 'o');
    p.box(3, 1, 32, 2, 'A');
    p.box(3, 1, 32, 1, 'C');
    p.near = true;
    for (const x of [6, 31])
        p.line(x, 4, x + dx, 25 - dy, 'l');
    p.soft(6 + dx, 24 - dy, 26, 4, 'A', 'C', 'B');
    return p.art();
}
const SLIDE_DOWN = 17; // columns from the ladder to the foot of the slide
const slidePath = (i) => {
    const up = during(i, 6, 22), down = during(i, 36, 47);
    return { dx: Math.round(SLIDE_DOWN * down * down), dy: Math.round(12 * (up - down * down)), f: 0 };
};
function slide({ dx }) {
    const p = new Pad(32, 26);
    for (const x of [1, 9]) {
        p.box(x, 2, 2, 24, 'o');
        p.box(x, 2, 1, 24, 'E');
    }
    for (let y = 16; y < 26; y += 4)
        p.box(3, y, 6, 1, 'F');
    p.box(0, 13, 14, 2, 'o');
    p.box(1, 13, 12, 1, 'F');
    // The chute: a bright board with a rim that hides his feet, until he is nearly down.
    for (let x = 12; x < 31; x++) {
        const y = 13 + Math.round(11 * Math.min(1, (x - 12) / 16) ** 1.15);
        p.box(x, y, 1, 2, 'y');
        p.near = dx < SLIDE_DOWN / 2;
        p.dot(x, y + 1, 'A');
        p.dot(x, y + 2, 'o');
        p.near = false;
    }
    p.box(18, 21, 2, 5, 'o');
    return p.art();
}
function sandbox({ f }) {
    const p = new Pad(38, 11);
    for (let x = 2; x < 36; x++) {
        const y = 5 - Math.round(1.6 * Math.sin((x / 34) * Math.PI) + (x % 7 === 0 ? 1 : 0));
        p.box(x, y, 1, 11 - y, x % 5 === 2 ? 'q' : 'S');
    }
    p.near = true;
    // The castle grows while he digs.
    if (f > 0) {
        p.box(27, 7 - 2 * f, 8, 2 * f, 'S');
        p.box(27, 7 - 2 * f, 1, 2 * f, 'q');
        if (f > 2) {
            for (const x of [27, 30, 33])
                p.box(x, 0, 2, 1, 'S');
            p.box(30, 4, 2, 3, 'q');
        }
    }
    p.soft(0, 6, 38, 5, 'E', 'F', 'G');
    p.rows(4, 2, ['mmm', 'mmm', '.m.']);
    return p.art();
}
function pot({ f }) {
    const p = new Pad(15, 14);
    if (f < 3) {
        const s = f;
        p.box(8 - 2 * s, 4, 1, 5, 'v');
        p.rows(5 - 2 * s, 0, ['.aa.aa.', 'aaayaaa', '.aayaa.', '..aaa..']);
        p.dot(6 - 2 * s, 6, 'v');
        p.dot(10 - s, 7, 'v');
        p.soft(4 - s, 8, 10, 3, 'r', 'C', 'r');
        p.soft(5 - Math.min(1, s), 10, 8, 4, 'r', 'r', 'R');
    }
    else {
        p.rows(0, 10, ['aa...', 'aayvv', 'aa...']);
        p.box(5, 11, 3, 3, 'q');
        p.box(3, 13, 4, 1, 'q');
        p.soft(7, 6, 3, 8, 'r', 'C', 'R');
        p.soft(9, 7, 6, 6, 'r', 'r', 'R');
    }
    return p.art();
}
function flowers() {
    const p = new Pad(18, 13);
    for (const [x, y, c] of [[2, 4, 'a'], [7, 1, 'y'], [12, 3, 'm'], [15, 7, 'a'], [5, 8, 'w']]) {
        p.box(x, y + 1, 1, 12 - y, 'v');
        p.rows(x - 1, y - 1, [`.${c}.`, `${c}q${c}`, `.${c}.`]);
    }
    for (let x = 0; x < 18; x++)
        p.box(x, 11 - (x % 3 === 1 ? 2 : x % 2), 1, 4, x % 4 ? 'v' : 'V');
    return p.art();
}
// ---------- bedroom ----------
function beanbag() {
    const p = new Pad(38, 15);
    p.soft(5, 0, 28, 12, 'A', 'C', 'B');
    p.soft(1, 5, 36, 10, 'A', 'C', 'B');
    p.near = true;
    p.soft(0, 10, 38, 5, 'A', 'C', 'B');
    p.line(8, 12, 14, 13, 'B');
    p.line(24, 13, 30, 12, 'B');
    return p.art();
}
function scratcher({ f }) {
    const p = new Pad(14, 25);
    const s = f % 2;
    p.soft(0, 21, 14, 4, 'A', 'C', 'B');
    p.box(3 + s, 3, 8, 19, 'o');
    p.box(4 + s, 3, 6, 18, 'E');
    for (let y = 5; y < 21; y += 2)
        p.box(4 + s, y, 6, 1, 'F');
    for (let y = 9; y < 17; y += 3) {
        p.dot(9 + s, y, 'G');
        p.dot(8 + s, y + 1, 'G');
        p.dot(10 + s, y + 1, 'l');
    } // he has been here before
    p.soft(1 + s, 0, 12, 4, 'A', 'C', 'B');
    return p.art();
}
const PROGRAMMES = [
    ['kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk', 'kkkkwwkkkkkkkkkk', 'kkkwkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk'], // off
    ['ssssssssssssssss', 'sssssssssssyysss', 'sswwsssssssyysss', 'ssssssssssssssss', 'sssscccsssssssss', 'svvcccccvvvvvsss', 'vvvvcvcvvvvvvvvv', 'vvvvvvvvvvvvvvvv'], // a pika in a field
    ['ssssssssssssssss', 'sssssssssssyysss', 'ssswwssssssyysss', 'ssssssssssssssss', 'sssssssscccsssss', 'svvvvvvcccccvsss', 'vvvvvvvvcvcvvvvv', 'vvvvvvvvvvvvvvvv'],
    ['bbbbbbbbbbbbbbbb', 'bwwbbbbbbbbbbbbb', 'bbbbbmmmmmbbmbbb', 'bbbbmmkmmmmmmbbb', 'bbbbbmmmmmbbmbbb', 'bbbbbbbbbbbbbbbb', 'bbwbbbbbbbbbwbbb', 'SSSSSSSSSSSSSSSS'], // a fish
];
function tv({ f }) {
    const p = new Pad(24, 22);
    p.line(8, 0, 11, 3, 'o');
    p.line(16, 0, 13, 3, 'o');
    p.soft(1, 3, 22, 13, 'e', 'l', 'e');
    p.rows(4, 5, PROGRAMMES[f % 4]);
    p.dot(21, 6, 'm');
    p.dot(21, 8, 'l');
    p.soft(0, 16, 24, 4, 'E', 'F', 'G');
    for (const x of [2, 20])
        p.box(x, 20, 2, 2, 'o');
    return p.art();
}
// ---------- work ----------
function chair({ f }) {
    const p = new Pad(28, 24);
    const half = [12, 8, 3, 8][f % 4]; // the back turns round with him
    p.soft(14 - half, 0, 2 * half, 15, f % 4 === 2 ? 'B' : 'A', 'C', 'B');
    p.box(13, 17, 2, 4, 'o');
    p.box(4, 21, 20, 1, 'o');
    for (const x of [3, 13, 22])
        p.box(x, 22, 3, 2, 'k');
    p.near = true;
    p.soft(2, 14, 24, 4, 'A', 'C', 'B');
    return p.art();
}
function mug({ f }) {
    const p = new Pad(22, 14);
    p.soft(8, 5, 14, 3, 'E', 'F', 'G');
    for (const x of [10, 18]) {
        p.box(x, 8, 2, 6, 'o');
        p.dot(x, 9, 'E');
    }
    const MUG = ['.oooo', 'oowwo', 'o.wmo', 'oowwo', '.oooo'], DOWN = ['.o.o.', 'ooooo', 'owwwo', 'owmwo', 'ooooo'];
    if (f < 6)
        p.rows(13 - 2 * f, 0, MUG);
    else if (f === 6)
        p.rows(2, 4, DOWN);
    else {
        p.rows(1, 9, DOWN);
        p.box(0, 13, 8, 1, 'q');
    }
    return p.art();
}
function paperbox() {
    const p = new Pad(38, 13);
    p.box(2, 2, 34, 8, 'G');
    p.box(2, 1, 34, 1, 'o');
    for (const [x, y] of [[4, 1], [12, 0], [20, 1], [28, 0]])
        p.soft(x, y, 8, 7, 'w', 'w', 'l');
    p.near = true;
    p.soft(0, 6, 38, 7, 'E', 'F', 'G');
    p.box(17, 6, 4, 6, 'F');
    p.rows(5, 8, ['llllll', '......', 'llll..']);
    p.rows(26, 5, ['wwwwww', 'wllllw', 'wwwwww']);
    return p.art();
}
function lamp({ f }) {
    const p = new Pad(18, 29);
    p.box(8, 8, 2, 19, 'o');
    p.soft(3, 26, 12, 3, 'E', 'F', 'G');
    for (let y = 0; y < 8; y++) {
        const w = 5 + Math.round(y * 0.55);
        p.box(9 - w, y, 2 * w, 1, 'o');
        if (y && y < 7)
            p.box(10 - w, y, 2 * w - 2, 1, f ? 'Y' : 'C');
    }
    p.box(6, 8, 6, 1, f ? 'w' : 'l');
    p.box(12, 8, 1, 5, 'l');
    p.dot(12, 13, 'm');
    return p.art();
}
// ---------- roof ----------
function rail() {
    const p = new Pad(40, 13);
    for (const x of [1, 19, 36]) {
        p.box(x, 0, 3, 13, 'o');
        p.box(x + 1, 1, 1, 12, 'l');
    }
    p.box(0, 6, 40, 3, 'o');
    p.box(1, 7, 38, 1, 'l');
    p.near = true;
    p.box(0, 0, 40, 3, 'o');
    p.box(1, 1, 38, 1, 'l');
    return p.art();
}
function antenna({ f }) {
    const p = new Pad(24, 28);
    const s = [0, 1, 2, 1][f % 4];
    p.box(11, 5, 3, 21, 'o');
    p.box(12, 6, 1, 19, 'l');
    p.soft(5, 24, 15, 4, 'E', 'F', 'G');
    // A boom with rods across it, like a fish that has been eaten.
    p.box(1, 6 + s, 21, 3, 'o');
    p.box(2, 7 + s, 19, 1, 'l');
    for (const [x, h] of [[2, 3], [7, 4], [16, 5], [20, 6]]) {
        p.box(x, 7 + s - h, 2, 2 * h + 1, 'o');
        p.box(x, 8 + s - h, 1, 2 * h - 1, 'l');
    }
    if (f % 4 === 2)
        for (const x of [5, 18])
            p.rows(x, 0, ['.y', 'y.', '.y']);
    return p.art();
}
function clothesline({ f }) {
    const p = new Pad(40, 30);
    const s = [0, -1, -2, -1, 0, 1][f % 6];
    for (const x of [0, 37]) {
        p.box(x, 0, 3, 30, 'o');
        p.box(x + 1, 1, 1, 29, 'E');
    }
    for (let x = 3; x < 37; x++)
        p.dot(x, 3 + Math.round(1.5 * Math.sin((Math.PI * (x - 3)) / 33)), 'l');
    p.soft(14, 5, 12, 9, 'A', 'C', 'B');
    p.soft(11, 5, 4, 4, 'A', 'C', 'B');
    p.soft(25, 5, 4, 4, 'A', 'C', 'B');
    p.soft(30, 4, 6, 8, 'm', 'm', 'r');
    // The sock hangs low, on purpose if you ask him.
    p.line(6, 4, 6 + s, 12, 'l');
    p.rows(4 + s, 12, ['ooooo', 'owwwo', 'ommmo', 'owwwo', 'ommmoo', 'owwwwo', 'oooooo']);
    return p.art();
}
function mat() {
    const p = new Pad(40, 4);
    for (let y = 0; y < 3; y++)
        for (let x = 2 - y; x < 38 + y; x++)
            p.dot(x, y, (Math.floor(x / 4) + y) % 2 ? 'A' : 'w');
    p.near = true;
    p.box(0, 3, 40, 1, 'o');
    return p.art();
}
const frame = (f) => ({ dx: 0, dy: 0, f });
exports.LOCAL = {
    swing: { w: 38, h: 30, lift: 5, use: 4, draw: swing, motion: (i, amp) => { const s = amp * wave(i, 28); return { dx: Math.round(4 * s), dy: Math.abs(s) > 0.8 ? 1 : 0, f: 0 }; } },
    slide: { w: 32, h: 26, lift: 0, use: -8, draw: slide, motion: slidePath },
    sandbox: { w: 38, h: 11, lift: 2, use: 3, draw: sandbox, motion: i => frame(i > 88 ? 0 : Math.min(3, Math.floor(i / 22))) },
    pot: { w: 15, h: 14, lift: 0, use: 12, draw: pot, motion: i => frame(i < 20 ? 0 : i < 26 ? 1 : i < 34 ? 0 : i < 38 ? 1 : i < 41 ? 2 : i < 82 ? 3 : i < 85 ? 2 : i < 88 ? 1 : 0) },
    flowers: { w: 18, h: 13, lift: 0, use: 14, draw: flowers },
    beanbag: { w: 38, h: 15, lift: 4, use: -1, draw: beanbag },
    scratcher: { w: 14, h: 25, lift: 0, use: 12, draw: scratcher, motion: i => frame(i > 5 && i < 34 ? (i >> 1) % 2 : 0) },
    tv: { w: 24, h: 22, lift: 0, use: 26, draw: tv, motion: i => frame(i < 6 || i > 118 ? 0 : i < 78 ? 1 + ((i >> 2) % 2) : 3) },
    chair: { w: 28, h: 24, lift: 9, use: -1, draw: chair, motion: i => frame(i > 11 && i < 60 ? Math.floor((i - 12) / 3) % 4 : 0) },
    mug: { w: 22, h: 14, lift: 0, use: 15, draw: mug, motion: i => frame(i < 16 ? 0 : i < 36 ? Math.floor((i - 16) / 5) : i < 50 ? 4 : i < 53 ? 5 : i < 55 ? 6 : i < 88 ? 7 : i < 90 ? 6 : i < 92 ? 5 : Math.max(0, 5 - Math.floor((i - 90) / 2))) },
    paperbox: { w: 38, h: 13, lift: 3, use: 1, draw: paperbox },
    lamp: { w: 18, h: 29, lift: 0, use: -8, draw: lamp, motion: i => frame(i > 5 && i < 90 ? 1 : 0) },
    rail: { w: 40, h: 13, lift: 12, use: 2, draw: rail },
    antenna: { w: 24, h: 28, lift: 0, use: 21, draw: antenna, motion: i => frame(i % 40 > 9 && i % 40 < 22 ? Math.floor((i % 40) / 3) % 4 : 0) },
    line: { w: 40, h: 30, lift: 0, use: 7, draw: clothesline, motion: i => frame(i % 24 < 8 ? 0 : Math.floor((i % 24 - 8) / 2.5) % 6) },
    mat: { w: 40, h: 4, lift: 1, use: 0, draw: mat },
};
const isLocal = (kind) => Object.hasOwn(exports.LOCAL, kind);
exports.isLocal = isLocal;
// After the slide he is at its foot.
exports.ENDS = { slide: SLIDE_DOWN };
// His animation at each of them, see playacts.ts.
exports.PLAYS = { swing: 'swing', slide: 'slide', sandbox: 'digSand', pot: 'knockPot', scratcher: 'scratch', tv: 'watchTv', chair: 'spinChair', mug: 'pushMug', paperbox: 'paperBox', lamp: 'lampBask', rail: 'railSit', antenna: 'fixAntenna', line: 'batSock' };
