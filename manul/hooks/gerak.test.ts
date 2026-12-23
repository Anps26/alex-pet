import { expect, test } from 'claude-code/testing'

import { GERAK, gerak } from './gerak'
import { LAHIR, pilih, suasana } from './kucing'

// Sprite tiruan seukuran aslinya.
const duduk = Array.from({ length: 20 }, (_, i) => (i === 8 ? '....yk'.padEnd(40, 'g') : 'g'.repeat(40)))
const dasar = { duduk, rebah: [duduk, duduk] }

test('semua animasi ukurannya pas dan warnanya dikenal', () => {
  for (const nama of GERAK)
    for (let t = 0; t < 120; t++) {
      const b = gerak(nama, t, dasar)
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
