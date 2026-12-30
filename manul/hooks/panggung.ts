// Panggung: menentukan lakon yang main, mengatur peralihannya, dan menyimpan bingkai yang sudah pernah dibuat.
// Bingkai dibuat sekali saat pertama dibutuhkan; tik berikutnya tinggal mengambil dari simpanan.
import type { Gaya, Mood } from '../types'
import { LOKOMOSI, lakonUntuk } from './aksi'
import { DUDUK, REBAH } from './gambar'
import { LAKON, SEKALI } from './lakon'
import type { NamaLakon } from './lakon'
import { bridge } from './bridge'
import { ayunan, cermin } from './rangka'
import type { Bingkai, Dasar, Lakon, Stance } from './rangka'

export const DASAR: Dasar = { duduk: DUDUK, rebah: REBAH }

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
// The window shows the hour it really is.
export const sesuaiTempat = (nama: NamaLakon, x: number, jauh: number, jam?: number): NamaLakon => (nama === 'liatJendela' && jam !== undefined && jam >= 6 && jam < 18 ? 'windowDay' : nama !== 'nyender' ? nama : x <= 0 ? nama : x >= jauh ? 'nyenderKanan' : 'nyantai')

// ---------- simpanan bingkai ----------
const BATAS_SIMPAN = 4000
const simpanan = new Map<string, Bingkai>()
const BERJALAN = new Set<NamaLakon>([...LOKOMOSI, ...Object.values(SAMBIL)])

export const stanceAt = (nama: NamaLakon, i: number): Stance => {
  const { stance } = LAKON[nama] as Lakon
  return typeof stance === 'function' ? stance(i) : (stance ?? 'front')
}

export function bingkai(nama: NamaLakon, i: number, e: number, ekor: number, kiri: boolean, at?: number): Bingkai {
  const l: Lakon = LAKON[nama]
  const j = l.sama ? l.sama(i % l.n) : i % l.n
  const balik = kiri && BERJALAN.has(nama)
  const kunci = `${nama} ${e < 1 && stanceAt(nama, i) !== 'front' ? `via ${i} ${at ?? ''}` : j} ${e} ${ekor} ${balik}`
  const ada = simpanan.get(kunci)
  if (ada) return ada
  const stance = stanceAt(nama, i)
  const suasana = { ...DASAR, e, ekor, kiri: balik }
  const baru = e < 1 && stance !== 'front' ? bridge(stance, e, { ...suasana, kiri: balik || !!l.mirrored?.(i) }, { at: at ?? l.at?.(i), ...(stance === 'close' || stance === 'belly' ? { goal: l.gambar(j, { ...suasana, e: 1 }) } : {}) }) : l.gambar(j, suasana)
  const jadi = balik && e === 1 ? cermin(baru) : baru
  if (simpanan.size >= BATAS_SIMPAN) simpanan.clear()
  simpanan.set(kunci, jadi)
  return jadi
}

// ---------- peralihan ----------
// Every animation takes shape over three ticks and lets go over three, always through the same sitting pose; other stances get there over bridge.ts.
// Two animations in the same stance (two gaits, two ways of lying down) follow each other directly.
export const TAHAP = [0.25, 0.5, 0.75] as const
// `lewat` = tik yang sudah dimainkan sesi lain waktu lakon ini mulai di sini.
export type Peran = { nama: NamaLakon; kiri: boolean; mulai: number; lewat?: number; tamat?: NamaLakon; at?: number | undefined; lama?: { nama: NamaLakon; kiri: boolean; i: number; e: number; sejak: number; at?: number | undefined } }
// A frame the schedule draws itself because it depends on where he is on the screen: the roll. `at` = centre column of the ball.
export type Live = { gambar: Bingkai; at: number }

const saat = (p: Peran, t: number) => {
  const l: Lakon = LAKON[p.nama]
  const u = t - p.mulai
  const e = p.nama === 'diam' ? 1 : (TAHAP[Math.max(0, u)] ?? 1)
  const played = Math.floor((Math.max(0, p.nama === 'diam' ? u : u - TAHAP.length) + (p.lewat ?? 0)) / l.tempo)
  return { i: l.oneWay ? Math.min(played, l.n - 1) : l.serempak ? Math.floor(t / l.tempo) % l.n : played % l.n, e }
}

// `tamat` = lakon sekali jadi yang sudah selesai: selama masih diminta, dia duduk biasa dan tidak mengulangnya.
export function pentas(lama: Peran | null, diminta: NamaLakon, kiri: boolean, t: number, lewat = 0, live?: Live): { peran: Peran; gambar: Bingkai } {
  if (lama && t < lama.mulai - TAHAP.length) lama = null // detaknya mulai lagi dari awal
  const l: Lakon = LAKON[diminta]
  const tamat = lama?.tamat === diminta || (SEKALI.has(diminta) && lama?.nama === diminta && t - lama.mulai - TAHAP.length + (lama.lewat ?? 0) >= l.n * l.tempo)
  // Sekali jalan, gayanya dipegang sampai berhenti: ucapan di tengah jalan tidak menggantinya.
  const main = lama && BERJALAN.has(lama.nama) && BERJALAN.has(diminta) ? lama.nama : diminta
  const hasil = mainkan(lama, tamat ? 'diam' : main, kiri, t)
  const { tamat: _, ...awal } = hasil.peran
  const peran = lewat > 0 && awal.nama !== lama?.nama && awal.nama !== 'diam' ? { ...awal, lewat } : awal
  if (live && peran.nama === diminta && !(peran.lama && t < peran.mulai)) {
    const { i, e } = saat(peran, t)
    return { peran: { ...peran, at: live.at }, gambar: e === 1 ? live.gambar : bingkai(peran.nama, i, e, 0, peran.kiri, live.at) }
  }
  return { peran: tamat ? { ...peran, tamat: diminta } : peran, gambar: hasil.gambar }
}

function mainkan(lama: Peran | null, nama: NamaLakon, kiri: boolean, t: number): { peran: Peran; gambar: Bingkai } {
  let p = lama
  const arah = kiri && BERJALAN.has(nama)
  if (!p || t < (p.lama?.sejak ?? p.mulai)) p = { nama, kiri: arah, mulai: t - TAHAP.length }
  else if ((p.nama !== nama || p.kiri !== arah) && !(p.lama && t < p.mulai) && p.kiri === arah && stanceAt(p.nama, saat(p, t - 1).i) !== 'front' && stanceAt(p.nama, saat(p, t - 1).i) === stanceAt(nama, 0)) p = { nama, kiri: arah, mulai: Math.max(p.mulai, t - TAHAP.length) }
  else if (p.nama !== nama || p.kiri !== arah) {
    if (p.lama && t < p.mulai) p = { nama, kiri: arah, mulai: p.mulai, lama: p.lama }
    else {
      const { i, e } = saat(p, t - 1)
      const lepas = p.nama === 'diam' ? 0 : TAHAP.filter(n => n < e).length
      p = { nama, kiri: arah, mulai: t + lepas, ...(lepas ? { lama: { nama: p.nama, kiri: p.kiri, i, e, sejak: t, at: p.at } } : {}) }
    }
  }
  const ekor = ayunan(t)
  if (p.lama && t < p.mulai) return { peran: p, gambar: bingkai(p.lama.nama, p.lama.i, TAHAP[p.mulai - t - 1]!, ekor, p.lama.kiri, p.lama.at) }
  const { i, e } = saat(p, t)
  return { peran: p, gambar: bingkai(p.nama, i, e, ekor, p.kiri) }
}
