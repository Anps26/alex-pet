import { expect, test } from 'claude-code/testing'

import { disuruh, BABAK, BELUM_NGODING, LAHIR, LAMA_NGOMEL, babak, bangunkan, catat, cek, maju, pilih, munculkan, elus, SPESIAL, suasana, energiBar, suasanaKini } from './kucing'
import { PERALIHAN } from './durasi'
import { HARIAN } from './ucapan'

const pas = (jam: number, hari = 1) => suasana(jam, hari)
const nol = () => 0
const hampir = () => 0.99

test('kebiasaan: bangun nguap, ngulet, lalu jilat; habis makan juga jilat', async () => {
  expect(pilih({ ...LAHIR, aksi: 'tidur' }, pas(12), nol, 60).aksi).toBe('nguap')
  expect(pilih({ ...LAHIR, aksi: 'nguap' }, pas(12), nol, 60).aksi).toBe('ngulet')
  expect(pilih({ ...LAHIR, aksi: 'ngulet' }, pas(12), nol, 60).aksi).toBe('jilat')
  expect(pilih({ ...LAHIR, aksi: 'makan' }, pas(12), nol, 60).aksi).toBe('jilat')
})

test('kebutuhan: lapar makan, capek tidur 5 menit', async () => {
  expect(pilih({ ...LAHIR, lapar: 90 }, pas(12), hampir, 60).aksi).toBe('makan')
  const tidur = pilih({ ...LAHIR, energi: 10 }, pas(18), hampir, 60)
  expect(tidur.aksi).toBe('tidur')
  expect(tidur.sisa).toBe(3000)
})

test('jalan sampai sobat lalu nyapa', async () => {
  let k = pilih({ ...LAHIR, iseng: 90 }, pas(18), nol, 60)
  expect(k.aksi).toBe('jalan')
  for (let i = 0; i < 60 + PERALIHAN; i++) k = maju(k, pas(18), nol, 60)
  expect(k.x).toBe(60)
  expect(k.kata).toBe('"sobat! main yuk" *lompat*')
})

test('sehari penuh: siang lebih banyak tidur daripada senja, semua kegiatan muncul', async () => {
  const porsiTidur = (jam: number, muncul: Set<string>) => {
    let benih = 7
    const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
    let k = LAHIR
    let tidur = 0
    const total = 3 * 60 * 600 // tiga jam
    for (let i = 0; i < total; i++) {
      k = maju(k, pas(jam), acak, 60)
      muncul.add(k.aksi)
      if (k.aksi === 'tidur') tidur++
    }
    return tidur / total
  }
  const muncul = new Set<string>()
  const siang = porsiTidur(12, muncul)
  const senja = porsiTidur(18, muncul)
  expect(siang > senja).toBe(true)
  expect(muncul.size >= 13).toBe(true)
})

test('irama manul: melek saat fajar dan senja, selain itu lebih banyak tidur; ditemani orangnya dia ikut melek', { timeoutMs: 30_000 }, () => {
  const porsi = (jam: number, ditemani: boolean) => {
    let benih = 5
    const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
    let [k, tidur] = [LAHIR, 0]
    const s = { ...suasana(jam, 3), ditemani }
    for (let i = 0; i < 6 * 36000; i++) {
      k = maju(k, s, acak, 100)
      if (k.aksi === 'tidur') tidur++
    }
    return tidur / (6 * 36000)
  }
  for (const jam of [6, 19]) expect([jam, porsi(jam, false) < 0.25]).toEqual([jam, true])
  for (const jam of [12, 1]) {
    expect([jam, porsi(jam, false) > 0.45]).toEqual([jam, true])
    expect([jam, porsi(jam, true) < 0.2]).toEqual([jam, true])
  }
  // Dianggap menemani sampai 20 menit sejak prompt terakhir.
  const kini = new Date(2026, 11, 23, 1, 0).getTime()
  const h = (menit: number) => ({ jam: [], hari: 1, begadang: 0, panjang: 0, terakhir: kini - menit * 60_000, mulai: 0, jamKe: 0, begadangKe: 0, panjangKe: 0, v: 1 as const })
  expect([suasanaKini(kini, h(5)).ditemani, suasanaKini(kini, h(25)).ditemani]).toEqual([true, false])
  // Yang tenaganya benar-benar habis tetap tidur.
  expect(pilih({ ...LAHIR, tampil: 0, energi: 5, lapar: 0 }, { ...suasana(1, 3), ditemani: true }, () => 0.5, 60).aksi).toBe('tidur')
})

