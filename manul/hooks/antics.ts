// The newer routines: a lazy genius with hobbies, drama and opinions. Same rig as everything else; commands and moods are wired in bahasa.ts, aksi.ts and cerita.ts.
// Rules: every held pose keeps breathing, props slide in and out, and the last frame leads back to the first.
import { bridge, resize } from './bridge'
import { BINTANG, NADA, PAW, ayun, di, gepeng, masuk, rebahan, tanda } from './gerak'
import { gelap, rakit, tambah } from './rangka'
import type { Benda, Bingkai, Lakon, Mata, Pose, Stance, Suasana, Titik } from './rangka'

const act = (n: number, tempo: number, gambar: (i: number, s: Suasana) => Bingkai, stance?: Lakon['stance']): Lakon => ({ n, tempo, gambar, ...(stance ? { stance } : {}) })
// 0 to 1 over [a, b], held until c, back to 0 at d.
const phase = (i: number, a: number, b: number, c: number, d: number) => (i <= a || i >= d ? 0 : i < b ? (i - a) / (b - a) : i <= c ? 1 : (d - i) / (d - c))
const mix = (a: Titik, b: Titik, u: number): Titik => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
const REST: Record<'l' | 'r', Titik> = { l: [7, 17], r: [22, 17] }
const blink = (i: number, at: number, eyes: Mata): Mata => (i === at || i === at + 2 ? 'setengah' : i === at + 1 ? 'tutup' : eyes)
const only = (on: boolean, ...props: Benda[]): Benda[] => (on ? props : [])

// ---------- props ----------
const BOARD = ['ooooooooooooo', 'olelelelelelo', 'oeleleleleleo', 'ooooooooooooo']
const PAWN = ['.w.', 'www', '.w.', 'www']
const KING = ['.k.', 'kkk', '.k.', 'kkk', 'kkk']
const KING_DOWN = ['.....', 'kk.kk', 'kkkkk', 'kk.kk']
const SLATE = ['eeeeeeeeeeeee', 'ekkkkkkkkkkke', 'ekkkkkkkkkkke', 'ekkkkkkkkkkke', 'ekkkkkkkkkkke', 'ekkkkkkkkkkke', 'ekkkkkkkkkkke', 'ekkkkkkkkkkke', 'eeeeeeeeeeeee']
// Chalk, one stroke at a time: an integral, x squared, an equals sign, 42.
const CHALK: readonly Titik[] = [[2, 0], [1, 1], [1, 2], [1, 3], [0, 4], [4, 1], [5, 2], [4, 3], [6, 1], [6, 3], [8, 1], [9, 1], [8, 3], [9, 3], [0, 6], [1, 5], [2, 6], [4, 6], [5, 6], [6, 6], [8, 6], [9, 5], [10, 4]]
const GLASSES = ['.ooooo........ooooo.', 'o.....oooooooo.....o', 'o.....o......o.....o', 'o.....o......o.....o', '.ooooo........ooooo.']
const BOOK = ['.rrrrrrrr.rrrrrrrr.', 'rwwwwwwwwewwwwwwwwr', 'rwllllwwwewllllwwwr', 'rwwwwwwwwewwwwwwwwr', 'rwlllllwwewlllllwwr', '.rrrrrrrrerrrrrrrr.']
const PHONE = ['oooooo', 'osssso', 'oswsso', 'osssso', 'osswso', 'osssso', 'oooooo']
const CROWN = ['y....y....y', 'yy..yyy..yy', 'yyyyyyyyyyy', 'ymyyybyyymy', '.ooooooooo.']
const MIRROR = ['.eeeee.', 'esssswe', 'essswse', 'esswsse', 'eswssse', '.eeeee.', '...e...', '...e...']
const CANOPY = ['.........o.........', '.....mmmmommmmm....', '...mmmmmmommmmmmm..', '.mmmmmmmmommmmmmmm.', 'mm.mm.mm.o.mm.mm.mm']
const CONE = ['..ppp..', '.pppwp.', 'ppppppp', 'ececece', '.ecece.', '..ece..', '...e...']
const GUITAR = ['..............ooo', '............oeeo.', '.oooo.oooo.oeo...', 'occcocccccoeo....', 'occccckkccco.....', 'occccckkccco.....', 'occcocccco.......', '.oooo.ooo........']
const PAN = ['oooooooooo.....', 'okkkkkkkkkoooo.', '.okkkkkkkooooo.', '..ooooooo......']
const FISH = [['.bbbb..b', 'bkbbbbbb', '.bbbb..b'], ['...b.b..', '..bbbbb.', '...b.b..'], ['b..bbbb.', 'bbbbbbkb', 'b..bbbb.']]
const BULB = ['.y.', 'ywy', '.y.']
const FLAME = [['.y.y..y.', 'yryyryyr'], ['y..y.y..', 'ryyryyry']]
const FOAM = [['.ww.ww.', 'wwwwwww'], ['ww.ww.w', '.wwwww.']]

