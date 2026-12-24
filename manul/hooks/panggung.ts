// Panggung: menentukan lakon yang main, mengatur peralihannya, dan menyimpan bingkai yang sudah pernah dibuat.
// Bingkai dibuat sekali saat pertama dibutuhkan; tik berikutnya tinggal mengambil dari simpanan.
import type { Gaya, Mood } from '../types'
import { LOKOMOSI, lakonUntuk } from './aksi'
import { DUDUK, JALAN, REBAH } from './gambar'
import { LAKON, SEKALI } from './lakon'
import type { NamaLakon } from './lakon'
import { ayunan, cermin } from './rangka'
import type { Bingkai, Dasar, Lakon } from './rangka'

export const DASAR: Dasar = { duduk: DUDUK, jalan: JALAN, rebah: REBAH }

// ---------- memilih lakon ----------
export type Adegan = {
  gaya: Gaya
  mood: Mood
  kata: string // yang sedang tampil di balon
  kiri?: boolean
  kesal?: boolean
  selimut?: boolean
  bengong?: boolean
  menjawab?: boolean // dia berhenti di tempat selama jawabannya tampil
  kilat?: NamaLakon | undefined // animasi yang diminta orangnya
  pose?: NamaLakon | undefined // momen, babak cerita, atau gerakan dari kalimat yang balonnya sudah hilang
}
// Lelucon yang ceritanya sudah lengkap sendiri, tidak dipotong oleh kalimatnya.
const UTUH: readonly Gaya[] = ['injak', 'kepentok', 'flip', 'gelinding']
// Aksi yang bisa dilakukan sambil jalan.
const SAMBIL: Partial<Record<NamaLakon, NamaLakon>> = { ngos: 'jalanNgos', dumel: 'jalanDumel', manyun: 'jalanDumel', dengus: 'jalanDumel', buangMuka: 'jalanDumel', tendangBatu: 'jalanTendang', nguap: 'jalanNguap' }

export function pilihLakon(a: Adegan): NamaLakon {
  if (a.kilat) return a.kilat
  const aksi = lakonUntuk(a.kata, a.gaya)
  if (a.gaya === 'jalan') return !aksi ? (a.pose ?? 'jalan') : LOKOMOSI.includes(aksi) ? aksi : (SAMBIL[aksi] ?? 'jalan')
  if (aksi && !UTUH.includes(a.gaya)) return aksi
  if (a.pose && !UTUH.includes(a.gaya)) return a.pose
  if (a.kesal) return 'ngambek'
  if (a.gaya === 'tidur') return a.selimut ? 'selimut' : 'tidur'
  if (a.gaya === 'duduk') return a.mood === 'kerja' && !a.bengong ? 'ngetik' : 'diam'
  return a.gaya
}

// Bersandar hanya di tembok yang benar-benar ada: pinggir layar. Di tengah dia santai saja, tanpa tembok.
export const sesuaiTempat = (nama: NamaLakon, x: number, jauh: number): NamaLakon => (nama !== 'nyender' ? nama : x <= 0 ? nama : x >= jauh ? 'nyenderKanan' : 'nyantai')

// ---------- simpanan bingkai ----------
const BATAS_SIMPAN = 400
const simpanan = new Map<string, Bingkai>()
const BERJALAN = new Set<NamaLakon>([...LOKOMOSI, ...Object.values(SAMBIL)])

export function bingkai(nama: NamaLakon, i: number, e: number, ekor: number, kiri: boolean): Bingkai {
  const l: Lakon = LAKON[nama]
  const j = l.sama ? l.sama(i) : i
  const balik = kiri && BERJALAN.has(nama)
  const kunci = `${nama} ${j} ${e} ${ekor} ${balik}`
  const ada = simpanan.get(kunci)
  if (ada) return ada
  const baru = l.gambar(j, { ...DASAR, e, ekor, kiri: balik })
  const jadi = balik && e === 1 ? cermin(baru) : baru
  if (simpanan.size >= BATAS_SIMPAN) simpanan.clear()
  simpanan.set(kunci, jadi)
  return jadi
}

