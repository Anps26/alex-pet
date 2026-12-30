// Satu Alex untuk semua sesi yang menampilkannya. Satu sesi memimpin (memilih kegiatannya) dan menaruh potret kecil di store;
// yang lain membaca potret itu sekali sedetik dan memainkannya sendiri, tanpa memilih apa-apa. Sesi yang menyembunyikannya tidak ikut.
// Isi potret: keadaannya dan balon yang memang sedang tampil. Tidak ada isi prompt, perintah, atau obrolan.
import type { Kondisi, Mood } from '../types'
import type { Hati } from './hati'
import { LAJU_GELINDING, LAMA_JEDOT, maju, menganggur, tumbuh, ujungJalan } from './kucing'
import type { Suasana } from './kucing'

export const DENYUT = 5_000 // pemimpin memberi kabar paling lama tiap segini
export const BASI = 12_000 // tanpa kabar selama ini: pemimpinnya dianggap hilang, yang lain menggantikan

export type Tampilan = {
  kucing: Kondisi
  jawaban: { kata: string; sampai: number } | null
  sesaat: { gerak: string; sampai: number } | null
  omel: { mulai: number; sampai: number } | null // sedang mengomel soal istirahat
  mood: Mood
  hati: Hati | null // dari `/manul mood`, kosong = mood hari ini
}
// Kapan tiap kejadian terakhir main dan di sesi siapa, supaya tidak diulang sesi lain.
export type Riwayat = Record<string, readonly [number, string]>
export type Potret = Omit<Tampilan, 'kucing'> & {
  v: 1
  pemimpin: string
  denyut: number // 0 = pemimpinnya pamit
  waktu: number // saat potretnya diambil
  sejak: number // saat kegiatan atau balonnya terakhir berganti
  kucing: Omit<Kondisi, 'x' | 'target' | 'tengah'>
  posisi: number // 0 sampai 1, karena lebar tiap terminal berbeda
  jalan: { ke: number; tik: number } | null
  acara: Riwayat
}

const bagi = (x: number, jauh: number) => (jauh > 0 ? Math.max(0, Math.min(1, x / jauh)) : 0)

export function potret(l: Tampilan, pemimpin: string, kini: number, sejak: number, jauh: number, acara: Riwayat): Potret {
  const { x, target: _, tengah: __, ...kucing } = l.kucing
  let jalan: Potret['jalan'] = null
  if (l.kucing.aksi === 'jalan') {
    const ke = ujungJalan(l.kucing, jauh)
    jalan = { ke: bagi(ke, jauh), tik: Math.abs(ke - x) }
  } else if (l.kucing.aksi === 'gelinding' && !l.kucing.jedot) {
    const ke = l.kucing.arah === 1 ? jauh : 0
    jalan = { ke: bagi(ke, jauh), tik: Math.ceil(Math.abs(ke - x) / LAJU_GELINDING) }
  }
  return { ...l, v: 1, pemimpin, denyut: kini, waktu: kini, sejak, kucing, posisi: bagi(x, jauh), jalan, acara }
}

// Isi store dari versi lain atau yang rusak dianggap tidak ada.
export function bacaPotret(isi: unknown): Potret | null {
  const p = isi as Partial<Potret> | null | undefined
  if (!p || typeof p !== 'object' || p.v !== 1 || typeof p.pemimpin !== 'string' || !p.kucing || typeof p.kucing.aksi !== 'string') return null
  if (![p.denyut, p.waktu, p.sejak, p.posisi, p.kucing.sisa, p.kucing.energi, p.kucing.lapar, p.kucing.iseng].every(n => typeof n === 'number' && Number.isFinite(n))) return null
  return { ...(p as Potret), acara: p.acara ?? {}, jalan: p.jalan ?? null }
}

const masih = <T extends { sampai: number }>(a: T | null | undefined, kini: number) => (a && kini < a.sampai ? a : null)
// Selagi menjawab, memperagakan, atau mengomel, jadwalnya berhenti.
const jadwalMulai = (p: Potret) => Math.max(p.waktu, p.jawaban?.sampai ?? 0, p.sesaat?.sampai ?? 0, p.omel?.sampai ?? 0)

