// Lakon untuk *aksi* di balon: tiap petunjuk gerak punya animasinya sendiri. Pemetaannya ada di aksi.ts.
// Aturannya: bingkai terakhir menyambung ke yang pertama, dan bagian yang bergerak pindah sedikit demi sedikit.
import { ANTICS } from './antics'
import { DISTANCE } from './distance'
import { LIRIK, TATAPAN, TERIAK } from './gambar'
import { bridge, resize } from './bridge'
import { STAND, STRIDE, amble, gallop, side, trot } from './side'
import { cermin, gelap, rakit, tambah } from './rangka'
import type { Benda, Bingkai, Lakon, Mata, Mulut, Pose, Stance, Suasana, Titik } from './rangka'
import { BINTANG, BOLA, KEGIATAN, MUG, NADA, PAW, UAP, ayun, bola, denganEkor, di, gepeng, geser, kupuKupu, masuk, melompat, pening, rebahan, tanda, telentang } from './gerak'

// ---------- benda ----------
const HATI = ['m.m', 'mmm', '.m.']
const PIKA = ['.oo..oo..', 'occoocco.', 'occccccco', 'okcccccco', 'pccccccco', '.ooooooo.']
const GELAS = ['olllllo', 'osssslo', 'osssslo', 'osssslo', '.ooooo.']
const SURAT = ['ooooooooo', 'olwwwwwlo', 'owlwwwlwo', 'owwlmlwwo', 'owwwwwwwo', 'ooooooooo']
const BANTAL = ['.oooooooo.', 'osswsswsso', 'osswsswsso', 'osswsswsso', '.oooooooo.']
const BATU = ['..oooo..', '.odggdo.', 'odggllgo', 'oddddggo', '.oooooo.']
const JAM = ['..ooooo..', '.owwwwwo.', 'owwwowwwo', 'owwwowwwo', 'owwwooowo', 'owwwwwwwo', '.owwwwwo.', '..ooooo..']
const JAM2 = JAM.map((r, i) => (i === 4 ? 'owwwowwwo' : i === 5 ? 'owwwwowwo' : r))
const JENDELA = ['eeeeeeeeeee', 'ennnnennyne', 'enwnnennnne', 'ennnnennnne', 'eeeeeeeeeee', 'ennnnenwnne', 'ennwnennnne', 'eeeeeeeeeee']
const WINDOW_DAY = ['eeeeeeeeeee', 'ebbbbebbyye', 'ebwwbebbyye', 'ebbbbebbbbe', 'eeeeeeeeeee', 'ebbbbewwbbe', 'ebbbbebbbbe', 'eeeeeeeeeee']
const BULAN = ['..yyy..', '.yyyyy.', 'yyyyoyy', 'yoyyyyy', 'yyyyyyy', '.yyoyy.', '..yyy..']
const MATAHARI = [['...y...', '.......', '..yyy..', 'y.yyy.y', '..yyy..', '.......', '...y...'], ['y.....y', '.......', '..yyy..', '..yyy..', '..yyy..', '.......', 'y.....y']]
const AWAN = ['....llll....', '..llllllll..', 'llllllllllll']
const BURUNG = [['l...l', '.l.l.', '..l..'], ['.....', 'll.ll', '..l..']]
const KIPAS = ['.ooooo.', 'omwmwmo', 'omwmwmo', '.omwmo.', '..ooo..', '...e...']
const TITIK = ['.']
const AWAN_KESAL = [['.d.d.', 'd.d.d', '.d.d.'], ['d.d.d', '.d.d.', 'd.d.d']]
const EMBUS = [['ll', 'll'], ['.ll.', 'llll', '.ll.'], ['.l.l', 'l...', '.l.l']]
const PIKIRAN = ['..ooooooo..', '.owwwwwwwo.', 'owwwwwwwwwo', 'owwwwwwwwwo', 'owwwwwwwwwo', '.owwwwwwwo.', '..ooooooo..']
const PIKA_KECIL = ['c.c..', 'ccccc', 'kcccc']
const KEYBOARD = ['oooooooooooooooooooooooo', 'olwlwlwlwlwlwlwlwlwlwlwo', 'olwlwlwllllllllllwlwlwlo', 'oooooooooooooooooooooooo']
const MEJA = ['oooooooooooooooooooooooooooooo', 'occcccccccccccccccccccccccccco', 'oeeoooooooooooooooooooooooooeeo'.slice(0, 30)]
const KANTONG = ['oyoyoyoyo', 'ommmmmmmo', 'ommywymmo', 'omyywyymo', 'ommywymmo', 'ommmmmmmo', 'ooooooooo']
const KULKAS_BUKA = ['oooooooooooo', 'olyyyyyyyylo', 'olywwyyyyylo', 'olywwymmyylo', 'olsssssssslo', 'olyyyyyyyylo', 'olycyycyyylo', 'olyccccyyylo', 'olsssssssslo', 'olybbyygyylo', 'olybbyggyylo', 'olllllllllo'.padEnd(12, 'o'), 'oooooooooooo', 'olllllllllo'.padEnd(12, 'o'), 'olllllllllo'.padEnd(12, 'o'), 'olllllllllo'.padEnd(12, 'o'), 'oooooooooooo']
const GELOMBANG = [['.b', 'b.', 'b.', 'b.', '.b'], ['..b', '.b.', 'b..', 'b..', 'b..', '.b.', '..b']]
const DEBU_KECIL = ['.ll.', 'llll']
const TEMBOK = Array.from({ length: 20 }, (_, y) => (y % 4 === 3 ? 'eeeo' : y % 8 < 4 ? 'cceo' : 'ecco'))
const TEMBOK_KANAN = cermin(TEMBOK)

// ---------- alat ----------
type Buat = (i: number, s: Suasana) => Bingkai
const lakon = (n: number, tempo: number, gambar: Buat): Lakon => ({ n, tempo, gambar })
// 0 -> 1 -> 0 yang halus; q = lamanya bertahan di ujung.
const naikTurun = (i: number, n: number, mulai = 0, q = 1) => Math.min(1, Math.max(0, q * (0.5 - 0.5 * Math.cos((2 * Math.PI * (i + mulai)) / n))))
// Satu gerakan di sepotong waktu: naik di [a, b], bertahan, turun di [c, d].
const fase = (i: number, a: number, b: number, c: number, d: number) => (i <= a || i >= d ? 0 : i < b ? (i - a) / (b - a) : i <= c ? 1 : (d - i) / (d - c))
const antara = (a: Titik, b: Titik, u: number): Titik => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
const hati = (i: number, n: number, x = 31): Benda => [x + ayun(i, n, 1), 5 - Math.floor((6 * (i % n)) / n), HATI]

// ---------- pola yang dipakai beberapa lakon ----------

// Santai sambil napas pelan, dengan atau tanpa tembok di sampingnya.
const bersantai = (sikap: Pose, tembok?: (s: Suasana) => Benda): Lakon =>
  lakon(36, 2, (i, s) => {
    const napas = di([0, 0, 1, 1, 1, 0], Math.floor(i / 6))
    const b = rakit({ ...sikap, hy: (sikap.hy ?? 0) + napas, mata: i === 20 ? 'tutup' : 'setengah', mulut: 'senyum' }, s)
    return tembok ? tambah(b, tembok(s)) : b
  })

// Menyodorkan sesuatu: tangan kanan terulur membawa bendanya, matanya melihat benda lalu ke depan.
const sodor = (benda: readonly string[]): Lakon =>
  lakon(24, 2, (i, s) => {
    const u = 0.35 + 0.65 * naikTurun(i, 24, 4, 1.4)
    const [x, y] = [26 + 4 * u, 14 - 2 * u]
    const b = rakit({ kanan: [x, y], fx: u > 0.8 ? 1 : 2, mata: i > 7 && i < 14 ? 'biasa' : 'kanan', mulut: i > 7 && i < 16 ? 'senyum' : 'biasa', miring: u > 0.9 ? 1 : 0 }, s)
    // Bendanya menempel di telapak selama tangan bergerak.
    const px = 22 + (x - 22) * s.e
    const py = 17 + (y - 17) * s.e
    return s.e < 0.5 ? b : tambah(b, [px - (benda[0]!.length >> 1), py - benda.length - 1, benda])
  })

// Menoleh ke kanan atas melihat sesuatu, tertahan, lalu melihat ke depan sebentar.
const lihat = (benda: (i: number) => readonly string[], x: number, muka: Pose = {}): Lakon =>
  lakon(30, 2, (i, s) => {
    const u = fase(i, 0, 4, 22, 27)
    return tambah(rakit({ ...muka, fx: Math.round(3 * u), fy: u > 0.5 ? -1 : 0, mata: i === 12 || i === 14 ? 'setengah' : i === 13 ? 'tutup' : u > 0.5 ? 'kanan' : 'biasa', hx: u > 0.6 ? 1 : 0 }, s), [x + masuk(s, 14), 0, benda(i)])
  })

// Mendongak ke langit, bendanya melayang pelan di atas.
const dongak = (langit: (i: number, s: Suasana) => Benda[]): Lakon =>
  lakon(32, 2, (i, s) => tambah(rakit({ hy: 1 + ayun(i, 32, 0.6), fy: -1, fx: 1, mata: i === 20 || i === 22 ? 'setengah' : i === 21 ? 'tutup' : 'atas', mulut: i > 22 ? 'senyum' : 'biasa', miring: -1 }, s), ...langit(i, s)))

