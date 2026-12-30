"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawMoved = exports.pieceAt = exports.spotsOf = exports.HOP = exports.FULL_HEIGHT = exports.placeOf = exports.POOL = void 0;
exports.furnish = furnish;
exports.clearRow = clearRow;
exports.inHisWay = inHisWay;
exports.drawFurniture = drawFurniture;
exports.inFront = inFront;
const pieces_1 = require("./pieces");
const BODY = 40;
// ---------- drawings ----------
const BOWL_W = 12;
// The heap or the water level tells how full it is.
const FOOD = [
    ['............', '............', '.okkkkkkkko.'],
    ['............', '............', '.okkccqckko.'],
    ['............', '............', '.occqccqcco.'],
    ['....cqcc....', '..ccqccqcc..', '.cqccqccqcc.'],
];
const WATER = [
    ['............', '............', '.okkkkkkkko.'],
    ['............', '............', '.okksssskko.'],
    ['............', '............', '.ossswwssso.'],
    ['............', '.oooooooooo.', '.sswwssssss.'],
];
const FISH = ['..xx.x..', '..xx.x..'];
const DROP = ['...xx...', '...xx...'];
const bowl = (kind, fill) => {
    const p = new pieces_1.Pad(BOWL_W, 7);
    p.near = true;
    const [a, b] = kind === 'food' ? ['r', 'R'] : ['b', 'n'];
    p.box(1, 3, 10, 3, a);
    p.box(1, 5, 10, 1, b);
    p.box(2, 6, 8, 1, 'o');
    for (const x of [0, 11])
        p.box(x, 3, 1, 2, 'o');
    p.dot(1, 5, 'o');
    p.dot(10, 5, 'o');
    p.rows(2, 4, (kind === 'food' ? FISH : DROP).slice(0, 1).map(r => r.replace(/x/g, 'w')));
    p.rows(0, 0, (kind === 'food' ? FOOD : WATER)[fill]);
    if (fill < 3)
        p.box(1, 1, 10, 1, 'o');
    return p.art();
};
// Beds. The rim or the cloth in front hides his feet, so he lies in it and not before it.
const NEST_W = 46;
const NEST_SMALL = 40; // where it is narrow
function basket(w) {
    const p = new pieces_1.Pad(w, 11);
    p.soft(1, 0, w - 2, 8, 'E', 'F', 'G');
    p.soft(4, 2, w - 8, 7, 'A', 'C', 'B');
    p.near = true;
    p.soft(0, 5, w, 6, 'E', 'F', 'G');
    for (let x = 3; x < w - 3; x += 4) {
        p.box(x, 7, 2, 1, 'G');
        p.box(x + 2, 8, 2, 1, 'G');
    }
    p.soft((w >> 1) - 5, 6, 10, 4, 'w', 'w', 'l'); // his name plate
    p.rows((w >> 1) - 3, 7, ['ooo..o', 'o.o.oo']);
    return p.art();
}
function carton(w) {
    const p = new pieces_1.Pad(w, 12);
    p.box(1, 1, w - 2, 8, 'G');
    p.box(1, 0, w - 2, 1, 'o');
    p.soft(4, 3, w - 8, 6, 'A', 'C', 'B');
    p.near = true;
    p.soft(0, 6, w, 6, 'E', 'F', 'G');
    p.box((w >> 1) - 2, 7, 4, 4, 'F');
    p.rows(5, 8, ['ooo..o', 'o.o.oo']);
    p.rows(w - 11, 8, ['.o.o.', 'ooooo']);
    // A blanket hangs over the edge.
    p.box(w - 16, 6, 1, 3, 'B');
    p.box(12, 6, 8, 3, 'A');
    for (let x = 12; x < 20; x += 2)
        p.dot(x, 9, 'C');
    p.box(12, 6, 8, 1, 'C');
    return p.art();
}
function hammock() {
    const p = new pieces_1.Pad(52, 22);
    for (const x of [0, 48]) {
        p.box(x, 0, 4, 22, 'o');
        p.box(x + 1, 1, 2, 20, 'E');
        p.box(x + 1, 1, 1, 20, 'F');
    }
    // Ropes, then the cloth in a flat arc.
    for (let i = 0; i < 5; i++) {
        p.dot(4 + i, 4 + i, 'l');
        p.dot(47 - i, 4 + i, 'l');
        p.dot(4 + i, 5 + i, 'o');
        p.dot(47 - i, 5 + i, 'o');
    }
    const sag = (x) => Math.round(6 * Math.sin((Math.PI * (x - 5)) / 41));
    for (let x = 6; x < 46; x++) {
        p.dot(x, 8 + Math.round(sag(x) * 0.7), 'o');
        for (let y = 9 + Math.round(sag(x) * 0.7); y < 12 + sag(x); y++)
            p.dot(x, y, 'B');
    }
    p.near = true;
    for (let x = 6; x < 46; x++) {
        const y = 10 + sag(x);
        for (let j = 0; j < 4; j++)
            p.dot(x, y + j, j === 3 ? 'o' : j === 0 ? 'C' : x % 8 < 4 ? 'A' : 'w');
    }
    return p.art();
}
function mattress(w) {
    const p = new pieces_1.Pad(w, 10);
    p.soft(0, 5, w, 5, 'E', 'F', 'G'); // pallet
    for (const x of [8, 21, 34])
        if (x + 5 < w)
            p.box(x, 8, 5, 1, 'o');
    p.soft(1, 2, w - 2, 5, 'A', 'C', 'B');
    for (let x = 5; x < w - 3; x += 6)
        p.box(x, 3, 2, 2, 'w');
    p.soft(w - 16, 0, 14, 5, 'w', 'w', 'l');
    p.near = true;
    p.box(1, 6, w - 2, 1, 'o');
    return p.art();
}
// Somewhere to be lazy: he sits on the seat, between the arms.
const COUCH_W = 50;
function couch(look) {
    const p = new pieces_1.Pad(COUCH_W, 20);
    const wood = look === 'atap', wicker = look === 'taman';
    p.soft(3, 0, 44, 15, 'A', 'C', 'B');
    if (wicker)
        for (let y = 2; y < 12; y++)
            for (let x = 5; x < 45; x++)
                if ((x + y) % 4 === 0)
                    p.dot(x, y, 'B');
    if (wood)
        for (let y = 4; y < 13; y += 4)
            p.box(5, y, 40, 1, 'B');
    if (look === 'kamar' || look === 'kerja') {
        p.box(24, 1, 2, 12, 'B');
        for (const [x, y] of [[13, 5], [36, 5]])
            p.box(x, y, 2, 1, 'B');
    }
    for (const x of [2, 44])
        p.box(x, 18, 4, 2, 'o');
    // A cushion in the corner.
    p.soft(36, 4, 9, 9, 'E', 'F', 'G');
    p.soft(3, 11, 44, 5, 'C', 'C', 'A'); // seat
    p.near = true;
    p.soft(4, 14, 42, 5, wood ? 'E' : 'A', wood ? 'F' : 'A', wood ? 'G' : 'B');
    for (const x of [0, 45])
        p.soft(x, 6, 5, 13, wood ? 'E' : 'A', wood ? 'F' : 'C', wood ? 'G' : 'B');
    return p.art();
}
const BALL = ['.ooo.', 'omwmo', 'owmwo', 'omwmo', '.ooo.']; // the same ball as in his games
const TOYS = {
    kamar: ['..ooo...', '.omrmo..', 'ormmrmo.', 'ommrmmo.', 'omrmmro.', '.ommro.m', '..ooo.m.'], // wool
    taman: ['..ooo...', '.oyyyo..', 'oywyyyo.', 'oyyywyo.', 'owyyyyo.', '.oywyo..', '..ooo...'], // tennis ball
    kerja: ['..oooo..', '.owwlwo.', 'owlwwwlo', 'owwwlwwo', 'olwlwwwo', '.owwwlo.', '..oooo..'], // crumpled paper
    atap: ['........', '.ooooo..', 'olllllo.', 'ommwmmo.', 'ommwmmo.', 'olllllo.', '.ooooo..'], // tin can
    plain: ['..ooo...', '.omrmo..', 'ormmrmo.', 'ommrmmo.', 'omrmmro.', '.ommro.m', '..ooo.m.'],
};
const plainArt = (rows) => ({ rows: [...rows], front: rows.map(r => [...r].map(c => c !== '.')) });
const NESTS = { kamar: { art: basket, lift: 2 }, plain: { art: basket, lift: 2 }, kerja: { art: carton, lift: 3 }, taman: { art: hammock, lift: 6 }, atap: { art: mattress, lift: 4 } };
const COUCH_LIFT = 6;
const HAMMOCK_W = 52;
// Too narrow for the hammock: a mattress in the grass.
const nestOf = (look, width) => (look === 'taman' && width < HAMMOCK_W ? NESTS.atap : NESTS[look]);
// Letters shared by every piece, and the colours that belong to a place. A = cloth, B = darker, C = lighter; E, F, G = wood or wicker, lighter, darker.
const FIXED = { o: '#2f3236', k: '#17130f', w: '#f2ede2', l: '#c8ccd1', r: '#b4543f', R: '#8f3f2f', a: '#f08fb0', v: '#6fae4c', V: '#4a7d38', S: '#ecd08a', e: '#4b5058', Y: '#ffe28a', b: '#4aa3d8', n: '#3b5b8c', s: '#7ec4ee', c: '#b8854a', q: '#8a5a32', m: '#e0443a', y: '#cfe04a' };
const CLOTH = {
    kamar: { A: '#5f8f9b', B: '#4a7480', C: '#86b3bd', E: '#c08659', F: '#dba877', G: '#94603f' },
    taman: { A: '#e07a5a', B: '#b95c42', C: '#f3a283', E: '#94603a', F: '#b87f52', G: '#6d4527' },
    kerja: { A: '#e0a040', B: '#b97d2c', C: '#f3c674', E: '#c99a62', F: '#e2bb87', G: '#9c7343' },
    atap: { A: '#7a6fb0', B: '#5b5190', C: '#a096d0', E: '#a87850', F: '#c79870', G: '#7c5436' },
    plain: { A: '#5f8f9b', B: '#4a7480', C: '#86b3bd', E: '#c08659', F: '#dba877', G: '#94603f' },
};
const arts = new Map();
function artOf(p, fill, m = pieces_1.STILL) {
    const key = p.kind === 'food' || p.kind === 'water' ? `${p.kind}${fill}` : `${p.kind} ${p.look} ${p.width} ${m.dx} ${m.dy} ${m.f}`;
    let a = arts.get(key);
    if (!a)
        arts.set(key, (a = p.kind === 'food' || p.kind === 'water' ? bowl(p.kind, fill) : p.kind === 'nest' ? nestOf(p.look, p.width).art(p.width) : p.kind === 'couch' ? couch(p.look) : (0, pieces_1.isLocal)(p.kind) ? pieces_1.LOCAL[p.kind].draw(m) : plainArt(p.kind === 'ball' ? BALL : TOYS[p.look])));
    return a;
}
// ---------- what fits where ----------
// `mouth` = the column in his sprite where a small thing lies when he uses it.
const SMALL = {
    food: { width: BOWL_W, height: 7, mouth: 8 }, water: { width: BOWL_W, height: 7, mouth: 8 }, ball: { width: 5, height: 5, mouth: 5 }, toy: { width: 8, height: 7, mouth: 10 },
};
// What belongs to a place, besides two bowls and a bed. `own` = only there, `also` = everywhere. Which of them stand there changes from visit to visit (`seed`).
exports.POOL = {
    taman: { own: ['swing', 'slide', 'sandbox', 'pot', 'flowers'], also: ['ball', 'toy', 'couch'], most: 5 },
    kamar: { own: ['beanbag', 'scratcher', 'tv'], also: ['couch', 'ball', 'toy'], most: 4 },
    kerja: { own: ['chair', 'mug', 'paperbox', 'lamp'], also: ['couch', 'ball', 'toy'], most: 5 },
    atap: { own: ['rail', 'antenna', 'line', 'mat'], also: ['couch', 'ball', 'toy'], most: 5 },
    plain: { own: [], also: ['ball'], most: 1 },
};
const placeOf = (kind) => ['taman', 'kamar', 'kerja', 'atap'].find(p => exports.POOL[p].own.includes(kind)) ?? null;
exports.placeOf = placeOf;
exports.FULL_HEIGHT = 20;
const HAMMOCK_H = 22;
// `low` = it may stand in front of the desk. `use` = from its left edge to his column, `end` = how far he goes from there, `lap` = how many of its columns a bowl or a ball may stand in front of.
function item(kind, look, nest) {
    const small = SMALL[kind];
    if (small)
        return { kind, w: small.width, h: small.height, use: -small.mouth, end: 0, lift: 0, lap: 0, small: true, low: true };
    if ((0, pieces_1.isLocal)(kind)) {
        const l = pieces_1.LOCAL[kind];
        return { kind, w: l.w, h: l.h, use: l.use, end: pieces_1.ENDS[kind] ?? 0, lift: l.lift, lap: Math.min(12, Math.floor(l.w / 2.6)), small: false, low: l.h < 15 || kind === 'chair' };
    }
    const w = kind === 'nest' ? nest : COUCH_W;
    return { kind, w, h: kind === 'nest' ? (nest === HAMMOCK_W ? HAMMOCK_H : 12) : 20, use: (w - BODY) >> 1, end: 0, lift: kind === 'nest' ? nestOf(look, nest).lift : COUCH_LIFT, lap: 12, small: false, low: kind === 'nest' };
}
// Left edges for these things in this order, `gap` apart; null = no room. Below 0 the bowls stand partly in front of the big things, which never overlap each other.
function lay(list, r, gap) {
    const far = r.width - BODY;
    const box = list.map((p) => (r.pin?.kind === p.kind ? [r.pin.left, r.pin.left] : [Math.max(0, -p.use), Math.min(r.width - p.w, far - p.use - p.end, p.low ? r.width : r.limit - p.w)]));
    const apart = (a, b, next) => a.w + (!next ? 0 : a.small !== b.small ? Math.max(gap, -(a.small ? b : a).lap) : Math.max(gap, 0));
    const left = [], right = [];
    for (let i = 0; i < list.length; i++) {
        let at = box[i][0];
        for (let j = 0; j < i; j++)
            if (j === i - 1 || list[j].small === list[i].small)
                at = Math.max(at, left[j] + apart(list[j], list[i], j === i - 1));
        if (at > box[i][1])
            return null;
        left[i] = at;
    }
    for (let i = list.length - 1; i >= 0; i--) {
        let at = box[i][1];
        for (let j = list.length - 1; j > i; j--)
            if (j === i + 1 || list[j].small === list[i].small)
                at = Math.min(at, right[j] - apart(list[i], list[j], j === i + 1));
        right[i] = at;
    }
    // In the middle of what is possible, so the room that is left is shared.
    const found = left.map((l, i) => (l + right[i]) >> 1);
    return new Set(found.map((l, i) => l + list[i].use)).size === list.length ? found : null;
}
const dice = (seed) => { let n = (Math.abs(Math.floor(seed)) % 2147483646) + 1; for (let i = 0; i < 3; i++)
    n = (n * 48271) % 2147483647; return () => (n = (n * 48271) % 2147483647) / 2147483647; };