test('ngomel setelah sejam ngoding terus, bukan kalau sudah jeda', async () => {
  const m = (n: number) => 1_000_000 + n * 60_000
  let s = catat(BELUM_NGODING, m(0))
  for (let i = 5; i <= 55; i += 5) s = catat(s, m(i))
  expect(cek(s, m(55)).sampai).toBe(0)
  s = catat(s, m(60))
  const marah = cek(s, m(60))
  expect(marah.sampai > m(60)).toBe(true)
  expect(cek(marah, m(61))).toBe(marah) // baru diulang 15 menit lagi
  expect(cek(s, m(80)).sampai).toBe(0) // sudah diam 20 menit
  expect(catat(s, m(80)).mulai).toBe(m(80)) // hitungan mulai dari nol
})

test('babak omelan jalan berurutan lalu selesai', async () => {
  const n = { mulai: 0, terakhir: 0, berikut: 0, sampai: LAMA_NGOMEL }
  const urutan: number[] = []
  for (let kini = 0; kini < LAMA_NGOMEL; kini += 1000) {
    const i = babak(n, kini)
    if (urutan.at(-1) !== i) urutan.push(i)
  }
  expect(urutan).toEqual(BABAK.map((_, i) => i))
  expect(babak(n, LAMA_NGOMEL)).toBe(-1)
})

test('dibangunkan: marah lima detik lebih sedikit (gerakannya selesai dulu) lalu tidur lagi', async () => {
  const tidur = { ...LAHIR, aksi: 'tidur' as const, sisa: 1000 }
  let k = bangunkan(tidur, pas(12), nol)
  const marah = k.kesal!
  expect([marah >= 50, marah <= 130]).toEqual([true, true])
  expect(bangunkan(k, pas(12), hampir)).toBe(k)
  for (let i = 0; i < marah; i++) k = maju(k, pas(12), () => 0.5, 40)
  expect(k.kesal).toBe(0)
  expect(k.aksi).toBe('tidur')
  expect(k.sisa).toBe(1000)
  const duduk = { ...LAHIR, aksi: 'duduk' as const }
  expect(bangunkan(duduk, pas(12), nol)).toBe(duduk)
})

test('kejadian spesial: diklik dibalas sekali, lalu biasa lagi', () => {
  const muncul = munculkan(LAHIR, 0)
  const dibalas = elus(muncul, pas(12, 2), nol)
  expect(dibalas.kata).toBe(SPESIAL[0]!.balas)
  expect(dibalas.spesial).toBe(undefined)
  expect(elus(dibalas, pas(12, 2), nol).kata).toBe(HARIAN[2]!.elus[0])
})

test('disuruh sini jalan ke kiri, disuruh sono ke kanan lalu bete', () => {
  const s = suasana(14, 3)
  const nol = () => 0
  let k = disuruh({ ...LAHIR, x: 40, aksi: 'tidur' }, 'sini', s, nol, 60)
  expect([k.aksi, k.arah]).toEqual(['jalan', -1])
  // He lets go and turns on the spot first.
  k = maju(k, s, nol, 60)
  expect(k.x).toBe(40)
  for (let i = 1; i < 40 + PERALIHAN; i++) k = maju(k, s, nol, 60)
  expect([k.x, k.aksi, k.tujuan, k.kesal]).toEqual([0, 'duduk', undefined, undefined])

  k = disuruh(k, 'sono', s, nol, 60)
  for (let i = 0; i < 60 + PERALIHAN; i++) k = maju(k, s, nol, 60)
  expect([k.x, k.aksi, k.tujuan]).toEqual([60, 'duduk', undefined])
  expect(k.kesal! > 0).toBe(true)
  expect(disuruh(k, 'sono', s, nol, 60).kesal! > 0).toBe(true)
})

test('disuruh: tiga kalimat (berangkat, di jalan, sampai), masing-masing hilang setelah 2,5 detik', () => {
  const s = suasana(14, 3)
  let benih = 7
  const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
  for (const ke of ['sini', 'sono'] as const) {
    let k = disuruh({ ...LAHIR, x: ke === 'sini' ? 80 : 0 }, ke, s, acak, 80)
    const terdengar = [k.kata]
    let tik = 0
    for (let i = 0; i < 110; i++) {
      if (k.tampil) tik++
      k = maju(k, s, acak, 80)
      if (k.kata !== terdengar.at(-1)) terdengar.push(k.kata)
    }
    expect(terdengar.length).toBe(3)
    expect(tik).toBe(75)
    expect(k.tampil).toBe(0)
  }
})

