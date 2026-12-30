import { expect, test } from 'claude-code/testing'

import { DUDUK } from './gambar'
import { LAKON } from './lakon'
import { PALING_LAMA, comeFromAfar, leaveIntoDistance, pickWay, keKiri, keluar, langkah, letak, masuk, paskan, potong } from './tirai'
import type { Tirai } from './tirai'

const LEBAR = DUDUK[0]!.length
const urut = (t: Tirai) => Array.from({ length: t.jeda + t.tik + 1 }, (_, i) => letak(t, t.mulai + i * 100).x)

test('masuk dan keluar: dari luar layar, satu arah, paling lama tiga detik, di lebar berapa pun', () => {
  const sisi = new Set<string>()
  for (const kolom of [20, 40, 60, 100, 180, 260]) {
    const jauh = Math.max(0, kolom - LEBAR)
    for (const x of [0, Math.floor(jauh / 2), jauh]) for (const r of [0.1, 0.9]) {
      const m = masuk(x, LEBAR, kolom, 1000, () => r)
      const k = keluar(x, LEBAR, kolom, 1000)
      sisi.add(m.sisi)
      for (const t of [m, k]) {
        const jalan = urut(t)
        const arah = keKiri(t) ? -1 : 1
        expect(jalan.every((n, i) => i === 0 || (n - jalan[i - 1]!) * arah >= 0)).toBe(true)
        expect([kolom, x, t.arah, t.tik <= PALING_LAMA, langkah(t) in LAKON]).toEqual([kolom, x, t.arah, true, true])
        const luar = t.arah === 'masuk' ? jalan[0]! : jalan.at(-1)!
        expect([kolom, x, luar <= -LEBAR || luar >= kolom]).toEqual([kolom, x, true])
        expect([kolom, x, t.arah === 'masuk' ? jalan.at(-1) : jalan[0]]).toEqual([kolom, x, x])
        expect(letak(t, 1000 + (t.jeda + t.tik) * 100).selesai).toBe(true)
      }
      // Keluarnya lewat tepi yang terdekat.
      expect([kolom, x, k.sisi]).toEqual([kolom, x, x + LEBAR <= kolom - x ? 'kiri' : 'kanan'])
    }
  }
  expect([...sisi].sort()).toEqual(['kanan', 'kiri'])
})

test('dipotong di tepi layar: tidak melipat, tidak memepet, muncul sedikit demi sedikit', () => {
  const b = DUDUK
  for (const kolom of [30, 60, 100]) {
    const lebar: number[] = []
    for (let x = -LEBAR; x <= kolom; x++) {
      const p = potong(b, x, kolom)
      const n = p.gambar[0]!.length
      lebar.push(n)
      expect(p.gambar.length).toBe(b.length)
      expect([x, p.kiri >= 0 && p.kiri + n <= kolom]).toEqual([x, true])
      // Yang terlihat persis potongan gambar aslinya, di kolom yang sama.
      for (let c = 0; c < n; c++) for (const y of [0, 9, 19]) if (p.gambar[y]![c] !== b[y]![p.kiri + c - x]) throw new Error(`${kolom} ${x} ${c}`)
    }
    expect([lebar[0], lebar.at(-1), Math.max(...lebar)]).toEqual([0, 0, Math.min(LEBAR, kolom)])
    expect(lebar.every((n, i) => i === 0 || Math.abs(n - lebar[i - 1]!) <= 1)).toBe(true)
  }
})

test('dipanggil lagi di tengah jalan keluar, atau disembunyikan selagi masuk: berbalik dari tempatnya', () => {
  const k = keluar(30, LEBAR, 100, 0)
  const tengah = letak(k, 1500).x
  const m = masuk(30, LEBAR, 100, 1500, () => 0.9, tengah)
  expect([m.dari, letak(m, 1500).x, letak(m, 99_000).x]).toEqual([tengah, tengah, 30])
  expect(m.tik < masuk(30, LEBAR, 100, 0, () => 0.1).tik + 1).toBe(true)
  const lagi = keluar(letak(m, 1800).x, LEBAR, 100, 1800)
  expect(letak(lagi, 1800).x).toBe(letak(m, 1800).x)
})

test('lebar layar berubah di tengah jalan: tetap keluar lewat tepi yang sekarang, dan masuknya tidak melewati tepi', () => {
  for (const baru of [30, 60, 160]) {
    const k = keluar(60, LEBAR, 100, 0)
    expect([baru, letak(paskan(k, LEBAR, baru), 99_000).x]).toEqual([baru, baru])
    const kiri = keluar(0, LEBAR, 100, 0)
    expect(letak(paskan(kiri, LEBAR, baru), 99_000).x).toBe(-LEBAR)
    const m = masuk(60, LEBAR, 100, 0, () => 0.9)
    expect([baru, letak(paskan(m, LEBAR, baru), 99_000).x]).toEqual([baru, Math.min(60, Math.max(0, baru - LEBAR))])
  }
})

test('the distance: same column all the way, holds its last frame, and only where the whole body fits', () => {
  for (const t of [comeFromAfar(30, 1000), leaveIntoDistance(30, 1000), leaveIntoDistance(30, 1000, '"bye"')]) {
    expect([t.arah, langkah(t) in LAKON, new Set(urut(t)).size, letak(t, 1000 + (t.jeda + t.tik) * 100).selesai]).toEqual([t.arah, true, 1, true])
    expect(letak(paskan(t, LEBAR, 60), 1000).x).toBe(20) // the terminal got narrower
    expect(t.jeda + t.tik >= LAKON[langkah(t)].n).toBe(true)
  }
  expect([pickWay(false, 'far', () => 0), pickWay(true, 'far', () => 0.9), pickWay(true, 'side', () => 0), pickWay(true, undefined, () => 0.1), pickWay(true, undefined, () => 0.9)]).toEqual(['side', 'far', 'side', 'far', 'side'])
})
