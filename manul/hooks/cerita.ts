// Gerakan tanpa kata selagi dia duduk, dan rangkaian kecil yang ada ceritanya. Modul murni: waktu dan acaknya dari pemanggil.
import type { Hati } from './hati'
import type { Waktu } from './kebiasaan'
import type { NamaLakon } from './lakon'
import { ANTIC_LINE, CERITA_KATA } from './ucapan'
import type { Bagian, Khusus } from './ucapan'

// ---------- momen: satu pose tanpa kata ----------
type Pose = readonly NamaLakon[]
const MOMEN_UMUM: Pose = ['celingukan', 'garuk', 'napas', 'ngelamun', 'nengok', 'kedip', 'kedipPelan', 'kumis', 'dagu', 'kupingNaik', 'senyum', 'geserDuduk', 'denger', 'usapMuka']
export const MOMEN_WAKTU: Record<Bagian, Pose> = {
  subuh: ['merinding', 'kucekMata', 'meremMelek', 'liatJendela', 'roti', 'meditate'],
  pagi: ['pemanasan', 'jemur', 'liatBurung', 'kucekMata', 'liatJendela', 'brushTeeth', 'mirror', 'sneeze'],
  siang: ['kipas', 'lapJidat', 'gepeng', 'meremMelek', 'liatBurung', 'iceCream', 'melt'],
  sore: ['liatLangit', 'siul', 'pamerEkor', 'selonjor', 'liatBurung', 'guitar', 'readBook'],
  malam: ['liatBulan', 'mataNyala', 'mataBulet', 'roti', 'selonjor', 'chess', 'telescope', 'fireflies', 'brushTeeth'],
  tengahMalam: ['liatBulan', 'mataNyala', 'meremMelek', 'denger', 'liatJam', 'phone', 'formula'],
}
export const MOMEN_HATI: Record<Hati, Pose> = {
  biasa: [],
  males: ['gepeng', 'selonjor', 'nyender', 'napas', 'merem', 'dagu', 'melt'],
  caper: ['pose', 'lambai', 'ketokLayar', 'nempel', 'dudukManis', 'faint', 'mirror', 'crown'],
  ceria: ['siul', 'senyum', 'nyengir', 'pamerEkor', 'pose', 'guitar'],
  jutek: ['sinis', 'dengus', 'buangMuka', 'nyipit', 'lirik', 'slowClap', 'eyeRoll'],
}
export const MOMEN_KHUSUS: Record<Khusus, Pose> = {
  senin: ['gepeng', 'nyender', 'meremMelek', 'napas'],
  jumatSore: ['siul', 'pose', 'nyengir', 'pamerEkor'],
  gajian: ['hitung', 'ngelamun', 'nyengir'],
}
// Fajar dan senja mengintai, siang berjemur dan rebahan, malam meringkuk di sarang.
export const MOMEN_IRAMA: Record<Waktu, Pose> = {
  aktif: ['ngincer', 'ngendus', 'celingukan', 'kudaKuda', 'denger', 'pemanasan', 'pamerEkor'],
  santai: ['jemur', 'selonjor', 'gepeng', 'telentang', 'meremMelek', 'merem'],
  lelap: ['meringkuk', 'roti', 'selimutan', 'meremMelek', 'merem', 'mataNyala'],
}
// Menemani yang lagi kerja: dekat-dekat, larut malam sambil nahan ngantuk.
export const MOMEN_DITEMANI: Record<Waktu, Pose> = {
  aktif: MOMEN_IRAMA.aktif,
  santai: ['natap', 'dudukManis', 'nyender', 'roti', 'jemur', 'denger'],
  lelap: ['meremMelek', 'kucekMata', 'natap', 'roti', 'liatJam', 'nyender'],
}
const LAPAR: Pose = ['jilatBibir', 'ngendus']
const CAPEK: Pose = ['meremMelek', 'napas', 'kucekMata']

export type Keadaan = { waktu?: Waktu; ditemani?: boolean | undefined; bagian: Bagian; hati?: Hati | undefined; khusus?: readonly Khusus[] | undefined; away?: readonly string[] | undefined; energi: number; lapar: number }