test('tidak cerewet: ada jeda diam, sering bengong, dan balonnya lebih sering kosong', () => {
  const s = suasana(18, 3)
  let benih = 7
  const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
  expect(pilih({ ...LAHIR, aksi: 'guling' }, s, acak, 60).tampil).toBe(0)

  let k = LAHIR
  let bicara = 0
  let bengong = 0
  const total = 5 * 60 * 600 // lima jam
  for (let i = 0; i < total; i++) {
    k = maju(k, s, acak, 60)
    if (k.aksi !== 'tidur' && k.tampil !== 0) bicara++
    if (k.bengong) bengong++
  }
  expect(bicara / total < 0.2).toBe(true)
  expect(bengong > 0).toBe(true)
})

test('disuruh ke sobat: jalan ke kanan, tidak bete, diam di sana', () => {
  const s = suasana(14, 3)
  const acak = () => 0.5
  let k = disuruh({ ...LAHIR, x: 0 }, 'sobat', s, acak, 60)
  expect([k.aksi, k.arah]).toEqual(['jalan', 1])
  for (let i = 0; i < 60 + PERALIHAN; i++) k = maju(k, s, acak, 60)
  expect([k.x, k.kesal, k.aksi]).toEqual([60, undefined, 'duduk'])
  for (let i = 0; i < 600; i++) k = maju(k, s, acak, 60)
  expect(k.x).toBe(60)
})

test('gelinding satu arah sampai kejedot, lalu lanjut; lain kali ke arah sebaliknya; jalan tetap ada', { timeoutMs: 30_000 }, () => {
  const s = suasana(14, 3)
  let benih = 7
  const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
  const sekali = (awal: typeof LAHIR) => {
    let k = disuruh(awal, 'gelinding', s, acak, 60)
    const jedotan: number[] = []
    for (let i = 0; i < 100 && k.aksi === 'gelinding'; i++) {
      const lama = k.jedot
      k = maju(k, s, acak, 60)
      if (!lama && k.jedot) jedotan.push(k.x)
    }
    return { k, jedotan }
  }
  const kanan = sekali({ ...LAHIR, x: 10 })
  expect([kanan.jedotan, kanan.k.aksi, kanan.k.x]).toEqual([[60], 'duduk', 60])
  const kiri = sekali(kanan.k)
  expect([kiri.jedotan, kiri.k.aksi, kiri.k.x]).toEqual([[0], 'duduk', 0])

  let k = LAHIR
  const muncul = new Set<string>()
  for (let i = 0; i < 12 * 60 * 600; i++) {
    k = maju(k, suasana(18, 3), acak, 60)
    muncul.add(k.aksi)
  }
  expect([muncul.has('jalan'), muncul.has('gelinding')]).toEqual([true, true])
})

test('energy bar: isinya ikut energi, dan bergerak waktu tidur', () => {
  expect([energiBar(42, false, 0).isi.length, energiBar(42, false, 0).kosong.length, energiBar(42, false, 0).persen]).toEqual([4, 6, '42%'])
  expect([energiBar(42, true, 10).isi.length, energiBar(42, true, 5).isi.length]).toEqual([4, 5])
  expect(energiBar(140, false, 0).persen).toBe('100%')
})

test('seharian dia mangkal di mana saja, bukan cuma di dua ujung', () => {
  let benih = 11
  const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
  let k = LAHIR
  const ember = [0, 0, 0, 0, 0]
  for (let i = 0; i < 8 * 3600 * 10; i++) {
    k = maju(k, suasana([9, 14, 18, 22][Math.floor(i / 18000) % 4]!, 3), acak, 140)
    if (k.aksi !== 'jalan' && k.aksi !== 'gelinding') ember[k.x <= 2 ? 0 : k.x >= 138 ? 4 : k.x < 47 ? 1 : k.x < 93 ? 2 : 3]!++
  }
  const total = ember.reduce((a, b) => a + b)
  for (const n of ember.slice(1, 4)) expect(n / total > 0.03).toBe(true)
  expect((ember[1]! + ember[2]! + ember[3]!) / total > 0.5).toBe(true)
})

test('celetukan klasemen berhenti setelah basi', () => {
  expect([suasanaKini(Date.UTC(2026, 11, 24)).bolaHangat, suasanaKini(Date.UTC(2027, 1, 2)).bolaHangat]).toEqual([true, false])
})

test('told to lie about he is stretched out and awake; told to sleep he sleeps', () => {
  const s = suasana(14, 3)
  for (let n = 0; n < 20; n++) {
    let k = disuruh({ ...LAHIR, x: 20 }, 'santai', s, Math.random, 60)
    expect([k.aksi, k.pose, k.x]).toEqual(['duduk', 'selonjor', 20])
    for (let i = 0; i < 250; i++) {
      k = maju(k, s, Math.random, 60)
      expect([k.aksi, k.pose]).toEqual(['duduk', 'selonjor'])
    }
  }
  expect(disuruh(LAHIR, 'rebah', s, Math.random, 60).aksi).toBe('tidur')
})
