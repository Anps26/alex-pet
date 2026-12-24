import { expect, test } from 'claude-code/testing'

import { ambilAksi, cocokkan, lakonUntuk } from './aksi'
import { EN } from './en'
import * as hati from './hati'
import * as kenalan from './kenalan'
import * as kucing from './kucing'
import * as ucapan from './ucapan'

// Semua kalimat tetap di mana pun letaknya, termasuk yang bersarang di objek dan daftar.
function kalimat(isi: unknown): string[] {
  if (typeof isi === 'string') return [isi]
  return isi && typeof isi === 'object' ? Object.values(isi).flatMap(kalimat) : []
}
const SEMUA = [hati, kenalan, kucing, ucapan].flatMap(m => kalimat({ ...m }))
export const AKSI_TETAP = [...new Set(SEMUA.flatMap(ambilAksi))]

test('tiap *aksi* di kalimat tetap punya gerakan sendiri', () => {
  expect(AKSI_TETAP.length).toBeGreaterThan(200)
  expect(AKSI_TETAP.filter(a => cocokkan(a) === null)).toEqual([])
  // Tidak ada yang jatuh ke duduk biasa atau ngomong saja, kecuali yang memang menyahut.
  expect(AKSI_TETAP.filter(a => cocokkan(a) === 'diam' || (cocokkan(a) === 'ngomong' && a !== 'nyaut'))).toEqual([])
})

test('terjemahan Inggrisnya diperagakan sama persis dengan kalimat Indonesianya', () => {
  // "header" = nyundul bola, jadi dibandingkan dalam suasana main bola.
  const sama = (asal: string, en: string) => {
    const gaya = en.startsWith('*header*') ? 'bola' : 'duduk'
    return lakonUntuk(asal, gaya) === lakonUntuk(en, gaya)
  }
  const isi = Object.entries(EN).filter(([asal]) => ambilAksi(asal).length)
  expect(isi.length).toBeGreaterThan(400)
  expect(isi.filter(([, en]) => !ambilAksi(en).length || ambilAksi(en).some(a => cocokkan(a) === null))).toEqual([])
  expect(isi.filter(([asal, en]) => !sama(asal, en))).toEqual([])
})

test('gerakan yang berbeda tidak disamakan', () => {
  const beda = ['nyender', 'nguap', 'celingukan', 'nyundul', 'nyam', 'slurp', 'purr', 'guling', 'muter', 'dumel', 'hiss', 'bisik', 'lompat', 'melambai', 'geleng', 'manggut', 'kejar', 'HAP', 'ngulet', 'lari']
  expect(new Set(beda.map(cocokkan)).size).toBe(beda.length)
})

test('kata umum kalah dari gerakannya, huruf panjang dan sambungan dikenali', () => {
  expect(['nyender pelan', 'nguaaaap', 'HISSSS', 'garuk-garuk kepala', 'mengangguk pelan', 'duduk sambil minum kopi', 'muter-muter'].map(cocokkan)).toEqual(['nyender', 'nguap', 'hiss', 'garuk', 'angguk', 'kopi', 'muter'])
  expect(['yawns', 'tilts head', 'stretches slowly', 'flicks tail', 'high five', 'looks around', 'mutters'].map(cocokkan)).toEqual(['nguap', 'heran', 'ngulet', 'ekor', 'tos', 'celingukan', 'dumel'])
})

test('aksi karangan model diperagakan sebagai ngomong, tanpa aksi tidak diapa-apakan', () => {
  expect(lakonUntuk('*menghapus papan tulis* halo')).toBe('ngomong')
  expect(lakonUntuk('"cuma ngomong"')).toBe(null)
  expect(lakonUntuk('"ISTIRAHAT WOIII!!" *HISSS*')).toBe('hiss')
  expect([lakonUntuk('*nyundul* "gol"', 'bola'), lakonUntuk('*nyundul* "hehe"')]).toEqual(['sundulBola', 'nyundul'])
})
