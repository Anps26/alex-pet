import { expect, test } from 'claude-code/testing'

import type { Kondisi } from '../types'
import { LAHIR, pilih, suasana, suasanaKini } from './kucing'
import { BATAS_TANGGAL, acaraHariIni, bacaTanggal, hariKhusus, isiLabel, perintahTanggal, rapikanTanggal } from './tanggal'
import { ACARA, HARI_KHUSUS, LEBAR_TEKS, bungkus } from './ucapan'

const pada = (b: number, t: number, jam = 10, tahun = 2026) => new Date(tahun, b - 1, t, jam).getTime()

test('Senin, Jumat sore, dan tiga hari terakhir bulan', () => {
  expect(hariKhusus(pada(12, 21))).toEqual(['senin'])
  expect(hariKhusus(pada(12, 21, 20))).toEqual([])
  expect(hariKhusus(pada(12, 18, 10))).toEqual([])
  expect(hariKhusus(pada(12, 18, 16))).toEqual(['jumatSore'])
  expect([28, 29, 30, 31].map(t => hariKhusus(pada(12, t, 22)).includes('gajian'))).toEqual([false, true, true, true])
  expect(hariKhusus(pada(2, 26)).includes('gajian')).toBe(true)
  expect(hariKhusus(pada(12, 23))).toEqual([])
})

test('tanggal dibaca: bulan-tanggal, atau dibalik kalau cuma itu yang masuk akal', () => {
  for (const [a, b] of [['12-31', '12-31'], ['1-5', '01-05'], ['31-12', '12-31'], ['8/17', '08-17'], ['2-29', '02-29']] as const) expect(bacaTanggal(a)).toBe(b)
  for (const x of ['', '13-13', '0-5', '2-30', '4-31', '12', 'besok', '12-31-2026']) expect([x, bacaTanggal(x)]).toEqual([x, null])
})

test('daftar, tambah, ganti, hapus', () => {
  const satu = perintahTanggal('12-31 tahun baru', [])
  expect([satu.teks, satu.baru]).toEqual(['Dicatat: 31 Desember, tahun baru.', [{ tgl: '12-31', label: 'tahun baru' }]])
  const dua = perintahTanggal('1-5 *ultah* "Mama"', satu.baru!)
  expect(dua.baru).toEqual([{ tgl: '01-05', label: 'ultah Mama' }, { tgl: '12-31', label: 'tahun baru' }])
  expect(perintahTanggal('', dua.baru!).baris).toEqual(['5 Januari: ultah Mama', '31 Desember: tahun baru'])
  expect(perintahTanggal('12-31 malam tahun baru', dua.baru!).baru!.length).toBe(2)
  expect(perintahTanggal('hapus 12-31', dua.baru!).baru).toEqual([{ tgl: '01-05', label: 'ultah Mama' }])
  for (const salah of ['', 'hapus', 'hapus 3-3', '12-31', 'besok libur', '12-31 ***']) expect([salah, perintahTanggal(salah, dua.baru!).baru]).toEqual([salah, undefined])
  const penuh = Array.from({ length: BATAS_TANGGAL }, (_, i) => ({ tgl: `01-${String(i + 1).padStart(2, '0')}`, label: 'x' }))
  expect(perintahTanggal('12-31 lebih', penuh).baru).toBe(undefined)
  expect(perintahTanggal('1-3 ganti', penuh).baru!.length).toBe(BATAS_TANGGAL)
  expect(perintahTanggal('12-31 new year', [], 'en').teks).toBe('Noted: December 31, new year.')
})

test('isi simpanan yang rusak dibuang, hanya tanggal dan nama yang tersisa', () => {
  for (const rusak of [undefined, null, 7, 'x', {}, [null, 3, {}, { tgl: '99-99', label: 'x' }, { tgl: '01-01' }]]) expect(rapikanTanggal(rusak)).toEqual([])
  expect(rapikanTanggal([{ tgl: '1-1', label: ' a\nb ', lain: 'rahasia' }])).toEqual([{ tgl: '01-01', label: 'a b' }])
})

test('hari ini dicari di daftar; 29 Februari ikut 28 di tahun biasa', () => {
  const d = [{ tgl: '02-29', label: 'kabisat' }, { tgl: '12-31', label: 'tahun baru' }]
  expect([acaraHariIni(d, pada(12, 31)), acaraHariIni(d, pada(12, 30))]).toEqual(['tahun baru', null])
  expect([acaraHariIni(d, pada(2, 28, 9, 2027)), acaraHariIni(d, pada(2, 28, 9, 2028)), acaraHariIni(d, pada(2, 29, 9, 2028))]).toEqual(['kabisat', null, 'kabisat'])
})

test('nama di balon tidak melebihi lebarnya', () => {
  for (const pola of [...ACARA.rayakan, ...ACARA.santai])
    for (const label of ['tahun baru', 'x'.repeat(30), 'ulang tahun pernikahan ke-10', '$& $1'])
      expect(bungkus(isiLabel(pola, label), LEBAR_TEKS).filter(b => b.length > LEBAR_TEKS)).toEqual([])
  expect(isiLabel('*selebrasi* "{l}!"', '$& ok')).toBe('*selebrasi* "$& ok!"')
})

test('hari istimewa menyelip di celetukan, tidak mendominasi; Senin lebih mager', () => {
  const dadu = (benih: number) => () => (benih = (benih * 48271) % 2147483647) / 2147483647
  const DIAM: Kondisi = { ...LAHIR, lapar: 0, iseng: 0 }
  const kata = (s: object) => {
    const acak = dadu(3)
    return Array.from({ length: 4000 }, () => pilih(DIAM, { ...suasana(10, 1), ...s }, acak, 0)).filter(k => k.aksi === 'duduk' && !k.bengong && k.kata).map(k => k.kata)
  }
  const bagian = (daftar: readonly string[], isi: readonly string[]) => daftar.filter(x => isi.includes(x)).length / daftar.length
  const gajian = bagian(kata({ khusus: ['gajian'] }), HARI_KHUSUS.gajian.santai)
  expect([gajian > 0.1, gajian < 0.4]).toEqual([true, true])
  expect(bagian(kata({}), HARI_KHUSUS.gajian.santai)).toBe(0)
  expect(bagian(kata({ acara: true }), ACARA.santai) > 0.1).toBe(true)
  const sisa = (s: object) => pilih({ ...DIAM, aksi: 'jilat' }, { ...suasana(10, 1), ...s }, () => 0.5, 0).sisa
  expect(sisa({ khusus: ['senin'] }) > sisa({}) && sisa({ khusus: ['jumatSore'] }) < sisa({})).toBe(true)
  expect(suasanaKini(pada(12, 21)).khusus).toEqual(['senin'])
})
