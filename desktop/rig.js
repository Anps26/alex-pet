// A side-view skeleton of Alex for jumping, climbing, dragging and pushing. The head is cut from the engine's own walking
// sprite; body, legs and tail are drawn between joints with the same colour letters. Because a pose is only numbers, any two
// poses can be blended, so nothing pops from one frame into the next. Pure functions; everything faces right.
const path = require('path')
const { LIB } = require('./lib-path')
const { JALAN: WALK } = require(path.join(LIB, 'gambar'))

const WIDTH = 60
const HEIGHT = 44
const WALL = 49 // column of the wall he climbs: the edge of the screen when his window is at the end of its range

// ---------- drawing ----------
const put = (g, x, y, c) => { if (g[y]?.[x] !== undefined) g[y][x] = c }
function stamp(g, x, y, pattern) {
  pattern.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') put(g, Math.round(x) + i, Math.round(y) + j, c === '_' ? '.' : c) }))
}
function near(g, points, reach, f) {
  let [x0, y0, x1, y1] = [WIDTH, HEIGHT, 0, 0]
  for (const [x, y] of points) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
  for (let y = Math.max(0, Math.floor(y0 - reach)), end = Math.min(HEIGHT - 1, y1 + reach); y <= end; y++)
    for (let x = Math.max(0, Math.floor(x0 - reach)), last = Math.min(WIDTH - 1, x1 + reach); x <= last; x++) f(x, y)
}
// Along (0..1) and across the line a-b; across > 0 is his belly side when a = hip and b = chest.
// Made once per line and asked for every dot, always the same object back: this runs thousands of times a second.
function line([ax, ay], [bx, by]) {
  const [dx, dy] = [bx - ax, by - ay]
  const length = Math.hypot(dx, dy) || 1
  const at = { u: 0, length, off: 0, across: 0 }
  return (x, y) => {
    const u = at.u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (length * length)))
    const [ex, ey] = [x - ax - u * dx, y - ay - u * dy]
    at.off = Math.sqrt(ex * ex + ey * ey)
    at.across = (dx * (y - ay) - dy * (x - ax)) / length
    return at
  }
}
const PAWS = {
  floor: [['.oooo.', 'o####o', '.oooo.'], -3, -2],
  wall: [['oo.', '##o', '##o', '##o', 'oo.'], -2, -2],
  air: [['.oo.', 'o##o', 'o##o', '.oo.'], -1.5, -1.5],
}
// `bend` = which way the knee goes, 1 = forward. A leg that is not stretched has one.
function leg(g, from, paw, far, grip, bend = 0) {
  const fill = far ? 'd' : 'g'
  const reach = Math.hypot(paw[0] - from[0], paw[1] - from[1]) || 1
  const slack = grip === 'wall' ? 0 : bend * Math.min(2.2, Math.sqrt(Math.max(0, 30 - reach ** 2 / 4)) / 2)
  const knee = [(from[0] + paw[0]) / 2 + ((paw[1] - from[1]) / reach) * slack, (from[1] + paw[1]) / 2 - ((paw[0] - from[0]) / reach) * slack]
  const [upper, lower] = [line(from, knee), line(knee, paw)]
  near(g, [from, knee, paw], 3, (x, y) => {
    const a = upper(x, y)
    const b = lower(x, y)
    const off = Math.min(a.off, b.off)
    if (off <= 1.5) put(g, x, y, fill)
    else if (off <= 2.4 && (b.off < a.off || a.u * a.length > 2.5 || g[y][x] === '.')) put(g, x, y, 'o')
  })
  const [pattern, dx, dy] = PAWS[grip]
  stamp(g, paw[0] + dx, paw[1] + dy, pattern.map(r => r.replaceAll('#', far ? 'l' : 'w')))
}
function torso(g, hip, chest) {
  const length = Math.hypot(chest[0] - hip[0], chest[1] - hip[1])
  const base = Math.max(3.3, Math.min(4.6, 3.9 * Math.sqrt(14 / Math.max(6, length)))) // longer = thinner
  const spine = line(hip, chest)
  near(g, [hip, chest], base + 3, (x, y) => {
    const s = spine(x, y)
    const r = base + (s.across > 0 ? 0.7 * Math.sin(Math.PI * s.u) : 0) // a lazy belly
    if (s.off <= r) {
      const step = s.u * s.length
      put(g, x, y, s.across > r * 0.45 && s.u > 0.1 ? 'l' : s.across < -r * 0.3 && step > 1.5 && Math.floor(step) % 4 === 2 ? 'd' : 'g')
    } else if (s.off <= r + 1) put(g, x, y, 'o')
  })
}
function thigh(g, [x0, y0]) {
  near(g, [[x0, y0]], 4, (x, y) => { if (Math.hypot(x - x0, y - y0) <= 3.1) put(g, x, y, 'g') })
}
// fat = how far the hair on it stands up.
function tail(g, from, bend, tip, fat = 0) {
  const points = Array.from({ length: 13 }, (_, i) => {
    const u = i / 12
    return [0, 1].map(n => (1 - u) ** 2 * from[n] + 2 * u * (1 - u) * bend[n] + u * u * tip[n])
  })
  let long = 0
  const at = points.map((p, i) => (long += i ? Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0))
  near(g, points, 3 + fat, (x, y) => {
    let best = 99
    let where = 0
    for (let i = 0; i < points.length; i++) {
      const d = Math.hypot(x - points[i][0], y - points[i][1])
      if (d < best) { best = d; where = at[i] }
    }
    if (best <= 1.6 + fat) put(g, x, y, long - where < 3 ? 'k' : Math.floor(where / 2.4) % 2 ? 'd' : 'l')
    else if (best <= 2.5 + fat) put(g, x, y, 'o')
  })
}

