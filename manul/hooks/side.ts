// Side view of the same manul: body and head are fixed art, legs and tail are drawn from joints, so every gait shares one build.
// Pure functions. Everything faces right; the stage mirrors it for the other direction.
import { SIDE_BODY, SIDE_HEAD } from './gambar'
import { ekorLengkung, tambah } from './rangka'
import type { Bingkai, Titik } from './rangka'

const EYES = {
  open: ['yyy', 'wky', 'ykk'],
  half: ['ddd', 'ooo', 'ykk'],
  shut: ['...', '...', 'ooo'],
  tight: ['oo.', '..o', 'oo.'],
  happy: ['...', '.o.', 'o.o'],
  wide: ['okk', 'kwk', 'kkk'],
  back: ['yyy', 'kwy', 'kky'],
} as const
// Stamped over the muzzle, 8 wide.
const MOUTHS = {
  closed: ['........'],
  frown: ['.wwoowww', '.woooow.'],
  open: ['.wokkoww', '..woow..'],
  yawn: ['.okkkkow', '.kppppk.', '..kppk..'],
  tongue: ['.wwoowww', '..wppw..', '...pp...'],
  smile: ['.owoowow', '..oooo..'],
} as const
export type SideEyes = keyof typeof EYES
export type SideMouth = keyof typeof MOUTHS

// One foot: how far it is ahead of its hip, and how high it is lifted.
export type Foot = readonly [ahead: number, lift: number]
export type Side = {
  feet: readonly [nearHind: Foot, farHind: Foot, nearFront: Foot, farFront: Foot]
  bob?: number // whole body down
  low?: number // body closer to the ground, legs folding
  lean?: number // front lower than the rump
  headX?: number
  headY?: number
  eyes?: SideEyes
  mouth?: SideMouth
  ears?: number // 1 = laid back
  headless?: boolean // the bridge puts a half-turned head on; the tail is hidden behind him
  tail?: readonly [bend: Titik, tip: Titik]
}

const EMPTY: Bingkai = Array.from({ length: 20 }, () => '.'.repeat(40))
const HIPS: readonly Titik[] = [[12.5, 11], [17, 11], [23.5, 11], [28, 11]]
const FLOOR = 17

function leg(b: Bingkai, [hx, hy]: Titik, [ahead, lift]: Foot, far: boolean): Bingkai {
  const [fx, fy] = [hx + ahead, FLOOR - lift]
  // The joint bends forward while the foot is off the ground.
  const [kx, ky] = [(hx + fx) / 2 + (lift ? 1 : 0), (hy + fy) / 2]
  const near = (x: number, y: number, [ax, ay]: Titik, [bx, by]: Titik) => {
    const u = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)))
    return Math.hypot(x - ax - u * (bx - ax), y - ay - u * (by - ay))
  }
  const k = b.map(r => [...r])
  for (let y = Math.floor(hy); y < 19; y++)
    for (let x = 0; x < 40; x++) {
      const d = Math.min(near(x, y, [hx, hy], [kx, ky]), near(x, y, [kx, ky], [fx, fy - 1]))
      if (d <= 1.5) k[y]![x] = far ? 'd' : 'g'
      else if (d <= 2.4 && (y > hy + 2 || k[y]![x] === '.')) k[y]![x] = 'o'
    }
  return tambah(k.map(r => r.join('')), [Math.round(fx) - 2, Math.round(fy), far ? ['ollllo', '.oooo.'] : ['owwwwo', '.oooo.']])
}

const slope = (b: Bingkai, lean: number): Bingkai => {
  if (!lean) return b
  const drop = (x: number) => Math.round((lean * Math.max(0, x - 10)) / 16)
  return b.map((_, y) => Array.from({ length: 40 }, (_, x) => b[y - drop(x)]?.[x] ?? '.').join(''))
}

