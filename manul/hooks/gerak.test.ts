import { expect, test } from 'claude-code/testing'

import { GERAK, gerak, kibas } from './gerak'
import { DASAR } from './panggung'
import { LAHIR, pilih, suasana } from './kucing'

test('semua animasi ukurannya pas dan warnanya dikenal', () => {
  for (const nama of GERAK)
    for (let t = 0; t < 120; t += 7) {
      const b = gerak(nama, t, DASAR)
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

test('ekornya ikut bergerak, badannya tidak', () => {
  const ekor = Array.from({ length: 20 }, (_, y) => (y >= 7 && y <= 13 ? 'g'.repeat(29) + '..ooo......' : 'g'.repeat(29).padEnd(40, '.')))
  expect(kibas(ekor, 0)).toEqual(ekor)
  expect([kibas(ekor, 2)[7]!.slice(29), kibas(ekor, -2)[7]!.slice(29)]).toEqual(['....ooo....', 'ooo........'])
  // Makin dekat pangkal makin sedikit gesernya, dan selisih antarbaris paling banyak satu.
  const geser = kibas(ekor, 2).slice(7, 14).map(r => r.slice(29).indexOf('o') - 2)
  expect(geser.every((n, i) => i === 0 || (geser[i - 1]! - n >= 0 && geser[i - 1]! - n <= 1))).toBe(true)
  expect(kibas(ekor, 2)[8]!.slice(0, 29)).toBe(ekor[8]!.slice(0, 29))
})
