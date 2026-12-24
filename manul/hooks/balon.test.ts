import { expect, test } from 'claude-code/testing'

import { GARIS, JARAK_BALON, dengkuran, letakBalon } from './balon'
import { DUDUK, REBAH } from './gambar'
import { LEBAR_TEKS, bungkus } from './ucapan'

const LEBAR = DUDUK[0]!.length

test('balon menempel ke dia di sisi mana pun, sependek apa pun teksnya', () => {
  const sisi = new Set<string>()
  for (const kolom of [60, 80, 100, 140, 200]) {
    const jauh = kolom - LEBAR
    for (const posisi of [0, Math.floor(jauh / 4), Math.floor(jauh / 2), Math.floor(jauh / 2) + 1, Math.floor(jauh * 0.75), jauh]) {
      for (const teks of ['z z Z', 'hm', '"santai~"', '*selonjoran* "santai~"', '*celebrates* "today is new year, boss"']) {
        const l = letakBalon(bungkus(teks, LEBAR_TEKS), posisi, LEBAR, kolom)
        sisi.add(l.samping)
        const awal = [kolom, posisi, teks, l.samping]
        // Tidak pernah keluar layar, dan badannya tidak bergeser.
        expect([...awal, l.balon >= 0 && l.balon + l.lebar <= kolom, l.badan]).toEqual([...awal, true, posisi])
        if (l.samping === 'kiri') expect([...awal, posisi - (l.balon + l.lebar)]).toEqual([...awal, JARAK_BALON])
        if (l.samping === 'kanan') expect([...awal, l.balon - (posisi + LEBAR)]).toEqual([...awal, JARAK_BALON])
        if (l.samping === 'bawah') expect([...awal, l.balon <= posisi && l.balon + l.lebar >= Math.min(posisi, kolom - l.lebar)]).toEqual([...awal, true])
      }
    }
  }
  expect([...sisi].sort()).toEqual(['bawah', 'kanan', 'kiri'])
  // Lebarnya persis isinya.
  expect(letakBalon(['z z Z'], 0, LEBAR, 100).lebar).toBe(GARIS + 5)
})

test('dengkur tumbuh menjauhi dia, lebarnya tetap', () => {
  expect([0, 8, 16].map(t => dengkuran(t, true))).toEqual(['    z', '  z z', 'z z Z'])
  expect([0, 8, 16].map(t => dengkuran(t, false))).toEqual(['z    ', 'z z  ', 'z z Z'])
  // Gambar tidurnya sendiri juga tidak menyisakan tepi kosong yang lebar.
  const tepi = REBAH.flatMap(b => b.filter(r => /[^.]/.test(r)))
  expect(Math.min(...tepi.map(r => r.search(/[^.]/))) <= 4).toBe(true)
})