const PUDDLE = [
  ['..........................', '....ooooooooooooooo.......', '.oogggggggggggggggggooo...', 'oggdgggggdggggdggggggglooo', 'ogggggggggggggggggggggggdo', '.oooooooooooooooooooooooo.'],
  ['...........................', '...oooooooooooooooooo......', 'ooggggggggggggggggggggooo..', 'oggdgggggdggggdggggggggglo.', 'oggggggggggggggggggggggggdo', '.ooooooooooooooooooooooooo.'],
]
const DROPLET_EYES: Record<'open' | 'shut', string[]> = { open: ['.yy......yy.', 'ykky....ykky'], shut: ['............', 'oooo....oooo'] }

// ---------- lying in the dark with a phone ----------
const lyingWithPhone = (i: number, s: Suasana): Bingkai => {
  const scroll = i % 12
  const eyes: Mata = i > 30 && i < 34 ? 'layu' : scroll < 3 ? 'bawah' : 'biasa'
  const b = gelap(rebahan(s, di([0, 0, 0.5, 1, 1, 0.5], i >> 3), { mata: eyes, mulut: i > 14 && i < 24 ? 'miring' : 'biasa' }, i % 24 > 20 ? 1 : 0))
  // The screen lights the near side of his face blue; the picture moves up while the thumb scrolls.
  const lit = b.map((r, y) => (y < 9 ? r : r.slice(0, 15) + r.slice(15, 25).replace(/w/g, 's').replace(/d/g, 'n') + r.slice(25)))
  const shift = scroll < 3 ? scroll : 0
  const screen = PHONE.map((r, y) => (y > 0 && y < 6 ? PHONE[1 + ((y - 1 + shift) % 5)]! : r))
  return tambah(lit, [9, 12, screen], [7, 16 - (scroll < 3 ? scroll : 0), PAW])
}

// ---------- the faint, shot by shot ----------
const FAINT = 59
const faintStance = (i: number): Stance => (i < 24 || i > 57 ? 'front' : 'belly')
function faint(i: number, s: Suasana): Bingkai {
  if (i < 12) {
    // The back of a paw to the forehead.
    const u = phase(i, 0, 6, 20, 21)
    return rakit({ kanan: mix(REST.r, [17, 6], u), miring: u > 0.6 ? -1 : 0, hy: u > 0.5 ? -1 : 0, mata: u > 0.6 ? 'tutup' : 'atas', mulut: u > 0.5 ? 'bicara' : 'biasa', alis: 'sedih' }, s)
  }
  if (i < 22) {
    const sway = di([1, 2, 3, 2, 0, -2, -3, -1, 1, 3], i - 12)
    return rakit({ kanan: [17 + sway / 2, 6], condong: sway, mata: i > 18 ? 'putih' : 'tutup', mulut: 'mangap', alis: 'sedih', hy: i > 19 ? 1 : 0 }, s)
  }
  if (i > 55) return bridge('belly', di([0.75, 0.5, 0.25], i - 56), s)
  const lying = (muka: Pose, f = 1) => gepeng(flatOut(i, s, muka), f)
  if (i < 24) return bridge('belly', i === 22 ? 0.25 : 0.5, s)
  if (i < 28) return tambah(lying({ mata: 'putih', mulut: 'lidah' }, di([0.7, 0.62, 0.8, 0.92], i - 24)), [1 - (i - 24), 17, ['.ll.', 'llll']], [29 + (i - 24), 17, ['.ll.', 'llll']])
  // Checks that somebody is watching, then goes back to being dead.
  const peek = i > 37 && i < 47
  return lying({ mata: 'tutup', mataKanan: peek ? (i < 40 || i > 44 ? 'setengah' : 'kanan') : 'tutup', mulut: peek ? 'biasa' : 'lidah' })
}
const flatOut = (i: number, s: Suasana, muka: Pose) => tambah(gepeng(rakit(muka, { ...s, e: 1 }), 1, true), [4, i < 28 ? 0 : 1, PAW], [19, i < 28 ? 2 : 1, PAW])

