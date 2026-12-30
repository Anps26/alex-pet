import { KABAR_UPDATE } from './versi'
import { terjemah } from './bahasa'
import { EN } from './en'
import { UCAP_HATI } from './hati'
import { expect, test } from 'claude-code/testing'

import type { Kondisi } from '../types'
import { BABAK, LAHIR, SPESIAL, elus, maju, pilih, suasana } from './kucing'
import type { Bagian } from './ucapan'
import { NEED_LINES, PLACE_LINES, LOUNGE, ANTIC_LINE, BITE, ACARA, MASUK, KENAL, PAMIT, CERITA_KATA, HARI_KHUSUS, KERJA, BOLA_TERKINI, BOLA_UMUM, GELINDING, BENGONG, GAGAL, HARIAN, MIKIR, NYAUT, LEBAR_TEKS, PER_SITUASI, PER_WAKTU, SAMBUTAN, SURUHAN, TINGKAH, UCAPAN, UMUM, VINYL, VINYL_MALAM, bagian, bungkus } from './ucapan'

const semua = (x: unknown): string[] => (typeof x === 'string' ? [x] : typeof x === 'object' && x !== null ? Object.values(x).flatMap(semua) : [])
const dadu = (benih = 7) => () => (benih = (benih * 48271) % 2147483647) / 2147483647

const KALIMAT = semua([NEED_LINES, PLACE_LINES, LOUNGE, ANTIC_LINE, BITE, ACARA, MASUK, KENAL, PAMIT, CERITA_KATA, HARI_KHUSUS, KERJA, KABAR_UPDATE, BOLA_TERKINI, BOLA_UMUM, HARIAN, PER_WAKTU, UMUM, VINYL, VINYL_MALAM, PER_SITUASI, SAMBUTAN, SPESIAL.map(s => [s.kata, s.balas]), BABAK.map(b => b.kata), NYAUT, MIKIR, GAGAL, TINGKAH, SURUHAN, BENGONG, GELINDING, UCAP_HATI, UCAPAN, LAHIR.kata])

test('semua kalimat muat di balon dan gayanya sama', () => {
  const kalimat = KALIMAT
  expect(kalimat.length > 400).toBe(true)
  const salah = kalimat.filter(s => {
    const baris = bungkus(s.replace('{l}', 'tahun baru').replace('{n}', '365').replace('{m}', '120'), LEBAR_TEKS)
    return baris.length > (s.includes('Schwartz') ? 4 : 2) || // nama lengkapnya memang panjang
      baris.some(b => b.length > LEBAR_TEKS) || !/"[^"]+"/.test(s) || !/^[\x20-\x7e]+$/.test(s)
  })
  expect(salah).toEqual([])
})

test('semua kalimat punya terjemahan Inggris yang muat dan bentuknya sama', () => {
  expect(KALIMAT.filter(s => !Object.hasOwn(EN, s))).toEqual([])
  expect(Object.keys(EN).filter(s => !KALIMAT.includes(s))).toEqual([]) // tidak ada terjemahan yatim
  const tanda = (s: string) => (s.match(/\{[nml]\}/g) ?? []).join()
  const salah = Object.entries(EN).filter(([asal, s]) => {
    const baris = bungkus(s.replace('{l}', 'tahun baru').replace('{n}', '365').replace('{m}', '120'), LEBAR_TEKS)
    return baris.length > (s.includes('Schwartz') ? 4 : 2) || // nama lengkapnya memang panjang
      baris.some(b => b.length > LEBAR_TEKS) || !/^(?:\*[^*]+\* )?"[^"]+"(?: \*[^*]+\*| \\o\/)?$/.test(s) || !/^[\x20-\x7e]+$/.test(s) || tanda(asal) !== tanda(s)
  })
  expect(salah).toEqual([])
  expect(Object.values(EN).filter(s => /\b(?:bos|sobat|gua|lu)\b/i.test(s))).toEqual([])
  // Kalimat berangka, yang angkanya sudah diisi sebelum tampil.
  expect(terjemah('*lari* "3 hari ke mana aja!"', 'en')).toBe('*runs* "gone 3 days! where?!"')
  expect(terjemah('*melotot* "udah 75 menit"', 'en')).toBe('*glare* "75 min already"')
  expect(terjemah('*tutup kuping* "5 menit lagi"', 'en')).toBe('*covers ears* "5 more minutes"')
  for (const s of ['z z Z', '*nods* 42, boss', 'constructor']) expect(terjemah(s, 'en')).toBe(s)
  expect(terjemah('"mager nasional"', 'id')).toBe('"mager nasional"')
})

