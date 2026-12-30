// Coming from far away, straight at the screen, and leaving the same way: a speck on the horizon that grows into a full-size manul, or shrinks into one.
// Pure functions. Size 1 is the ordinary sitting size.
import { bridge } from './bridge'
import { rakit, tambah } from './rangka'
import type { Benda, Bingkai, Lakon, Stance, Suasana } from './rangka'
import { EMPTY, FLOOR, HORIZON, fromBehind, runner } from './runner'

const PUFF = [['.l.', 'lll'], ['.ll.', 'l.ll', '.ll.'], ['l..l', '....', '.l..'], ['l...', '...l']]
// Dust hangs where his feet were a moment ago; `trail` is the size he had then.
const dust = (trail: number, age: number, i: number): Benda[] => {
  const feet = HORIZON + (FLOOR - HORIZON) * trail
  const p = trail < 0.25 ? [['l.l'], ['.l.'], ['l..'], ['..l']][age]! : PUFF[age]!
  const w = 4 + 14 * trail
  return [[Math.round(20 - 5 * trail - w - (i % 2)), Math.round(feet - p.length - age / 2), p], [Math.round(20 - 5 * trail + w - 2 + (i % 2)), Math.round(feet - p.length - age / 2), p]]
}
// Speed lines run along the rays from the vanishing point, outwards when he comes and inwards when he goes.
const RAYS = [[-1, -0.35], [-1, 0.25], [1, -0.35], [1, 0.25], [-0.75, 0.62], [0.95, 0.6]] as const
const lines = (i: number, way: 1 | -1): Benda[] =>
  RAYS.map(([dx, dy], k): Benda => {
    const r = 12 + ((((way * i * 3 + k * 5) % 12) + 12) % 12)
    return [Math.round(20 + dx * r), Math.round(HORIZON + dy * r), ['ll']]
  }).filter(([x, y]) => x >= 0 && x < 39 && y >= 0 && y < 20)

const behind = (b: Bingkai, props: Benda[]): Bingkai => {
  const back = tambah(EMPTY, ...props)
  return b.map((r, y) => [...r].map((c, x) => (c === '.' ? back[y]![x] : c)).join(''))
}
const clamp = (u: number) => Math.max(0, Math.min(1, u))

// ---------- the approach ----------
const RUN_IN = 18
export const ARRIVAL = 30
const inSize = (i: number) => 0.1 + 0.9 * Math.pow(clamp((i - 2) / (RUN_IN - 2)), 1.7)
function arrive(i: number, s: Suasana): Bingkai {
  // First only dust on the horizon.
  if (i < 2) return tambah(EMPTY, [18, HORIZON - 1, i ? ['.ll.', 'l.ll'] : ['....', '.ll.']])
  if (i < RUN_IN) return behind(runner(inSize(i), i, false, s), [...lines(i, 1), ...[1, 2, 3].flatMap(a => (i - a > 1 ? dust(inSize(i - a), a, i) : []))])
  // Brakes with both front paws out, slides a little, and sits down as if nothing happened.
  const j = i - RUN_IN
  if (j < 6) {
    const b = rakit({ hy: [2, 3, 3, 2, 1, 1][j]!, hx: j % 2 ? 1 : 0, kiri: [5, 17], kanan: [24, 17], mata: j < 4 ? 'bulat' : 'setengah', mulut: j < 4 ? 'gigi' : 'datar', kuping: j < 3 ? 2 : 1, ekor: j < 2 ? 'tanpa' : undefined }, { ...s, e: 1 })
    return behind(b, [[Math.max(0, 2 - j), 16 - (j >> 1), PUFF[Math.min(3, j >> 1)]!], [29 + j, 16 - (j >> 1), PUFF[Math.min(3, j >> 1)]!], ...(j < 3 ? lines(i, 1).slice(0, 2) : [])])
  }
  return rakit({ hy: j < 8 ? 1 : 0, mata: j < 8 ? 'setengah' : j === 9 ? 'setengah' : 'biasa', mulut: 'miring' }, s)
}

// ---------- the getaway ----------
const TURN = 4
const REV = 7
const GO = 13
export const DEPARTURE = 36
const outSize = (i: number) => 0.1 + 0.9 * Math.pow(1 - clamp((i - GO) / 16), 1.7)
function depart(i: number, s: Suasana): Bingkai {
  if (i < TURN) return rakit({ mata: i < 1 ? 'biasa' : 'malas', mulut: 'miring', hy: i > 2 ? 1 : 0 }, s)
  if (i < REV) return bridge('rear', [0.25, 0.5, 0.75][i - TURN]!, s)
  // Runs on the spot first: plenty of dust, no distance.
  if (i < GO) return behind(fromBehind(i, s, { hy: 2 }), dust(1, (i - REV) % 3, i))
  if (i < 30) return behind(runner(outSize(i), i, true, s), [...lines(i, -1), ...[1, 2, 3].flatMap(a => (i - a >= GO - 1 ? dust(outSize(i - a), a, i) : []))])
  // A last puff on the horizon, then nobody.
  return i < 34 ? tambah(EMPTY, [18, HORIZON - 2, [['.ll.', 'llll'], ['l.l.', '.l.l'], ['l..l', '.l..'], ['...l', '....']][i - 30]!]) : EMPTY
}

export const DISTANCE = {
  fromAfar: { n: ARRIVAL, tempo: 1, oneWay: true, gambar: arrive, stance: (i: number): Stance => (i < RUN_IN ? 'far' : 'front'), at: inSize },
  intoDistance: { n: DEPARTURE, tempo: 1, oneWay: true, gambar: depart, stance: (i: number): Stance => (i < TURN ? 'front' : i < GO ? 'rear' : 'far'), at: outSize, mirrored: (i: number) => i >= GO },
} satisfies Record<string, Lakon>