// Telapak mengusap: titik tangan bergerak memutar di sekitar pusatnya.
const usap = (pusat: Titik, rx: number, ry: number, muka: (i: number) => Pose, hias?: (i: number) => Benda[]): Lakon =>
  lakon(12, 1, (i, s) => {
    const a = (2 * Math.PI * i) / 12
    return tanda(s, rakit({ ...muka(i), kanan: [pusat[0] + rx * Math.cos(a), pusat[1] + ry * Math.sin(a)] }, s), ...(hias?.(i) ?? []))
  })

// Menendang benda kecil ke kanan; bendanya memantul lalu menggelinding balik.
const tendang = (benda: (i: number) => readonly string[], lantai: number, muka: Pose): Lakon =>
  lakon(28, 1, (i, s) => {
    const u = fase(i, 2, 7, 8, 13)
    const x = i < 7 ? 27 : i < 15 ? 27 + (i - 7) * 2 : i < 18 ? 43 : 43 - ((i - 18) * 16) / 10
    const y = i < 7 || i > 17 ? 0 : Math.round(9 * Math.sin((Math.PI * (i - 7)) / 10))
    const b = rakit({ ...muka, kanan: i > 2 && i < 13 ? antara([22, 17], [28, 14], u) : undefined, condong: -2 * u, mata: i > 6 && i < 24 ? 'kanan' : 'bawah' }, s)
    return tambah(b, [x, lantai - y + masuk(s, 6), benda(i)])
  })

// Every gait he keeps up while the schedule moves him: one tick per frame, so the planted feet stay where they are (see side.ts).
const gait = (n: number, draw: (i: number) => Bingkai): Lakon => ({ n, tempo: 1, stance: 'side', gambar: draw })
const PEBBLE = ['.ll.', 'lggd', '.dd.']

// Berputar di tempat lewat samping dan belakang.
// Longer routines that change stance halfway are filmed shot by shot, each shot naming the stance it ends in.
type Shot = { stance: Stance; mirrored?: boolean; draw: (s: Suasana) => Bingkai }
const reel = (tempo: number, shots: readonly Shot[]): Lakon => ({ n: shots.length, tempo, stance: i => shots[i % shots.length]!.stance, mirrored: i => !!shots[i % shots.length]!.mirrored, gambar: (i, s) => shots[i % shots.length]!.draw(s) })
const hold = (n: number, draw: (i: number, s: Suasana) => Bingkai, stance: Stance = 'front'): Shot[] => Array.from({ length: n }, (_, i) => ({ stance, draw: s => draw(i, s) }))
// The shared in-between frames, forwards (getting into a stance) or backwards.
const into = (stance: Stance, kiri = false): Shot[] => [0.25, 0.5, 0.75].map(u => ({ stance: u < 0.4 ? 'front' : stance, mirrored: kiri, draw: s => bridge(stance, u, { ...s, kiri }) }))
const outOf = (stance: Stance, kiri = false): Shot[] => into(stance, kiri).reverse()

const still = side({ ...STAND, tail: [[6, 12], [5, 6]] })
const ABOUT_FACE: Shot[] = [...into('side'), ...hold(1, () => still, 'side'), ...hold(1, (_, s) => resize(bridge('rear', 0.75, s), 0.9, 1, 17, 20), 'rear'), ...hold(1, (_, s) => rakit({ belakang: true, hx: 1 }, s), 'rear')]
const mirrored = (shots: Shot[]): Shot[] => shots.map(x => ({ ...x, mirrored: true }))
const FACE_AGAIN: Shot[] = [...mirrored([...hold(1, (_, s) => cermin(resize(bridge('rear', 0.75, s), 0.9, 1, 17, 20)), 'rear'), ...hold(1, () => cermin(resize(still, 0.85, 1, 31, 28)), 'side'), ...hold(1, () => cermin(still), 'side')]), ...outOf('side', true)]

const BLISS: Pose = { mata: 'senang', mulut: 'senyum' }
const ontoBack = (muka: Pose): Shot[] => [
  { stance: 'lying', draw: s => resize(rebahan(s, 0, muka), 0.9, 0.85, 20, 17) },
  ...[0.6, 0.75, 0.9].map((f): Shot => ({ stance: 'belly', draw: s => gepeng(telentang(0, s, muka), f) })),
]
const ROLL: Shot[] = [
  ...into('lying'), ...hold(3, (_, s) => rebahan(s, 0, BLISS), 'lying'),
  ...ontoBack(BLISS), ...hold(18, (i, s) => telentang(i, s, BLISS), 'belly'), ...ontoBack(BLISS).reverse(),
  ...hold(3, (_, s) => rebahan(s, 0, BLISS), 'lying'), ...outOf('lying'),
]
// Wind up, tuck into a ball, one and a half turns in the air, land flat on the back, pretend it was planned.
const spin = (i: number) => {
  const n = i / 14
  return bola(15 + 3 * Math.sin(Math.PI * n), 3 * Math.PI * n, 1, 12 - 3.5 * Math.sin(Math.PI * n))
}
const FLIP: Shot[] = [
  ...hold(6, (i, s) => rakit({ hy: di([1, 2, 3, 3, 3, 3], i), mata: i < 4 ? 'atas' : 'rapat', kuping: i > 2 ? 1 : 0, bx: i > 2 ? i % 2 : 0 }, s)),
  ...into('ball').slice(1), ...hold(15, spin, 'ball'), ...hold(1, () => resize(spin(14), 1.4, 0.8, 15, 15), 'ball'),
  ...hold(4, (i, s) => tambah(gepeng(telentang(0, s, { mata: 'bulat' }), di([0.78, 0.8, 0.9, 1], i)), [i < 3 ? 1 - (i >> 1) : 0, 18, i < 3 ? DEBU_KECIL : ['.']], [i < 3 ? 32 + i : 35, 18, i < 3 ? DEBU_KECIL : ['.']]), 'belly'),
  ...hold(20, (i, s) => telentang(i, s, { mata: i < 6 ? 'bulat' : i < 8 ? 'setengah' : i < 15 ? 'tutup' : 'senang', mulut: i > 14 ? 'miring' : 'biasa' }), 'belly'),
  ...outOf('belly'),
]
const PEEK = [12, 10, 9, 8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 9, 10, 12, 13, 14, 14, 13]
const POP = [10, 12, 13, 13, 11, 8, 5, 2, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 4, 6, 8, 9]