// The head: 17 x 13, eyes at (4, 4) and (10, 4), nose at (7, 8).
const HEAD = WALK[0].slice(2, 15).map((r, y) => (y > 10 ? '.'.repeat(4) + r.slice(27) : r.slice(23)))
const EYES = {
  open: null,
  shut: ['ggg', 'oog', 'ggo', 'oog'],
  half: ['ggg', 'ooo', 'yky', 'ggg'],
  wide: ['ooo', 'kww', 'kkw', 'kkk'],
  back: ['yyy', 'kyy', 'kky', 'ggg'],
  up: ['ykw', 'ykk', 'yyy', 'ggg'],
  down: ['yyy', 'yyy', 'ykw', 'gkk'],
  happy: ['ggg', 'gog', 'ogo', 'ggg'],
  slit: ['yyy', 'yky', 'yky', 'ggg'],
}
const MOUTHS = {
  shut: null,
  open: [[5, 9, ['wkkkkw', 'wkppkw']]],
  grit: [[5, 9, ['oooooo', 'wowwow']]],
  smile: [[4, 9, ['owwoowwo', 'wowwwwow']]],
  yawn: [[4, 8, ['wkkkkkkw', 'kkkkkkkk', 'wkppppkw']]],
  tongue: [[5, 9, ['wooooow', 'wwpppww']]],
}
// Seen more from the side, with the snout out in front. The gap between the jaws is see-through: what he bites shows in it.
const BITE = [[4, 4, ['ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'gggggggggggg']]]
const SNOUT = [[10, 6, ['..ooooo.', 'wwwwwppo', 'wwwwwwwo', 'wwoo_o_o', 'woo____.', 'wwoowoo.', '.wwwwwo.', '..oooo..']]]
// ears: -1 pricked, 1 back, 2 flat.
function head(g, [x, y], eyes, mouth, ears = 0) {
  x = Math.round(x)
  y = Math.round(y)
  ears = Math.round(ears)
  const top = !ears ? HEAD : HEAD.map((r, j) => [...r].map((c, i) => (j > 2 || (i > 5 && i < 11) || (j === 2 && ears < 0) ? c : ears < 0 ? HEAD[Math.min(2, j + 1)][i] : j >= ears ? HEAD[j - ears][i] === '.' ? HEAD[j][i] === '.' ? '.' : j === 2 ? c : '.' : HEAD[j - ears][i] : '.')).join(''))
  const edge = (i, j) => { if (g[y + j]?.[x + i] === '.') put(g, x + i, y + j, 'o') }
  for (let j = 4; j < 11; j++) edge(-1, j)
  for (let i = 0; i < 4; i++) edge(i, 11)
  if (ears < 0) stamp(g, x, y - 1, [HEAD[0]])
  stamp(g, x, y, top)
  const bite = mouth === 'bite'
  if (bite) for (const [i, j, pattern] of [...BITE, ...SNOUT]) stamp(g, x + i, y + j, pattern)
  const e = EYES[eyes]
  if (bite) return stamp(g, x + 9, y + 3, { shut: ['.oo.', '...o', '.oo.'], wide: ['.ooo', 'okww', 'okkk'] }[eyes] ?? ['.ooo', 'oyyy', '.ykk'])
  if (e) {
    stamp(g, x + 4, y + 4, e)
    stamp(g, x + 10, y + 4, eyes === 'shut' || eyes === 'happy' ? e.map(r => [...r].reverse().join('')) : e)
  }
  for (const [i, j, pattern] of MOUTHS[mouth] ?? []) stamp(g, x + i, y + j, pattern)
}

// ---------- poses: joints in dots, floor = row 43 ----------
// hip, chest, head (its corner), four paws (f/h = front/hind, n/f = near/far), tail bend and tip.
const pose = (hip, chest, head, fn, ff, hn, hf, bend, tip, more = {}) => ({ hip, chest, head, fn, ff, hn, hf, bend, tip, eyes: 'open', mouth: 'shut', grip: 'floor', ...more })
const POSES = {
  stand: pose([23, 34], [36, 34], [33, 26], [32, 43], [41, 43], [26, 43], [21, 43], [15, 36], [12.5, 29.5]),
  crouch: pose([21, 37], [33, 38.5], [31, 30], [33, 43], [38, 43], [25, 43], [20, 43], [10, 41], [9, 35], { eyes: 'half' }),
  // Hind feet still on the floor, the rest already gone.
  launch: pose([24, 33], [36, 25], [35, 15], [42, 26], [46, 24], [20, 43], [17, 43], [15, 37], [10, 41], { grip: 'air' }),
  rise: pose([21, 32], [36, 25], [34, 15], [45, 25], [49, 23], [13, 39], [10, 37], [12, 33], [7, 38], { grip: 'air' }),
  tuck: pose([23, 31], [35, 29], [33, 20], [38, 37], [42, 35], [28, 38], [24, 38], [14, 28], [12, 22], { grip: 'air' }),
  reach: pose([22, 28], [35, 32], [34, 24], [43, 41], [46, 39], [18, 36], [14, 33], [15, 22], [18, 16], { grip: 'air' }),
  touch: pose([20, 29], [33, 35], [32, 27], [37, 43], [41, 43], [18, 38], [14, 36], [13, 23], [15, 17]),
  squash: pose([20, 39], [35, 39.5], [32, 32], [38, 43], [43, 43], [25, 43], [18, 43], [10, 35], [11, 29], { eyes: 'shut' }),
  // Curled up small, about the same from both sides: that is where he can turn round.
  curl: pose([25, 31], [33, 32], [27, 21], [36, 38], [38, 37], [27, 38], [24, 37], [20, 27], [22, 20], { grip: 'air' }),
  // On the wall. onWall() puts the paws where they belong.
  wall: pose([38, 32], [38, 20], [29, 6], [WALL, 13], [WALL, 17], [WALL, 33], [WALL, 37], [33, 43], [26, 38], { grip: 'wall' }),
}
Object.assign(POSES, {
  // Teeth in it, going backwards: loose, then with his whole weight behind it.
  bite: { ...POSES.stand, chest: [36, 35], head: [33, 27], mouth: 'bite' },
  tug: { ...POSES.stand, hip: [17, 37.5], chest: [32, 37], head: [32, 28], fn: [40, 43], ff: [44, 43], hn: [21, 43], hf: [15, 43], bend: [9, 38], tip: [6, 32], eyes: 'shut', mouth: 'bite' },
  // Both front paws against it, then leaning in.
  paws: { ...POSES.stand, chest: [35, 34], head: [31, 25], fn: [48, 36], ff: [48, 32], hn: [23, 43], hf: [18, 43], hands: 'wall' },
  shove: { ...POSES.stand, hip: [24, 35], chest: [37, 34], head: [33, 26], fn: [48, 37], ff: [48, 33], hn: [16, 43], hf: [11, 43], bend: [16, 34], tip: [13, 27], eyes: 'shut', mouth: 'grit', hands: 'wall' },
  // Getting over an edge that is at row 43 of where he will stand; these are drawn 29 left of and 32 below that, then half way.
  hang: { ...POSES.wall, chest: [40, 21], head: [31, 7], fn: [51, 11], ff: [54, 11], hands: 'floor', eyes: 'wide' },
  haul: { ...POSES.stand, hip: [28, 35], chest: [37, 24], head: [35, 12], fn: [40, 27], ff: [45, 27], hn: [33, 37], hf: [33, 42], bend: [21, 40], tip: [15, 35], eyes: 'shut', mouth: 'grit', grip: 'wall', hands: 'floor' },
})
// `reach` of the first pair (near front, far hind) and the second pair, -4 (up) to 4; lifted = how far a pair is off the wall.
const onWall = (one, two, liftOne = 0, liftTwo = 0, more = {}) => ({ ...POSES.wall, fn: [WALL - liftOne, 13 + one], hf: [WALL - liftOne, 35 + one], ff: [WALL - liftTwo, 13 + two], hn: [WALL - liftTwo, 35 + two], ...more })
const mix = (a, b, p) => {
  const out = { ...(p < 0.5 ? a : b) }
  for (const k of ['hip', 'chest', 'head', 'fn', 'ff', 'hn', 'hf', 'bend', 'tip']) out[k] = a[k].map((n, i) => n + (b[k][i] - n) * p)
  for (const k of ['ears', 'fat']) out[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * p
  return out
}
function draw(p) {
  const g = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill('.'))
  const hands = p.hands ?? p.grip
  tail(g, [p.hip[0] - 2, p.hip[1]], p.bend, p.tip, p.fat)
  leg(g, p.hip, p.hf, true, p.grip, 1)
  leg(g, p.chest, p.ff, true, hands, -1)
  torso(g, p.hip, p.chest)
  thigh(g, p.hip)
  leg(g, p.hip, p.hn, false, p.grip, 1)
  if (p.over) head(g, p.head, p.eyes, p.mouth, p.ears)
  leg(g, p.chest, p.fn, false, hands, -1)
  if (!p.over) head(g, p.head, p.eyes, p.mouth, p.ears)
  return g.map(r => r.join(''))
}

// ---------- walking and running ----------
// A paw is on the floor for `down` of every round and then goes back exactly as fast as he moves on, so no foot ever slides.
// stride = dots he covers in one round.
const GAITS = {
  walk: { step: 10, down: 0.62, lift: 3, at: { hn: 0, fn: 0.75, hf: 0.5, ff: 0.25 }, bob: 0.6 },
  trot: { step: 10, down: 0.48, lift: 4, at: { hn: 0, ff: 0.03, hf: 0.5, fn: 0.53 }, bob: 1.1 },
  run: { step: 13, down: 0.36, lift: 5, at: { hn: 0, hf: 0.09, fn: 0.5, ff: 0.6 }, bob: 1.6, flex: 3 },
  sneak: { step: 8, down: 0.72, lift: 2, at: { hn: 0, fn: 0.75, hf: 0.5, ff: 0.25 }, bob: 0.4, low: 3.5 },
}
const stride = name => GAITS[name].step / GAITS[name].down
function gait(name, round, more = {}) {
  const { step, down, lift, at, bob, flex = 0, low = 0 } = GAITS[name]
  const wave = (n, shift = 0) => Math.sin(2 * Math.PI * (round * n + shift))
  const paw = (x, k) => {
    const t = (((round - at[k]) % 1) + 1) % 1
    if (t < down) return [x + step / 2 - (step * t) / down, 43]
    const u = (t - down) / (1 - down)
    return [x - step / 2 + step * u * u * (3 - 2 * u), 43 - lift * Math.sin(Math.PI * u) ** 0.8]
  }
  const s = POSES.stand
  // Running he folds up and stretches out once a round; walking his shoulders and hips go up and down in turn.
  const fold = flex * wave(1, 0.12)
  const [up, back] = flex ? [bob * wave(1, 0.3), bob * wave(1, 0.05)] : [bob * wave(2, 0.1), bob * wave(2, 0.35)]
  const hip = [23 + fold * 0.6, 34 + low + back]
  const chest = [36 - fold * 0.5, 34 + low * 0.9 + up]
  return {
    ...s, hip, chest,
    head: [33 - fold * 0.5 + (flex ? 1.5 : 0), 26 + low + (flex ? 1 : 0) + up * 0.7 + (flex ? 0 : 0.5 * wave(2, 0.25))],
    hn: paw(24, 'hn'), hf: paw(22, 'hf'), fn: paw(35, 'fn'), ff: paw(38, 'ff'),
    bend: flex ? [14, 33 + low + back] : [15, 36 + low * 0.6], tip: flex ? [8 - fold * 0.3, 31 + 2 * wave(1, 0.5)] : [12 + wave(1, 0.2), 29 + low + 1.4 * wave(1)],
    ...(flex ? { ears: 1 } : {}), ...more,
  }
}

module.exports = { WIDTH, HEIGHT, WALL, POSES, draw, mix, onWall, tail, gait, stride }
