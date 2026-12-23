// Kebiasaan yang punya: jam ngoding, begadang, sesi panjang, dan jeda.
// Yang disimpan cuma angka ringkasan di $.store, tidak pernah isi prompt atau nama file.
import type { Kebiasaan } from '../types'

const MENIT = 60_000
const JAM = 60 * MENIT
export const GANTI_HARI = 4 // jam 00-03 masih dihitung malam hari sebelumnya
export const MENIT_PERGI = 20 // diam selama ini = orangnya pergi, sesi berakhir
export const MENIT_MARATON = 90
const LUPA = 0.9 // tiap hari aktif, catatan lama menyusut segini: yang dihitung kira-kira 10 hari aktif terakhir
const PUNCAK = 1 / (1 - LUPA)
const CUKUP = 2.5 // kira-kira tiga hari aktif; sebelum itu belum menebak apa-apa

export const BELUM_KENAL: Kebiasaan = { v: 1, jam: Array.from({ length: 24 }, () => 0), hari: 0, begadang: 0, panjang: 0, terakhir: 0, mulai: 0, jamKe: 0, begadangKe: 0, panjangKe: 0 }

// Nomor hari menurut jam lokal, ganti hari jam 4 pagi.
export function hariKe(ms: number): number {
  const d = new Date(ms - GANTI_HARI * JAM)
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000
}
const jamKe = (ms: number) => hariKe(ms) * 24 + new Date(ms).getHours()

// Isi store bisa kosong, dari versi lama, atau rusak: ambil yang masuk akal, sisanya nol.
export function rapikan(nilai: unknown, kini: number): Kebiasaan {
  if (typeof nilai !== 'object' || nilai === null || Array.isArray(nilai)) return BELUM_KENAL
  const o = nilai as Record<string, unknown>
  const angka = (x: unknown, maks: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.max(0, Math.min(maks, x)) : 0)
  const hari = angka(o.hari, PUNCAK)
  const jam = Array.isArray(o.jam) ? o.jam : []
  // Waktu di masa depan (jam laptop pernah ngaco) dianggap tidak ada.
  const waktu = (x: unknown) => { const n = angka(x, Number.MAX_SAFE_INTEGER); return n > kini + MENIT ? 0 : n }
  const terakhir = waktu(o.terakhir)
  return {
    v: 1,
    jam: BELUM_KENAL.jam.map((_, i) => angka(jam[i], hari)),
    hari,
    begadang: angka(o.begadang, hari),
    panjang: angka(o.panjang, hari),
    terakhir,
    mulai: Math.min(waktu(o.mulai) || terakhir, terakhir),
    jamKe: angka(o.jamKe, Number.MAX_SAFE_INTEGER),
    begadangKe: angka(o.begadangKe, Number.MAX_SAFE_INTEGER),
    panjangKe: angka(o.panjangKe, Number.MAX_SAFE_INTEGER),
  }
}

// Dipanggil tiap kali orangnya mengirim prompt. Satu jam dihitung sekali per hari, jadi ramai atau sepinya prompt tidak berpengaruh.
export function pelajari(h: Kebiasaan, kini: number): Kebiasaan {
  const hari = hariKe(kini)
  const jamIni = jamKe(kini)
  if (h.jamKe === jamIni && kini - h.terakhir < MENIT) return h

  const susut = h.terakhir === 0 || hariKe(h.terakhir) !== hari ? LUPA : 1
  const b = { ...h, jam: h.jam.map(n => n * susut), hari: susut === 1 ? h.hari : h.hari * LUPA + 1, begadang: h.begadang * susut, panjang: h.panjang * susut }

  b.mulai = h.terakhir === 0 || kini - h.terakhir > MENIT_PERGI * MENIT ? kini : h.mulai
  b.terakhir = Math.max(h.terakhir, kini)
  const jam = new Date(kini).getHours()
  if (h.jamKe !== jamIni) {
    b.jam[jam] = Math.min(b.hari, b.jam[jam]! + 1)
    b.jamKe = jamIni
  }
  if (jam < GANTI_HARI && h.begadangKe !== hari) {
    b.begadang = Math.min(b.hari, b.begadang + 1)
    b.begadangKe = hari
  }
  if (kini - b.mulai >= MENIT_MARATON * MENIT && h.panjangKe !== hari) {
    b.panjang = Math.min(b.hari, b.panjang + 1)
    b.panjangKe = hari
  }
  return b
}