// Tampilannya saat `kini`, dihitung dari potret saja. Semua sesi yang membaca potret sama melihat hal yang sama.
export function tampak(p: Potret, kini: number, jauh: number): Tampilan {
  const n = Math.max(0, Math.floor((kini - jadwalMulai(p)) / 100))
  const q = p.kucing
  const kesal = q.kesal ? Math.min(n, q.kesal) : 0
  const m = n - kesal
  let k: Kondisi = { ...tumbuh({ ...q, x: 0 }, m), x: Math.round(p.posisi * jauh), sisa: Math.max(1, q.sisa - m) }
  if (q.kesal) k.kesal = q.kesal - kesal
  if (q.tampil) k.tampil = Math.max(0, q.tampil - n)
  if (q.sisaPose) {
    if (q.sisaPose > n) k.sisaPose = q.sisaPose - n
    else k = { ...k, pose: undefined, sisaPose: undefined }
  }
  if (p.jalan) {
    const { ke, tik } = p.jalan
    const moved = Math.max(0, m - (q.ancang ?? 0)) // he turns on the spot first
    const x = Math.round((p.posisi + (ke - p.posisi) * (tik > 0 ? Math.min(1, moved / tik) : 1)) * jauh)
    k = { ...k, x, ancang: Math.max(0, (q.ancang ?? 0) - m), ...(q.aksi === 'jalan' ? { target: Math.round(ke * jauh) } : {}) }
    // Sudah sampai, tinggal menunggu kabar berikutnya.
    if (n > 0 && moved >= tik && !k.ancang) k = q.aksi === 'jalan' ? { ...k, aksi: 'duduk', target: undefined, tujuan: undefined, kata: '', tampil: 0, pose: undefined, sisaPose: undefined } : { ...k, jedot: Math.max(1, LAMA_JEDOT - (moved - tik)) }
  } else if (q.jedot) k.jedot = Math.max(1, q.jedot - m)
  return { jawaban: masih(p.jawaban, kini), sesaat: masih(p.sesaat, kini), omel: masih(p.omel, kini), mood: p.mood, hati: p.hati, kucing: k }
}

// Tidak ada sesi yang menampilkannya selama ini: hidupnya disusulkan, jadi yang tadi tidur mungkin sudah bangun.
export const SUSULAN = 36_000 // tik; lebih lama dari sejam hasilnya sama saja
export function lanjutkan(p: Potret, kini: number, jauh: number, s: Suasana, acak: () => number): Tampilan {
  const n = Math.min(SUSULAN, Math.floor((kini - jadwalMulai(p)) / 100))
  let k = tampak(p, p.waktu, jauh).kucing
  for (let i = 0; i < n; i++) k = maju(k, s, acak, jauh)
  return { ...tampak(p, kini, jauh), kucing: k }
}

export const luang = (l: Tampilan) => !l.jawaban && !l.sesaat && !l.omel && menganggur(l.kucing)

// Yang kalau berubah harus langsung dikabarkan. Hitungan mundur tidak termasuk: tiap sesi menghitungnya sendiri.
const tanda = ({ kucing: k, jawaban, sesaat, omel, mood, hati }: Tampilan) =>
  JSON.stringify([k.aksi, k.kata, k.pose, k.cerita, !!k.kesal, k.tujuan, k.spesial, k.target, k.arah, k.selimut, k.bengong, !!k.jedot, k.riwayat?.at(-1), jawaban, sesaat, omel, mood, hati])

export type Gudang = {
  baca: () => Promise<{ value: unknown; version: number }>
  tulis: (isi: Potret, ifVersion: number) => Promise<{ isSet: boolean; version: number }>
}
export type Kemudi = ReturnType<typeof buatKemudi>

