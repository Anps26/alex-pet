import { expect, test } from 'claude-code/testing'

import type { Kebiasaan } from '../types'
import { BELUM_KENAL, jamBiasa, kedatangan, pelajari, rapikan, situasi, waktu } from './kebiasaan'
import { LAHIR, pilih, salam, sambut, suasana, suasanaKini } from './kucing'
import { PER_SITUASI } from './ucapan'

// Tanggal 1 November 2026 itu Minggu. Jam boleh lebih dari 23: lanjut ke hari berikutnya.
const pada = (hari: number, jam: number, menit = 0) => new Date(2026, 10, hari, jam, menit).getTime()
const nol = () => 0

// Kerja tiap hari dari jam `dari` sampai `sampai`, satu prompt per 15 menit.
function jalani(h: Kebiasaan, hari: number[], dari: number, sampai: number): Kebiasaan {
  for (const d of hari) for (let m = dari * 60; m < sampai * 60; m += 15) h = pelajari(h, pada(d, 0, m))
  return h
}
const LIMA = [2, 3, 4, 5, 6]
const kantoran = jalani(BELUM_KENAL, LIMA, 9, 17)
const kalong = jalani(BELUM_KENAL, LIMA, 20, 27) // jam 20 sampai 3 pagi

test('belum kenal: jam bawaan manul, tidak sok tahu', () => {
  expect(jamBiasa(jalani(BELUM_KENAL, [2, 3], 9, 17))).toBe(null)
  expect([6, 12, 18, 1].map(j => waktu(j))).toEqual(['aktif', 'santai', 'aktif', 'lelap'])
  expect(situasi(BELUM_KENAL, pada(2, 9))).toEqual([])
  expect(kedatangan(BELUM_KENAL, pada(2, 9))).toBe(null)
})

test('jam kerja dipelajari, termasuk yang lewat tengah malam', () => {
  expect(jamBiasa(kantoran)).toEqual({ mulai: 9, akhir: 16 })
  expect(jamBiasa(kalong)).toEqual({ mulai: 20, akhir: 2 })
  expect(kantoran.begadang).toBe(0)
  expect(kalong.begadang).toBe(kalong.hari)
})

test('jam aktif manul bergeser mengikuti orangnya', () => {
  expect([8, 9, 12, 16, 18, 1].map(j => waktu(j, kantoran))).toEqual(['aktif', 'aktif', 'santai', 'aktif', 'lelap', 'lelap'])
  expect([19, 20, 23, 1, 9, 13].map(j => waktu(j, kalong))).toEqual(['aktif', 'aktif', 'santai', 'aktif', 'lelap', 'lelap'])
})

test('pindah jadwal ikut dipelajari ulang', () => {
  const pindah = jalani(kantoran, [9, 10, 11, 12, 13, 14, 15, 16, 17, 18], 20, 27)
  expect(jamBiasa(pindah)).toEqual({ mulai: 20, akhir: 2 })
})

test('situasi: tumben, awal, penghujung, begadang, maraton, sepi', () => {
  const ngoding = (h: Kebiasaan, ms: number) => situasi(pelajari(h, ms), ms)
  expect(ngoding(kantoran, pada(9, 22))).toEqual(['tumben'])
  expect(ngoding(kantoran, pada(9, 9))).toEqual(['awal'])
  expect(ngoding(kantoran, pada(9, 12))).toEqual(['jamnya'])
  expect(ngoding(kantoran, pada(9, 16))).toEqual(['penghujung'])
  expect(ngoding(kalong, pada(9, 25))).toEqual(['begadang', 'jamnya'])

  const lama = jalani(BELUM_KENAL, [9], 9, 11)
  expect(situasi(lama, pada(9, 10, 50))).toEqual(['maraton'])
  expect(lama.panjang).toBe(1)
  expect(situasi(lama, pada(9, 11, 30))).toEqual(['sepi'])
  expect(situasi(lama, pada(9, 11, 30), pada(9, 11, 29))).toEqual([]) // sesinya baru dibuka
})

