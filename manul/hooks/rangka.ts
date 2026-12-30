// Rangka gambar manul: kepala, muka, badan, tangan, dan ekor sebagai bagian terpisah yang dirakit jadi satu bingkai.
// Semua potongannya diambil dari pose duduk yang asli, jadi proporsi dan warnanya selalu sama. Fungsi di sini murni.

export type Bingkai = string[]
export type Titik = readonly [number, number]
type Kanvas = string[][]

export type Mata = keyof typeof MATA
export type Mulut = keyof typeof MULUT

// 5x5, menempati baris 7-11. '.' = bulu di bawahnya.
const MATA = {
  biasa: ['.ooo.', 'oyyyo', 'ywkyy', 'ykkky', '.yyy.'],
  kiri: ['.ooo.', 'oyyyo', 'wkyyy', 'kkkyy', '.yyy.'],
  kanan: ['.ooo.', 'oyyyo', 'yywky', 'yykkk', '.yyy.'],
  atas: ['.ooo.', 'oywko', 'ykkky', 'yyyyy', '.yyy.'],
  bawah: ['.ooo.', 'oyyyo', 'yyyyy', 'ywkyy', '.kkk.'],
  setengah: ['.....', '.ddd.', 'ooooo', 'ykkky', '.yyy.'],
  layu: ['.....', '.....', 'ddddd', 'ooooo', '.yky.'], // almost shut
  malas: ['.....', '.ddd.', 'ooooo', 'yykky', '.yyy.'], // half-lidded, looking right
  malasKiri: ['.....', '.ddd.', 'ooooo', 'ykkyy', '.yyy.'],
  putih: ['.ooo.', 'okkko', 'ywwwy', 'yyyyy', '.yyy.'], // pupils rolled up
  tutup: ['.....', '.....', 'o...o', '.ooo.', '.....'],
  senang: ['.....', '..o..', '.o.o.', 'o...o', '.....'],
  rapat: ['.....', '.oo..', '...oo', '.oo..', '.....'],
  sipit: ['.....', 'ooooo', 'ywkyy', 'ooooo', '.....'],
  bulat: ['.ooo.', 'okkko', 'kwwkk', 'kwkkk', '.kkk.'],
  melotot: ['ooooo', 'yyyyy', 'yywky', 'yykky', 'yyyyy'],
  berkaca: ['.ooo.', 'okkko', 'kwwkk', 'kkkwk', '.kkk.'],
  pusing: ['.....', 'o...o', '.o.o.', '..o..', '.o.o.'],
  nyala: ['.yyy.', 'yyyyy', 'yykyy', 'yykyy', '.yyy.'],
}
const HIDUNG = ['...wwww...', '.wwwppwww.']
// 10 piksel lebar, baris 12-14 (baris keempat = dagu).
const MULUT = {
  biasa: ['wwwwoowwww', 'wwoowwooww', 'wwwwwwwwww'],
  bicara: ['wwwwoowwww', 'wwwokkowww', 'wwwwoowwww'],
  mangap: ['wwwkkkkwww', 'wwkkppkkww', 'wwwkkkkwww'],
  lebar: ['wwkkkkkkww', 'wkkkkkkkkw', 'wkkppppkkw', '.wkppppkw.'],
  senyum: ['wowwoowwow', 'wwoowwooww', 'wwwwwwwwww'],
  nyengir: ['oooooooooo', 'owwowwowwo', 'woooooooow'],
  manyun: ['wwwwoowwww', 'wwwoooowww', 'wwowwwwoww'],
  lidah: ['wwwwoowwww', 'wwoppppoww', 'wwwppppwww', '.lwwppwwl.'],
  gigi: ['wkkkkkkkkw', 'wkwkkkkwkw', 'wwkppppkww'],
  datar: ['wwwwoowwww', 'wwooooooww', 'wwwwwwwwww'],
  miring: ['wwwwoowwww', 'wwwwwwwoww', 'wwoooooowww'.slice(0, 10)], // smirk, one corner up
  kunyahKiri: ['wwwwoowwww', 'woooowwwww', 'wwwwwwwwww'],
  kunyahKanan: ['wwwwoowwww', 'wwwwwoooow', 'wwwwwwwwww'],
  jilatKiri: ['wppwoowwww', 'wppowwooww', 'wwwwwwwwww'],
  jilatKanan: ['wwwwoowppw', 'wwoowwoppw', 'wwwwwwwwww'],
}
const ALIS = { galak: [[5, 5, 'oooo'], [7, 6, 'oooo'], [7, 7, 'ooooo']], sedih: [[8, 5, 'oo'], [6, 6, 'ooo']] } as const
// Kalau matanya menyipit atau terpejam, alisnya cukup satu garis tipis supaya tidak jadi gumpalan hitam.
const ALIS_TIPIS = { galak: [[6, 6, 'oo'], [8, 7, 'oo']], sedih: ALIS.sedih } as const

