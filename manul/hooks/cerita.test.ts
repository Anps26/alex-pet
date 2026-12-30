import { expect, test } from 'claude-code/testing'

import type { Kondisi } from '../types'
import { cocokkan, ambilAksi } from './aksi'
import { CERITA, RUTIN, pilihCerita, pilihMomen } from './cerita'
import { lamaKegiatan } from './durasi'
import type { Cerita, NamaCerita } from './cerita'
import { DETIK, LAHIR, bangunkan, bercerita, bubar, dipanggil, disuruh, elus, maju, menganggur, pilih, suasana } from './kucing'
import { LAKON, SEKALI } from './lakon'
import type { NamaLakon } from './lakon'
import { LOKOMOSI } from './aksi'
import { bingkai, pentas, pilihLakon } from './panggung'
import type { Peran } from './panggung'

const dadu = (benih = 7) => () => (benih = (benih * 48271) % 2147483647) / 2147483647
const S = suasana(14, 3)
const DIAM: Kondisi = { ...LAHIR, tampil: 0, kata: '', sisa: 600, lapar: 0, iseng: 0 }

// Jalankan sampai ceritanya habis, catat posenya.
function putar(k: Kondisi, s = S) {
  const pose: string[] = []
  let tik = 0
  let bicara = 0
  while (k.cerita && tik < 2000) {
    if (pose.at(-1) !== k.pose) pose.push(k.pose!)
    if (k.tampil) bicara++
    k = maju(k, s, () => 0.99, 60)
    tik++
  }
  return { k, pose, tik, bicara }
}

test('tiap cerita main berurutan sampai habis, tidak kepanjangan, bicaranya paling banyak sekali', () => {
  expect(RUTIN.length >= 8).toBe(true)
  for (const n of Object.keys(CERITA) as NamaCerita[]) {
    const c: Cerita = CERITA[n]
    const h = putar(bercerita(DIAM, n))
    expect([n, h.pose]).toEqual([n, c.babak.map(b => b.pose)])
    expect([n, h.tik < 75 * DETIK, h.bicara <= 31]).toEqual([n, true, true])
    expect([n, h.k.pose, h.k.aksi]).toEqual([n, undefined, c.tidur ? 'tidur' : 'duduk'])
    // Kalimatnya diperagakan sama dengan posenya, dan tidak ada yang jalan di tempat.
    for (const b of c.babak) {
      if (b.kata) expect([n, ambilAksi(b.kata).map(cocokkan)]).toEqual([n, [b.pose]])
      expect([n, LOKOMOSI.includes(b.pose)]).toEqual([n, false])
    }
  }
})

test('cerita dipotong oleh panggilan, suruhan, elusan, dan peragaan; tidak disambung lagi', () => {
  const k = maju(bercerita(DIAM, 'bola'), S, () => 0.5, 60)
  for (const baru of [dipanggil(k), disuruh(k, 'sini', S, () => 0.5, 60), disuruh(k, 'rebah', S, () => 0.5, 60), disuruh(k, 'gelinding', S, () => 0.5, 60), elus(k, S, () => 0.5), bubar(k)]) expect([baru.cerita, baru.pose === k.pose]).toEqual([undefined, false])
  const tidur: Kondisi = { ...DIAM, aksi: 'tidur' }
  expect(bubar(tidur)).toBe(tidur)
  expect(bangunkan(tidur, S, () => 0.5).kesal! >= 50).toBe(true)
})

test('cerita dipilih sesuai jam, tenaga, dan mood, dan tidak berturut-turut sama', () => {
  const semua = (d: Partial<Parameters<typeof pilihCerita>[0]>, lalu?: string) => {
    const acak = dadu()
    return new Set(Array.from({ length: 400 }, () => pilihCerita({ bagian: 'siang', energi: 90, lapar: 20, ...d }, lalu, acak)))
  }
  expect(semua({}).has('bola') && semua({}).has('kupu')).toBe(true)
  expect(semua({}, 'bola').has('bola')).toBe(false)
  expect(semua({}).has('bulan') || semua({}).has('kopi')).toBe(false)
  expect(semua({ bagian: 'malam' }).has('bulan') && semua({ bagian: 'pagi' }).has('kopi')).toBe(true)
  expect(semua({ energi: 20 }).has('bola') || semua({ hati: 'males' }).has('silat')).toBe(false)
  for (const n of semua({})) expect(RUTIN.includes(n!)).toBe(true) // yang dipicu kejadian tidak pernah dipilih sendiri
})

test('momen: tanpa kata, cocok jamnya, tidak diulang-ulang', () => {
  const d = { bagian: 'siang' as const, energi: 80, lapar: 10 }
  const acak = dadu()
  const keluar = (x: object) => new Set(Array.from({ length: 400 }, () => pilihMomen({ ...d, ...x }, [], acak)))
  expect(keluar({}).has('kipas')).toBe(true)
  expect(keluar({}).has('liatBulan')).toBe(false)
  expect(keluar({ bagian: 'malam' }).has('liatBulan')).toBe(true)
  expect(keluar({ hati: 'jutek' }).has('sinis') && !keluar({ hati: 'ceria' }).has('sinis')).toBe(true)
  expect(pilihMomen(d, ['garuk'], acak) === 'garuk').toBe(false)
})