const shuffled = (list, roll) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(roll() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
} return a; };
const TRIES = 24;
// Bowls side by side somewhere between the big things, toys where there is room.
function tryOut(kinds, r, least, seed) {
    const items = kinds.map(k => item(k, r.look, r.nest));
    if (items.some(p => p.h > r.height || r.height < exports.FULL_HEIGHT + p.lift + (p.kind === 'slide' ? 12 : p.kind === 'swing' ? 1 : 0)))
        return null;
    const roll = dice(seed);
    let [best, space] = [null, least - 1];
    for (let n = 0; n < TRIES; n++) {
        const order = shuffled(items.filter(p => !p.small), roll);
        const bowls = shuffled(items.filter(p => p.kind === 'food' || p.kind === 'water'), roll);
        order.splice(Math.floor(roll() * (order.length + 1)), 0, ...bowls);
        for (const p of items)
            if (p.small && !bowls.includes(p)) {
                let at = Math.floor(roll() * (order.length + 1));
                if (at && order[at - 1].small && order[at]?.small)
                    at++; // not between the bowls
                order.splice(at, 0, p);
            }
        for (let gap = 16; gap > space; gap--) {
            const left = lay(order, r, gap);
            if (!left)
                continue;
            best = order.map((p, i) => ({ kind: p.kind, x: left[i] + p.use, left: left[i], width: p.w, height: p.h, lift: p.lift, look: r.look }));
            space = gap;
            break;
        }
    }
    return best;
}
const known = new Map();
// `height` = dots above the floor. `limit` = big pieces end before this column (the desk). `want` = this one has to be there, `pin` = this one stays where it is (he is on it).
function furnish(place, width, height, limit = width, { seed = 0, want, pin } = {}) {
    const look = place ?? 'plain';
    const key = `${look} ${width} ${height} ${limit} ${seed} ${want} ${pin?.kind} ${pin?.left}`;
    const have = known.get(key);
    if (have)
        return have;
    let found = [];
    if (width >= 56 && height >= exports.FULL_HEIGHT) {
        const roll = dice(seed + 7);
        const pool = exports.POOL[look];
        const own = shuffled(pool.own, roll), rest = shuffled([...pool.own, ...pool.also], roll);
        const first = [...new Set([...(want ? [want] : []), ...(pin ? [pin.kind] : [])])];
        const base = ['food', 'water'];
        const must = [...base, 'nest', ...first.filter(k => !base.includes(k) && k !== 'nest')];
        const wide = look === 'taman' ? HAMMOCK_W : NEST_W;
        const attempt = (kinds, nest, least) => tryOut(kinds, { look, width, height, limit, nest, pin }, least, seed + 1);
        // A roomy bed if there is room for something to play with as well, else a small one, and in the end only what he asked for.
        let nest = wide;
        const start = () => {
            for (const extra of [...(first.length ? [] : own.map(k => [k])), []])
                for (const n of pin?.kind === 'nest' ? [pin.width] : [...new Set([wide, NEST_W, NEST_SMALL])]) {
                    const kinds = [...must, ...extra];
                    const pieces = attempt(kinds, n, n === NEST_SMALL || pin ? -12 : 0);
                    if (pieces) {
                        nest = n;
                        found = pieces;
                        return kinds;
                    }
                }
            for (const kinds of [[...base, ...first.filter(k => !base.includes(k))], base]) {
                const pieces = attempt(kinds, nest = pin?.kind === 'nest' ? pin.width : NEST_SMALL, -12);
                if (pieces) {
                    found = pieces;
                    return kinds;
                }
            }
            return [];
        };
        let chosen = start();
        const most = 3 + pool.most;
        for (const kind of rest) {
            if (!chosen.length || chosen.length >= most || chosen.includes(kind))
                continue;
            const pieces = attempt([...chosen, kind], nest, SMALL[kind] ? 0 : 1);
            if (pieces) {
                chosen = [...chosen, kind];
                found = pieces;
            }
        }
    }
    if (known.size > 60)
        known.clear();
    known.set(key, found);
    return found;
}
// Getting on and off a bed or sofa, one entry a tick: a small hop, a share of its height.
exports.HOP = [0, 0.4, 0.9, 1.15, 1.05, 1];
// The first row of a balloon beside him: above the things that stand under it, but never far from his head. In rows; `middle` = where it would hang without furniture.
function clearRow(pieces, from, to, rows, lines, head, middle) {
    const tall = Math.max(0, ...pieces.filter(p => p.left < to && p.left + p.width > from).map(p => Math.ceil(p.height / 2)));
    return tall ? Math.max(0, Math.min(middle, Math.max(rows - tall - lines, head - lines + 2))) : middle;
}
// At column x: would one of the things that are drawn in front of him cover him that did not before, or would he suddenly sit on something?
function inHisWay(pieces, x, before) {
    const covers = (list) => list.filter(p => SMALL[p.kind] && p.left < x + 28 && p.left + p.width > x + 3).map(p => p.kind);
    const now = covers(before);
    return pieces.some(p => p.x === x) || covers(pieces).some(k => !now.includes(k));
}
const spotsOf = (pieces) => pieces.map(({ kind, x }) => ({ kind, x }));
exports.spotsOf = spotsOf;
const pieceAt = (pieces, x) => pieces.find(p => p.x === x);
exports.pieceAt = pieceAt;
// ---------- painting ----------
const hex = (c) => parseInt(c.slice(1), 16);
const blend = (a, b, n) => [16, 8, 0].reduce((h, s) => h | (Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * n) << s), 0);
const NIGHT = hex('#262343');
const motionOf = (p, o) => (o.moving?.kind === p.kind ? o.moving.m : pieces_1.STILL);
const fillOf = (p, o) => (p.kind === 'food' ? o.food : p.kind === 'water' ? o.water : 0);
function paintPiece(px, { lebar, tinggi }, p, o, dx = 0, dy = 0) {
    const { rows } = artOf(p, fillOf(p, o), motionOf(p, o));
    const colours = { ...FIXED, ...CLOTH[p.look] };
    rows.forEach((r, j) => [...r].forEach((c, i) => {
        if (c === '.')
            return;
        const [x, y] = [p.left + i + dx, tinggi - rows.length + j + dy];
        if (x >= 0 && x < lebar && y >= 0 && y < tinggi)
            px[y * lebar + x] = o.night && p.look !== 'plain' ? blend(hex(colours[c]), NIGHT, 0.3) : hex(colours[c]);
    }));
}
function drawFurniture(k, pieces, o) {
    const px = k.px.slice();
    // Big things first: bowls and toys stand in front of them.
    for (const p of [...pieces].sort((a, b) => Number(!!SMALL[a.kind]) - Number(!!SMALL[b.kind])))
        if (!o.hidden?.includes(p.kind))
            paintPiece(px, k, p, o);
    return { lebar: k.lebar, tinggi: k.tinggi, px };
}
// One thing on its own, moved: the toy while he plays with it.
const drawMoved = (k, p, o, dx, dy) => paintPiece(k.px, k, p, o, dx, dy);
exports.drawMoved = drawMoved;
// The dots of the painted canvas that are in front of him: small things always, a bed or couch only while he is in it. `settled` 0-1 = how far he is in; the rim comes up over him row by row.
function inFront(k, pieces, o, at, settled) {
    const dots = [];
    for (const p of pieces) {
        if (o.hidden?.includes(p.kind) || (!SMALL[p.kind] && p !== at))
            continue;
        const { rows, front } = artOf(p, fillOf(p, o), motionOf(p, o));
        const from = SMALL[p.kind] ? 0 : rows.length - Math.round(rows.length * settled);
        for (let j = from; j < rows.length; j++)
            for (let i = 0; i < p.width; i++) {
                const [x, y] = [p.left + i, k.tinggi - rows.length + j];
                if (front[j]?.[i] && x >= 0 && x < k.lebar && y >= 0)
                    dots.push(y * k.lebar + x);
            }
    }
    return dots;
}