const KAKI_DEPAN: Record<'kiri' | 'kanan', Titik> = { kiri: [7, 17], kanan: [22, 17] }
const BAHU: Record<'kiri' | 'kanan', Titik> = { kiri: [8, 16], kanan: [21, 16] }
const TELAPAK = ['.ooo.', 'owwwo', 'owlwo', '.ooo.']

export type Pose = {
  hx?: number // kepala menyamping, positif = kanan
  hy?: number // kepala turun (positif) atau naik
  fx?: number // muka menoleh di dalam kepala
  fy?: number
  miring?: number // kepala dimiringkan, -2 sampai 2
  bx?: number // badan bergeser, ekornya tetap menempel
  condong?: number // badan dan kepala bersandar; makin ke atas makin jauh
  naik?: number // seluruh badan; negatif = ke atas
  mata?: Mata
  mataKanan?: Mata
  alis?: 'galak' | 'sedih'
  mulut?: Mulut
  kuping?: number // -1 tegak, 2 rebah
  kupingKanan?: number
  kiri?: Titik // ujung tangan; kosong = menapak
  kanan?: Titik
  kaki?: keyof typeof KAKI
  pipi?: boolean
  belakang?: boolean // dilihat dari belakang
  ekor?: number | 'tanpa' // ayunan ujung ekor, -2 sampai 2
  tekuk?: number // legs tucked under the belly while airborne: feet rise this many extra pixels
}

// Gambar asli yang dirakit.
export type Dasar = { duduk: Bingkai; rebah: readonly Bingkai[] }
// Keadaan saat menggambar: e = seberapa jauh posenya sudah terbentuk (0-1), ekor = ayunan ekor yang sedang berjalan.
export type Suasana = Dasar & { e: number; ekor: number; kiri?: boolean } // kiri = sedang jalan ke kiri

// front = sitting and facing you, rear = sitting with his back to you, belly = on his back, under = below the edge, close = face pressed to the screen, far = somewhere between here and the horizon.
export type Stance = 'front' | 'side' | 'lying' | 'belly' | 'rear' | 'ball' | 'under' | 'close' | 'far'

// Satu animasi: n bingkai, masing-masing tampil `tempo` tik. Yang tidak berulang mulus tidak ada: bingkai terakhir menyambung ke yang pertama.
export type Lakon = {
  n: number
  tempo: number
  gambar: (i: number, s: Suasana) => Bingkai
  stance?: Stance | ((i: number) => Stance) // how he holds himself in each frame; front (sitting, facing you) when left out
  at?: (i: number) => number // ball: its centre column; far: his size, 1 = here
  oneWay?: boolean // a journey, not a loop: it holds its last frame
  mirrored?: (i: number) => boolean // frames turned to the left
  serempak?: boolean // mengikuti detak bersama, bukan dihitung sejak lakonnya mulai
  sama?: (i: number) => number // bingkai yang gambarnya sama cukup dibuat sekali
}

export const cermin = (pola: readonly string[]) => pola.map(r => [...r].reverse().join(''))
const kosong = (): Kanvas => Array.from({ length: 20 }, () => Array<string>(40).fill('.'))
const taruh = (k: Kanvas, x: number, y: number, c: string) => {
  if (c !== '.' && y >= 0 && y < 20 && x >= 0 && x < 40) k[y]![x] = c
}
function cap(k: Kanvas, x: number, y: number, pola: readonly string[]) {
  pola.forEach((r, j) => [...r].forEach((c, i) => taruh(k, x + i, y + j, c)))
}
const jadi = (k: Kanvas): Bingkai => k.map(r => r.join(''))
const buka = (b: Bingkai): Kanvas => b.map(r => [...r])

