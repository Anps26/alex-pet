import { expect, test } from 'claude-code/testing'

import { LAKON } from './lakon'
import type { NamaLakon } from './lakon'
import { satuPutaran } from './durasi'
import { DUDUK } from './gambar'
import { DASAR, bingkai, pentas, pilihLakon, sesuaiTempat } from './panggung'
import type { Adegan, Peran } from './panggung'
import type { Lakon } from './rangka'

const NAMA = Object.keys(LAKON) as NamaLakon[]
const beda = (a: readonly string[], b: readonly string[]) => a.reduce((n, r, y) => n + [...r].filter((c, x) => c !== b[y]![x]).length, 0)

// Dibagi beberapa kelompok supaya tiap tes tetap singkat.
const KELOMPOK = Array.from({ length: 8 }, (_, k) => NAMA.filter((_, i) => i % 8 === k))
for (const [k, kelompok] of KELOMPOK.entries()) {
test(`semua bingkai ukurannya pas dan warnanya dikenal, juga selama peralihan (${k + 1}/8)`, () => {
  const salah: string[] = []
  for (const n of kelompok) {
    const l: Lakon = LAKON[n]
    for (let i = 0; i < l.n; i++)
      for (const e of i ? [1] : [0.34, 0.67, 1]) {
        const b = l.gambar(l.sama ? l.sama(i) : i, { ...DASAR, e, ekor: (i % 5) - 2 })
        if (b.length !== 20 || b.some(r => r.length !== 40 || !/^[.odglwykpbrmcens]+$/.test(r))) salah.push(`${n} ${i} ${e}`)
      }
  }
  expect(salah).toEqual([])
})

test(`tiap lakon benar-benar bergerak dan tidak meloncat antarbingkai (${k + 1}/8)`, () => {
  for (const n of kelompok) {
    const l: Lakon = LAKON[n]
    const b = Array.from({ length: l.n }, (_, i) => bingkai(n, i, 1, 0, false))
    expect([n, new Set(b.map(x => x.join())).size > 1]).toEqual([n, true])
    if (n !== 'diam') expect([n, b.every(x => beda(x, DUDUK) === 0)]).toEqual([n, false])
    const terjauh = Math.max(...b.map((x, i) => beda(x, b[(i + 1) % l.n]!)))
    expect([n, terjauh < 500]).toEqual([n, true])
  }
})
}

test('dari satu pose ke pose lain lewat peralihan, lalu kembali', () => {
  let p: Peran | null = null
  const jejak: string[] = []
  const rencana: NamaLakon[] = [...Array<NamaLakon>(5).fill('diam'), ...Array<NamaLakon>(8).fill('nyender'), ...Array<NamaLakon>(8).fill('tos'), ...Array<NamaLakon>(5).fill('diam')]
  rencana.forEach((nama, t) => {
    const hasil = pentas(p, nama, false, t)
    p = hasil.peran
    jejak.push(hasil.peran.lama && t < hasil.peran.mulai ? `lepas ${hasil.peran.lama.nama}` : `${hasil.peran.nama}`)
  })
  expect(jejak.slice(5, 7)).toEqual(['nyender', 'nyender'])
  expect(jejak.slice(13, 17)).toEqual(['lepas nyender', 'lepas nyender', 'lepas nyender', 'tos'])
  expect(jejak.slice(21, 25)).toEqual(['lepas tos', 'lepas tos', 'lepas tos', 'diam'])
})

test('bingkai yang sama diambil dari simpanan', () => {
  expect(bingkai('nyender', 3, 1, 0, false)).toBe(bingkai('nyender', 3, 1, 0, false))
})

test('balon menentukan gerakan; jalan dan lelucon tetap didahulukan', () => {
  const a: Adegan = { gaya: 'duduk', mood: 'santai', kata: '' }
  const pilih = (x: Partial<Adegan>) => pilihLakon({ ...a, ...x })
  expect(pilih({})).toBe('diam')
  expect(pilih({ mood: 'kerja' })).toBe('ngetik')
  expect(pilih({ mood: 'kerja', kata: '*nyender* matahari enak' })).toBe('nyender')
  expect(pilih({ gaya: 'makan', kata: '*nyodorin pika* mau?' })).toBe('sodorPika')
  expect(pilih({ gaya: 'makan' })).toBe('makan')
  expect(pilih({ gaya: 'jalan', kata: '*melambai* dah' })).toBe('jalan')
  expect(pilih({ gaya: 'jalan', kata: '*lari kecil* iya iya' })).toBe('lariKecil')
  expect(pilih({ gaya: 'jalan', kata: '*melambai* dah', menjawab: true })).toBe('jalan')
  expect(pilih({ gaya: 'flip', kata: '*hup* manul flip!' })).toBe('flip')
  expect(pilih({ gaya: 'tidur', kata: 'z Z' })).toBe('tidur')
  expect(pilih({ gaya: 'tidur', kata: 'z Z', selimut: true })).toBe('selimut')
  expect(pilih({ gaya: 'tidur', kesal: true, kata: '*tarik selimut* nanti!' })).toBe('selimutan')
  expect(pilih({ gaya: 'tidur', kesal: true, kata: '' })).toBe('ngambek')
  expect(pilih({ kata: '*nguap* males', kilat: 'loncat' })).toBe('loncat')
})

test('bersandar hanya di pinggir layar: tembok kiri di ujung kiri, tembok kanan di ujung kanan, di tengah tanpa tembok', () => {
  expect([0, 1, 30, 59, 60].map(x => sesuaiTempat('nyender', x, 60))).toEqual(['nyender', 'nyantai', 'nyantai', 'nyantai', 'nyenderKanan'])
  expect(sesuaiTempat('lambai', 60, 60)).toBe('lambai')
  // Lamanya sama, jadi tidak ada yang terpotong di tengah putaran.
  expect([satuPutaran('nyenderKanan'), satuPutaran('nyantai')]).toEqual([satuPutaran('nyender'), satuPutaran('nyender')])
  const bata = (nama: NamaLakon, dari: number) => Array.from({ length: 36 }, (_, i) => bingkai(nama, i, 1, 0, false)).every(b => b.every(r => /^[ceo]{4}$/.test(r.slice(dari, dari + 4))))
  expect([bata('nyender', 0), bata('nyender', 36)]).toEqual([true, false])
  expect([bata('nyenderKanan', 0), bata('nyenderKanan', 36)]).toEqual([false, true])
  expect([bata('nyantai', 0), bata('nyantai', 36)]).toEqual([false, false])
})