// ---------- peralihan ----------
// Tiap lakon dibentuk dalam dua tik dan dilepas dalam dua tik, jadi tidak pernah meloncat dari satu pose ke pose lain.
const TAHAP = [0.34, 0.67] as const
// `lewat` = tik yang sudah dimainkan sesi lain waktu lakon ini mulai di sini.
export type Peran = { nama: NamaLakon; kiri: boolean; mulai: number; lewat?: number; tamat?: NamaLakon; lama?: { nama: NamaLakon; kiri: boolean; i: number; e: number; sejak: number } }

const saat = (p: Peran, t: number) => {
  const l: Lakon = LAKON[p.nama]
  const u = t - p.mulai
  const e = p.nama === 'diam' ? 1 : (TAHAP[Math.max(0, u)] ?? 1)
  return { i: l.serempak ? Math.floor(t / l.tempo) % l.n : Math.floor((Math.max(0, p.nama === 'diam' ? u : u - TAHAP.length) + (p.lewat ?? 0)) / l.tempo) % l.n, e }
}

// `tamat` = lakon sekali jadi yang sudah selesai: selama masih diminta, dia duduk biasa dan tidak mengulangnya.
export function pentas(lama: Peran | null, diminta: NamaLakon, kiri: boolean, t: number, lewat = 0): { peran: Peran; gambar: Bingkai } {
  if (lama && t < lama.mulai - TAHAP.length) lama = null // detaknya mulai lagi dari awal
  const l: Lakon = LAKON[diminta]
  const tamat = lama?.tamat === diminta || (SEKALI.has(diminta) && lama?.nama === diminta && t - lama.mulai - TAHAP.length + (lama.lewat ?? 0) >= l.n * l.tempo)
  // Sekali jalan, gayanya dipegang sampai berhenti: ucapan di tengah jalan tidak menggantinya.
  const main = lama && BERJALAN.has(lama.nama) && BERJALAN.has(diminta) ? lama.nama : diminta
  const hasil = mainkan(lama, tamat ? 'diam' : main, kiri, t)
  const { tamat: _, ...awal } = hasil.peran
  const peran = lewat > 0 && awal.nama !== lama?.nama && awal.nama !== 'diam' ? { ...awal, lewat } : awal
  return { peran: tamat ? { ...peran, tamat: diminta } : peran, gambar: hasil.gambar }
}

function mainkan(lama: Peran | null, nama: NamaLakon, kiri: boolean, t: number): { peran: Peran; gambar: Bingkai } {
  let p = lama
  const arah = kiri && BERJALAN.has(nama)
  if (!p || t < (p.lama?.sejak ?? p.mulai)) p = { nama, kiri: arah, mulai: t - TAHAP.length }
  // Jalan itu mutlak: langsung melangkah, tanpa frame peralihan dari pose sebelumnya.
  else if (BERJALAN.has(nama) && (p.nama !== nama || p.kiri !== arah)) p = { nama, kiri: arah, mulai: t - TAHAP.length }
  else if (p.nama !== nama || p.kiri !== arah) {
    if (p.lama && t < p.mulai) p = { nama, kiri: arah, mulai: p.mulai, lama: p.lama }
    else {
      const { i, e } = saat(p, t - 1)
      const lepas = p.nama === 'diam' ? 0 : TAHAP.filter(n => n < e).length
      p = { nama, kiri: arah, mulai: t + lepas, ...(lepas ? { lama: { nama: p.nama, kiri: p.kiri, i, e, sejak: t } } : {}) }
    }
  }
  const ekor = ayunan(t)
  if (p.lama && t < p.mulai) return { peran: p, gambar: bingkai(p.lama.nama, p.lama.i, TAHAP[p.mulai - t - 1]!, ekor, p.lama.kiri) }
  const { i, e } = saat(p, t)
  return { peran: p, gambar: bingkai(p.nama, i, e, ekor, p.kiri) }
}
