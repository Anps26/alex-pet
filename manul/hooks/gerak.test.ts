import { expect, test } from 'claude-code/testing'

import { GERAK } from './gerak'
import { LAKON } from './lakon'
import { bingkai } from './panggung'
import { sittingTail } from './rangka'
import { LAHIR, pilih, suasana } from './kucing'

test('semua animasi ukurannya pas dan warnanya dikenal', () => {
  for (const nama of GERAK)
    for (let i = 0; i < LAKON[nama].n; i += 3) {
      const b = bingkai(nama, i, 1, 0, false)
      expect(b.length).toBe(20)
      expect(b.filter(r => r.length !== 40 || !/^[.odglwykpbrmcens]+$/.test(r))).toEqual([])
    }
})

test('tingkah iseng muncul sendiri, kopi hanya pagi', () => {
  const keluar = (jam: number) => {
    let benih = jam + 1
    const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
    return new Set(Array.from({ length: 2000 }, () => pilih(LAHIR, suasana(jam, 2), acak, 60).aksi))
  }
  for (const aksi of ['bola', 'joget', 'ngintip', 'kupu', 'kardus'] as const) expect(keluar(14).has(aksi)).toBe(true)
  expect(keluar(8).has('kopi')).toBe(true)
  expect(keluar(14).has('kopi')).toBe(false)
  expect(pilih({ ...LAHIR, aksi: 'nguap' }, suasana(8, 2), () => 0.5, 60).aksi).toBe('ngulet')
})

test('the sitting tail swings in one piece: the base never moves and no row is torn off', () => {
  const swings = [-2, -1, 0, 1, 2].map(sittingTail)
  for (const tail of swings) {
    // Every row of the tail touches the row below it.
    const rows = tail.map(r => [...r].flatMap((c, x) => (c === '.' ? [] : [x])))
    const top = rows.findIndex(r => r.length)
    for (let y = top; y < 18; y++) expect(rows[y]!.some(x => rows[y + 1]!.some(z => Math.abs(z - x) <= 1))).toBe(true)
    expect(tail.map(r => r.slice(0, 27))).toEqual(swings[2]!.map(r => r.slice(0, 27)))
  }
  const tip = (tail: readonly string[]) => tail.find(r => r.includes('k'))!.indexOf('k')
  expect(tip(swings[4]!) - tip(swings[0]!)).toBeGreaterThan(2)
})