// Satu momen yang belum lama ini dipakai. Lamanya dari tabel di durasi.ts.
export function pilihMomen(d: Keadaan, lalu: readonly string[], acak: () => number): NamaLakon | null {
  const grup: { bobot: number; isi: Pose }[] = [
    { bobot: 40, isi: MOMEN_WAKTU[d.bagian] },
    { bobot: 45, isi: d.waktu ? (d.ditemani ? MOMEN_DITEMANI : MOMEN_IRAMA)[d.waktu] : [] },
    { bobot: 30, isi: MOMEN_HATI[d.hati ?? 'biasa'] },
    { bobot: 30, isi: MOMEN_UMUM },
    { bobot: 20, isi: (d.khusus ?? []).flatMap(k => MOMEN_KHUSUS[k]) },
    { bobot: 15, isi: d.lapar > 45 ? LAPAR : [] },
    { bobot: 20, isi: d.energi < 40 ? CAPEK : [] },
  ]
  return timbang(grup.map(g => ({ bobot: g.bobot, isi: g.isi.filter(n => !lalu.includes(n) && !d.away?.includes(n)) })), acak)
}

function timbang<T>(semua: readonly { bobot: number; isi: readonly T[] }[], acak: () => number): T | null {
  const grup = semua.filter(g => g.isi.length)
  if (!grup.length) return null
  let r = acak() * grup.reduce((n, g) => n + g.bobot, 0)
  const isi = (grup.find(g => (r -= g.bobot) < 0) ?? grup.at(-1)!).isi
  return isi[Math.min(isi.length - 1, Math.floor(acak() * isi.length))]!
}

// ---------- cerita: beberapa pose berurutan ----------
export type Babak = { pose: NamaLakon; kata?: string }
export type Cerita = {
  babak: readonly Babak[]
  bobot?: number // kosong = tidak pernah dipilih sendiri, hanya dipicu kejadian
  waktu?: readonly Bagian[] // kosong = kapan saja
  energi?: number // tenaga paling sedikit, sekaligus tanda ceritanya ramai
  kenyang?: number // laparnya berkurang segini
  tidur?: true // berakhir ketiduran
}