test('jam dibagi jadi enam bagian waktu', () => {
  const jam: [number, Bagian][] = [[3, 'tengahMalam'], [4, 'subuh'], [6, 'pagi'], [10, 'pagi'], [11, 'siang'], [15, 'sore'], [18, 'malam'], [22, 'malam'], [23, 'tengahMalam'], [0, 'tengahMalam']]
  for (const [j, b] of jam) expect(bagian(j)).toBe(b)
})

test('makan tengah malam = ngemil, bangun pagi = nyapa pagi, tidak pernah salah waktu', () => {
  const lapar: Kondisi = { ...LAHIR, lapar: 90 }
  const muncul = (k: Kondisi, jam: number, hari: number) => {
    const acak = dadu(jam * 31 + hari + 1)
    return new Set(Array.from({ length: 300 }, () => pilih(k, suasana(jam, hari), acak, 60).kata))
  }
  expect(muncul(lapar, 0, 3).has('*nyam* "ngemil tengah malem"')).toBe(true)
  expect(muncul({ ...LAHIR, aksi: 'tidur' }, 7, 3).has('*nguaaap* "pagi, bos"')).toBe(true)
  for (let jam = 0; jam < 24; jam++) {
    const lain = Object.entries(PER_WAKTU).filter(([b]) => b !== bagian(jam)).flatMap(([, t]) => t.makan)
    const keluar = muncul(lapar, jam, 0)
    expect(lain.filter(s => keluar.has(s))).toEqual([])
    expect(keluar.has('*nyam* "brunch dulu"') && !['pagi', 'siang'].includes(bagian(jam))).toBe(false)
  }
})

test('sehari: banyak variasi dan tidak ada kalimat yang langsung berulang', () => {
  const acak = dadu()
  let k: Kondisi = LAHIR
  const urutan: string[] = []
  for (let i = 0; i < 24 * 9000; i++) {
    const baru = maju(k, suasana(Math.floor(i / 9000), 2), acak, 60)
    if (baru.riwayat !== k.riwayat) urutan.push(baru.kata)
    k = baru
  }
  expect(urutan.filter((s, i) => i > 0 && s === urutan[i - 1])).toEqual([])
  expect(new Set(urutan).size > 100).toBe(true)
  expect(k.riwayat!.length).toBe(10)
})

test('elus berkali-kali tidak mengulang kalimat yang sama', () => {
  const acak = dadu()
  let k: Kondisi = LAHIR
  for (let i = 0; i < 50; i++) {
    const lama = k.kata
    k = elus(k, suasana(20, 5), acak)
    expect(k.kata === lama).toBe(false)
  }
})

test('pagi lebih sering sarapan, tengah malam jarang guling', () => {
  expect(pilih({ ...LAHIR, lapar: 58 }, suasana(8, 2), () => 0.99, 60).aksi).toBe('makan')
  expect(pilih({ ...LAHIR, lapar: 58 }, suasana(16, 2), () => 0.99, 60).aksi === 'makan').toBe(false) // sore belum lapar: duduk atau pindah tempat
  const hitung = (jam: number) => {
    const acak = dadu(jam + 1)
    return Array.from({ length: 1000 }, () => pilih({ ...LAHIR, iseng: 90 }, suasana(jam, 2), acak, 60).aksi).filter(a => a === 'guling').length
  }
  expect(hitung(1) < hitung(16) / 2).toBe(true)
})

test('his bite comes out in idle talk, never in the comforting lines, and stays within its limits', { timeoutMs: 30_000 }, () => {
  const bite = semua(BITE)
  const said = new Set<string>()
  const acak = dadu(3)
  for (let i = 0; i < 6000; i++) said.add(pilih({ ...LAHIR, iseng: 0, lapar: 0, energi: 100 }, suasana(14, 3), acak, 0).kata)
  for (const [kind, lines] of Object.entries(BITE)) expect([kind, lines.some(s => said.has(s))]).toEqual([kind, true])
  expect(semua([KERJA.temani, UMUM.elus]).filter(s => bite.includes(s))).toEqual([])
  // Habits and code are fair game; bodies and beliefs are not.
  const offLimits = /\b(?:gendut|gemuk|kurus|jelek|pendek|botak|agama|kafir|banci|gila|autis|cacat|fat|ugly|skinny|bald|crazy|religion)\b/i
  expect([...bite, ...bite.map(s => EN[s]!)].filter(s => offLimits.test(s))).toEqual([])
})
