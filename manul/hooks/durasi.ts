// Satu-satunya tabel lama kegiatan. Dipakai jadwal, babak cerita, momen, tanggapan kejadian, dan peragaan.
// Lamanya selalu putaran penuh animasinya, jadi tidak pernah terpotong di tengah gerakan.
import { LAKON, SEKALI } from './lakon'
import type { NamaLakon } from './lakon'
import type { Lakon } from './rangka'

// [paling singkat, paling lama] dalam detik. Tidur tidak ada di sini: diatur tenaganya di kucing.ts.
export const DURASI = {
  rebah: [30, 60],
  betah: [30, 90], // di kardus, di balik selimut, berjemur
  duduk: [15, 40],
  makan: [15, 30],
  minum: [8, 12],
  dandan: [10, 20],
  main: [15, 30],
  guling: [6, 10],
  momen: [5, 10], // yang tidak disebut di JENIS
  singkat: [3, 5], // satu dua putaran: menguap, ngulet, melambai
} as const satisfies Record<string, readonly [number, number]>
export type Jenis = keyof typeof DURASI

const JENIS: Partial<Record<NamaLakon, Jenis>> = {
  selonjor: 'rebah', gepeng: 'rebah', telentang: 'rebah', meringkuk: 'rebah', tidur: 'rebah',
  kardus: 'betah', selimut: 'betah', selimutan: 'betah', jemur: 'betah',
  diam: 'duduk', duduk: 'duduk', dudukManis: 'duduk', nyender: 'duduk', nyenderKanan: 'duduk', nyantai: 'duduk', roti: 'duduk', natap: 'duduk', ngetik: 'duduk', nunggu: 'duduk', jaga: 'duduk', jagaKibor: 'duduk',
  makan: 'makan', kunyah: 'makan', ngemil: 'makan',
  minum: 'minum', kopi: 'minum',
  jilat: 'dandan', usapMuka: 'dandan',
  bola: 'main', tendangBola: 'main', sundulBola: 'main', ekor: 'main', kejarEkor: 'main', kupu: 'main',
  guling: 'guling', breakdance: 'guling', muter: 'guling', gelinding: 'guling',
  phone: 'rebah', hiccup: 'singkat', eyeRoll: 'singkat', slowClap: 'singkat', umbrella: 'singkat',
  nguap: 'singkat', ngulet: 'singkat', loncat: 'singkat', lompat: 'singkat', cap: 'singkat', lambai: 'singkat', tos: 'singkat', kupingNaik: 'singkat', balikBadan: 'singkat',
}
export const jenisDurasi = (nama: NamaLakon): Jenis => JENIS[nama] ?? 'momen'

export const DETIK = 10 // tik
export const PERALIHAN = 6 // tik: melepas pose sebelumnya lalu membentuk yang baru (lihat TAHAP di panggung.ts)
export const satuPutaran = (nama: NamaLakon) => (LAKON[nama] as Lakon).n * (LAKON[nama] as Lakon).tempo

// Lama satu kegiatan dalam tik. Lelucon sekali jadi: satu putaran apa adanya. Tanpa `acak`: yang paling singkat.
export function lamaKegiatan(nama: NamaLakon, acak: () => number = () => 0): number {
  const putaran = satuPutaran(nama)
  if (SEKALI.has(nama)) return PERALIHAN + putaran
  const [a, b] = DURASI[jenisDurasi(nama)]
  const sedikit = Math.ceil((a * DETIK) / putaran)
  const banyak = Math.max(sedikit, Math.floor((b * DETIK) / putaran))
  return PERALIHAN + putaran * Math.min(banyak, sedikit + Math.floor(acak() * (banyak - sedikit + 1)))
}
// Gerakan yang dibawa kalimat di tengah kegiatan lain: selama balonnya, dan paling tidak satu putaran.
// Rebahan dan sebangsanya tetap selama di tabel.
export function lamaSelingan(nama: NamaLakon, balon: number): number {
  const jenis = jenisDurasi(nama)
  if (SEKALI.has(nama) || jenis === 'rebah' || jenis === 'betah') return lamaKegiatan(nama)
  return PERALIHAN + satuPutaran(nama) * Math.ceil(balon / satuPutaran(nama))
}

// Duduk biasa, menurut mood: yang mager lebih lama, yang caper lebih sebentar, tetap di dalam tabel.
export function lamaDuduk(acak: number, diam: number, paling: number = DURASI.duduk[1]): number {
  const [a, b] = DURASI.duduk
  return Math.round(Math.max(a, Math.min(b, (a + acak * (paling - a)) * diam)) * DETIK)
}
