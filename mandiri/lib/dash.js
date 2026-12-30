"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dash = exports.DASH_TICKS = exports.BACK_FROM = exports.GONE_FROM = void 0;
// The cartoon dash: he turns round and races off into the distance, getting smaller, and comes racing back out of it, getting bigger, skids and sits down.
// Every size is a drawing of its own, not a scaled picture, so ears and tail stay readable in text cells. One canvas of 40x20 dots like all others; the road
// climbs to the horizon, so far away is higher up. `GONE_FROM` to `BACK_FROM` he is out of sight: there an arrival begins, an exit ends, and his column may change.
const body_1 = require("./body");
const rangka_1 = require("./rangka");
const EMPTY = Array.from({ length: 20 }, () => '.'.repeat(40));
const MIDDLE = 14.5; // the middle of him when he sits
// ---------- drawings, one stride each; the other stride is the mirror image ----------
const FRONT = [
    ['o..o', 'ohho', '.gg.'],
    ['o......o', 'ohooooho', 'ogkggkgo', '.ogwwgo.', '..owwo..', '..o.oo..'],
    ['.o........o.', 'ohooooooooho', 'ogdhdhhdhdgo', 'oykggggggkyo', 'ogkgwppwgkgo', '.ogwwoowwgo.', '..oggwwggo..', '..ogo.owwo..', '..owo..oo...'],
    ['.oo...........oo.', 'ohho.........ohho', 'ogdgooooooooogdgo', 'ogghdhhdhdhhdhggo', 'oggoogggggggooggo', 'ogykygggggggykygo', 'odgkkgwwpwwgkkgdo', '.ofggwwwowwwggfo.', '..ooggwwwwwggoo..', '...oggolloowwo...', '...oggo..owppo...', '...owwo...ooo....'],
    ['.oo.................oo.', 'ohho...............ohho', 'ogdgooooooooooooooogdgo', 'ogggghdhhdhhhdhhdhggggo', 'ofggooogggggggggoooggfo', 'oggoyyogggggggggoyyoggo', 'oggywkkggwwwwwggkkwyggo', 'odgggaagwwwpwwwgaagggdo', 'ohgggggwwwwowwwwgggggho', '.ofdggwwwwokowwwwggdfo.', '..ooggggwwwwwwwggggoo..', '....ogggwwwwwwwgggo....', '....ogggollllooooo.....', '....ogggo..owwpwwo.....', '....owwwo..opppppo.....', '.....ooo....ooooo......'],
];
// From behind: no face, and a tail like a flag. [the back, the tail, its place]
const TAILS = [
    [2, 1, ['k', 'k']],
    [4, 1, ['kk', 'kk', 'll', 'dd']],
    [6, 2, ['.oo.', 'okko', 'okko', '.llo', 'oddo', '.oll']],
    [8, 2, ['.ooo.', 'okkko', 'okkko', 'ollo.', 'oddo.', '.ollo', '.oddo']],
    [11, 3, ['..ooo.', '.okkko', '.okkko', '.ollo.', 'odddo.', 'olllo.', '.odddo', '.olllo', '..ooo.']],
];
const BACK = [
    FRONT[0],
    ['o......o', 'ohooooho', 'ogggdggo', '.oggggo.', '..offo..', '..o.oo..'],
    ['.o........o.', 'ohooooooooho', 'ogdhdhhdhdgo', 'oggggggggggo', 'ogddggggddgo', '.offggggffo.', '..offffffo..', '..ogo.oppo..', '..owo..oo...'],
    ['.oo...........oo.', 'ohho.........ohho', 'ogggooooooooogggo', 'ogghdhhdhdhhdhggo', 'ogddgggggggggddgo', 'ogggggggggggggggo', 'odgddgggggggddgdo', '.ofgggggggggggfo.', '..oofggggggfoo...', '...oggoffoowwo...', '...oggo..owppo...', '...owwo...ooo....'],
    ['.oo.................oo.', 'ohho...............ohho', 'ogggooooooooooooooogggo', 'ogggghdhhdhhhdhhdhggggo', 'ofgggdddgggggggdddgggfo', 'ogggggggggggggggggggggo', 'ogggdddgggggggggdddgggo', 'odgggggggggggggggggggdo', 'ohgggddgggggggggddgggho', '.ofdgggggggggggggggdfo.', '..oofggggggggggggfoo...', '....offgggggggggffo....', '....ogggoffffooooo.....', '....ogggo..owwpwwo.....', '....owwwo..opppppo.....', '.....ooo....ooooo......'],
].map((art, n) => {
    const [x0, y0, tail] = TAILS[n];
    return art.map((r, y) => [...r].map((c, x) => { const t = tail[y - y0]?.[x - x0]; return t && t !== '.' ? t : c; }).join(''));
});
// ---------- full size ----------
const CHEST = ['.oggggwwwwwwggggo.', '.oggggwwwwwwggggo.', '..ogggllllllgggo..', '..oggglllllooooo..', '..oggggoooowpwpwo.', '..oggggo..opppppo.', '..owwwwo..owpppwo.', '...oooo....ooooo..'];
const RUMP = ['.oggggggggggggggo.', '.offggggggggggffo.', '..offggggggggffo..', '..ogggffffooooo...', '..oggggooowpwpwo..', '..oggggo..opppppo.', '..owwwwo..owpppwo.', '...oooo....ooooo..'];
const TAIL = ['..ooo..', '.okkko.', '.okkkko', '.olllo.', 'odddo..', 'olllo..', 'odddo..', '.olllo.', '.odddo.', '..olllo', '..odddo'];
const large = (back, stride, s) => {
    const legs = stride % 2 ? (back ? RUMP : CHEST).map(r => [...r].reverse().join('')) : back ? RUMP : CHEST;
    const b = (0, rangka_1.kepalaDi)((0, rangka_1.tambah)(EMPTY, [6, 12, legs]), back ? { belakang: true } : { mata: 'melotot', mulut: 'lidah' }, 0, stride % 2 ? 0 : -1, { ...s, e: 1 });
    return back ? (0, rangka_1.tambah)(b, [11 + (stride % 2), 5, TAIL]) : b;
};
// ---------- the road ----------
// Size 0 is a speck on the horizon, 5 is here. The road winds a little and climbs to the horizon.
const FEET = [12, 12.5, 13.5, 15, 17, 19];
const BEND = [2, 3, 2, 0, -1, 0];
const PUFF = [['ll', 'll'], ['.ll.', 'lwwl', '.ll.'], ['..lll.', '.lwwwl', 'lwwwwl', '.llll.'], ['..lll...', '.lwwwll.', 'lwwwwwwl', 'lwwwwwwl', '.llllll.']];
const puff = (x, y, size) => { const p = PUFF[size]; return p ? [[x - p[0].length / 2, y - p.length + 1, p]] : []; };
// A figure of this size on the road, dust behind it, streaks of air beside it.
function runner(size, back, i, s) {
    const x = MIDDLE + BEND[size], y = FEET[size];
    const side = i % 2 ? 1 : -1;
    const dust = size < 1 ? [] : [...puff(x + side * (3 + size * 2.4), y, Math.max(0, size - 2)), ...(size > 2 ? puff(x - side * (4 + size * 2.6), y - 1 - (i % 2), size - 3) : [])];
    const streaks = size < 2 || size > 4 ? [] : [-1, 1].flatMap(k => [0, 1].map((j) => [x + k * (size * 3 + 3 + j * 2), y - size * 2 - j * 3 - (i % 2), Array(size).fill(j ? 's' : 'w')]));
    // Coming, he runs in front of his dust; going, the dust is between him and us.
    if (size === 5) {
        const b = large(back, i, s);
        return back ? (0, rangka_1.tambah)(b, ...dust) : behind(b, dust);
    }
    const art = (back ? BACK : FRONT)[size];
    const pose = i % 2 ? (0, rangka_1.cermin)([...art]) : art;
    const him = [Math.round(x - art[0].length / 2), Math.round(y) - art.length + 1, pose];
    return back ? (0, rangka_1.tambah)(EMPTY, ...streaks, him, ...dust) : (0, rangka_1.tambah)(EMPTY, ...streaks, ...dust, him);
}
const behind = (b, things) => (0, rangka_1.tambah)(EMPTY, ...things, [0, 0, b]);
const NO_ENDS = { ball: EMPTY, close: EMPTY };
const run = (back, ...sizes) => sizes.map((size) => ({ ...(back && size === 5 ? { at: 'back' } : {}), draw: (s, i) => runner(size, back, i, s) }));
const clouds = (n) => [...puff(2, 19 - (n >> 1), 3 - n), ...puff(28, 19 - (n >> 1), 3 - n), ...puff(33 + n, 18 - n, 2 - n)];
const OUT = [
    // Down on his haunches, eyes on the horizon.
    ...[2, 3, 3, 2].map((hy, n) => ({ at: 'sit', draw: s => (0, rangka_1.rakit)({ hy: Math.round(hy * s.e), ...(s.e > 0.5 ? { mata: 'melotot' } : {}), bx: n % 2 && s.e === 1 ? 1 : 0 }, s) })),
    ...[0, 1, 2, 3, 4, 5].map((n) => ({ draw: s => (0, rangka_1.tambah)((0, body_1.bridge)('back', s, NO_ENDS)[n], ...puff(n % 2 ? 2 : 30, 19, 1 + (n >> 1))) })),
    ...run(true, 5, 5, 5, 4, 4, 3, 3, 2, 2, 2, 1, 1, 1, 0, 0, 0),
];
// Only his last dust hangs over the horizon, then nothing.
const AWAY = [1, 1, 0, 0, -1, -1, -1, -1].map((size) => ({ draw: () => (0, rangka_1.tambah)(EMPTY, ...puff(MIDDLE + BEND[0], FEET[0], size)) }));
const IN = [
    ...run(false, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 5, 5),
    // The skid: he brakes with his whole weight, the dust overtakes him.
    ...[0.8, 0.8, 0.86, 0.94].map((f, n) => ({ at: 'sit', draw: s => (0, rangka_1.tambah)((0, body_1.squash)((0, rangka_1.rakit)({ hy: 2, mata: 'rapat', mulut: 'gigi', bx: n < 2 ? 1 : 0 }, { ...s, e: 1 }), f), ...clouds(n >> 1)) })),
    ...[2, 1, 1, 0].map((hy, n) => ({ at: 'sit', draw: s => (0, rangka_1.tambah)((0, rangka_1.rakit)({ hy, mata: n < 2 ? 'tutup' : 'biasa' }, { ...s, e: 1 }), ...clouds(2 + (n >> 1))) })),
];
const SCRIPT = [...OUT, ...AWAY, ...IN];
exports.GONE_FROM = OUT.length;
exports.BACK_FROM = OUT.length + AWAY.length;
exports.DASH_TICKS = SCRIPT.length;
exports.dash = { n: SCRIPT.length, tempo: 1, posture: i => SCRIPT[i].at ?? null, gambar: (i, s) => SCRIPT[i].draw(s, i) };