// ---------- melting ----------
const MELT = 60
function melt(i: number, s: Suasana): Bingkai {
  const sag = (n: number): Bingkai => gepeng(resize(rakit({ hy: Math.min(4, n), mata: n > 2 ? 'layu' : 'setengah', mulut: 'datar', kuping: n > 1 ? 2 : 1 }, s), 1 + 0.03 * n * s.e), 1 - s.e * di([0, 0, 0.05, 0.12, 0.22, 0.34, 0.46], n))
  if (i < 12) return sag(i >> 1)
  if (i >= 50) return sag(Math.max(0, 6 - ((i - 49) >> 1) - 1))
  // Called away while he is liquid: he rises evenly from the floor.
  if (s.e < 1) return gepeng(rakit({ hy: 4, mata: 'layu', mulut: 'datar' }, s), 1 - 0.7 * s.e)
  const j = i - 12
  // The puddle spreads, blinks, sends out one ripple, then gathers itself.
  const deep = j < 3 ? 2 - j : j > 35 ? j - 35 : 0
  const pool = PUDDLE[Math.floor(j / 6) % 2]!
  const eyes = j === 12 || j === 13 || (j > 24 && j < 30) ? DROPLET_EYES.shut : DROPLET_EYES.open
  const base = Array.from({ length: 20 }, () => '.'.repeat(40))
  // Half way he is still a very flat cat; the rest of him follows a moment later.
  if (deep || j === 2 || j === 35) return tambah(gepeng(rakit({ hy: 4, mata: 'layu', mulut: 'datar', kuping: 2, ekor: 'tanpa' }, { ...s, e: 1 }), [0.2, 0.3, 0.42][deep]!), [3, 14 + 2 - deep, pool.slice(0, 4 + deep)])
  return tambah(base, [3, 14, pool], [9, 15, eyes], [14, 17, ['.pp.']], [2 - (j % 8 >> 2), 18, ['ll']], [30, 16 + (j % 12 < 6 ? 0 : 1), ['.oooo.', 'olklko', '.oooo.']])
}