export const CERITA = {
  // Main bola sampai ngos-ngosan, minum, lalu selonjoran.
  bola: { bobot: 3, energi: 45, babak: [{ pose: 'tendangBola' }, { pose: 'ngos', kata: CERITA_KATA.bola }, { pose: 'minum' }, { pose: 'selonjor' }] },
  // Ngincer kupu-kupu, meleset, lalu pura-pura tidak peduli.
  kupu: { bobot: 3, energi: 35, waktu: ['pagi', 'siang', 'sore'], babak: [{ pose: 'kupuLirik' }, { pose: 'kupuIncar' }, { pose: 'hap' }, { pose: 'celingukan' }, { pose: 'buangMuka', kata: CERITA_KATA.kupu }] },
  // Nyium makanan, tengok kanan kiri, buka kulkas, ngemil.
  ngemil: { bobot: 2, kenyang: 15, babak: [{ pose: 'ngendus' }, { pose: 'celingukan' }, { pose: 'kulkas' }, { pose: 'ngemil' }, { pose: 'jilatBibir' }] },
  // Kelakuan kucing: gelasnya didorong, kaget sendiri, lalu siul-siul.
  gelas: { bobot: 2, babak: [{ pose: 'lirik' }, { pose: 'geserGelas' }, { pose: 'kaget' }, { pose: 'siul', kata: CERITA_KATA.gelas }] },
  kopi: { bobot: 3, waktu: ['subuh', 'pagi'], babak: [{ pose: 'meremMelek' }, { pose: 'niupKopi' }, { pose: 'kopi' }, { pose: 'mataBulet' }, { pose: 'pemanasan', kata: CERITA_KATA.kopi }] },
  gaya: { bobot: 2, babak: [{ pose: 'usapMuka' }, { pose: 'kumis' }, { pose: 'pose', kata: CERITA_KATA.gaya }, { pose: 'kedip' }] },
  // Ekor sendiri dikejar, digigit, lalu ditiup-tiup.
  ekor: { bobot: 2, energi: 40, babak: [{ pose: 'ngincer' }, { pose: 'kejarEkor' }, { pose: 'gigitEkor' }, { pose: 'kaget' }, { pose: 'niupEkor' }] },
  silat: { bobot: 2, energi: 50, babak: [{ pose: 'pemanasan' }, { pose: 'kudaKuda' }, { pose: 'gedebuk', kata: CERITA_KATA.silat }, { pose: 'usapBenjol' }] },
  bulan: { bobot: 3, waktu: ['malam', 'tengahMalam'], babak: [{ pose: 'liatBulan' }, { pose: 'ngelamun' }, { pose: 'napas' }, { pose: 'senyum' }] },
  ngantuk: { bobot: 2, waktu: ['malam', 'tengahMalam', 'subuh'], babak: [{ pose: 'nguap' }, { pose: 'meremMelek' }, { pose: 'kucekMata' }, { pose: 'roti' }] },
  // Cooks dinner, eats it, and pays for it.
  dinner: { bobot: 2, kenyang: 15, waktu: ['malam'], babak: [{ pose: 'ngendus' }, { pose: 'cook' }, { pose: 'kunyah' }, { pose: 'hiccup', kata: ANTIC_LINE.hiccup }] },
  // Solves something nobody asked about, then denies it.
  genius: { bobot: 2, waktu: ['malam', 'tengahMalam'], babak: [{ pose: 'mikir' }, { pose: 'formula', kata: ANTIC_LINE.formula }, { pose: 'phone' }] },
  // A tragedy in three acts, for an audience of one.
  drama: { bobot: 2, babak: [{ pose: 'napas' }, { pose: 'faint', kata: ANTIC_LINE.faint }, { pose: 'lirik' }] },

  // Dipicu kejadian (lihat kerja.ts dan register.tsx).
  joget: { babak: [{ pose: 'joget' }] },
  kaget: { babak: [{ pose: 'kaget' }] },
  lulus: { babak: [{ pose: 'selebrasi' }, { pose: 'tepukTangan' }] },
  commit: { babak: [{ pose: 'cap' }] },
  push: { babak: [{ pose: 'lambai' }] },
  temani: { babak: [{ pose: 'dudukManis' }, { pose: 'kedipPelan' }] },
  // Menunggu giliran yang lama.
  tunggu: { babak: [{ pose: 'nunggu' }] },
  tungguJam: { babak: [{ pose: 'liatJam' }, { pose: 'napas' }] },
  tungguNgantuk: { tidur: true, babak: [{ pose: 'nguap' }, { pose: 'meremMelek' }] },
  kelar: { babak: [{ pose: 'kupingNaik' }, { pose: 'joget' }] },
  // Hari yang didaftarkan yang punya.
  pesta: { babak: [{ pose: 'selebrasi' }, { pose: 'crown' }, { pose: 'tepukTangan' }, { pose: 'joget' }] },
} as const satisfies Record<string, Cerita>
export type NamaCerita = keyof typeof CERITA
export const adaCerita = (n: string): n is NamaCerita => Object.hasOwn(CERITA, n)
// Yang dipilihnya sendiri.
export const RUTIN = (Object.keys(CERITA) as NamaCerita[]).filter(n => (CERITA[n] as Cerita).bobot)

export function pilihCerita(d: Keadaan, lalu: string | undefined, acak: () => number): NamaCerita | null {
  const boleh = RUTIN.filter(n => {
    const c: Cerita = CERITA[n]
    return n !== lalu && !c.babak.some(b => d.away?.includes(b.pose)) && (!c.waktu || c.waktu.includes(d.bagian)) && d.energi >= (c.energi ?? 0) && !(c.energi && (d.hati === 'males' || (d.waktu !== undefined && d.waktu !== 'aktif')))
  })
  return timbang(boleh.map(n => ({ bobot: (CERITA[n] as Cerita).bobot!, isi: [n] })), acak)
}