export function side(o: Side): Bingkai {
  const { lean = 0, low = 0, headX = 0, headY = 0 } = o
  const down = (o.bob ?? 0) + low
  const hip = (i: number): Titik => [HIPS[i]![0], Math.min(FLOOR - 2, HIPS[i]![1] + down + (i > 1 ? lean : 0))]
  const [bend, tip] = o.tail ?? [[4, 12], [3, 5]]
  let b = o.headless ? EMPTY : ekorLengkung(EMPTY, [11, 8 + down], [bend[0], bend[1] + down], [tip[0], tip[1] + down])
  b = leg(leg(b, hip(1), o.feet[1], true), hip(3), o.feet[3], true)
  b = tambah(b, [0, 0, slope(tambah(EMPTY, [8, 4 + down, SIDE_BODY]), lean)])
  b = leg(leg(b, hip(0), o.feet[0], false), hip(2), o.feet[2], false)
  if (o.headless) return b
  const [hx, hy] = [23 + headX, 1 + down + lean + headY]
  const eyes = EYES[o.eyes ?? 'open']
  const head = o.ears ? ['.................', '..ooo.......ooo..', ...SIDE_HEAD.slice(2)] : SIDE_HEAD
  return tambah(b, [hx, hy, head], [hx + 4, hy + 5, eyes], [hx + 10, hy + 5, eyes], [hx + 5, hy + 9, MOUTHS[o.mouth ?? 'closed']])
}

// ---------- gaits ----------
// The schedule moves him one column per tick, so a planted foot travels back exactly one pixel per tick and never slides.
export const STRIDE = 12
const PLANTED = 8
export function step(tick: number): Foot {
  const u = ((tick % STRIDE) + STRIDE) % STRIDE
  if (u < PLANTED) return [4 - u, 0]
  const v = (u - PLANTED) / (STRIDE - PLANTED)
  return [-4 + 8 * v, 2.4 * Math.sin(Math.PI * v)]
}
const swish = (i: number, n: number, x = 3, y = 5): readonly [Titik, Titik] => [[4, y + 7], [x, y + Math.sin((2 * Math.PI * i) / n)]]

// Four-beat amble: hind foot, then the front foot on the same side.
export const amble = (i: number, look: Partial<Side> = {}): Bingkai =>
  side({ feet: [step(i), step(i + 6), step(i + 9), step(i + 3)], bob: i % 6 < 3 ? 0 : 1, headY: i % 6 === 3 ? -1 : 0, tail: swish(i, STRIDE), ...look })

// Two-beat trot: diagonal feet move together, with a short hop between beats.
export const trot = (i: number, look: Partial<Side> = {}): Bingkai => {
  const a = (2 * Math.PI * i) / 8
  const beat = (s: number): Foot => [4.5 * Math.cos(a) * s, Math.max(0, -3 * Math.sin(a) * s)]
  return side({ feet: [beat(1), beat(-1), beat(-1), beat(1)], bob: i % 4 < 2 ? 1 : 0, tail: swish(i, 8, 2, 4), ...look })
}

// Gallop: the hind pair pushes, everything stretches, the front pair lands, then the back rounds up.
export const gallop = (i: number, look: Partial<Side> = {}): Bingkai => {
  const a = (2 * Math.PI * i) / 8
  const reach = Math.cos(a) // 1 = stretched out, -1 = bunched up
  const air = Math.abs(reach) > 0.9 ? 2 : 0
  const front = (lag: number): Foot => [5.5 * Math.cos(a - lag) + 0.5, air + Math.max(0, -2 * Math.sin(a - lag))]
  const hind = (lag: number): Foot => [-5.5 * Math.cos(a - lag) + 1, air + Math.max(0, 2 * Math.sin(a - lag))]
  return side({ feet: [hind(0), hind(0.5), front(0), front(0.5)], bob: reach > 0.5 ? 0 : 1, lean: Math.round(1.2 * Math.sin(a)), headX: reach < -0.5 ? -1 : 0, ears: 1, tail: [[5, 9], [1.5, 6 + 2 * Math.sin(a)]], ...look })
}

export const STAND: Side = { feet: [[0, 0], [0, 0], [0, 0], [0, 0]] }
