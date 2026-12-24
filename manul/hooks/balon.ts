// Letak balon di sekitar badannya. Lebarnya ikut isinya, jadi teks pendek pun menempel ke dia di sisi mana saja.
export const JARAK_BALON = 1 // kolom kosong antara balon dan gambarnya
export const GARIS = 2 // garis kiri + spasi
export type Letak = { samping: 'kiri' | 'kanan' | 'bawah'; lebar: number; badan: number; balon: number } // badan dan balon = kolom tempat mulainya

export function letakBalon(baris: readonly string[], posisi: number, lebarBadan: number, kolom: number): Letak {
  const lebar = GARIS + Math.max(0, ...baris.map(b => b.length))
  const jauh = Math.max(0, kolom - lebarBadan)
  const pakai = lebar + JARAK_BALON
  // Di sisi yang lapang. Terminal sempit: di bawahnya, tetap di dekat dia.
  if (posisi >= pakai && posisi > jauh / 2) return { samping: 'kiri', lebar, badan: posisi, balon: posisi - pakai }
  if (posisi + lebarBadan + pakai <= kolom) return { samping: 'kanan', lebar, badan: posisi, balon: posisi + lebarBadan + JARAK_BALON }
  return { samping: 'bawah', lebar, badan: posisi, balon: Math.max(0, Math.min(posisi, kolom - lebar)) }
}

// Dengkurnya memanjang menjauhi dia: "z", "z z", "z z Z". Lebarnya tetap supaya tidak bergeser-geser.
export const dengkuran = (t: number, kiri: boolean) => {
  const z = ['z', 'z z', 'z z Z'][Math.floor(t / 8) % 3]!
  return kiri ? z.padStart(5) : z.padEnd(5)
}
