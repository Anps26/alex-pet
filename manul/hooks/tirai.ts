// Masuk dan keluar layar: dia berjalan menembus tepi, dan bagian yang di luar layar dipotong. Hanya gambar di sesi ini; jadwalnya tidak ikut berubah.
import { ARRIVAL, DEPARTURE } from './distance'
import { PERALIHAN } from './durasi'
import type { NamaLakon } from './lakon'

export type Sisi = 'kiri' | 'kanan'
export type Tirai = {
  arah: 'masuk' | 'keluar'
  sisi: Sisi // tepi yang ditembus
  dari: number // kolom; negatif atau lewat lebar layar = di luar
  ke: number
  mulai: number // ms
  jeda: number // tik diam dulu: berbalik badan, atau pamitan
  tik: number // lama jalannya
  kata?: string
  far?: true // not over the edge but from the horizon and back to it (distance.ts); his column stays the same
  bar?: boolean // baris energi tadinya ada: tempatnya dibiarkan sampai dia hilang
}
export const PALING_LAMA = 28 // tik: 2,8 detik; layar lebar ditempuh lebih cepat, bukan lebih lama
const LAJU = 1.6 // kolom per tik
const JEDA_BALIK = PERALIHAN // let go of the pose and turn first, then walk
export const LAMA_PAMIT = 12 + PERALIHAN // tik

const lamanya = (jarak: number) => Math.max(1, Math.min(PALING_LAMA, Math.ceil(jarak / LAJU)))
const luar = (sisi: Sisi, lebar: number, kolom: number) => (sisi === 'kiri' ? -lebar : kolom)

// Masuk dari tepi terdekat; kalau dua-duanya hampir sama jauh, bergantian. `dari` diisi kalau dia dipanggil lagi di tengah jalan keluar.
export function masuk(ke: number, lebar: number, kolom: number, kini: number, acak: () => number, dari?: number): Tirai {
  const [kiri, kanan] = [ke + lebar, kolom - ke]
  const sisi: Sisi = dari !== undefined ? (dari <= ke ? 'kiri' : 'kanan') : Math.abs(kiri - kanan) <= Math.max(20, kolom * 0.3) ? (acak() < 0.5 ? 'kiri' : 'kanan') : kiri < kanan ? 'kiri' : 'kanan'
  const awal = dari ?? luar(sisi, lebar, kolom)
  return { arah: 'masuk', sisi, dari: awal, ke, mulai: kini, jeda: 0, tik: lamanya(Math.abs(ke - awal)) }
}

// Keluar lewat tepi terdekat dari tempatnya terlihat sekarang.
export function keluar(dari: number, lebar: number, kolom: number, kini: number, kata?: string): Tirai {
  const sisi: Sisi = dari + lebar <= kolom - dari ? 'kiri' : 'kanan'
  const ke = luar(sisi, lebar, kolom)
  return { arah: 'keluar', sisi, dari, ke, mulai: kini, jeda: kata ? LAMA_PAMIT : JEDA_BALIK, tik: lamanya(Math.abs(ke - dari)), ...(kata ? { kata } : {}) }
}

// The other way in and out: straight at you out of the distance, and back into it. Only for the full-size body.
export const comeFromAfar = (x: number, kini: number): Tirai => ({ arah: 'masuk', sisi: 'kiri', dari: x, ke: x, mulai: kini, jeda: 0, tik: ARRIVAL, far: true })
export const leaveIntoDistance = (x: number, kini: number, kata?: string): Tirai => ({ arah: 'keluar', sisi: 'kiri', dari: x, ke: x, mulai: kini, jeda: kata ? LAMA_PAMIT : PERALIHAN, tik: DEPARTURE, far: true, ...(kata ? { kata } : {}) })
export type Way = 'far' | 'side'
// Asked for, or a coin toss. Without room for the whole body it is always the edge.
export const pickWay = (room: boolean, wish: Way | undefined, acak: () => number): Way => (!room ? 'side' : (wish ?? (acak() < 0.5 ? 'far' : 'side')))

// Lebar layarnya berubah di tengah jalan: tepi yang dituju ikut tepi yang sekarang.
export const paskan = (t: Tirai, lebar: number, kolom: number): Tirai =>
  t.far ? { ...t, dari: Math.min(t.dari, Math.max(0, kolom - lebar)), ke: Math.min(t.ke, Math.max(0, kolom - lebar)) } : ({ ...t, ke: t.arah === 'keluar' ? luar(t.sisi, lebar, kolom) : Math.min(t.ke, Math.max(0, kolom - lebar)) })

export function letak(t: Tirai, kini: number): { x: number; pamit: boolean; selesai: boolean } {
  const n = Math.max(0, (kini - t.mulai) / 100)
  const maju = Math.min(1, Math.max(0, n - t.jeda) / t.tik)
  return { x: Math.round(t.dari + (t.ke - t.dari) * maju), pamit: !!t.kata && n < t.jeda - PERALIHAN, selesai: n >= t.jeda + t.tik }
}
export const keKiri = (t: Tirai) => t.ke < t.dari
export const langkah = (t: Tirai): NamaLakon => (t.far ? (t.arah === 'masuk' ? 'fromAfar' : 'intoDistance') : Math.abs(t.ke - t.dari) / t.tik > 3 ? 'lari' : 'lariKecil')

// Bagian gambar yang ada di dalam layar. Tidak dilipat dan tidak dipepet; yang di luar tepi memang tidak kelihatan.
export function potong(gambar: readonly string[], x: number, kolom: number): { gambar: readonly string[]; kiri: number } {
  const lebar = gambar[0]!.length
  if (x >= 0 && x + lebar <= kolom) return { gambar, kiri: x }
  const [a, b] = [Math.min(lebar, Math.max(0, -x)), Math.max(0, Math.min(lebar, kolom - x))]
  return { gambar: gambar.map(r => (b > a ? r.slice(a, b) : '')), kiri: b > a ? Math.max(0, x) : 0 }
}