export type Benda = readonly [x: number, y: number, pola: readonly string[]]
// Tempelan di atas bingkai jadi.
export function tambah(b: Bingkai, ...isi: readonly Benda[]): Bingkai {
  const k = buka(b)
  for (const [x, y, pola] of isi) cap(k, Math.round(x), Math.round(y), pola)
  return jadi(k)
}

// Kepala tanpa muka, 29 kolom, baris 2-14.
function kepalaPolos(duduk: Bingkai, belakang: boolean): string[] {
  return duduk.slice(2, 15).map((r, i) => {
    const y = i + 2
    const isi = r.slice(0, y === 14 ? 28 : 29)
    if (y < 7) return isi
    return isi.slice(0, 6) + (belakang && y % 3 === 0 ? 'ggdddggggddddgggdd' : 'g'.repeat(18)) + isi.slice(24)
  })
}

function kepala(o: Pose, duduk: Bingkai): Kanvas {
  const k = kosong()
  cap(k, 0, 2, kepalaPolos(duduk, !!o.belakang))
  const fx = o.fx ?? 0
  const fy = o.fy ?? 0
  if (!o.belakang) {
    // Muka yang menoleh tidak boleh keluar dari garis pinggir kepala.
    const pasang = (x: number, y: number, pola: readonly string[]) =>
      pola.forEach((r, j) =>
        [...r].forEach((c, i) => {
          const px = x + i + fx
          if (px >= 4 && px <= 25) taruh(k, px, y + j + fy, c)
        }),
      )
    pasang(6, 7, MATA[o.mata ?? 'biasa'])
    pasang(19, 7, MATA[o.mataKanan ?? o.mata ?? 'biasa'])
    pasang(10, 10, HIDUNG)
    const mulut: readonly string[] = MULUT[o.mulut ?? 'biasa']
    pasang(10, 12, mulut)
    pasang(10, 15, [mulut[3] ?? '.lwwwwwwl.'])
    for (const [x, y, s] of o.alis ? (/setengah|sipit|tutup|senang|rapat|layu|malas/.test(o.mata ?? '') ? ALIS_TIPIS : ALIS)[o.alis] : []) {
      pasang(x, y, [s])
      pasang(30 - x - s.length, y, [s])
    }
    if (o.pipi) for (const x of [6, 21]) pasang(x, 12, ['ppp'])
  }
  // Telinga: tiap sisi digeser sendiri, bagian bawahnya tetap menyambung.
  const telinga = (dari: number, sampai: number, n: number) => {
    if (!n) return
    for (let x = dari; x <= sampai; x++) {
      const kolom = [2, 3, 4, 5].map(y => k[y]![x]!)
      if (n < 0) for (let y = 1; y < 5; y++) k[y]![x] = kolom[y - 1]!
      else for (let y = 2; y <= 5; y++) k[y]![x] = y - n >= 2 ? kolom[y - n - 2]! : y >= 4 && x > 7 && x < 22 ? kolom[y - 2]! : '.'
    }
  }
  telinga(2, 8, o.kuping ?? 0)
  telinga(21, 27, o.kupingKanan ?? o.kuping ?? 0)
  return k
}

// Miringnya kepala: tiap kolom turun atau naik. Mata dan hidung tetap utuh.
function turunKolom(x: number, m: number): number {
  const jauh = Math.abs(x - 14.5)
  const besar = Math.abs(m) >= 2 ? (jauh > 4 ? 2 : jauh > 2 ? 1 : 0) : m && jauh > 3 ? 1 : 0
  return besar * (x < 14.5 ? -1 : 1) * Math.sign(m)
}