test('kedatangan: jeda, istirahat, hari baru, berhari-hari', () => {
  const jenis = (h: Kebiasaan, ms: number) => kedatangan(h, ms)?.jenis
  expect(jenis(kantoran, pada(6, 17))).toBe(undefined)
  expect(jenis(kantoran, pada(6, 17, 15))).toBe('habisIstirahat')
  expect(jenis(jalani(BELUM_KENAL, [6], 9, 9.5), pada(6, 11))).toBe('balik')
  expect(jenis(kantoran, pada(7, 9))).toBe('hariBaru')
  expect(jenis(kantoran, pada(7, 12))).toBe('telat')
  expect(jenis(kantoran, pada(7, 6))).toBe('kepagian')
  expect(jenis(kalong, pada(7, 9))).toBe('kurangTidur')
  expect(kedatangan(kantoran, pada(9, 9))).toEqual({ jenis: 'lama', hari: 3 })
  // Lewat tengah malam masih hari yang sama.
  expect(jenis(kalong, pada(6, 26, 50))).toBe(undefined)
})

test('sambutan: yang tidur bangun untuk hari baru saja, dan berapa hari disebut', () => {
  const s = suasana(9, 1)
  const tidur = { ...LAHIR, aksi: 'tidur' as const, sisa: 1000 }
  expect(sambut(tidur, s, { jenis: 'balik', hari: 0 }, nol)).toBe(tidur)
  const bangun = sambut(tidur, s, { jenis: 'lama', hari: 3 }, nol)
  expect(bangun.aksi).toBe('nguap')
  expect(bangun.kata).toBe('*lari* "3 hari ke mana aja!"')
  expect(sambut(LAHIR, s, { jenis: 'balik', hari: 0 }, nol).aksi).toBe('duduk')
  expect(salam(LAHIR, s, null, nol)).toMatch(/pagi/)
  const spesial = { ...LAHIR, spesial: 1 }
  expect(sambut(spesial, s, { jenis: 'lama', hari: 3 }, nol)).toBe(spesial)
})

test('kebiasaan begadang masuk ke kalimatnya', () => {
  const ms = pada(9, 25)
  const s = suasanaKini(ms, pelajari(kalong, ms), 0, 'biasa')
  const angka = [0.99, 0, 0] // tidak jilat, jadi duduk; grup dan kalimat pertama
  let i = 0
  const k = pilih({ ...LAHIR, iseng: 0, lapar: 0, x: 0 }, { ...s, waktu: 'santai' }, () => angka[Math.min(i++, 2)]!, 60)
  expect(k.aksi).toBe('duduk')
  expect(PER_SITUASI.begadang.santai!.includes(k.kata)).toBe(true)
})

test('isi store lama atau rusak tidak bikin error, dan angkanya terbatas', () => {
  const kini = pada(9, 9)
  for (const rusak of [undefined, null, 'x', 7, [], [1, 2]]) expect(rapikan(rusak, kini)).toEqual(BELUM_KENAL)
  const aneh = rapikan({ jam: ['a', -4, 1e9, null], hari: 1e9, begadang: NaN, terakhir: kini + 1e10, mulai: 'x', asing: 1 }, kini)
  expect(aneh.jam.length).toBe(24)
  expect(Math.max(...aneh.jam) <= 10.001).toBe(true)
  expect(aneh.terakhir).toBe(0)
  expect('asing' in aneh).toBe(false)
  pelajari(aneh, kini)
  expect(rapikan(JSON.parse(JSON.stringify(kantoran)), kini)).toEqual(kantoran)

  const setahun = jalani(BELUM_KENAL, Array.from({ length: 365 }, (_, i) => i), 0, 24)
  expect(setahun.jam.length).toBe(24)
  expect(Math.max(...setahun.jam, setahun.hari, setahun.begadang, setahun.panjang) <= 10.001).toBe(true)
  expect(jamBiasa(setahun)).toBe(null) // tidak berpola
})
