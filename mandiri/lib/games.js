"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hiding = exports.COLORS = void 0;
exports.throwBall = throwBall;
exports.chaseLaser = chaseLaser;
exports.dropTreat = dropTreat;
exports.goHide = goHide;
exports.stayHidden = stayHidden;
exports.comeOut = comeOut;
exports.readGuess = readGuess;
// The games in the terminal. A scene is a generator: one Shot per tick (100 ms), telling where he is, what he does and which things lie around.
// Pure: no clock, no screen. alex.ts plays the scene, says the lines and keeps the score of this session.
const gerak_1 = require("./gerak");
const gambar_1 = require("./gambar");
const lakon_1 = require("./lakon");
const kata_1 = require("./kata");
exports.COLORS = { ...gambar_1.WARNA, G: '#3f8f4a', H: '#68b660' };
const BODY = 40;
const FLOOR = 15; // top row of a ball on the floor
const far = (s) => Math.max(0, s.width - BODY);
const length = (n) => lakon_1.LAKON[n].n * lakon_1.LAKON[n].tempo + 2;
function* hold(x, act, ticks = length(act), props) {
    let j = 0;
    for (let wait = 0; wait < 24 && (yield { x, act, props: props?.(j) }) === false; wait++)
        j = 1;
    for (let i = 1; i < ticks; i++)
        yield { x, act, props: props?.(i) };
}
function* walk(from, to, speed, act, props) {
    let x = from;
    // Turning first, on the spot.
    if (Math.abs(to - x) > speed)
        for (let wait = 0; wait < 24 && (yield { x, act, left: to < from, props: props?.(0, x) }) === false; wait++)
            ;
    for (let i = 0; Math.abs(to - x) > speed; i++) {
        x += Math.sign(to - x) * speed;
        yield { x, act, left: to < from, props: props?.(i, x) };
    }
    return to;
}
const ball = (i, x, y) => [x, y, gerak_1.BOLA[(i >> 1) % 2]];
// ---------- ball ----------
function* throwBall(s) {
    const x = s.x;
    if (s.random() < 0.3) { // a short throw: caught in the air
        yield* hold(x, 'ngincer', 6);
        yield* hold(x, 'tangkepBola');
        return 'midair';
    }
    const way = x < far(s) / 2 ? 1 : -1;
    const from = x + 17;
    const land = way > 0 ? s.width - 12 : 6;
    const lost = s.random() < 0.18;
    const top = Math.min(22, 8 + s.high);
    // The flight and two bounces, then it rolls.
    const flight = (i) => {
        const u = Math.min(1, i / 14);
        const y = i < 9 ? FLOOR - 4 - Math.sin((Math.PI * i) / 9) * top : i < 14 ? FLOOR - Math.sin((Math.PI * (i - 9)) / 5) * 6 : FLOOR;
        return ball(i, from + (land - from) * u + (lost && i > 14 ? way * (i - 14) * 3 : 0), Math.min(FLOOR, y));
    };
    yield* hold(x, 'ngincer', 5, i => [flight(i)]);
    const goal = way > 0 ? land - 34 : land;
    const at = Math.max(0, Math.min(far(s), goal));
    let i = 5;
    const run = walk(x, at, 3, 'lari');
    let there = x;
    for (let r = run.next(); !r.done;) {
        there = r.value.x;
        r = run.next(yield { ...r.value, left: way < 0, props: [flight(i++)] });
    }
    if (lost) {
        yield* hold(there, 'celingukan', 14, () => [flight(i++)]);
        yield* hold(there, 'kalah', 24);
        yield* walk(there, x, 2, 'jalanDumel');
        return 'lost';
    }
    while (i < 16)
        yield { x: at, act: 'ngendap', left: way < 0, props: [flight(i++)] };
    yield* walk(at, x, 2, 'bawaBola');
    yield* hold(x, 'dudukManis', 12, i => [ball(0, Math.min(s.width - 5, x + 30), FLOOR - Math.max(0, 4 - i))]);
    return 'caught';
}
// ---------- laser ----------
function* chaseLaser(s) {
    const dot = (x, i) => [x, 18, i % 4 < 2 ? ['mm', 'mm'] : ['.m', 'mm']];
    let x = s.x;
    let at = Math.min(s.width - 3, x + 36);
    const max = far(s);
    for (let round = 0; round < 4; round++) {
        // The dot slips away to the other half, he creeps, then dashes.
        const next = (s.width - 4) * (at > s.width / 2 ? 0.06 + s.random() * 0.24 : 0.7 + s.random() * 0.24);
        for (let i = 0; i < 9; i++)
            yield { x, act: 'intaiLaser', left: next < at, props: [dot(at + (next - at) * Math.min(1, i / 7), i)] };
        const left = next < x + BODY / 2;
        at = next;
        const goal = Math.max(0, Math.min(max, left ? at - 2 : at - 34));
        x = yield* walk(x, goal, 3, 'lari', i => [dot(at, i)]);
        if (round < 3)
            yield* hold(x, 'hap', 9, i => (i < 4 ? [dot(at, i)] : []));
    }
    // It sits on his paw, and then it is gone.
    yield* hold(x, 'ngincer', 12, i => [dot(at, i)]);
    yield* hold(x, 'celingukan');
    yield* hold(x, 'garuk', 24);
    return 'done';
}
// ---------- treat ----------
function* dropTreat(s) {
    const { x } = s;
    const n = Math.max(4, Math.round(s.high / 2));
    for (let i = 0; i < n; i++)
        yield { x, act: 'ngincer', props: [[x + 11, -s.high - 5 + ((s.high + 2) * i) / n, lakon_1.IKAN]] };
    yield* hold(x, 'tangkepCamilan', 22);
    yield* hold(x, 'kunyah', 34);
    yield* hold(x, 'jilatBibir', 22);
    return 'done';
}
const round = (rx, ry, fill) => Array.from({ length: ry * 2 }, (_, y) => Array.from({ length: rx * 2 }, (_, x) => {
    const d = Math.hypot((x + 0.5 - rx) / rx, (y + 0.5 - ry) / ry);
    return d > 1 ? '.' : d > 0.86 ? 'o' : fill(x, y);
}).join(''));
const leaves = (x, y) => ((x * 7 + y * 5) % 11 < 3 ? 'H' : 'G');
const centre = (rows, w) => rows.map(r => { const n = (w - r.length) >> 1; return `${'.'.repeat(n)}${r}${'.'.repeat(w - n - r.length)}`; });
const W = 18;
const box = (fill, edge, mark) => Array.from({ length: 13 }, (_, y) => (y === 0 || y === 12 ? 'o'.repeat(W) : `o${Array.from({ length: W - 2 }, (_, x) => (y === 1 ? edge : x > 6 && x < 9 && y < 7 ? mark : fill)).join('')}o`));
const SPOTS = {
    box: { id: 'kardus', en: 'box', also: 'boks|dus|kotak|carton', art: box('c', 'e', 'w') },
    crate: { id: 'peti', en: 'crate', also: 'peti kayu|chest', art: box('e', 'c', 'o').map((r, y) => (y % 4 === 3 ? 'o'.repeat(W) : r)) },
    bush: { id: 'semak', en: 'bush', also: 'semak semak|rumput|bushes', art: round(9, 7, leaves) },
    plant: { id: 'tanaman', en: 'plant', also: 'pot|taneman|pot bunga|bunga|flower|flowers', art: [...round(9, 4, leaves), ...centre(['orrrrrrrro', '.orrrrrro.', '.orrrrrro.', '..orrrro..', '..oooooo..'], W)] },
    tree: { id: 'pohon', en: 'tree', also: 'batang', art: [...round(9, 6, leaves), ...centre(['oeeeeeeeeo', 'oeceeeeeeo', 'oeeeeceeeo', 'oeceeeeeeo', 'oeeeeeeeeo', 'oeceeeeceo'], W)] },
    rock: { id: 'batu', en: 'rock', also: 'stone', art: round(9, 6, (x, y) => (y < 4 && x < 9 ? 'l' : y > 8 ? 'd' : 'g')).slice(0, 11) },
    barrel: { id: 'tong', en: 'barrel', also: 'drum|ember|bin|tong sampah', art: Array.from({ length: 14 }, (_, y) => { const n = y === 0 || y === 13 ? 2 : 1; return `${'.'.repeat(n)}${y === 0 || y === 13 ? 'o'.repeat(W - 4) : `o${(y % 5 === 2 ? 'd' : 'n').repeat(W - 2 * n - 2)}o`}${'.'.repeat(n)}`; }) },
};
const PLACES = {
    taman: [SPOTS.bush, SPOTS.tree, SPOTS.rock], kamar: [SPOTS.box, SPOTS.plant, SPOTS.crate],
    kerja: [SPOTS.plant, SPOTS.box, SPOTS.barrel], atap: [SPOTS.barrel, SPOTS.crate, SPOTS.plant], none: [SPOTS.box, SPOTS.barrel, SPOTS.plant],
};
const hiding = (s) => ({ spots: PLACES[s.place ?? 'none'], answer: Math.floor(s.random() * 3) });
exports.hiding = hiding;
const spotX = (n, width) => Math.round((width * (n + 0.5)) / 3 - W / 2);
const HEAD = gambar_1.DUDUK.slice(2, 13).map(r => r.slice(0, 29));
const EAR = gambar_1.DUDUK.slice(2, 7).map(r => r.slice(0, 9));
const TAIL = ['.ooo.', 'okkko', 'ollo.', 'oddo.'];
// The three things, and whatever sticks out behind them. shake = the one that was looked behind just now.
function things(h, width, i, shake = -1, out = null, rise = 0) {
    const list = [];
    if (out) {
        const top = 20 - h.spots[out.spot].art.length;
        const art = out.what === 'ear' ? EAR : out.what === 'tail' ? TAIL : HEAD;
        list.push([spotX(out.spot, width) + (out.what === 'ear' ? 2 : out.what === 'tail' ? 12 : -5), top - out.up, art]);
    }
    h.spots.forEach((p, n) => list.push([spotX(n, width) + (n === shake ? (i % 4 < 2 ? -1 : 1) : 0), 20 - p.art.length + rise, p.art]));
    return list;
}
function* goHide(s, h) {
    yield* hold(s.x, 'nyengir', 14);
    const out = s.x < far(s) / 2 ? -BODY : s.width;
    yield* walk(s.x, out, 3, 'lariKecil');
    for (let i = 12; i > 0; i -= 2)
        yield { x: out, act: null, props: things(h, s.width, 0, -1, null, i) };
    for (let i = 0; i < 12; i++)
        yield { x: out, act: null, props: things(h, s.width, i) }; // where he goes is not shown
    return 'done';
}
// Endless: now and then something moves behind one of them. Mostly the right one.
function* stayHidden(s, h, shake = -1) {
    for (let i = 0; i < 12 && shake >= 0; i++)
        yield { x: -BODY, act: null, props: things(h, s.width, i, shake) };
    for (;;) {
        for (let i = 0; i < 22 + s.random() * 20; i++)
            yield { x: -BODY, act: null, props: things(h, s.width, 0) };
        const real = s.random() < 0.7;
        const spot = real ? h.answer : Math.floor(s.random() * 3);
        const what = s.random() < 0.5 ? 'ear' : 'tail';
        // A wrong one only rustles, so nobody is lied to.
        for (let i = 0; i < 12; i++)
            yield { x: -BODY, act: null, props: things(h, s.width, i, spot === h.answer ? -1 : spot, spot === h.answer ? { spot, what, up: [0, 1, 2, 3, 3, 3, 3, 3, 3, 2, 1, 0][i] } : null) };
    }
}
function* comeOut(s, h, found) {
    for (let i = 0; i < 14; i++)
        yield { x: -BODY, act: null, props: things(h, s.width, 0, -1, { spot: h.answer, what: 'head', up: Math.min(8, i * 2) }) };
    const x = Math.max(0, Math.min(far(s), spotX(h.answer, s.width) - 5));
    for (let i = 0; i < 12; i += 2)
        yield { x, act: 'nongol', props: things(h, s.width, 0, -1, null, i) };
    yield* hold(x, found ? 'kalah' : 'menang', 40);
    return 'done';
}
// "di balik pohon", "yang kiri", "2": which of the three; -1 = that is not one of them; null = not a guess.
function readGuess(text, h) {
    const t = (0, kata_1.dasar)(text).replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(?:(?:lex|alex|di|ada|yang|yg|balik|belakang|dibalik|dibelakang|sebelah|pasti|itu|kayaknya|coba|cek|hmm|lu|kamu|behind|the|in|under|he is|you are|is|it|check|try|maybe|on|nomor|number|bawah|dalem|dalam) )+/, '').replace(/(?: (?:lex|alex|itu|deh|kan|ya|dong|pasti|nih|one|side))+$/, '');
    const side = /^(?:kiri|left|1|satu|one)$/.test(t) ? 0 : /^(?:tengah|middle|center|centre|2|dua|two)$/.test(t) ? 1 : /^(?:kanan|right|3|tiga|three)$/.test(t) ? 2 : null;
    if (side !== null)
        return side;
    const n = h.spots.findIndex(p => new RegExp(`^(?:${p.id}|${p.en}|${p.also})(?:nya)?$`).test(t));
    if (n >= 0)
        return n;
    return Object.values(SPOTS).some(p => new RegExp(`^(?:${p.id}|${p.en}|${p.also})(?:nya)?$`).test(t)) ? -1 : null;
}