// Tangan: batang berbulu dari bahu ke titik tujuan, ujungnya telapak putih.
function lengan(k: Kanvas, [ax, ay]: Titik, [bx, by]: Titik) {
  const p = Math.hypot(bx - ax, by - ay) || 1
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < 40; x++) {
      const u = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (p * p)))
      const jarak = Math.hypot(x - ax - u * (bx - ax), y - ay - u * (by - ay))
      if (jarak <= 1.3) taruh(k, x, y, 'g')
      // Dekat bahu tidak bergaris, supaya menyatu dengan badan.
      else if (jarak <= 2.2 && (u * p > 2.5 || k[y]![x] === '.')) taruh(k, x, y, 'o')
    }
  cap(k, Math.round(bx) - 2, Math.round(by) - 2, TELAPAK)
}

const KAKI = {
  biasa: ['ogggollllllllllogggo', 'owwwo.oooooooo.owwwo', '.ooo............ooo.'],
  rapat: ['oggggggggggggggggggo', '.oggowwwoowwwoggggo.', '..oooooooooooooooo..'],
  lipat: ['oggggggggggggggggggo', 'ogggllllllllllllgggo', '.oooooooooooooooooo.'],
}
const DADA = ['oggggglwwwwwwlgggggo', 'oggggglllllllllgggggo']

// Sitting tail: one smooth banded curve. The base stays put and the tip swings furthest and dips a little, so it never tears.
const tails = new Map<number, Bingkai>()
export function sittingTail(swing: number): Bingkai {
  const known = tails.get(swing)
  if (known) return known
  const drawn = ekorLengkung(jadi(kosong()), [24, 16.5], [39 + swing / 3, 18.5], [34 + swing, 8 + Math.abs(swing) * 0.5], 'k', 1.9)
  tails.set(swing, drawn)
  return drawn
}
const AYUNAN = [0, 1, 2, 1, 0, -1, -2, -1]
export const ayunan = (t: number, tempo = 4) => AYUNAN[Math.floor(t / tempo) % 8]!

// Muka dan sikap kepala setelah peralihan dihitung.
function hitungMuka(p: Pose, e: number): Pose {
  const skala = (n: number | undefined) => Math.round((n ?? 0) * e)
  // Mata dan mulut berganti di tengah peralihan; mata yang terpejam lewat setengah tertutup dulu.
  const mataKini = (m: Mata | undefined): Mata | undefined => (e === 1 || !m ? m : e < 0.4 ? 'biasa' : /tutup|senang|rapat|sipit|layu/.test(m) ? 'setengah' : m)
  return {
    ...p,
    hx: skala(p.hx),
    hy: skala(p.hy),
    miring: skala(p.miring),
    fx: skala(p.fx),
    fy: skala(p.fy),
    mata: mataKini(p.mata),
    mataKanan: mataKini(p.mataKanan),
    mulut: e < 0.6 ? 'biasa' : p.mulut,
    alis: e < 0.6 ? undefined : p.alis,
    pipi: p.pipi && e >= 0.6,
    kuping: skala(p.kuping),
    kupingKanan: p.kupingKanan === undefined ? undefined : skala(p.kupingKanan),
    belakang: p.belakang && e >= 0.6,
  }
}

function pasangKepala(k: Kanvas, o: Pose, duduk: Bingkai, geserX: (y: number) => number, geserY: number) {
  const kep = kepala(o, duduk)
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < 30; x++) taruh(k, x + (o.hx ?? 0) + geserX(y), y + (o.hy ?? 0) + geserY + turunKolom(x, o.miring ?? 0), kep[y]![x]!)
}

// Kepala duduk ditaruh di gambar lain, misalnya waktu rebahan.
export function kepalaDi(b: Bingkai, p: Pose, dx: number, dy: number, s: Suasana): Bingkai {
  const k = buka(b)
  pasangKepala(k, hitungMuka(p, s.e), s.duduk, () => dx, dy)
  return jadi(k)
}