export const LAKON = {
  ...KEGIATAN,
  ...ANTICS,
  ...DISTANCE,

  // ---------- makan dan minum ----------
  kunyah: lakon(16, 2, (i, s) => {
    const gigit = i < 3
    const b = rakit({ kiri: [11, 16], kanan: [18, 16], hy: gigit ? 1 : 0, mata: i > 3 ? 'senang' : 'bawah', mulut: gigit ? 'bicara' : i % 4 < 2 ? 'kunyahKiri' : 'kunyahKanan', pipi: i > 3 }, s)
    return tanda(s, b, [12, 15, ['.oooo.', 'occcco', '.oooo.']], ...(i > 2 && i < 8 ? [[9 - (i >> 2), 15 + ((i - 3) >> 1), ['c']], [20 + (i >> 2), 15 + ((i - 3) >> 1), ['c']]] as Benda[] : []))
  }),
  ngemil: lakon(22, 2, (i, s) => {
    const u = fase(i, 2, 8, 9, 14) // tangan dari kantong ke mulut
    const b = tambah(rakit({ kanan: antara([28, 12], [19, 14], u), fx: Math.round(2 * (1 - u)), mata: i < 4 ? 'kanan' : i > 8 && i < 18 ? 'senang' : 'bawah', mulut: u > 0.8 ? 'mangap' : i > 10 ? (i % 4 < 2 ? 'kunyahKiri' : 'kunyahKanan') : 'biasa' }, s))
    return tambah(b, [28 + masuk(s, 12) + (i < 2 || i > 19 ? i % 2 : 0), 13, KANTONG], ...(u > 0.05 && u < 0.95 && i < 9 && s.e === 1 ? [[24 - 6 * u, 10 + 2 * u, ['yy', 'yy']]] as Benda[] : []))
  }),
  kulkas: lakon(28, 2, (i, s) => tambah(rakit({ fx: 3, hx: 1, mata: i === 12 ? 'tutup' : 'kanan', mulut: i > 14 ? 'jilatKanan' : i > 8 ? 'senyum' : 'biasa', kanan: [25, 13 + ayun(i, 28, 1)], hy: ayun(i, 28, 1), kuping: i > 6 && i < 14 ? -1 : 0 }, s), [28 + masuk(s, 12), 3, KULKAS_BUKA])),
  jilatBibir: lakon(20, 1, (i, s) => rakit({ mulut: di<Mulut>(['jilatKiri', 'lidah', 'jilatKanan', 'jilatKanan', 'lidah'], i >> 2), mata: i < 16 ? 'senang' : 'setengah', miring: i < 8 ? -1 : i < 16 ? 1 : 0 }, s)),
  minum: lakon(28, 2, (i, s) => {
    const u = fase(i, 3, 7, 19, 23)
    const y = 14 - Math.round(3 * u) + masuk(s, 6)
    const isi = u === 1 ? Math.min(3, (i - 6) >> 2) : i > 18 && i < 23 ? 3 : 0
    const gelas = GELAS.map((r, k) => (k > 0 && k <= isi ? 'ollllo'.replace('ollllo', 'ollllwo') : r))
    return tambah(rakit({ hy: u === 1 ? -1 + (i % 4 < 2 ? 0 : 1) : 0, mata: u === 1 ? 'tutup' : i > 22 ? 'senang' : 'bawah', mulut: i > 22 ? 'jilatKanan' : 'biasa' }, s), [11, y, gelas], [7, y + 1, PAW], [16, y + 1, PAW])
  }),
  niupKopi: lakon(20, 2, (i, s) => {
    const tiup = i > 5 && i < 16
    const b = tambah(rakit({ mulut: tiup ? 'bicara' : 'biasa', mata: tiup ? 'setengah' : 'bawah', hy: tiup ? 1 : 0, pipi: i > 2 && i < 8 }, s), [11, 16 + masuk(s, 4), MUG], [7, 17 + masuk(s, 4), PAW], [18, 17 + masuk(s, 4), PAW])
    return tanda(s, b, tiup ? [20 + (i - 6), 14 - ((i - 6) >> 2), UAP[i % 4]!] : [21, 13, UAP[(i >> 1) % 4]!])
  }),
  sodorPika: sodor(PIKA),
  sodorKopi: sodor(MUG),
  sodorBantal: sodor(BANTAL),
  sodorSurat: sodor(SURAT),
  sodorGelas: sodor(GELAS),
  sodorBatu: sodor(BATU),
  // Menyembunyikan sesuatu di dada, melirik ke kiri dan kanan.
  simpan: lakon(24, 2, (i, s) => {
    const b = rakit({ kiri: [11, 16], kanan: [18, 16], hy: 1, mata: di<Mata>(['kiri', 'kiri', 'biasa', 'kanan', 'kanan', 'biasa'], i >> 2), fx: di([-1, -1, 0, 1, 1, 0], i >> 2), mulut: 'datar', miring: 0 }, s)
    return tanda(s, b, [12, 15 + (i % 12 < 2 ? 1 : 0), ['.yyyy.', 'yywwyy', '.yyyy.']], [9, 14, ['.ooo.', 'owwwo', 'owwwo', '.ooo.']], [16, 14, ['.ooo.', 'owwwo', 'owwwo', '.ooo.']])
  }),

  // ---------- dandan ----------
  usapMuka: usap([20.5, 10], 1.2, 2.2, () => ({ mata: 'tutup', miring: 1, hy: 1 })),
  kucekMata: usap([21, 10], 1.3, 1, i => ({ mata: 'setengah', mataKanan: 'tutup', miring: 1, hy: 1, mulut: i < 6 ? 'biasa' : 'datar' })),
  lapJidat: lakon(20, 2, (i, s) => {
    const u = naikTurun(i, 20)
    return tanda(s, rakit({ kanan: [22 - 9 * u, 6], mata: 'tutup', mulut: i < 10 ? 'bicara' : 'biasa', hy: 1 }, s), [2, 5 + (i % 10), ['b', 'b']])
  }),
  usapBenjol: usap([19, 5], 2, 0.8, () => ({ mata: 'rapat', alis: 'sedih', mulut: 'manyun', hy: 1 }), () => [[11, 3, ['.ppp.', 'ppppp']]]),

  // ---------- dielus dan sayang ----------
  purr: lakon(20, 1, (i, s) => tanda(s, rakit({ mata: 'senang', mulut: 'senyum', hy: i % 10 < 5 ? 0 : 1, kuping: 1, pipi: true }, s), hati(i, 20))),
  purrKeras: lakon(20, 1, (i, s) => tanda(s, rakit({ mata: 'senang', mulut: 'senyum', hx: i % 2, hy: i % 10 < 5 ? 0 : 1, kuping: 1, pipi: true }, s), hati(i, 20, 30), hati(i + 10, 20, 34))),
  merem: lakon(24, 2, (i, s) => rakit({ mata: 'tutup', mulut: 'senyum', hy: di([0, 0, 1, 1, 1, 0], i >> 2) }, s)),
  // Menyundul: mundur dulu, lalu jidatnya didorong ke samping.
  nyundul: lakon(20, 1, (i, s) => {
    const hx = di([0, -1, -1, -2, -1, 1, 3, 4, 4, 3, 4, 4, 3, 2, 1, 1, 0, 0, 0, 0], i)
    return tanda(s, rakit({ hx, hy: hx > 2 ? 2 : hx > 0 ? 1 : 0, miring: hx > 1 ? 1 : hx < 0 ? -1 : 0, mata: hx > 0 ? 'senang' : 'biasa', mulut: 'senyum', kuping: hx > 2 ? 1 : 0 }, s), ...(i > 6 && i < 18 ? [[32, 4 - ((i - 7) >> 2), HATI]] as Benda[] : []))
  }),
  // Nempel: pipinya digesek naik turun, badannya condong mendekat.
  nempel: lakon(24, 2, (i, s) => tanda(s, rakit({ condong: 3, hy: 1 + ayun(i, 12, 1), miring: ayun(i, 12, 1), mata: 'senang', mulut: 'senyum', pipi: true }, s), hati(i, 24, 33))),
  tepis: lakon(16, 1, (i, s) => {
    const u = naikTurun(i, 16, 0, 1.3)
    return tanda(s, rakit({ kanan: [19 + 12 * u, 11 - 2 * Math.sin(Math.PI * u)], fx: -2, mata: 'setengah', alis: 'galak', mulut: 'manyun', hx: -1 }, s), ...(i > 2 && i < 8 ? [[32, 4, ['l..', '.l.', '..l', '..l']]] as Benda[] : []))
  }),
  cakar: lakon(16, 1, (i, s) => {
    const y = di([5, 4, 4, 5, 7, 10, 13, 15, 15, 15, 14, 12, 10, 8, 7, 6], i)
    const b = rakit({ kanan: [di([26, 26, 26, 25, 23, 20, 17, 15, 15, 15, 17, 19, 21, 23, 24, 25], i), y], alis: 'galak', mulut: 'gigi', kuping: 1, hx: i > 4 && i < 10 ? -1 : 0 }, s)
    return tanda(s, b, ...(i > 5 && i < 12 ? [[13, 5, ['r..r..r....', '.r..r..r...', '..r..r..r..', '...r..r..r.', '....r..r..r', '.....r..r..'].slice(0, i - 4)]] as Benda[] : []))
  }),
  tos: lakon(18, 1, (i, s) => {
    const y = di([12, 10, 8, 6, 5, 4, 4, 4, 5, 5, 5, 5, 6, 7, 8, 9, 10, 11], i)
    return tanda(s, rakit({ kanan: [28, y], hy: y < 6 ? -1 : 0, mata: y < 6 ? 'senang' : 'biasa', mulut: 'senyum' }, s), ...(i > 4 && i < 10 ? [[31, 0, ['y..y', '.yy.', 'yy.y']], [22, 0, ['y..', '.y.']]] as Benda[] : []))
  }),
  angkatPaw: lakon(20, 2, (i, s) => rakit({ kanan: [28, 6 + ayun(i, 20, 1)], mulut: i > 8 ? 'senyum' : 'bicara', mata: i === 14 ? 'tutup' : i === 13 || i === 15 ? 'setengah' : 'biasa', kuping: i < 6 ? -1 : 0 }, s)),
  lambai: lakon(12, 1, (i, s) => rakit({ kanan: [28.5 + 2 * Math.sin((2 * Math.PI * i) / 12), 6 - 0.6 * Math.cos((4 * Math.PI * i) / 12)], miring: 1, mulut: 'senyum', mata: 'biasa' }, s)),

  // ---------- bersandar dan rebahan ----------
  // Temboknya pinggir layar yang asli: `nyender` di ujung kiri, `nyenderKanan` di ujung kanan, `nyantai` di tempat lain (dipilih di panggung.ts).
  // Lamanya sama, supaya jadwalnya tidak perlu tahu mana yang dipakai.
  nyender: bersantai({ condong: -6, bx: 5, miring: -1 }, s => [-masuk(s, 4), 0, TEMBOK]),
  nyenderKanan: bersantai({ condong: 6, bx: 5, miring: 1 }, s => [36 + masuk(s, 4), 0, TEMBOK_KANAN]),
  nyantai: bersantai({ hy: 1, miring: -1 }),
  // Stretched out and wide awake: front legs forward, he looks around, has something to say, blinks. Not to be mixed up with `tidur`.
  selonjor: { n: 80, tempo: 1, stance: 'lying', gambar: (i, s) => {
    const talks = (i > 9 && i < 28) || (i > 55 && i < 70)
    const taps = i > 55 && i < 70 && i % 8 < 4
    const mata: Mata = i === 7 || i === 44 || i === 74 ? 'tutup' : i > 31 && i < 42 ? 'kiri' : i > 46 && i < 52 ? 'atas' : 'biasa'
    const b = rebahan(s, di([0, 0.5, 1, 1, 0.5], Math.floor(i / 8)), { mata, mulut: talks && i % 6 < 3 ? 'bicara' : 'senyum', kuping: i > 31 && i < 35 ? -1 : 0 }, i % 20 > 16 ? 1 : 0)
    return tambah(b, [13, 16, PAW], [taps ? 30 : 31, taps ? 14 : 16, PAW])
  } },
  gepeng: lakon(36, 2, (i, s) => {
    const k = s.e < 0.5 ? 1 : 3
    const b = rakit({ hy: 4, mata: i === 18 ? 'tutup' : 'setengah', mulut: 'datar', kuping: di([1, 1, 2, 2, 2, 1], Math.floor(i / 6)) }, s)
    return tanda(s, tambah(b, [3 - k, 16, PAW], [20 + k, 16, PAW]), ...(i > 11 && i < 24 ? [[7 - ((i - 12) >> 2), 18 - ((i - 12) >> 3), ['ll']]] as Benda[] : []))
  }),
  meringkuk: { n: 16, tempo: 1, stance: 'lying', gambar: (i, s) => (tambah(rebahan(s, 0, { mata: 'rapat', kuping: 1, hx: i % 4 < 2 ? 0 : -1, mulut: i % 4 < 2 ? 'datar' : 'biasa' }), [6 + (i % 2), 2, ['s.s', '.s.', 's.s']], [20 - (i % 2), 1, ['.s.', 'sss', '.s.']])) },
  merinding: lakon(8, 1, (i, s) => tanda(s, rakit({ hx: i % 2, hy: 1, mata: 'rapat', alis: 'sedih', mulut: i % 4 < 2 ? 'nyengir' : 'datar', kuping: 1, ekor: i % 2 }, s), [30 + (i % 2), 0, ['s.s', '.s.', 's.s']], [35 - (i % 2), 3, ['.s.', 'sss', '.s.']])),
  selimutan: lakon(36, 2, (i, s) => {
    const u = fase(i, 2, 12, 26, 34)
    const y = 16 - Math.round(7 * u * s.e) + masuk(s, 5) // lowered, not whipped away
    const b = rakit({ hy: Math.round(2 * u), mata: u === 1 ? (i < 20 ? 'sipit' : 'tutup') : 'setengah', alis: u === 1 && i < 20 ? 'galak' : undefined, kuping: u > 0.7 ? 1 : 0 }, s)
    const kain = ['.oooooooooooooooooooooooooo.', ...Array.from({ length: 12 }, (_, k) => 'o' + (k % 4 === 1 ? 's'.repeat(26) : 'nnnsnnnsnnnsnnnsnnnsnnnsnn') + 'o')]
    return tambah(b, [1, y, kain], [4, y - 1, PAW], [20, y - 1, PAW])
  }),
  roti: lakon(24, 2, (i, s) => tanda(s, rakit({ kaki: 'lipat', hy: di([1, 1, 2, 2, 2, 1], i >> 2), mata: i > 9 && i < 13 ? 'setengah' : 'senang', mulut: 'senyum' }, s), [9, 0, UAP[(i >> 1) % 4]!], [16, -1, UAP[((i >> 1) + 2) % 4]!])),
  jemur: { n: 48, tempo: 1, stance: 'lying', gambar: (i, s) => (tambah(rebahan(s, di([0, 0, 0.5, 1, 1, 0.5], Math.floor(i / 8)), { mata: 'senang', mulut: 'senyum' }), [1, -1 + 0, MATAHARI[Math.floor(i / 8) % 2]!])) },
  telentang: { n: 36, tempo: 1, stance: 'belly', gambar: (i, s) => (telentang(i, s, { mata: i < 24 ? 'senang' : 'tutup', mulut: 'senyum' })) },
  // Duduk: berdiri tinggi, lalu pantatnya dijatuhkan, debu sedikit, diam sebentar.
  duduk: lakon(24, 1, (i, s) => {
    const hy = di([-1, -2, -2, -2, -1, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], i)
    return tanda(s, rakit({ hy, naik: i > 0 && i < 4 ? -1 : 0, mata: i > 4 && i < 9 ? 'senang' : i === 18 ? 'tutup' : 'biasa', mulut: i > 4 ? 'senyum' : 'biasa', ekor: i < 5 ? 0 : undefined }, s), ...(i > 4 && i < 9 ? [[1 - ((i - 5) >> 1), 18, DEBU_KECIL], [24 + ((i - 5) >> 1), 18, DEBU_KECIL]] as Benda[] : []))
  }),
  dudukManis: lakon(32, 2, (i, s) => tanda(s, rakit({ kaki: 'rapat', miring: di([0, 1, 1, 0, 0, -1, -1, 0], i >> 2), mata: i === 14 ? 'tutup' : i === 13 || i === 15 ? 'setengah' : 'berkaca', mulut: 'senyum', pipi: true }, s), ...(i % 16 < 6 ? [[31, 2, i % 16 < 2 || i % 16 > 3 ? ['.y.', 'y.y', '.y.'] : ['.y.', 'ywy', '.y.']]] as Benda[] : []))),
  // Menunggu: satu kaki diketuk-ketukkan ke lantai, titik-titik muncul satu per satu.
  nunggu: lakon(24, 2, (i, s) => tanda(s, rakit({ kiri: [7, 17 - di([0, 2, 1, 0], i)], mata: i < 12 ? 'kanan' : 'atas', mulut: 'datar', fx: i < 12 ? 1 : 0 }, s), [30, 3, ['yy', 'yy'].slice(0, i > 3 ? 2 : 0)], [33, 3, ['yy', 'yy'].slice(0, i > 9 ? 2 : 0)], [36, 3, ['yy', 'yy'].slice(0, i > 15 ? 2 : 0)])),
  jaga: lakon(32, 2, (i, s) => rakit({ kanan: [23, 6], hy: -1, fx: Math.round(2 * Math.sin((2 * Math.PI * i) / 32)), mata: di<Mata>(['biasa', 'kanan', 'kanan', 'biasa', 'biasa', 'kiri', 'kiri', 'biasa'], i >> 2), kuping: -1, mulut: 'datar' }, s)),
  jagaKibor: lakon(32, 2, (i, s) => tambah(rakit({ hy: 1, fx: Math.round(2 * Math.sin((2 * Math.PI * i) / 32)), mata: di<Mata>(['biasa', 'kanan', 'kanan', 'sipit', 'sipit', 'kiri', 'kiri', 'biasa'], i >> 2), kuping: -1 }, s), [3, 16 + masuk(s, 4), KEYBOARD], [5, 14 + masuk(s, 5), PAW], [19, 14 + masuk(s, 5), PAW])),

  // ---------- mata dan kepala ----------
  kedip: lakon(18, 1, (i, s) => rakit({ mata: di<Mata>(['biasa', 'biasa', 'setengah', 'tutup', 'tutup', 'setengah', 'biasa', 'biasa', 'setengah', 'tutup', 'tutup', 'setengah', 'biasa', 'biasa', 'biasa', 'biasa', 'biasa', 'biasa'], i), mulut: 'senyum', miring: i < 14 ? 1 : 0 }, s)),
  kedipPelan: lakon(20, 2, (i, s) => rakit({ mata: di<Mata>(['biasa', 'biasa', 'biasa', 'setengah', 'setengah', 'tutup', 'tutup', 'tutup', 'tutup', 'setengah', 'setengah', 'biasa'], Math.min(i, 11)), mulut: 'senyum', hy: i > 3 && i < 11 ? 1 : 0 }, s)),
  lirik: lakon(28, 2, (i, s) => rakit({ mata: i < 3 ? 'biasa' : i < 13 ? 'kanan' : i < 14 ? 'setengah' : i < 25 ? 'kiri' : 'biasa', mulut: 'datar' }, s)),
  natap: lakon(32, 2, (i, s) => rakit({ hy: di([1, 1, 2, 2, 2, 2, 2, 1], i >> 2), fy: 0, mata: i === 24 ? 'tutup' : i === 23 || i === 25 ? 'setengah' : 'bulat', kuping: -1 }, s)),
  melotot: lakon(16, 1, (i, s) => rakit({ mata: 'melotot', mulut: 'datar', hy: di([0, 1, 1, 1], i >> 2), kuping: -1 }, s)),
  sinis: lakon(32, 2, (i, s) => rakit({ mata: i > 26 && i < 29 ? 'tutup' : 'sipit', alis: 'galak', mulut: 'manyun', fx: Math.round(1.5 * Math.sin((2 * Math.PI * i) / 32)), miring: i < 16 ? 1 : 0 }, s)),
  nyipit: lakon(24, 2, (i, s) => rakit({ mata: 'sipit', hy: di([0, 1, 2, 2, 1, 0], i >> 2), mulut: 'datar', kuping: -1 }, s)),
  melek: lakon(24, 2, (i, s) => rakit({ mata: di<Mata>(['tutup', 'tutup', 'setengah', 'setengah', 'biasa', 'bulat', 'bulat', 'bulat', 'bulat', 'biasa', 'setengah', 'tutup'], i >> 1), hy: di([1, 1, 1, 0, 0, -1, -1, -1, 0, 0, 0, 1], i >> 1), kuping: i > 9 && i < 17 ? -1 : 0 }, s)),
  melekSebelah: lakon(32, 2, (i, s) => rakit({ mata: i < 4 || i > 28 ? 'tutup' : i < 6 || i > 26 ? 'setengah' : i < 16 ? 'biasa' : 'kanan', mataKanan: 'tutup', hy: 2, mulut: 'datar', miring: -1 }, s)),
  // Terkantuk-kantuk: kepalanya turun pelan, lalu tersentak bangun.
  meremMelek: lakon(28, 2, (i, s) => rakit({ hy: di([0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 2, 0, -1, -1, 0, 0, 0, 0, 0, 0], i), mata: i < 7 ? 'setengah' : i < 18 ? 'tutup' : i < 24 ? 'bulat' : i < 26 ? 'biasa' : 'setengah', kuping: i > 17 && i < 23 ? -1 : 0 }, s)),
  mataNyala: lakon(24, 2, (i, s) => {
    const b = rakit({ mata: i === 18 ? 'tutup' : i === 17 || i === 19 ? 'setengah' : 'nyala', fx: Math.round(1.4 * Math.sin((2 * Math.PI * i) / 24)), kuping: -1 }, s)
    return s.e < 0.6 ? b : gelap(b)
  }),
  mataBulet: lakon(28, 2, (i, s) => rakit({ mata: i === 20 ? 'tutup' : i === 19 || i === 21 ? 'setengah' : 'bulat', fx: Math.round(1.4 * Math.sin((2 * Math.PI * i) / 28)), mulut: i > 4 && i < 12 ? 'bicara' : 'biasa', kuping: -1 }, s)),
  bengong: lakon(40, 2, (i, s) => {
    const iler = Math.min(4, Math.max(0, (i - 8) >> 3))
    return tanda(s, rakit({ mata: i === 30 ? 'tutup' : i === 29 || i === 31 ? 'setengah' : 'biasa', mulut: 'bicara', miring: i > 6 && i < 34 ? 1 : 0, hy: 1 }, s), ...(iler && i < 36 ? [[17, 15, Array.from({ length: iler }, () => 's')]] as Benda[] : []))
  }),
  ngelamun: lakon(40, 2, (i, s) => {
    const y = di([0, 0, 1, 1, 1, 0], Math.floor(i / 7))
    const b = rakit({ mata: i === 24 ? 'tutup' : i === 23 || i === 25 ? 'setengah' : 'atas', fx: 1, hy: 1, miring: -1, mulut: 'senyum' }, s)
    return tanda(s, b, [29, y - 1 + 0, PIKIRAN], [32, y + 1, PIKA_KECIL], [28, y + 7, ['ww', 'ww']])
  }),
  nengok: lakon(28, 2, (i, s) => {
    const u = fase(i, 0, 4, 19, 24)
    return rakit({ fx: Math.round(3 * u), hx: Math.round(1.4 * u), mata: i === 12 ? 'tutup' : u > 0.6 ? 'kanan' : 'biasa', kuping: u === 1 ? -1 : 0, mulut: i > 7 && i < 11 ? 'bicara' : 'biasa' }, s)
  }),
  liatJam: lihat(i => (i % 10 < 5 ? JAM : JAM2), 30),
  liatJendela: lihat(() => JENDELA, 29),
  windowDay: lihat(() => WINDOW_DAY, 29),
  celingukan: lakon(24, 1, (i, s) => {
    const a = Math.max(-1, Math.min(1, 1.5 * Math.sin((2 * Math.PI * i) / 24)))
    return tanda(s, rakit({ fx: Math.round(3 * a), hx: Math.round(a), mata: a > 0.5 ? 'kanan' : a < -0.5 ? 'kiri' : 'biasa', kuping: -1 }, s), [32, 1, ['.yyy.', 'y...y', '...y.', '..y..', '.....', '..y..']])
  }),
  liatLangit: dongak((i, s) => [[27 + ayun(i, 32, 2) + masuk(s, 14), 1, AWAN.map(r => r.replace(/l/g, 'y'))], [2 - ayun(i, 32, 1) - masuk(s, 14), -1, AWAN.map(r => r.replace(/l/g, 'r'))]]),
  liatBulan: dongak((i, s) => [[31 + masuk(s, 10), 0, BULAN], [27, 1, i % 16 < 8 ? ['w'] : TITIK], [3, 0, i % 16 < 8 ? TITIK : ['w']]]),
  liatBurung: dongak((i, s) => (s.e < 1 ? [] : [0, 11, 22].map((j): Benda => [((i + j) % 32) * 1.45 - 5, 1 - ayun(i + j, 16, 1), BURUNG[(i >> 1) % 2]!]))),
  // Kursor berkedip menyeberang di depan kaki; matanya mengikuti, sesekali ditepuk.
  kursor: lakon(32, 2, (i, s) => {
    const a = Math.sin((2 * Math.PI * i) / 32)
    const x = 14 + 11 * a
    const b = rakit({ hy: 2, fx: Math.round(2 * a), mata: Math.abs(a) < 0.4 ? 'bawah' : a > 0 ? 'kanan' : 'kiri', ...(a > 0.9 ? { kanan: [25, 14 + (i % 2)] as Titik } : {}), mulut: a > 0.8 ? 'senyum' : 'biasa' }, s)
    return tanda(s, b, ...(i % 6 < 4 ? [[x, 15, ['www', '.w.', '.w.', '.w.', 'www']]] as Benda[] : []))
  }),
  heran: lakon(28, 2, (i, s) => tanda(s, rakit({ miring: di([0, 1, 1, 1, 1, 1, 0], i >> 2), mata: 'biasa', mataKanan: i < 24 ? 'sipit' : 'biasa', kupingKanan: 1, mulut: 'datar' }, s), [31, di([0, 0, 1, 1, 1, 0, 0], i >> 2), ['.yyy.', 'y...y', '...y.', '..y..', '.....', '..y..']])),
  lupa: lakon(28, 2, (i, s) => tanda(s, rakit({ mata: i < 14 ? 'atas' : 'kiri', fx: i < 14 ? 0 : -1, kanan: [25, 7 + (i % 4 < 2 ? 0 : 1)], mulut: 'bicara', miring: 1 }, s), [31, di([0, 0, 1, 1, 1, 0, 0], i >> 2), ['.yyy.', 'y...y', '...y.', '..y..', '.....', '..y..']])),
  // Mengincar: merunduk, pantatnya digoyang, matanya membulat.
  ngincer: lakon(16, 1, (i, s) => rakit({ hy: 4, bx: ayun(i, 8, 1.4), hx: -ayun(i, 8, 1.4), mata: 'bulat', kuping: 1, ekor: di([0, 1, 2, 1, 0, -1, -2, -1], i) }, s)),

  // ---------- suara dan napas ----------
  ngomong: lakon(16, 1, (i, s) => rakit({ mulut: di<Mulut>(['biasa', 'bicara', 'mangap', 'bicara', 'biasa', 'mangap', 'bicara', 'biasa'], i >> 1), kanan: [27, 12 + ayun(i, 16, 1.4)], hy: i % 8 < 4 ? 0 : 1 }, s)),
  denger: lakon(24, 2, (i, s) => tanda(s, rakit({ kuping: 0, kupingKanan: i % 8 < 6 ? -1 : 0, fx: 1, mata: i === 18 ? 'tutup' : 'kanan', miring: -1 }, s), ...(i % 8 < 6 ? [[31 + (i % 8) / 2, 2 - ((i % 8) >> 2), cermin(GELOMBANG[i % 8 < 3 ? 0 : 1]!)]] as Benda[] : []))),
  kupingNaik: lakon(20, 2, (i, s) => tanda(s, rakit({ kuping: i % 10 < 7 ? -1 : 0, hy: i % 10 < 7 ? -1 : 0, mata: i === 13 ? 'tutup' : 'biasa' }, s), ...(i % 10 < 6 ? [[31, 1, ['y..', '.y.']], [35, 1, ['.y', 'y.']], [30, 5, ['yy']]] as Benda[] : []))),
  bisik: lakon(24, 1, (i, s) => tanda(s, rakit({ kanan: [21, 14], fx: 2, hx: 1, hy: 1, miring: 1, mata: 'kanan', mulut: i % 8 < 4 ? 'bicara' : 'biasa' }, s), [27 + ((i % 12) >> 1), 12 - ((i % 12) >> 2), ['w']], [26 + (((i + 6) % 12) >> 1), 14 - (((i + 6) % 12) >> 2), ['w']])),
  siul: lakon(24, 2, (i, s) => tanda(s, rakit({ mulut: 'bicara', mata: 'senang', miring: ayun(i, 24, 1), hy: 1 - Math.abs(ayun(i, 24, 1)) }, s), [29 + (i % 12) / 2, 5 - ((i % 12) >> 1), NADA])),
  dumel: lakon(16, 2, (i, s) => tanda(s, rakit({ alis: 'galak', mata: i < 8 ? 'kiri' : 'kanan', fx: i < 8 ? -1 : 1, mulut: i % 4 < 2 ? 'manyun' : 'bicara' }, s), [31, 1, AWAN_KESAL[(i >> 1) % 2]!])),
  dengus: lakon(20, 1, (i, s) => {
    const j = i - 6
    return tanda(s, rakit({ mata: 'tutup', alis: 'galak', mulut: 'manyun', hy: di([0, -1, -1, -1, 0, 1, 2, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], i) }, s), ...(j >= 0 && j < 9 ? [[6 - j / 2, 14, EMBUS[Math.min(2, j >> 2)]!], [20 + j / 2, 14, EMBUS[Math.min(2, j >> 2)]!]] as Benda[] : []))
  }),
  napas: lakon(26, 2, (i, s) => {
    const j = i - 9
    return tanda(s, rakit({ hy: di([0, 0, -1, -1, -2, -2, -2, -1, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0], i), mata: i > 3 && i < 20 ? 'tutup' : 'setengah', mulut: j >= 0 && j < 9 ? 'bicara' : 'biasa', kuping: i > 9 && i < 19 ? 1 : 0 }, s), ...(j >= 0 && j < 9 ? [[17 + j, 15, EMBUS[Math.min(2, Math.floor(j / 3))]!]] as Benda[] : []))
  }),
  ngos: lakon(16, 1, (i, s) => tanda(s, rakit({ mulut: 'lidah', mata: 'setengah', hy: i % 8 < 4 ? 0 : 1, kuping: 1 }, s), [2, 4 + (i >> 1), ['b', 'b']], [30, 1 + ((i + 8) % 16 >> 1), ['b', 'b']])),
  grr: lakon(8, 1, (i, s) => rakit({ alis: 'galak', mulut: 'gigi', kuping: 1, hx: i % 2, hy: 1, ekor: di([0, 1, 2, 1, 0, -1, -2, -1], i) }, s)),
  // Mendesis: badan ditarik ke belakang, lalu maju dengan mulut terbuka.
  hiss: lakon(24, 1, (i, s) => {
    const maju = i > 4 && i < 18
    return tanda(s, rakit({ alis: 'galak', kuping: 2, mulut: maju ? 'lebar' : 'manyun', hy: di([0, -1, -1, 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0], i), ekor: di([0, 1, 2, 1, 0, -1, -2, -1], i) }, s), ...(maju ? [[1 - (i % 2), 14, ['l..', '.ll', 'l..']], [26 + (i % 2), 14, ['..l', 'll.', '..l']]] as Benda[] : []))
  }),
  ngakak: lakon(12, 1, (i, s) => tanda(s, rakit({ mata: 'senang', mulut: 'lebar', hy: di([0, -1, -1, 0, 1, 1], i), miring: ayun(i, 12, 1), pipi: false }, s), [3 - ((i % 6) >> 1), 10 + (i % 6), ['b']], [26 + ((i % 6) >> 1), 10 + (i % 6), ['b']])),
  senyum: lakon(32, 2, (i, s) => rakit({ mulut: 'senyum', mata: i > 8 && i < 24 ? 'senang' : i === 8 || i === 24 ? 'setengah' : 'biasa', miring: i > 8 && i < 24 ? 1 : 0, pipi: true }, s)),
  nyengir: lakon(24, 2, (i, s) => tanda(s, rakit({ mulut: 'nyengir', mata: i > 5 && i < 18 ? 'senang' : 'biasa', hy: i % 12 < 6 ? 0 : 1 }, s), ...(i > 8 && i < 15 ? [[20, 11, i % 4 < 2 ? ['.w.', 'www', '.w.'] : ['...', '.w.', '...']]] as Benda[] : []))),
  manyun: lakon(28, 2, (i, s) => rakit({ mulut: 'manyun', alis: 'sedih', mata: i === 16 ? 'tutup' : 'bawah', hy: di([1, 1, 2, 2, 2, 2, 1], i >> 2), kuping: 1, pipi: true, ekor: 0 }, s)),
  mewek: lakon(12, 1, (i, s) => tanda(s, rakit({ mata: 'berkaca', alis: 'sedih', mulut: i % 6 < 3 ? 'manyun' : 'bicara', hy: 1, kuping: 1 }, s), ...[6, 21].map((x): Benda => [x, 13, Array.from({ length: 6 }, (_, y) => ((y + 12 - i) % 4 === 0 ? 'bwb' : 'bbb'))]))),
  buangMuka: lakon(32, 2, (i, s) => {
    // Melirik balik sebentar, lalu buang muka lagi.
    const intip = i > 19 && i < 25
    return tanda(s, rakit({ fx: -3, hx: -1, hy: -1, miring: 1, mata: intip ? 'kanan' : i === 19 || i === 25 ? 'setengah' : 'tutup', mulut: 'manyun', kuping: 1 }, s), ...(i > 1 && i < 10 ? [[28 + (i >> 2), 4 - (i >> 2), EMBUS[Math.min(2, i >> 2)]!]] as Benda[] : []))
  }),
  geleng: lakon(16, 1, (i, s) => rakit({ fx: ayun(i, 16, 3), hx: ayun(i, 16, 1), mata: 'tutup', mulut: 'datar' }, s)),
  angguk: lakon(16, 1, (i, s) => rakit({ hy: di([0, 1, 2, 3, 3, 2, 1, 0], i), fy: i % 8 > 1 && i % 8 < 6 ? 1 : 0, mata: i % 8 > 1 && i % 8 < 6 ? 'tutup' : 'biasa', mulut: 'senyum' }, s)),

  // ---------- tangan ----------
  colek: lakon(20, 1, (i, s) => {
    const x = di([27, 29, 32, 34, 32, 29, 27, 29, 32, 34, 32, 29, 27, 27, 27, 27, 27, 27, 27, 27], i)
    return tanda(s, rakit({ kanan: [x, 11], fx: 2, mata: 'kanan', hx: x > 31 ? 1 : 0, mulut: i > 12 ? 'senyum' : 'biasa' }, s), ...(x > 33 ? [[37, 8, ['y..', '.y.', '...', '.y.', 'y..'].map(r => [...r].reverse().join(''))]] as Benda[] : []))
  }),
  garuk: usap([25, 6], 0.8, 1.8, i => ({ miring: 1, hy: 1, mata: 'setengah', mataKanan: 'tutup', mulut: i < 6 ? 'biasa' : 'datar' })),
  kumis: lakon(20, 2, (i, s) => rakit({ kanan: [25 + di([0, 1, 2, 3, 3, 2, 1, 0, 0, 0], i), 13], mata: i % 10 < 5 ? 'kanan' : 'atas', fx: 1, mulut: i % 10 < 4 ? 'bicara' : 'datar' }, s)),
  hitung: lakon(30, 2, (i, s) => {
    const n = Math.min(3, Math.floor(i / 7) + 1)
    return tanda(s, rakit({ kanan: [27, 8 + (i % 7 < 2 ? 1 : 0)], mata: 'atas', mulut: i % 7 < 3 ? 'bicara' : 'biasa', hy: i % 7 < 2 ? 1 : 0 }, s), ...Array.from({ length: i > 27 ? 0 : n }, (_, j): Benda => [30 + 3 * j, 1, ['yy', 'yy', 'yy', 'yy']]))
  }),
  dagu: lakon(36, 2, (i, s) => rakit({ kanan: [20, 16], miring: 1, hy: di([0, 0, 1, 1, 1, 0], Math.floor(i / 6)), mata: i === 25 ? 'tutup' : i === 24 || i === 26 ? 'setengah' : i < 18 ? 'atas' : 'biasa', mulut: 'datar' }, s)),
  // Muka ditutup dua tangan; sesekali mengintip dari sela.
  tutupMuka: lakon(32, 2, (i, s) => {
    const u = fase(i, 14, 18, 23, 27)
    const besar = ['.ooooo.', 'owwwwwo', 'owwwwwo', 'owwwwwo', '.ooooo.']
    return tanda(s, rakit({ kiri: [8, 10], kanan: [21 + 2 * u, 10 + 4 * u], hy: 1, mata: 'tutup', mataKanan: u > 0.4 ? 'setengah' : 'tutup', mulut: 'manyun', kuping: 1 }, s), [5, 8, besar], [18 + 2 * u, 8 + 4 * u, besar])
  }),
  tutupKuping: lakon(16, 1, (i, s) => rakit({ kiri: [6, 7], kanan: [23, 7], kuping: 1, mata: 'rapat', mulut: i < 8 ? 'gigi' : 'manyun', alis: 'galak', hx: ayun(i, 16, 1) }, s)),
  tepukTangan: lakon(10, 1, (i, s) => {
    const u = naikTurun(i, 10)
    return tanda(s, rakit({ kiri: [9 + 3.5 * u, 14], kanan: [20 - 3.5 * u, 14], mata: 'senang', mulut: 'senyum', hy: u > 0.5 ? 0 : -1 }, s), ...(u > 0.8 ? [[13, 10, ['y..y', '.yy.']], [4, 13, ['yy']], [23, 13, ['yy']]] as Benda[] : []))
  }),
  ketokMeja: lakon(16, 1, (i, s) => {
    const y = di([14, 12, 10, 12, 14, 12, 10, 12, 14, 14, 14, 14, 14, 14, 14, 14], i)
    return tambah(rakit({ kanan: [24, y], mata: 'biasa', mulut: 'datar', alis: 'galak' }, s), [1, 17 + masuk(s, 3), MEJA], ...(y === 14 && i < 10 && s.e === 1 ? [[28, 13, ['.y', 'y.']], [18, 13, ['y.', '.y']]] as Benda[] : []))
  }),
  // Mengetuk kaca layar dari dalam: telapaknya ke arah penonton.
  ketokLayar: lakon(16, 1, (i, s) => {
    const u = di([0, 0.5, 1, 0.5, 0, 0.5, 1, 0.5, 0, 0, 0, 0, 0, 0, 0, 0], i)
    const b = rakit({ kanan: [23, 8 - u], hy: 1, mata: i > 9 ? 'kiri' : 'biasa', mulut: 'bicara' }, s)
    return tanda(s, b, ...(u === 1 ? [[17, 2, ['..www..', '.w...w.', 'w.....w', 'w.....w', 'w.....w', '.w...w.', '..www..'].map(r => r.replace(/w/g, 's')) ]] as Benda[] : []), ...(u > 0.4 ? [[20, 5, PAW]] as Benda[] : []))
  }),
  cap: lakon(24, 1, (i, s) => {
    const y = di([11, 10, 9, 8, 8, 9, 11, 13, 13, 13, 12, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11], i)
    const x = 22
    return tambah(rakit({ kanan: [x, y], mata: 'bawah', mulut: i > 7 ? 'senyum' : 'biasa', hy: y > 12 ? 2 : 1 }, s), [1, 17 + masuk(s, 3), MEJA], [17, 16 + masuk(s, 4), ['wwwwwwwwww']], ...(i > 8 && s.e === 1 ? [[21, 16, ['mm']]] as Benda[] : []), ...(s.e < 1 ? [] : [[20, y + 1, ['.eee.', 'mmmmm']]] as Benda[]))
  }),
  // Pushes it, inch by inch, over the edge. Watches it go. Another one slides in.
  geserGelas: lakon(36, 2, (i, s) => {
    const push = i < 3 ? 0 : i < 8 ? 1 : i < 12 ? 2 : i < 15 ? 3 : 4
    const reach = i < 16 ? 1 : Math.max(0, 1 - (i - 16) / 5)
    const gone = i > 15 && i < 27
    const glass: Titik = i < 16 ? [29 + push, 14] : i < 20 ? [di([34, 35, 36, 36], i - 16), di([15, 16, 18, 20], i - 16)] : [Math.max(29, 40 - (i - 26) * 3), 14]
    const b = rakit({ kanan: reach ? antara([22, 17], [26 + push, 16], reach) : undefined, fx: i < 22 ? 2 : 0, hy: i > 16 && i < 21 ? 1 : 0, mata: i < 16 ? (i % 5 === 4 ? 'biasa' : 'kanan') : i < 22 ? 'bawah' : i < 30 ? 'setengah' : 'kanan', mulut: i > 19 && i < 31 ? 'miring' : 'biasa' }, s)
    return tambah(b, ...((i < 20 || i > 26 ? [[glass[0] + masuk(s, 8), glass[1], GELAS]] : []) as Benda[]), ...((gone && i > 20 && s.e === 1 ? [[33 - ((i - 20) >> 1), 17, ['s.s', '.s.']], [37, 16 - ((i - 20) >> 1), ['s']]] : []) as Benda[]))
  }),
  geserDuduk: lakon(24, 1, (i, s) => {
    const bx = di([0, 0, 1, 2, 2, 3, 4, 4, 5, 6, 6, 6, 6, 6, 5, 4, 4, 3, 2, 2, 1, 0, 0, 0], i)
    return rakit({ bx, hy: i % 4 < 2 ? 0 : 1, mata: i < 12 ? 'kanan' : 'kiri', fx: i < 12 ? 1 : -1 }, s)
  }),
  // Merapikan tumpukan kertas: diketuk-ketukkan ke lantai sampai rata.
  beres: lakon(16, 1, (i, s) => {
    const y = di([0, 1, 2, 1], i >> 1) + masuk(s, 4)
    const rata = i > 7
    const kertas = ['oooooooooo', 'owwwwwwwwo', rata ? 'olllllllwo' : '.olllllllo', 'owwwwwwwwo', rata ? 'ollllllwwo' : 'olllllwo..', 'oooooooooo']
    return tambah(rakit({ mata: 'bawah', mulut: rata ? 'senyum' : 'datar' }, s), [10, 15 - y, kertas], [6, 16 - y, PAW], [18, 16 - y, PAW])
  }),
  // Tali lampu ditarik, lalu gelap; menyala lagi pelan.
  lampu: lakon(30, 2, (i, s) => {
    const tarik = fase(i, 3, 6, 8, 11)
    const mati = i > 6 && i < 26
    const b = rakit({ kanan: antara([28, 8], [28, 10], tarik), mata: i < 7 ? 'atas' : i > 12 ? 'tutup' : 'setengah', fx: 1, mulut: 'datar' }, s)
    const d = tambah(mati && s.e === 1 ? gelap(b) : b, [25 - 0, -masuk(s, 8), ['...ee...', '...ee...', '..rrrr..', '.rrrrrr.', mati ? 'rddddddr' : 'ryyyyyyr']], [28, 5 - masuk(s, 8), Array.from({ length: 2 + Math.round(2 * tarik) }, () => 'o')])
    return d
  }),
  tendangBola: tendang(i => BOLA[i % 2]!, 15, { mulut: 'senyum' }),
  tendangBatu: tendang(() => ['.ll.', 'lggd', '.dd.'], 17, { alis: 'galak', mulut: 'manyun' }),
  gigitEkor: lakon(20, 1, (i, s) => denganEkor({ hy: 2, mata: i < 14 ? 'senang' : 'biasa', mulut: 'gigi', hx: ayun(i, 10, 1), miring: ayun(i, 20, 1) }, s, [32, 20], [17 + ayun(i, 10, 1), 16], { depan: true })),
  niupEkor: lakon(20, 2, (i, s) => tanda(s, denganEkor({ fx: 3, hx: 1, mata: i % 10 < 6 ? 'setengah' : 'biasa', alis: 'sedih', mulut: i % 10 < 6 ? 'bicara' : 'biasa' }, s, [37, 18], [34, 9]), ...(i % 10 < 6 ? [[28 + (i % 10) / 2, 12, ['w.w']], [28 + ((i + 2) % 6) / 2, 14, ['ww']]] as Benda[] : []))),
  pamerEkor: lakon(24, 1, (i, s) => tanda(s, denganEkor({ fx: 2, mata: 'kanan', mulut: 'senyum', hy: -1 }, s, [35, 17], [34 + 1.5 * Math.sin((2 * Math.PI * i) / 24), 4]), ...(i % 12 < 7 ? [[27, 2, BINTANG], [36, 12, BINTANG]] as Benda[] : []))),
  kipas: lakon(8, 1, (i, s) => tanda(s, rakit({ kanan: [28, 11 + ayun(i, 8, 1)], mata: 'setengah', mulut: 'lidah', kuping: 1, hx: 0 }, s), [25, 4 + ayun(i, 8, 1), ayun(i, 8, 1) < 0 ? KIPAS : ['.......', ...KIPAS.slice(1)]], [3, 5 + i, ['b', 'b']])),
  // Pemanasan: badan ditekuk ke samping, tangan di atas kepala, bergantian.
  pemanasan: lakon(32, 1, (i, s) => {
    const a = Math.sin((2 * Math.PI * i) / 32)
    return rakit({ bx: 2, condong: 4 * a, mata: Math.abs(a) > 0.8 ? 'tutup' : 'biasa', mulut: Math.abs(a) > 0.8 ? 'bicara' : 'biasa', ...(a > 0.1 ? { kiri: [6 + 5 * a, 17 - 14 * a] as Titik } : a < -0.1 ? { kanan: [25 + 4 * a, 17 + 14 * a] as Titik } : {}) }, s)
  }),
  kudaKuda: lakon(24, 1, (i, s) => {
    const u = fase(i, 5, 8, 11, 15)
    const b = rakit({ kiri: [3, 11], kanan: antara([26, 12], [33, 10], u), alis: 'galak', mulut: u > 0.5 ? 'lebar' : 'datar', hx: Math.round(u), hy: 1 }, s)
    return tanda(s, b, [4 + Math.round(u), 7, ['mm'.padEnd(22, 'm')]], [0, 6 + (i % 8 < 4 ? 0 : 1), ['mm..', '.mmm']], ...(u === 1 ? [[37, 5, ['y..', '.y.', '...', 'yy.']]] as Benda[] : []))
  }),
  pose: lakon(32, 2, (i, s) => tanda(s, rakit({ kanan: [26, 5], hx: -1, miring: -1, mata: 'biasa', mataKanan: i > 7 && i < 20 ? 'senang' : i === 7 || i === 20 ? 'setengah' : 'biasa', mulut: 'senyum', pipi: true }, s), ...(i % 16 < 8 ? [[31, 0, BINTANG], [35, 3, ['y']]] : [[33, 2, BINTANG], [30, 0, ['y']]]) as Benda[])),
  ngendus: lakon(20, 1, (i, s) => tanda(s, rakit({ hx: ayun(i, 20, 2), hy: 2 + (i % 4 < 2 ? 0 : 1), fy: 1, mata: i % 20 < 10 ? 'setengah' : 'bawah', mulut: i % 4 < 2 ? 'biasa' : 'datar' }, s), [29, 2 + ((i >> 1) % 2), ['.l..', 'l...', '.l..', '..l.', '.l..']], [34, 2 - ((i >> 1) % 2), ['.l..', '..l.', '.l..', 'l...', '.l..']])),

  // ---------- pindah dan akrobat ----------
  muter: reel(1, [...hold(1, (_, s) => rakit({}, s)), ...ABOUT_FACE, ...FACE_AGAIN]),
  balikBadan: reel(1, [...hold(1, (_, s) => rakit({}, s)), ...ABOUT_FACE, ...hold(14, (i, s) => rakit({ belakang: true, kuping: i === 6 || i === 7 ? 1 : 0, hy: i > 9 ? 1 : 0 }, s), 'rear'), ...FACE_AGAIN]),
  // Side, back, wriggle, side again: he goes over the way a cat does.
  guling: reel(1, ROLL),
  // Dari video "manul flip": bangun, nyungsep, jungkir, mendarat telentang.
  flip: reel(1, FLIP),
  // Muncul pelan dari bawah, lirik kiri kanan, kedip, lalu turun lagi.
  ngintip: {
    n: 30, tempo: 2, stance: 'under',
    gambar: (i, s) => {
      const mata: Mata = i < 6 ? 'biasa' : i < 10 ? 'kiri' : i < 15 ? 'kanan' : i === 17 || i === 19 ? 'setengah' : i === 18 ? 'tutup' : 'biasa'
      const paw = Math.max(17, PEEK[i]! + 7)
      return tambah(geser(rakit({ ekor: 'tanpa', mata, kuping: i === 16 ? 1 : 0, fx: i > 5 && i < 10 ? -1 : i > 9 && i < 15 ? 1 : 0 }, s), PEEK[i]!), [2, paw, PAW], [21, paw, PAW])
    },
  },
  // The scolding, face pressed against the screen (used by register.tsx).
  omelTatap: { n: TATAPAN.length, tempo: 1, stance: 'close', gambar: i => TATAPAN[i]! },
  omelLirik: { n: LIRIK.length, tempo: 2, stance: 'close', gambar: i => LIRIK[i]! },
  omelTeriak: { n: TERIAK.length, tempo: 1, stance: 'close', gambar: i => TERIAK[i]! },
  // Jatuh telentang ke samping: melayang sedikit, BUK, gepeng, lalu mengembang lagi.
  gedebuk: lakon(32, 1, (i, s) => {
    if (i < 6) return rakit({ naik: di([0, -1, -2, -2, -1, 0], i), mata: 'bulat', condong: di([0, 0, 1, 2, 3, 3], i), kuping: -1 }, s)
    const j = i - 6
    // Lets go of the squash as well when he is interrupted.
    const f = 1 - s.e * (1 - di([0.86, 0.68, 0.5, 0.55, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1, 1, 1, 1], j))
    const b = gepeng(rakit({ mata: j < 14 ? 'pusing' : j < 22 ? 'setengah' : 'biasa', mulut: 'datar' }, s), f)
    return tanda(s, b, ...(j < 6 ? [[2 - (j >> 1), 16 - (j >> 1), DEBU_KECIL], [25 + (j >> 1), 16 - (j >> 1), DEBU_KECIL], [4, 6 - (j >> 1), BINTANG], [24, 6 - (j >> 1), BINTANG]] as Benda[] : []))
  }),
  // Berputar di atas punggung.
  breakdance: { n: 24, tempo: 1, stance: 'belly', gambar: (i, s) => {
    const c = Math.cos((2 * Math.PI * i) / 12)
    const b = telentang(i, s)
    const lebar = Math.max(0.5, Math.abs(c))
    const putar = b.map(r => Array.from({ length: 40 }, (_, x) => { const u = (x + 0.5 - 17) / lebar * (c < 0 ? -1 : 1) + 15; return u >= 0 && u < 30 ? r[Math.floor(u)]! : '.' }).join(''))
    return tambah(putar, [34, 1 + (i % 8 < 4 ? 0 : 1), NADA], [1, 17, i % 4 < 2 ? DEBU_KECIL : ['l..l', '.ll.']])
  } },
  lari: gait(8, i => tambah(gallop(i), [i % 3, 16, ['lll']], [1 - (i % 2), 13, ['llll']], [4 - (i % 4), 18, DEBU_KECIL])),
  lariKecil: gait(8, i => trot(i)),
  // Head hanging, tail dragging along the floor.
  lesu: gait(STRIDE, i => amble(i, { headY: 4 + (i % 6 < 3 ? 0 : 1), headX: -1, eyes: 'half', mouth: 'frown', ears: 1, tail: [[7, 15], [3, 15 + (i % 6 < 3 ? 0 : 1)]] })),
  // Belly to the ground, head level, only the tail tip gives him away.
  ngendap: gait(STRIDE, i => amble(i, { low: 3, bob: 0, headY: 1, eyes: 'wide', ears: 1, tail: [[5, 10], [2, 9 + Math.sin((2 * Math.PI * i) / STRIDE)]] })),
  // Ronda: jalan pelan sambil menggigit lentera yang berayun.
  ronda: gait(STRIDE, i => tambah(amble(i, { headY: -1 }), [34 + Math.sin((2 * Math.PI * i) / STRIDE), 12, ['..e..', '.eee.', 'eyyye', 'eywye', '.eee.']])),
  // Sambil jalan: ngos-ngosan, ngedumel, menendang kerikil, menguap.
  jalanNgos: gait(STRIDE, i => tambah(amble(i, { eyes: 'half', mouth: 'tongue', headY: i % 6 < 3 ? 0 : 1 }), [20 - (i >> 1), 1 + (i >> 1), ['b', 'b']])),
  jalanDumel: gait(STRIDE, i => tambah(amble(i, { headY: 2, eyes: 'half', mouth: i % 6 < 3 ? 'frown' : 'open', ears: 1 }), [18, i % 6 < 3 ? 0 : 1, AWAN_KESAL[(i >> 1) % 2]!])),
  jalanTendang: gait(STRIDE, i => tambah(amble(i, { headY: 2, eyes: 'half', mouth: 'frown' }), [32 + 5 * Math.sin((Math.PI * i) / STRIDE), 16, PEBBLE])),
  jalanNguap: gait(STRIDE * 2, i => amble(i, { eyes: i < 4 || i > 20 ? 'open' : i < 7 || i > 17 ? 'half' : 'tight', mouth: i > 6 && i < 18 ? (i > 8 && i < 16 ? 'yawn' : 'open') : 'closed', headY: i > 7 && i < 17 ? -1 : 0 })),
  // Pose lain dengan kupu-kupu yang tetap terbang di tempatnya.
  kupuLirik: { n: 32, tempo: 2, serempak: true, gambar: (i, s) => kupuKupu(rakit({ mata: i === 20 ? 'tutup' : 'kanan', fx: i % 16 < 8 ? 1 : 2, mulut: 'datar' }, s), i, s) },
  kupuIncar: { n: 32, tempo: 2, serempak: true, gambar: (i, s) => kupuKupu(rakit({ hy: 3, bx: ayun(i, 4, 1), hx: -ayun(i, 4, 1), fx: 1, mata: 'bulat', kuping: 1 }, s), i, s) },
  lompat: { ...KEGIATAN.loncat, gambar: melompat },
  // Menerkam: merunduk, melesat ke depan, HAP.
  hap: lakon(22, 1, (i, s) => {
    const hx = di([0, -1, -1, -2, -2, 0, 2, 4, 4, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0], i)
    const m: Mulut = i < 4 ? 'biasa' : i < 8 ? 'lebar' : i < 9 ? 'mangap' : i % 4 < 2 ? 'kunyahKiri' : 'kunyahKanan'
    return tanda(s, rakit({ hx, hy: i < 5 ? 3 : i < 8 ? 0 : 1, naik: i === 6 || i === 7 ? -1 : 0, mata: i < 8 ? 'bulat' : 'senang', mulut: i > 18 ? 'biasa' : m, kuping: i < 5 ? 1 : -1 }, s), ...(i > 7 && i < 12 ? [[33, 5, ['y..', '.y.', 'yy.']], [33, 10, ['yy.', '.y.', 'y..']]] as Benda[] : []))
  }),
  // Mengejar ekor sendiri: ekornya lewat, tangannya menyambar.
  kejarEkor: lakon(24, 1, (i, s) => {
    const a = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / 24)
    const u = fase(i, 8, 12, 13, 18)
    return denganEkor({ fx: 3, hx: 1 + Math.round(2 * u), hy: Math.round(2 * a), mata: 'kanan', mulut: u > 0.5 ? 'mangap' : 'biasa', kuping: -1, kanan: u > 0 ? antara([22, 17], [30, 13], u) : undefined }, s, [34 + a, 18 - a], [36, 6 + 10 * a])
  }),
  // Selebrasi: lompat, tangan ke atas, mendarat dengan tangan dibentangkan ke bawah.
  selebrasi: lakon(30, 1, (i, s) => {
    const naik = di([0, 0, -1, -2, -2, -2, -2, -1, 0, 0], Math.min(i, 9))
    const u = fase(i, 1, 4, 6, 9)
    const t = fase(i, 8, 12, 25, 30)
    const kiri: Titik | undefined = u > 0 ? antara([7, 17], [4, 4], u) : t > 0 ? antara([7, 17], [2, 13], t) : undefined
    const kanan: Titik | undefined = u > 0 ? antara([22, 17], [26, 4], u) : t > 0 ? antara([22, 17], [28, 13], t) : undefined
    return tanda(s, rakit({ naik, hy: i === 0 || i === 9 ? 2 : i === 1 || i === 10 ? 1 : 0, kiri, kanan, mata: i > 9 ? 'senang' : 'biasa', mulut: i > 9 && i < 25 ? 'lebar' : 'senyum' }, s), ...(i > 11 && i < 26 ? [[32, i % 6 < 3 ? 0 : 1, BINTANG], [36, i % 6 < 3 ? 3 : 2, BINTANG]] as Benda[] : []))
  }),
  // Mengelak: bola melintas, kepalanya merunduk ke samping.
  ngeles: lakon(28, 1, (i, s) => {
    const u = fase(i, 3, 7, 13, 18)
    return tanda(s, rakit({ hx: Math.round(-2 * u), hy: Math.round(4 * u), miring: u > 0.5 ? -1 : 0, mata: i < 5 ? 'kiri' : i < 14 ? 'atas' : i < 22 ? 'kanan' : 'biasa', mulut: i > 16 ? 'senyum' : 'biasa', kuping: u > 0.5 ? 2 : 0 }, s), [-6 + i * 3.2, 1, BOLA[i % 2]!])
  }),
  sundulBola: lakon(16, 1, (i, s) => {
    const y = Math.round(2 - 6 * Math.sin((Math.PI * i) / 16))
    return tambah(rakit({ hy: di([3, 2, 1, 1, 1, 2, 2, 3, 3, 4, 4, 4, 4, 4, 4, 3], i), mata: 'atas', mulut: i < 6 ? 'senyum' : 'biasa', kuping: i < 3 ? 1 : 0 }, s), [12 + ayun(i, 16, 1), y - masuk(s, 6), BOLA[(i >> 1) % 2]!])
  }),
  puyeng: { n: 18, tempo: 1, gambar: (i, s) => pening(i, s) },
  gelinding: { n: 48, tempo: 1, stance: 'ball', at: i => 19 - 10 * Math.cos((2 * Math.PI * i) / 48), gambar: i => {
    const x = 19 - 10 * Math.cos((2 * Math.PI * i) / 48)
    return tambah(bola(x, (x - 9) / 7.5, 1, 12), [x - (i < 24 ? 13 : -9), 18, i % 4 < 2 ? DEBU_KECIL : ['l..l', '.ll.']])
  } },
  // Muncul mendadak dari bawah: BA!
  nongol: { n: 30, tempo: 1, stance: i => (POP[i]! > 4 ? 'under' : 'front'), gambar: (i, s) => {
    const atas = i > 6 && i < 24
    return geser(rakit({ kiri: atas ? [3, 7] : undefined, kanan: atas ? [27, 7] : undefined, mata: atas ? 'bulat' : 'biasa', mulut: atas ? 'lebar' : 'senyum', kuping: atas ? -1 : 0 }, s), Math.round(POP[i]! * s.e))
  } },
} satisfies Record<string, Lakon>

export type NamaLakon = keyof typeof LAKON
// Kejadian sekali jadi: dimainkan satu putaran, lalu dia duduk biasa walau masih ada sisa waktu (diatur di panggung.ts).
export const SEKALI: ReadonlySet<NamaLakon> = new Set<NamaLakon>(['kepentok', 'injak', 'flip', 'gedebuk', 'kaget', 'hap', 'nongol', 'selebrasi', 'faint', 'sneeze'])
export const adaLakon = (n: string): n is NamaLakon => Object.hasOwn(LAKON, n)
