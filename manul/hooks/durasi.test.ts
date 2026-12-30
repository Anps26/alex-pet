import { expect, test } from 'claude-code/testing'

import type { Kondisi } from '../types'
import { LOKOMOSI } from './aksi'
import { DURASI, PERALIHAN, jenisDurasi, lamaKegiatan, satuPutaran } from './durasi'
import type { Jenis } from './durasi'
import { DETIK, LAHIR, maju, suasana } from './kucing'
import { LAKON, SEKALI } from './lakon'
import type { NamaLakon } from './lakon'
import { pilihLakon } from './panggung'

const dadu = (benih = 7) => () => (benih = (benih * 48271) % 2147483647) / 2147483647
const SEMUA = Object.keys(LAKON) as NamaLakon[]

test('tabel lama: tiap gerakan masuk kisarannya dan selalu putaran penuh', () => {
  for (const nama of SEMUA) {
    const [a, b] = DURASI[jenisDurasi(nama)]
    const satu = satuPutaran(nama)
    for (const r of [0, 0.3, 0.6, 0.999]) {
      const lama = lamaKegiatan(nama, () => r) - PERALIHAN
      expect([nama, lama % satu]).toEqual([nama, 0])
      if (SEKALI.has(nama)) expect([nama, lama]).toEqual([nama, satu])
      else expect([nama, lama >= a * DETIK, lama <= Math.max(b * DETIK, a * DETIK + satu)]).toEqual([nama, true, true])
    }
  }
})

test('yang disebut orangnya: rebahan 30 detik ke atas, makan 15, minum 8, dandan 10, main 15, guling 6', () => {
  const paling: Partial<Record<NamaLakon, number>> = { selonjor: 30, gepeng: 30, telentang: 30, kardus: 30, selimutan: 30, jemur: 30, makan: 15, minum: 8, kopi: 8, jilat: 10, usapMuka: 10, bola: 15, ekor: 15, guling: 6, nguap: 3, ngulet: 3, celingukan: 5, garuk: 5, ngelamun: 5 }
  for (const [nama, detik] of Object.entries(paling) as [NamaLakon, number][]) expect([nama, lamaKegiatan(nama) >= detik * DETIK]).toEqual([nama, true])
})

// Yang tidak punya lama sendiri: badan dasar, jalan (menurut jarak), tidur (menurut tenaga), dan mulut yang ikut balonnya.
const BEBAS: readonly string[] = ['diam', 'ngetik', 'ngomong', 'ngambek', 'tidur', 'selimut', 'gelinding']

test('dua hari penuh: tidak ada kegiatan yang lebih singkat dari paling sedikitnya', { timeoutMs: 60_000 }, () => {
  const kurang = new Set<string>()
  const terlihat = new Set<Jenis>()
  for (const hari of [1, 3, 5]) for (const jam of [1, 5, 8, 13, 16, 20]) {
    const acak = dadu(hari * 100 + jam)
    const s = suasana(jam, hari)
    let k: Kondisi = LAHIR
    let [nama, lama, aksi, diaksi] = ['diam' as NamaLakon, 0, k.aksi as string, 0]
    let pertama = true
    let sambilDuduk = true
    for (let i = 0; i < 2.5 * 36000; i++) {
      k = maju(k, s, acak, 100)
      // Yang kelihatan: satu gerakan tanpa putus.
      const kini = pilihLakon({ gaya: k.aksi, mood: 'santai', kata: k.tampil === 0 ? '' : k.kata, kesal: !!k.kesal, bengong: !!k.bengong, pose: k.pose as NamaLakon | undefined })
      if (kini === nama) lama++
      else {
        // Gerakan yang dibawa kalimat di tengah kegiatan lain cukup satu putaran, kecuali rebahan dan sebangsanya.
        const jenis = jenisDurasi(nama)
        const sedikit = SEKALI.has(nama) || !(sambilDuduk || ['rebah', 'betah'].includes(jenis)) ? satuPutaran(nama) : DURASI[jenis][0] * DETIK
        if (!pertama && !BEBAS.includes(nama) && !nama.startsWith('jalan') && !LOKOMOSI.includes(nama)) {
          terlihat.add(jenis)
          if (lama < sedikit) kurang.add(`${nama} ${lama} < ${sedikit}`)
        }
        ;[nama, lama, sambilDuduk] = [kini, 1, k.aksi === 'duduk']
      }
      // Kegiatannya di jadwal.
      if (k.aksi === aksi) diaksi++
      else {
        const sedikit = aksi === 'jalan' ? 2.5 * DETIK : aksi === 'tidur' ? 60 * DETIK : aksi === 'gelinding' ? 0 : SEKALI.has(aksi as NamaLakon) ? satuPutaran(aksi as NamaLakon) : DURASI[jenisDurasi(aksi === 'duduk' ? 'diam' : (aksi as NamaLakon))][0] * DETIK
        if (!pertama && diaksi < sedikit) kurang.add(`aksi ${aksi} ${diaksi} < ${sedikit}`)
        ;[aksi, diaksi, pertama] = [k.aksi, 1, false]
      }
    }
  }
  expect([...kurang]).toEqual([])
  expect(terlihat.size >= 7).toBe(true)
})