test('sejam bangun: ada momen dan cerita, tapi jarang bicara dan tidak pernah selagi tidur atau berkegiatan', () => {
  const acak = dadu(5)
  let k: Kondisi = LAHIR
  let [momen, cerita, bicara, bangun, salah] = [0, 0, 0, 0, 0]
  for (let i = 0; i < 3 * 60 * 600; i++) {
    const baru = maju({ ...k, energi: Math.max(k.energi, 60) }, suasana(19, 3), acak, 100)
    // Gerakan yang dibawa kalimat bukan momen: mulainya bersama balonnya.
    const mulai = baru.pose && !baru.cerita && !k.pose && !baru.tampil
    if (mulai) momen++
    if (baru.cerita && !k.cerita) cerita++
    // Momen tidak pernah memotong: mulainya dari duduk diam, dan selesai sebelum kegiatan berikutnya.
    if (mulai && !menganggur({ ...baru, pose: undefined })) salah++
    if (k.pose && !k.cerita && !baru.pose && k.aksi !== 'jalan' && (baru.aksi !== k.aksi || k.sisaPose !== 1)) salah++
    if (baru.aksi !== 'tidur') {
      bangun++
      if (baru.tampil) bicara++
    }
    k = baru
  }
  expect(salah).toBe(0)
  const jam = bangun / 36000
  expect([momen / jam > 30, momen / jam < 150]).toEqual([true, true])
  expect([cerita / jam >= 2, cerita / jam <= 14]).toEqual([true, true])
  expect(bicara / bangun < 0.2).toBe(true)
})

test('habis cerita dia diam dulu, dan ceritanya tidak langsung diulang', () => {
  const { k } = putar(bercerita(DIAM, 'gelas'))
  expect([k.tampil, k.kata]).toEqual([0, ''])
  expect(k.sisa >= 8 * DETIK * 0.5).toBe(true)
  for (let i = 0; i < 50; i++) expect(pilih({ ...k, jedaCerita: 100 }, S, dadu(i + 1), 60).cerita).toBe(undefined)
})

// ---------- lelucon sekali jadi ----------
const jumlahKali = (nama: NamaLakon, urutan: readonly (readonly string[])[], penanda: number) => {
  const cari = bingkai(nama, penanda, 1, 0, false).join()
  let [n, tadi] = [0, false]
  for (const b of urutan) {
    const kini = b.join() === cari
    if (kini && !tadi) n++
    tadi = kini
  }
  return n
}
// Bingkai yang jadi puncak kejadiannya: panci mengenai kepala, ekor terinjak, dan seterusnya.
const PUNCAK: Partial<Record<NamaLakon, number>> = { kepentok: 6, injak: 12, flip: 20, gedebuk: 6, kaget: 5, hap: 6, nongol: 9, faint: 14, sneeze: 19, selebrasi: 9 }

test('panci jatuh sekali saja, juga lelucon sekali jadi lainnya, walau waktunya masih sisa', { timeoutMs: 30_000 }, () => {
  expect(Object.keys(PUNCAK).sort()).toEqual([...SEKALI].sort())
  for (const nama of SEKALI) {
    for (const lama of [lamaKegiatan(nama), 80, 300]) {
      let p: Peran | null = null
      const urutan: (readonly string[])[] = []
      for (let t = 0; t < lama + 10; t++) {
        const h = pentas(p, t < 3 || t >= lama + 3 ? 'diam' : nama, false, t * 1)
        p = h.peran
        // Ekornya mengayun menurut detak, jadi bandingkan bingkai yang sama dengan ayunan nol.
        urutan.push(h.peran.nama === nama && !(h.peran.lama && t < h.peran.mulai) && t - h.peran.mulai >= 2 ? bingkai(nama, Math.min(LAKON[nama].n - 1, Math.floor((t - h.peran.mulai - 2) / LAKON[nama].tempo)), 1, 0, false) : [])
      }
      expect([nama, lama, jumlahKali(nama, urutan, PUNCAK[nama]!)]).toEqual([nama, lama, 1])
    }
  }
})

test('kepentok yang terjadi sendiri: satu kali kena, lebih singkat, lalu selesai', () => {
  expect(lamaKegiatan('kepentok') <= 40).toBe(true)
  for (const aksi of ['kepentok', 'injak', 'flip'] as const) {
    let k: Kondisi = { ...DIAM, aksi, sisa: lamaKegiatan(aksi), kata: '*PLETAK* "apaan sih"', tampil: 30 }
    let p: Peran | null = pentas(null, 'diam', false, 0).peran
    const bingkaiKe: number[] = []
    for (let t = 1; t < 200; t++) {
      const h = pentas(p, pilihLakon({ gaya: k.aksi, mood: 'santai', kata: k.tampil ? k.kata : '' }), false, t)
      p = h.peran
      if (p.nama === aksi && t - p.mulai >= 2) bingkaiKe.push(t - p.mulai - 2)
      k = k.aksi === aksi ? maju(k, S, () => 0.5, 60) : { ...k, tampil: 0 }
    }
    // Bingkainya maju terus, tidak pernah kembali ke awal.
    expect([aksi, bingkaiKe]).toEqual([aksi, bingkaiKe.map((_, i) => i)])
    expect([aksi, bingkaiKe.length > LAKON[aksi].n - 4]).toEqual([aksi, true])
  }
})
