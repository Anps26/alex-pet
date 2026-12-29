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
  const [xs, ys] = [points.map(p => p[0]), points.map(p => p[1])]
  for (let y = Math.max(0, Math.floor(Math.min(...ys) - reach)); y <= Math.min(HEIGHT - 1, Math.max(...ys) + reach); y++)
    for (let x = Math.max(0, Math.floor(Math.min(...xs) - reach)); x <= Math.min(WIDTH - 1, Math.max(...xs) + reach); x++) f(x, y)
}
// Along (0..1) and across the line a-b; across > 0 is his belly side when a = hip and b = chest.
function along(x, y, [ax, ay], [bx, by]) {
  const [dx, dy] = [bx - ax, by - ay]
  const length = Math.hypot(dx, dy) || 1
  const u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length ** 2))
  return { u, length, off: Math.hypot(x - ax - u * dx, y - ay - u * dy), across: (dx * (y - ay) - dy * (x - ax)) / length }
}
const PAWS = {
  floor: [['.oooo.', 'o####o', '.oooo.'], -3, -2],
  wall: [['oo.', '##o', '##o', '##o', 'oo.'], -2, -2],
  air: [['.oo.', 'o##o', 'o##o', '.oo.'], -1.5, -1.5],
}
function leg(g, from, paw, far, grip) {
  const fill = far ? 'd' : 'g'
  near(g, [from, paw], 3, (x, y) => {
    const { u, length, off } = along(x, y, from, paw)
    if (off <= 1.5) put(g, x, y, fill)
    else if (off <= 2.4 && (u * length > 2.5 || g[y][x] === '.')) put(g, x, y, 'o')
  })
  const [pattern, dx, dy] = PAWS[grip]
  stamp(g, paw[0] + dx, paw[1] + dy, pattern.map(r => r.replaceAll('#', far ? 'l' : 'w')))
}
function torso(g, hip, chest) {
  const length = Math.hypot(chest[0] - hip[0], chest[1] - hip[1])
  const r = Math.max(3.3, Math.min(4.6, 3.9 * Math.sqrt(14 / Math.max(6, length)))) // longer = thinner
  near(g, [hip, chest], r + 2, (x, y) => {
    const s = along(x, y, hip, chest)
    if (s.off <= r) {
      const step = s.u * s.length
      put(g, x, y, s.across > r * 0.45 && s.u > 0.1 ? 'l' : s.across < -r * 0.3 && step > 1.5 && Math.floor(step) % 4 === 2 ? 'd' : 'g')
    } else if (s.off <= r + 1) put(g, x, y, 'o')
  })
}
function thigh(g, [x0, y0]) {
  near(g, [[x0, y0]], 4, (x, y) => { if (Math.hypot(x - x0, y - y0) <= 3.1) put(g, x, y, 'g') })
}
function tail(g, from, bend, tip) {
  const points = Array.from({ length: 13 }, (_, i) => {
    const u = i / 12
    return [0, 1].map(n => (1 - u) ** 2 * from[n] + 2 * u * (1 - u) * bend[n] + u * u * tip[n])
  })
  let long = 0
  const at = points.map((p, i) => (long += i ? Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0))
  near(g, points, 3, (x, y) => {
    let best = 99
    let where = 0
    points.forEach((p, i) => { const d = Math.hypot(x - p[0], y - p[1]); if (d < best) [best, where] = [d, at[i]] })
    if (best <= 1.6) put(g, x, y, long - where < 3 ? 'k' : Math.floor(where / 2.4) % 2 ? 'd' : 'l')
    else if (best <= 2.5) put(g, x, y, 'o')
  })
}

// The head: 17 x 13, eyes at (4, 4) and (10, 4), nose at (7, 8).
const HEAD = WALK[0].slice(2, 15).map((r, y) => (y > 10 ? '.'.repeat(4) + r.slice(27) : r.slice(23)))
const EYES = {
  open: null,
  shut: ['ggg', 'oog', 'ggo', 'oog'],
  half: ['ggg', 'ooo', 'yky', 'ggg'],
  wide: ['ooo', 'kww', 'kkw', 'kkk'],
}
const MOUTHS = {
  shut: null,
  open: [[5, 9, ['wkkkkw', 'wkppkw']]],
  grit: [[5, 9, ['oooooo', 'wowwow']]],
}
// Seen more from the side, with the snout out in front. The gap between the jaws is see-through: what he bites shows in it.
const BITE = [[4, 4, ['ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'ggggggggggggg', 'gggggggggggg']]]
const SNOUT = [[10, 6, ['..ooooo.', 'wwwwwppo', 'wwwwwwwo', 'wwoo_o_o', 'woo____.', 'wwoowoo.', '.wwwwwo.', '..oooo..']]]
function head(g, [x, y], eyes, mouth) {
  x = Math.round(x)
  y = Math.round(y)
  const edge = (i, j) => { if (g[y + j]?.[x + i] === '.') put(g, x + i, y + j, 'o') }
  for (let j = 4; j < 11; j++) edge(-1, j)
  for (let i = 0; i < 4; i++) edge(i, 11)
  stamp(g, x, y, HEAD)
  const bite = mouth === 'bite'
  if (bite) for (const [i, j, pattern] of [...BITE, ...SNOUT]) stamp(g, x + i, y + j, pattern)
  const e = EYES[eyes]
  if (bite) return stamp(g, x + 9, y + 3, { shut: ['.oo.', '...o', '.oo.'], wide: ['.ooo', 'okww', 'okkk'] }[eyes] ?? ['.ooo', 'oyyy', '.ykk'])
  if (e) {
    stamp(g, x + 4, y + 4, e)
    stamp(g, x + 10, y + 4, eyes === 'shut' ? e.map(r => [...r].reverse().join('')) : e)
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
  return out
}
function draw(p) {
  const g = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill('.'))
  const hands = p.hands ?? p.grip
  tail(g, [p.hip[0] - 2, p.hip[1]], p.bend, p.tip)
  leg(g, p.hip, p.hf, true, p.grip)
  leg(g, p.chest, p.ff, true, hands)
  torso(g, p.hip, p.chest)
  thigh(g, p.hip)
  leg(g, p.hip, p.hn, false, p.grip)
  if (p.over) head(g, p.head, p.eyes, p.mouth)
  leg(g, p.chest, p.fn, false, hands)
  if (!p.over) head(g, p.head, p.eyes, p.mouth)
  return g.map(r => r.join(''))
}

module.exports = { WIDTH, HEIGHT, WALL, POSES, draw, mix, onWall }