export const ANTICS = {
  // ---------- quietly brilliant ----------
  // One bored push of a pawn and the other king lies down by himself.
  chess: act(44, 2, (i, s) => {
    const reach = phase(i, 10, 15, 19, 24)
    const push = i < 15 ? 0 : i < 20 ? i - 15 : 5
    const down = i > 25 && i < 41
    const y = masuk(s, 8)
    const b = rakit({ fx: 2, hx: reach > 0.5 ? 1 : 0, hy: i > 3 && i < 10 ? 1 : 0, kanan: reach ? mix(REST.r, [25 + push * 0.6, 14], reach) : undefined, mata: i < 10 ? blink(i, 4, 'malas') : i < 26 ? 'bawah' : i < 38 ? blink(i, 32, 'setengah') : 'malas', mulut: i > 26 && i < 38 ? 'miring' : 'datar' }, s)
    return tambah(b, [26, 16 + y, BOARD], [26 + push * 0.6, 12 + y, PAWN], [35 - (down ? 1 : 0), (down ? 12 : 11) + y, i === 25 || i === 41 ? ['..k', '.kk', 'kk.', 'kkk', '.kk'] : down ? KING_DOWN : KING], ...only(s.e === 1 && i > 26 && i < 34, [34, 6 - ((i - 26) >> 2), BINTANG]))
  }),
  // Writes it out, notices you, wipes it, has never seen a formula in his life.
  formula: act(56, 2, (i, s) => {
    const strokes = i < 28 ? Math.floor((i / 26) * CHALK.length) : i < 36 ? CHALK.length : Math.max(0, CHALK.length - (i - 35) * 4)
    const [cx, cy] = CHALK[Math.max(0, Math.min(CHALK.length - 1, strokes - 1))]!
    const wiping = i >= 36 && i < 43
    const y = -masuk(s, 9)
    const hand: Titik | undefined = i < 28 ? [27 + cx * 0.8, 6 + cy * 0.8] : wiping ? [31 + ayun(i, 4, 3), 6 + ((i - 36) >> 1)] : i < 36 ? [28, 11] : i < 47 ? mix(REST.r, [28, 11], (47 - i) / 5) : undefined
    const eyes: Mata = i < 27 ? (i % 9 === 4 ? 'setengah' : 'kanan') : i < 36 ? (i < 30 ? 'biasa' : 'bulat') : wiping ? 'biasa' : blink(i, 50, 'atas')
    const b = rakit({ fx: i < 27 ? 3 : i < 43 ? 0 : -2, mata: eyes, mulut: i > 43 ? 'miring' : i > 28 && i < 36 ? 'bicara' : 'datar', kuping: i > 28 && i < 36 ? -1 : 0, ekor: 'tanpa' }, s)
    const written = tambah(b, [27, 1 + y, SLATE], ...CHALK.slice(0, strokes).map(([x, r]): Benda => [28 + x, 2 + r + y, ['w']]))
    const p: Benda[] = hand ? [[Math.round(22 + (hand[0] - 22) * s.e) - 1, Math.round(17 + (hand[1] - 17) * s.e), ['.ooo.', 'owwwo', 'owwwo', '.ooo.']]] : []
    return tambah(written, ...p, ...only(s.e === 1 && i > 45 && i < 53, [32, 13 - ((i - 45) >> 2), NADA]))
  }),
  // Eyes run along the lines, the page turns, and he yawns at the ending.
  readBook: act(48, 2, (i, s) => {
    const line = i % 8
    const turn = i % 24 > 19
    const y = 14 + masuk(s, 7)
    const eyes: Mata = i > 40 && i < 45 ? 'tutup' : turn ? 'kanan' : line < 4 ? 'kiri' : 'bawah'
    const b = rakit({ hy: 1, mata: eyes, mulut: i > 40 && i < 45 ? 'mangap' : 'datar', fx: 0 }, s)
    const page: Benda[] = turn ? [[di([15, 13, 10, 8], (i % 24) - 20), y - 1, di([['...ww', '..www', '.wwww', 'wwww.'], ['.ww', '.ww', '.ww', '.ww'], ['ww.', 'ww.', 'ww.', 'ww.'], ['ww...', 'www..', 'wwww.', '.wwww']], (i % 24) - 20)]] : []
    return tambah(b, ...only(s.e > 0.4, [5, 8 + Math.round(s.e) + (s.e < 0.6 ? -3 : 0), GLASSES]), [5, y, BOOK], ...page, [2, y + 2, PAW], [21, y + 2 - (turn ? 1 : 0), PAW])
  }),
  // Eye to the glass, then the star winks back.
  telescope: act(40, 2, (i, s) => {
    const look = phase(i, 2, 6, 30, 35)
    const wow = i > 18 && i < 30
    const x = masuk(s, 14)
    const b = rakit({ fx: 2, hx: 1, hy: look > 0.5 ? 0 : 1, kanan: mix(REST.r, [25, 13], Math.min(1, look + 0.3)), mata: look > 0.6 ? 'tutup' : 'atas', mataKanan: look > 0.6 ? (wow ? 'bulat' : 'atas') : 'atas', mulut: wow ? 'bicara' : 'datar', miring: look > 0.6 ? 1 : 0, ekor: 'tanpa' }, s)
    return tambah(b, [30 + x, 11, ['..ee', '..ee', '.e.e', '.e..e', 'e...e', 'e....e', 'e....e', 'e.....e']], [26 + x, 4, ['......ooo', '....oolnno', '..oolldno', 'oolldddo.', 'olldddo..', '.odoo....', '..o......']], ...only(s.e === 1, [36, i % 8 < 4 && wow ? 0 : 1, wow ? (i % 4 < 2 ? BINTANG : ['y.y', '.w.', 'y.y']) : ['...', '.y.']], [1, 1 + (i % 16 < 8 ? 0 : 1), ['w']]))
  }),
  // Floating, because walking would be effort. One eye checks that it looks impressive.
  meditate: act(48, 2, (i, s) => {
    const up = phase(i, 2, 12, 36, 46)
    const lift = Math.round(-2 * up)
    const peek = i > 22 && i < 30
    const b = rakit({ naik: lift, tekuk: Math.round(up), kiri: mix(REST.l, [4, 14], up), kanan: mix(REST.r, [25, 14], up), hy: i % 16 < 8 ? 0 : 1, mata: up > 0.4 ? 'tutup' : 'setengah', mataKanan: peek ? (i < 24 || i > 28 ? 'setengah' : 'biasa') : up > 0.4 ? 'tutup' : 'setengah', mulut: peek ? 'miring' : 'biasa' }, s)
    return tanda(s, b, ...only(up > 0.3, [6 + (i % 4 < 2 ? 0 : 1), 19, ['d'.repeat(16 - (i % 4 < 2 ? 0 : 2))]]), ...only(up === 1, [1 + ayun(i, 24, 1), 3 + ayun(i, 12, 1), ['.y.', 'y.y', '.y.']], [30 - ayun(i, 24, 1), 2 - ayun(i, 12, 1), ['.y.', 'y.y', '.y.']]))
  }),

  // ---------- drama ----------
  faint: act(FAINT, 1, faint, faintStance),
  melt: act(MELT, 1, melt),
  // The crown drops in from above and he waves with as little arm as possible.
  crown: act(44, 2, (i, s) => {
    const drop = i < 6 ? di([-6, -4, -2, 0, 1, 0], i) : i > 39 ? di([-1, -3, -5, -7], i - 40) : 0
    const hy = i === 4 ? 2 : i === 3 || i === 5 ? 1 : 0
    const wave = phase(i, 9, 13, 31, 36)
    const b = rakit({ hy, kanan: wave ? mix(REST.r, [27 + 1.4 * Math.sin((2 * Math.PI * i) / 8), 8], wave) : undefined, mata: i < 5 ? 'atas' : i < 9 ? 'biasa' : blink(i, 24, 'setengah'), mulut: i > 7 ? 'miring' : 'datar', kuping: i > 2 && i < 40 ? 1 : 0, bx: 0 }, s)
    return tambah(b, ...only(s.e === 1, [9, drop + hy, CROWN]), ...only(s.e === 1 && i > 12 && i < 36, [di([1, 31], (i >> 2) % 2), 1 + (i % 4 < 2 ? 0 : 1), BINTANG]))
  }),
  // Finds his good side, approves, winks.
  mirror: act(44, 2, (i, s) => {
    const side = i < 12 ? 2 : i < 22 ? -2 : i < 26 ? 0 : 2
    const wink = i > 29 && i < 36
    const x = masuk(s, 11)
    const up = ayun(i, 22, 1)
    const b = rakit({ kanan: [28, 14 + up], fx: i % 22 > 19 || i === 12 || i === 22 ? 0 : side, miring: side > 0 ? 1 : side < 0 ? -1 : 0, mata: wink ? 'biasa' : blink(i, 16, 'kanan'), mataKanan: wink ? 'senang' : blink(i, 16, 'kanan'), mulut: i > 25 ? 'miring' : 'datar', pipi: i > 26, ekor: 'tanpa' }, s)
    return tambah(b, [29 + x, 5 + up, MIRROR], [28 + x, 12 + up, PAW], ...only(s.e === 1 && i > 28 && i < 38, [35, 2 + (i % 4 < 2 ? 0 : 1), BINTANG], [26, 2, ['y']]))
  }),
  // Three claps, a second apart, without blinking.
  slowClap: act(36, 2, (i, s) => {
    const j = i % 12
    const u = di([0, 0, 0, 0.3, 0.7, 1, 1, 0.8, 0.5, 0.2, 0, 0], j)
    const hit = j === 5 || j === 6
    return tanda(s, rakit({ kiri: [8.5 + 4 * u, 14], kanan: [20.5 - 4 * u, 14], mata: i === 34 ? 'layu' : 'setengah', mulut: 'datar', hy: hit ? 1 : 0, kuping: 1 }, s), ...only(hit, [11, 10, ['y.....y', '.y...y.']]))
  }),
  // All the way round and back, then the sigh.
  eyeRoll: act(32, 2, (i, s) => {
    const eyes = di<Mata>(['setengah', 'setengah', 'malasKiri', 'kiri', 'kiri', 'atas', 'putih', 'putih', 'putih', 'atas', 'kanan', 'kanan', 'malas', 'bawah', 'bawah', 'layu', 'tutup', 'tutup', 'tutup', 'tutup', 'layu', 'setengah'], Math.min(i, 21))
    const sigh = i - 16
    const b = rakit({ mata: eyes, fx: di([0, 0, -1, -1, -1, 0, 0, 0, 0, 1, 1, 1, 1, 0], Math.min(i, 13)), hy: i > 4 && i < 11 ? -1 : i > 16 && i < 24 ? 2 : i > 14 && i < 27 ? 1 : 0, mulut: sigh > 0 && sigh < 8 ? 'bicara' : 'manyun', kuping: i > 13 && i < 26 ? 1 : 0 }, s)
    return tanda(s, b, ...only(sigh > 0 && sigh < 9, [17 + sigh, 15, di([['ll', 'll'], ['.ll.', 'llll', '.ll.'], ['.l.l', 'l...', '.l.l']], Math.min(2, Math.floor(sigh / 3)))]))
  }),

  // ---------- his own body, betraying him ----------
  // It tickles. It builds. False alarm. It does not stay a false alarm.
  sneeze: act(44, 1, (i, s) => {
    const hy = di([0, 0, 0, 0, 0, -1, -1, 0, 0, 0, 0, 0, -1, -1, -2, -2, -2, -2, 2, 4, 4, 3, 2, 2, 1, 1, 0, 0], Math.min(i, 27))
    const boom = i > 17 && i < 25
    const eyes: Mata = i < 5 ? 'bawah' : i < 7 ? 'setengah' : i < 11 ? 'biasa' : i < 14 ? 'setengah' : i < 25 ? 'rapat' : i < 38 ? blink(i, 30, 'bulat') : 'malas'
    const b = rakit({ hy, hx: boom && i % 2 ? 1 : 0, mata: eyes, mulut: i > 11 && i < 18 ? 'mangap' : i > 17 && i < 22 ? 'lebar' : i > 37 ? 'manyun' : 'datar', kuping: boom ? 2 : i > 13 && i < 18 ? 1 : 0, alis: i > 37 ? 'galak' : undefined }, s)
    return tanda(s, b, ...only(i % 4 < 2 && i < 12, [16, 9, ['l']]), ...only(boom, [2 - (i - 18), 15, di([['.ll', 'lll', '.ll'], ['ll.l', '.ll.', 'l.ll'], ['l..l', '....', '.l..']], Math.min(2, (i - 18) >> 1))], [24 + (i - 18), 15, di([['ll.', 'lll', 'll.'], ['l.ll', '.ll.', 'll.l'], ['l..l', '....', '..l.']], Math.min(2, (i - 18) >> 1))]))
  }),
  // Hop. Pause. Hop. Less amused every time.
  hiccup: act(48, 1, (i, s) => {
    const j = i % 16
    const round = Math.floor(i / 16)
    const hop = di([0, -1, -2, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], j)
    const eyes: Mata = j > 0 && j < 5 ? 'bulat' : round === 0 ? (j < 10 ? 'biasa' : 'atas') : round === 1 ? 'malas' : 'sipit'
    return tanda(s, rakit({ naik: hop, hy: j === 4 ? 2 : j === 5 ? 1 : 0, mata: eyes, mulut: j > 0 && j < 4 ? 'bicara' : round === 2 ? 'manyun' : 'datar', kuping: j > 0 && j < 4 ? -1 : round === 2 ? 1 : 0, alis: round === 2 && j > 4 ? 'galak' : undefined }, s), ...only(j > 0 && j < 7, [30, 4 - (j >> 1), ['.s.', 's.s', '.s.']], [34, 1, ['s']]))
  }),

  // ---------- around the house ----------
  brushTeeth: act(36, 1, (i, s) => {
    const done = i > 25
    const x = 14 + Math.round(3 * Math.sin((2 * Math.PI * i) / 6))
    const b = rakit({ kanan: done ? mix([21, 14], REST.r, Math.min(1, (i - 25) / 5)) : [x + 6, 14], mata: done ? (i < 34 ? 'senang' : 'biasa') : i % 18 < 12 ? 'biasa' : 'atas', mulut: done ? 'nyengir' : 'gigi', hy: i % 6 < 3 ? 0 : done ? 0 : 1, pipi: false }, s)
    return tanda(s, b, ...only(!done, [x - 1, 12, ['wwwbbbb']], [11, 14, FOAM[(i >> 1) % 2]!]), ...only(done && i < 34, [di([19, 20, 21], (i - 26) >> 2), 10, i % 4 < 2 ? BINTANG : ['...', '.w.']]), ...only(!done && i > 8, [22, 12 - ((i - 9) >> 2), ['w']]))
  }),
  // Lick, lick, regret, lick.
  iceCream: act(44, 2, (i, s) => {
    const freeze = i > 21 && i < 33
    const lick = !freeze && i % 6 < 3
    const y = masuk(s, 8)
    const b = rakit({ kanan: [26, 15], fx: freeze ? 0 : 2, hx: freeze ? i % 2 : lick ? 1 : 0, mata: freeze ? 'rapat' : lick ? 'senang' : blink(i, 16, 'kanan'), mulut: freeze ? 'gigi' : lick ? 'lidah' : 'senyum', kuping: freeze ? 2 : 0, alis: freeze ? 'sedih' : undefined }, s)
    return tambah(b, [23, 9 + y + (lick ? 1 : 0), CONE], [22, 14 + y, PAW], ...only(s.e === 1 && freeze, [5 + (i % 2), 0, ['s.s', '.s.', 's.s']], [19 - (i % 2), 0, ['.s.', 'sss', '.s.']]))
  }),
  // Strum down, strum up, and a last chord held far too long.
  guitar: act(48, 1, (i, s) => {
    const end = i > 35
    const y = 11 + masuk(s, 9)
    const strum = end ? (i < 39 ? i - 36 : 3) : di([0, 1, 2, 3, 2, 1], i)
    const b = rakit({ hx: end ? 0 : ayun(i, 12, 1), miring: end ? -1 : ayun(i, 24, 1), hy: end && i < 45 ? -1 : 0, mata: end ? 'tutup' : i % 24 < 12 ? 'senang' : 'setengah', mulut: end ? 'lebar' : i % 12 < 6 ? 'bicara' : 'senyum' }, s)
    return tambah(b, [6, y, GUITAR], [8, y + 2 + strum, PAW], [17 + (i % 12 < 6 ? 0 : 1), y, PAW], ...only(s.e === 1, [30 + ((i % 12) >> 2), 6 - ((i % 12) >> 1), NADA], ...only(end, [1, 5 - ((i - 36) >> 2), NADA])))
  }),
  // Toss, catch, toss, hat.
  cook: act(48, 1, (i, s) => {
    const j = i % 24
    const second = i >= 24
    const up = j > 3 && j < 17
    const n = (j - 4) / 13
    const y = 14 + masuk(s, 7) - (j === 3 || j === 4 ? 2 : j === 2 || j === 5 ? 1 : 0)
    const onHead = second && j > 10
    const fish: Benda = onHead ? [11, j > 21 ? di([1, 5], j - 22) : 1, FISH[0]!] : up ? [29 - (second ? 14 * n : 0), 11 - 11 * Math.sin(Math.PI * Math.min(1, n)), FISH[(j >> 1) % 3]!] : [29, y - 2, FISH[0]!]
    const b = rakit({ kanan: [24, y + 1], fx: up && !onHead ? 1 : onHead ? 0 : 2, mata: onHead ? (j < 13 ? 'bulat' : 'setengah') : up ? 'atas' : 'kanan', mulut: onHead ? (j > 14 ? 'miring' : 'datar') : up ? 'bicara' : 'senyum', hy: onHead && j < 13 ? 2 : 0, ekor: 'tanpa' }, s)
    return tambah(b, [26, y, PAN], [22, y, PAW], [27, 18 + masuk(s, 3), FLAME[(i >> 1) % 2]!], ...only(s.e === 1, fish))
  }),
  umbrella: act(32, 1, (i, s) => {
    const x = 4 + ayun(i, 32, 1)
    const drops = [0, 5, 11, 16, 23, 29].flatMap((d, k): Benda[] => {
      const y = (i + d * 3) % 16
      const at = (k * 7 + 1) % 38
      // Drops stop at the canopy and jump off it.
      return at > 3 && at < 24 && y > 1 ? (y < 4 ? [[at - 1, 0, ['b.b']]] : []) : [[at, y + 2, ['b', 'b']]]
    })
    const b = rakit({ kanan: [22, 13], hy: 2, mata: blink(i, 20, i < 14 ? 'setengah' : 'atas'), mulut: 'datar', kuping: 2 }, s)
    return tambah(b, [23 + ayun(i, 32, 1), 4 - masuk(s, 6), Array.from({ length: 12 }, () => 'o')], [x + 1, -masuk(s, 6), CANOPY], [20, 12, PAW], ...only(s.e === 1, ...drops))
  }),

  // ---------- after dark ----------
  phone: act(48, 1, lyingWithPhone, 'lying'),
  // The lights drift by, one settles on his nose, and he goes cross-eyed with dignity.
  fireflies: act(64, 1, (i, s) => {
    const guest = i > 27 && i < 50
    const fly = (k: number): Titik => [20 + 17 * Math.sin((2 * Math.PI * (i + k * 21)) / 64), 5 + 4 * Math.sin((4 * Math.PI * (i + k * 13)) / 64)]
    const [gx, gy]: Titik = guest ? [14, 8] : i <= 27 ? mix([38, 1], [14, 8], i / 27) : mix([14, 8], [38, 1], (i - 49) / 15)
    const dx = Math.round((gx - 14) / 8)
    const b = rakit({ fx: guest ? 0 : dx, mata: guest ? 'kanan' : dx > 1 ? 'kanan' : dx < -1 ? 'kiri' : 'atas', mataKanan: guest ? 'kiri' : undefined, mulut: guest ? 'bicara' : 'biasa', kuping: -1 }, s)
    return tanda(s, b, ...[1, 2].map((k): Benda => [fly(k)[0], fly(k)[1], (i + k * 5) % 16 < 10 ? BULB : ['...', '.y.']]), [gx, gy, i % 12 < 9 ? BULB : ['...', '.y.']])
  }),
} satisfies Record<string, Lakon>
export type Antic = keyof typeof ANTICS