export function buatKemudi(id: string, gudang: Gudang, susul: (p: Potret, kini: number, jauh: number) => Tampilan) {
  let akhir: Potret | null = null // potret terakhir yang dibaca atau ditulis
  let versi = 0
  let memimpin = false
  let tandaLalu = ''
  let acara: Riwayat = {}

  const segar = (p: Potret, kini: number) => Math.abs(kini - p.denyut) < BASI // abs: jam komputer yang pernah dimundurkan tidak membuatnya segar terus
  async function simak(): Promise<Potret | null> {
    const { value, version } = await gudang.baca()
    akhir = bacaPotret(value)
    versi = version
    for (const [nama, a] of Object.entries(akhir?.acara ?? {})) if (!(acara[nama] && acara[nama]![0] >= a[0])) acara = { ...acara, [nama]: a }
    return akhir
  }
  async function tulis(l: Tampilan, kini: number, jauh: number, denyut = kini): Promise<boolean> {
    const baru = tanda(l)
    const p = { ...potret(l, id, kini, baru === tandaLalu && akhir ? akhir.sejak : kini, jauh, acara), denyut }
    const hasil = await gudang.tulis(p, versi)
    if (!hasil.isSet) return false
    akhir = p
    versi = hasil.version
    tandaLalu = baru
    memimpin = true
    return true
  }
  // Pemimpinnya hilang: digantikan, dilanjutkan dari potretnya. Yang menang hanya satu sesi.
  async function gantikan(p: Potret, kini: number, jauh: number): Promise<Tampilan | null> {
    const l = kini - p.waktu < 2 * BASI ? tampak(p, kini, jauh) : susul(p, kini, jauh)
    return (await tulis(l, kini, jauh)) ? l : null
  }
  async function periksa(kini: number, jauh: number): Promise<Tampilan | null> {
    try {
      const p = await simak()
      memimpin = !p || p.pemimpin === id
      if (memimpin) return null
      tandaLalu = ''
      return segar(p!, kini) ? null : await gantikan(p!, kini, jauh)
    } catch {
      // Store tidak bisa dipakai: ikut potret terakhir sampai basi, lalu jalan sendiri.
      if (!akhir || !segar(akhir, kini)) memimpin = true
      return null
    }
  }

  return {
    memimpin: () => memimpin,
    akhir: () => akhir,
    // Baca kabar terbaru. Hasilnya tampilan yang harus dipakai kalau sesi ini baru saja menggantikan.
    periksa,
    // Baru ditampilkan di sesi ini. `hidup` = sesi lain sedang menampilkannya juga.
    async buka(kini: number, jauh: number): Promise<{ tampilan: Tampilan | null; hidup: boolean }> {
      try {
        for (let coba = 0; coba < 3; coba++) {
          const p = await simak()
          memimpin = !p || p.pemimpin === id
          if (!p) return { tampilan: null, hidup: false }
          if (segar(p, kini)) return { tampilan: memimpin ? null : tampak(p, kini, jauh), hidup: true }
          const l = await gantikan(p, kini, jauh)
          if (l) return { tampilan: l, hidup: false }
        }
      } catch {}
      memimpin = true
      return { tampilan: null, hidup: false }
    },
    // Pemimpin: kabarkan perubahan segera, selain itu denyut saja. Kalau sudah ada yang mengambil alih, ikut dia.
    async kabarkan(l: Tampilan, kini: number, jauh: number): Promise<void> {
      if (akhir?.pemimpin === id && tanda(l) === tandaLalu && kini - akhir.denyut < DENYUT) return
      if (!(await tulis(l, kini, jauh).catch(() => true))) await periksa(kini, jauh)
    },
    // Disuruh orangnya di sesi ini: sesi ini yang memimpin sekarang juga.
    async rebut(l: Tampilan, kini: number, jauh: number): Promise<void> {
      memimpin = true
      try {
        for (let coba = 0; coba < 4; coba++) {
          if (await tulis(l, kini, jauh)) return
          await simak()
        }
      } catch {}
      memimpin = true
    },
    // Kejadian otomatis dari sesi yang ikut saja: hanya kalau keadaannya memang masih seperti yang terakhir dibaca.
    titip: (l: Tampilan, kini: number, jauh: number): Promise<boolean> => tulis(l, kini, jauh).catch(() => false),
    // Disembunyikan atau ditutup: yang lain boleh langsung menggantikan.
    async pamit(l: Tampilan, kini: number, jauh: number): Promise<void> {
      if (memimpin) await tulis(l, kini, jauh, 0).catch(() => null)
      memimpin = false
      tandaLalu = ''
    },
    // Belum dimainkan sesi lain dalam `jeda` ini? `semua`: sesi ini sendiri juga dihitung.
    belum(nama: string, jeda: number, kini: number, semua = false): boolean {
      const a = acara[nama]
      return !a || (!semua && a[1] === id) || Math.abs(kini - a[0]) >= jeda
    },
    catat(nama: string, kini: number): void {
      acara = { ...acara, [nama]: [kini, id] }
    },
    // Berapa tik kegiatannya sudah jalan di pemimpin, supaya gerakannya kira-kira sebaris.
    lewat(kini: number): number {
      const n = memimpin || !akhir ? 0 : Math.floor((kini - akhir.sejak) / 100)
      return n > 0 && n <= 20 ? n : 0
    },
  }
}