// Rentang jam kerja biasanya, melingkar lewat tengah malam: { mulai: 20, akhir: 2 } juga bisa. Null = belum kenal atau tidak berpola.
export function jamBiasa(h: Kebiasaan): { mulai: number; akhir: number } | null {
  if (h.hari < CUKUP) return null
  const sering = h.jam.flatMap((n, i) => (n / h.hari >= 0.4 ? [i] : []))
  if (sering.length < 2) return null
  // Jeda kosong terpanjang itu waktu istirahatnya; harinya mulai sesudah jeda itu.
  let jeda = -1
  let mulai = 0
  let akhir = 0
  sering.forEach((j, i) => {
    const berikut = sering[(i + 1) % sering.length]!
    const kosong = ((berikut - j + 24) % 24) - 1
    if (kosong > jeda) [jeda, mulai, akhir] = [kosong, berikut, j]
  })
  return jeda >= 4 ? { mulai, akhir } : null
}

export type Waktu = 'aktif' | 'santai' | 'lelap'

// Manul paling aktif saat fajar dan senja. Kalau sudah kenal orangnya, "fajar"-nya ikut jam dia mulai dan "senja"-nya ikut jam dia selesai.
export function waktu(jam: number, h: Kebiasaan = BELUM_KENAL): Waktu {
  const biasa = jamBiasa(h)
  if (!biasa) {
    if ((jam >= 5 && jam < 9) || (jam >= 17 && jam < 21)) return 'aktif'
    return jam >= 9 && jam < 17 ? 'santai' : 'lelap'
  }
  const posisi = (jam - biasa.mulai + 24) % 24
  const panjang = (biasa.akhir - biasa.mulai + 24) % 24
  if (posisi === 23) return 'aktif' // sejam sebelumnya sudah nungguin
  if (posisi > panjang) return 'lelap'
  return posisi < 3 || posisi > panjang - 3 ? 'aktif' : 'santai'
}

export type Situasi = 'sepi' | 'maraton' | 'begadang' | 'tumben' | 'awal' | 'penghujung' | 'jamnya'

// Hal yang pantas dikomentari sekarang. `dibuka` = kapan sesi ini dibuka, supaya tidak dikira sepi padahal baru datang.
export function situasi(h: Kebiasaan, kini: number, dibuka = 0): Situasi[] {
  if (h.terakhir === 0) return []
  if (kini - Math.max(h.terakhir, dibuka) > MENIT_PERGI * MENIT) return ['sepi']
  if (kini - h.terakhir > MENIT_PERGI * MENIT) return []

  const jam = new Date(kini).getHours()
  const hasil: Situasi[] = []
  if (kini - h.mulai >= MENIT_MARATON * MENIT) hasil.push('maraton')

  // Bandingkan dengan hari-hari sebelumnya; hari ini sendiri tidak ikut dihitung.
  const hariIni = hariKe(kini)
  const lalu = h.hari - (hariKe(h.terakhir) === hariIni ? 1 : 0)
  if (lalu < CUKUP) return hasil
  const sering = (h.jam[jam]! - (h.jamKe === jamKe(kini) ? 1 : 0)) / lalu
  const begadang = (h.begadang - (h.begadangKe === hariIni ? 1 : 0)) / lalu
  if (jam < GANTI_HARI && begadang >= 0.4) hasil.push('begadang')

  const biasa = jamBiasa(h)
  if (sering < 0.1) hasil.push('tumben')
  else if (biasa?.mulai === jam) hasil.push('awal')
  else if (biasa?.akhir === jam) hasil.push('penghujung')
  else if (sering >= 0.6) hasil.push('jamnya')
  return hasil
}

export type Kedatangan = { jenis: 'lama' | 'kurangTidur' | 'telat' | 'kepagian' | 'hariBaru' | 'habisIstirahat' | 'balik'; hari: number }

// Orangnya baru muncul lagi. `h` = catatan SEBELUM kedatangan ini. Null = dia tidak ke mana-mana.
export function kedatangan(h: Kebiasaan, kini: number): Kedatangan | null {
  if (h.terakhir === 0) return null
  const lewat = kini - h.terakhir
  const hari = hariKe(kini) - hariKe(h.terakhir)
  if (hari >= 2) return { jenis: 'lama', hari }
  if (hari === 1 && lewat >= 4 * JAM) {
    const jam = new Date(kini).getHours()
    if (h.begadangKe === hariKe(h.terakhir) && jam >= GANTI_HARI && jam < 15) return { jenis: 'kurangTidur', hari }
    const biasa = jamBiasa(h)
    const beda = biasa ? ((jam - biasa.mulai + 36) % 24) - 12 : 0
    return { jenis: beda >= 2 && beda <= 5 ? 'telat' : beda <= -2 && beda >= -5 ? 'kepagian' : 'hariBaru', hari }
  }
  if (lewat <= MENIT_PERGI * MENIT) return null
  if (h.terakhir - h.mulai >= 60 * MENIT && lewat < 3 * JAM) return { jenis: 'habisIstirahat', hari }
  return lewat >= 45 * MENIT ? { jenis: 'balik', hari } : null
}
