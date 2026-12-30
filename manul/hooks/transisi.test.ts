import { expect, test } from 'claude-code/testing'

import { LOKOMOSI } from './aksi'
import { LAKON } from './lakon'
import type { NamaLakon } from './lakon'
import { TAHAP, bingkai, pentas, stanceAt } from './panggung'
import type { Peran } from './panggung'
import type { Bingkai, Lakon } from './rangka'

// What the eye would call a snap: more changed pixels than a moving body explains, or a sudden change of height or place.
const CHANGED = 325 // of 800; cutting straight from sitting to walking or lying is 385 and up
const HEIGHT = 5
const SHIFT = 6.5

const NAMES = Object.keys(LAKON) as NamaLakon[]
// Greys count as one fur colour, so stripes and shadows do not drown the shape.
const flat = new Map<Bingkai, { px: Uint8Array; top: number; mid: number; size: number }>()
function shape(b: Bingkai) {
  const known = flat.get(b)
  if (known) return known
  const px = new Uint8Array(800)
  let [sum, n] = [0, 0]
  b.forEach((r, y) => {
    for (let x = 0; x < 40; x++) {
      const c = r[x]!
      if (c === '.') continue
      px[y * 40 + x] = c === 'd' || c === 'l' ? 103 : c.charCodeAt(0)
      sum += x
      n++
    }
  })
  const top = b.findIndex(r => /[gdlo]{4}/.test(r)) // fur only, props have their own way in
  const made = { px, top: top < 0 ? 20 : top, mid: n ? sum / n : 20, size: n }
  flat.set(b, made)
  return made
}
function changed(a: Uint8Array, b: Uint8Array, dx: number, dy: number, limit: number): number {
  let n = 0
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < 40; x++) {
      const [u, v] = [x - dx, y - dy]
      if ((u >= 0 && u < 40 && v >= 0 && v < 20 ? a[v * 40 + u] : 0) !== b[y * 40 + x] && ++n >= limit) return n
    }
  return n
}
// A body that simply moved a few pixels is a movement, not a snap, so the best match within that reach counts.
const verdicts = new Map<Bingkai, Map<Bingkai, string | null>>()
function snap(a: Bingkai, b: Bingkai): string | null {
  if (a === b) return null
  const row = verdicts.get(a) ?? new Map<Bingkai, string | null>()
  verdicts.set(a, row)
  const known = row.get(b)
  if (known !== undefined) return known
  const [p, q] = [shape(a), shape(b)]
  let best = changed(p.px, q.px, 0, 0, 800)
  for (let dy = -3; best > CHANGED && dy <= 3; dy++) for (let dx = -3; best > CHANGED && dx <= 3; dx++) best = Math.min(best, changed(p.px, q.px, dx, dy, best))
  // A speck on the horizon or a last puff of dust has no height to jump from.
  const specks = Math.min(p.size, q.size) < 40
  const [height, shift] = specks ? [0, 0] : [Math.abs(p.top - q.top), Math.abs(p.mid - q.mid)]
  const result = best > CHANGED || height > HEIGHT || shift > SHIFT ? `${best} px, height ${height}, shift ${shift.toFixed(1)}` : null
  row.set(b, result)
  return result
}

test('the yardstick notices a direct cut between stances', () => {
  const sit = bingkai('diam', 20, 1, 0, false)
  for (const n of ['jalan', 'lari', 'tidur', 'telentang', 'gelinding', 'ngintip', 'omelTatap'] as const) expect([n, snap(sit, bingkai(n, 0, 1, 0, false)) !== null]).toEqual([n, true])
})

// Always the same tick of the shared clock, so tails swing alike and the frames can be reused.
const NOW = 320
// `from` is `played` ticks in when `to` cuts in. Returns every abrupt step until the new one is up and running.
function play(from: NamaLakon, to: NamaLakon, played: number, flip: boolean, found: Set<string>, steps = 2 * TAHAP.length + 1) {
  const l: Lakon = LAKON[from]
  let role: Peran | null = { nama: from, kiri: false, mulai: NOW - 1 - TAHAP.length - played }
  let last = bingkai(from, Math.floor(played / l.tempo) % l.n, 1, 0, false)
  for (let t = NOW; t < NOW + steps; t++) {
    const next = pentas(role, to, flip, t)
    role = next.peran
    const wrong = snap(last, next.gambar)
    if (wrong) found.add(`${from}@${played} -> ${to} +${t - NOW}: ${wrong}`)
    last = next.gambar
  }
}

const GROUPS = 6
for (let g = 0; g < GROUPS; g++) {
  const mine = NAMES.filter((_, i) => i % GROUPS === g)
  test(`every ordered pair of animations changes over without a snap (${g + 1}/${GROUPS})`, { timeoutMs: 60_000 }, () => {
    const found = new Set<string>()
    for (const from of mine) {
      const middle = Math.floor((LAKON[from].n * LAKON[from].tempo) / 2)
      for (const [j, to] of NAMES.entries()) if (from !== to) play(from, to, middle, j % 2 === 0, found)
    }
    expect([...found].slice(0, 20)).toEqual([])
  })

  test(`interrupted at any frame, he lets go smoothly (${g + 1}/${GROUPS})`, { timeoutMs: 60_000 }, () => {
    const found = new Set<string>()
    for (const from of mine) for (let i = 0; i < LAKON[from].n; i++) play(from, 'diam', i * LAKON[from].tempo, false, found, i % 3 ? 1 : TAHAP.length + 1)
    expect([...found].slice(0, 20)).toEqual([])
  })
}

test('changing his mind while a pose is still forming is smooth too', { timeoutMs: 60_000 }, () => {
  const found = new Set<string>()
  for (const from of NAMES)
    for (let cut = 1; cut <= TAHAP.length; cut++) {
      let role: Peran | null = pentas(null, 'diam', false, NOW).peran
      let last = bingkai('diam', 20, 1, 0, false)
      for (let t = NOW + 1; t < NOW + 2 + 2 * TAHAP.length; t++) {
        const next = pentas(role, t <= NOW + cut ? from : 'lambai', false, t)
        role = next.peran
        const wrong = snap(last, next.gambar)
        if (wrong) found.add(`${from} cut after ${cut}: ${wrong}`)
        last = next.gambar
      }
    }
  expect([...found].slice(0, 20)).toEqual([])
})

test('no animation snaps inside itself, and the last frame leads back to the first', { timeoutMs: 30_000 }, () => {
  const found: string[] = []
  for (const n of NAMES) {
    const l: Lakon = LAKON[n]
    for (let i = 0; i < l.n - (l.oneWay ? 1 : 0); i++) {
      const wrong = snap(bingkai(n, i, 1, 0, false), bingkai(n, (i + 1) % l.n, 1, 0, false))
      if (wrong) found.push(`${n} ${i}: ${wrong}`)
    }
  }
  expect(found).toEqual([])
})

test('every gait is a side view, so he always turns before he walks', () => {
  for (const n of LOKOMOSI) expect([n, stanceAt(n, 0)]).toEqual([n, 'side'])
})
