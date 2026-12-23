// Buddy Claude Code (`/buddy`): ada atau tidak, dan namanya. Tanpa setting.
export type Buddy = { ada: boolean; nama: string | null; paksa?: string | null } // paksa: dari `/manul buddy`; '' = dianggap tidak ada

export const BELUM_ADA: Buddy = { ada: false, nama: null }
export const NAMA_MAKS = 10

// Baris konteks yang dikirim buddy bersama prompt: "The user has a /buddy pet, a lynx named Vinyl, beside ..."
export function bacaBuddy(baris: readonly string[] | undefined): { nama: string | null } | null {
  for (const b of baris ?? []) {
    const m = /The user has a \/buddy pet, an? [^,]+?(?: named ([\p{L}\p{N}_-]+))?, beside/u.exec(b)
    if (m) return { nama: m[1]?.slice(0, NAMA_MAKS) ?? null }
  }
  return null
}

export const adaDiDaftar = (plugins: readonly string[]) => plugins.some(p => /buddy/i.test(p))

export function efektif(b: Buddy): { ada: boolean; nama: string | null } {
  if (typeof b.paksa === 'string') return { ada: b.paksa !== '', nama: b.paksa || null }
  return { ada: b.ada, nama: b.nama }
}

// Nama buddy dipakai di balon; di pesan, namanya disamakan jadi kata yang dikenali suruhan().
export const namai = (teks: string, nama: string | null) => (nama ? teks.replace(/\b(?:sobat|pal)\b/gi, nama) : teks)
export const samakan = (pesan: string, nama: string | null) =>
  nama && /^[\p{L}\p{N}_-]+$/u.test(nama) ? pesan.replace(new RegExp(`(?<![\\p{L}\\p{N}])${nama}(?![\\p{L}\\p{N}])`, 'giu'), 'sobat') : pesan
