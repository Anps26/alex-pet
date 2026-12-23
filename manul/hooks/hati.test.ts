import { expect, test } from 'claude-code/testing'

import { HATI, hatiHari } from './hati'
import { LAHIR, disuruh, pilih, suasana } from './kucing'

test('mood tetap sehari penuh, berganti antar hari, semuanya kebagian', () => {
  const hari = (n: number, jam = 9) => hatiHari(new Date(2026, 0, n, jam).getTime())
  for (let n = 1; n < 30; n++) expect(hari(n, 0)).toBe(hari(n, 23))
  const setahun = Array.from({ length: 365 }, (_, i) => hari(i + 1))
  for (const h of HATI) expect(setahun.filter(x => x === h).length > 40).toBe(true)
})

test('caper lebih banyak tingkah daripada males, jutek ngambeknya lebih lama', () => {
  const tingkah = (hati: 'males' | 'caper') => {
    let benih = 7
    const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
    return Array.from({ length: 3000 }, () => pilih(LAHIR, { ...suasana(16, 2), hati }, acak, 60).aksi).filter(a => a !== 'duduk' && a !== 'tidur').length
  }
  expect(tingkah('caper') > tingkah('males')).toBe(true)
  const bete = (hati: 'ceria' | 'jutek') => disuruh({ ...LAHIR, x: 60 }, 'sono', { ...suasana(14, 3), hati }, () => 0.5, 60).kesal!
  expect(bete('jutek') > bete('ceria')).toBe(true)
})