export function rakit(p: Pose, s: Suasana): Bingkai {
  const { e } = s
  const skala = (n: number | undefined) => Math.round((n ?? 0) * e)
  const naik = skala(p.naik)
  const bx = skala(p.bx)
  const condong = (p.condong ?? 0) * e
  const geserBaris = (y: number) => bx + Math.round(((19 - y) * condong) / 17)
  const k = kosong()

  // Ekor paling belakang; ujungnya mengayun paling jauh, pangkalnya tetap.
  const tuck = skala(p.tekuk)
  if (p.ekor !== 'tanpa') cap(k, 0, naik - tuck, sittingTail(p.ekor ?? s.ekor))

  // Badan. Baris 11-14 biasanya tertutup kepala; kelihatan sebagai leher kalau kepalanya naik atau menyamping.
  const leher = 'o' + 'g'.repeat(18) + 'o'
  const badan = [leher, leher, leher, leher, ...DADA, ...KAKI[e < 0.6 ? 'biasa' : (p.kaki ?? 'biasa')]]
  // The chest fills on the same slow beat as the tail, so every held pose still breathes.
  if (s.ekor > 0 && p.ekor === undefined && !tuck) for (const i of [4, 5]) badan[i] = `og${badan[i]!.slice(1, -1)}go`
  badan.forEach((r, i) => cap(k, 5 + geserBaris(11 + i) - ((r.length - 20) >> 1), 11 + i + naik - (i > 3 ? tuck : 0), [r]))
  const angkat = (x: number) => {
    // Kaki yang jadi tangan tidak lagi menapak.
    for (let i = 0; i < 5; i++) {
      const y = 18 + naik - tuck
      if (k[y]) k[y]![x + i + bx] = 'o'
      if (k[y + 1]) k[y + 1]![x + i + bx] = '.'
    }
  }
  if (p.kiri) angkat(5)
  if (p.kanan) angkat(20)

  pasangKepala(k, hitungMuka(p, e), s.duduk, geserBaris, naik)

  // Tangan di depan muka. Titiknya bergerak dari lantai ke tujuannya.
  for (const sisi of ['kiri', 'kanan'] as const) {
    const ke = p[sisi]
    if (!ke) continue
    const kaki = KAKI_DEPAN[sisi]
    lengan(k, [BAHU[sisi][0] + geserBaris(16), BAHU[sisi][1] + naik], [kaki[0] + bx + (ke[0] - kaki[0]) * e, kaki[1] + (ke[1] - kaki[1]) * e + naik])
  }
  return jadi(k)
}

// Ekor belang yang dilengkungkan dari pangkal ke tujuan lewat satu titik kendali.
export function ekorLengkung(b: Bingkai, dari: Titik, lewat: Titik, ke: Titik, ujung = 'k', thick = 1.6): Bingkai {
  const k = buka(b)
  let jauh = 0
  const titik = Array.from({ length: 25 }, (_, i) => {
    const u = i / 24
    const f = (n: 0 | 1) => (1 - u) ** 2 * dari[n] + 2 * u * (1 - u) * lewat[n] + u * u * ke[n]
    return { x: f(0), y: f(1), jauh: 0 }
  })
  titik.forEach((t, i) => {
    if (i) jauh += Math.hypot(t.x - titik[i - 1]!.x, t.y - titik[i - 1]!.y)
    t.jauh = jauh
  })
  // Cukup kotak di sekitar lengkungnya, dan kuadrat jarak, supaya ringan.
  const tepi = (f: (t: { x: number; y: number }) => number, batas: number) => [Math.max(0, Math.floor(Math.min(...titik.map(f)) - thick - 1)), Math.min(batas, Math.ceil(Math.max(...titik.map(f)) + thick + 1))] as const
  const [x0, x1] = tepi(t => t.x, 39)
  const [y0, y1] = tepi(t => t.y, 19)
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      let d = 99
      let di = 0
      for (const t of titik) {
        const n = (x - t.x) ** 2 + (y - t.y) ** 2
        if (n < d) [d, di] = [n, t.jauh]
      }
      if (d <= thick ** 2) taruh(k, x, y, jauh - di < 2.5 ? ujung : Math.floor(di / 2.5) % 2 ? 'd' : 'l')
      else if (d <= (thick + 0.9) ** 2) taruh(k, x, y, 'o')
    }
  return jadi(k)
}

// Lampu mati: semua warna turun satu tingkat, matanya tetap menyala.
const REDUP: Record<string, string> = { g: 'd', l: 'd', w: 'g', p: 'e', c: 'e', r: 'e', m: 'r', s: 'n', b: 'n' }
export const gelap = (b: Bingkai): Bingkai => b.map(r => r.replace(/[glwpcrmsb]/g, c => REDUP[c]!))
