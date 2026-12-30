// What he gets up to beyond moving about: idle life, the pointer, sleep, toys, moods. Mixed into Body (body.js), so every one of
// these is a generator like the others there. Front views are numbers for front.js, side views numbers for rig.js.
const P = require('./poses')

const soft = p => p * p * (3 - 2 * p)
const out = p => 1 - (1 - p) ** 2
const TAU = 2 * Math.PI

// ---------- things ----------
const ZED = [['bbb', '.b.', 'bbb'], ['bbbb', '..b.', '.b..', 'bbbb']]
const NOTES = [['.bb', '.b.', '.b.', 'bb.', 'bb.'], ['bbbb', 'b..b', 'b..b', 'bb.bb']]
const STAR = ['.y.', 'yyy', '.y.']
const stars = (i, y = 0) => [0, 1, 2].map(n => i / 6 + (n * TAU) / 3).map(t => [13 + 13 * Math.cos(t), y - 1 + 3 * Math.sin(t), STAR]) // going round his head
const BULB = [['.ooo.', 'olllo', 'olllo', '.olo.', '.ddd.'], ['.yyy.', 'yywyy', 'yywyy', '.yyy.', '.ddd.']]
const SHADES = ['oooooooooooooooooooo', 'okwkkkkoooookwkkkkko', 'okkkkkko....okkkkkko', 'okkkkkko....okkkkkko', '.oooooo......oooooo.']
const GLASSES = ['eeeeeee....eeeeeee', 'e.....eeeeee.....e', 'e.....e....e.....e', 'e.....e....e.....e', 'e.....e....e.....e', '.eeeee......eeeee.']
const PAPER = ['oooooooooooooooooooooo', 'owwwwwwwwwoowwwwwwwwwo', 'owddddddwwoowwddddddwo', 'owwwwwwwwwoowwwwwwwwwo', 'owddddwwwwoowwddddddwo', 'owwwwwwwwwoowwwwwwwwwo', 'owdddddwwwoowwddddwwwo', 'owwwwwwwwwoowwwwwwwwwo', 'oooooooooooooooooooooo']
const BOX = ['oooooooooooooooooooooooooooooo', 'oecccccccccccccccccccccccccceo', 'oecccccccccwwwwwwccccccccceeeo', 'oecccccccccwwwwwwcccccccceeeeo', 'oecccccccccccccccccccccceeeeeo', 'oooooooooooooooooooooooooooooo']
const FLAP = ['ooooo', 'occco', '.ooo.']
const BACK = ['oooooooooooooooooooooooooooooo', 'oeeeeeeeeeeeeeeeeeeeeeeeeeeeeo', 'oeeeeeeeeeeeeeeeeeeeeeeeeeeeeo']
const CANS = { cup: ['.ooo', 'ommo', 'ommo', 'ommo', '.ooo'] }
const YARN = [['..oooo..', '.ommmro.', 'ommrrmmo', 'omrmmrmo', 'ormmmmro', 'ommrrmmo', '.ormmmo.', '..oooo..'], ['..oooo..', '.orrmmo.', 'ormmmrmo', 'ommmrmmo', 'ommrmmro', 'omrmmrmo', '.ommrmo.', '..oooo..']]
const BUBBLES = [['bb', 'bb'], ['.bb.', 'bw.b', 'b..b', '.bb.'], ['.bbb.', 'bw..b', 'b...b', 'b...b', '.bbb.'], ['b...b', '.....', '.....', 'b...b']]
const CHALK = [['b.b.bbb', '.b.....', 'b.b.bbb'], ['.b...bb', 'bbb...b', '.b...bb', '......b', '.....bb'], ['bbb.b.b', '.b...b.', '.b..b.b'], ['bb...b', '.b..b.', 'bb.b..', 'b.b...', 'bbb..b']]
const SPRAY = ['b..b.', '.b..b', 'b.b..', '.b.b.']
const { IKAN: FISH } = require(require('path').join(require('./lib-path').LIB, 'lakon'))
const JUG = [['.oooo...', 'obbbbo..', 'owwwwooo', 'obbbbo.o', 'obbbbooo', 'oooooo..'], ['...oo...', '..obbo..', '.obbbbo.', 'obbwwbbo', '.owbbbo.', '..obbo..', '...oo...']]
// full: 0..1; the light dots wander over the water.
const bowl = (full, i = 0) => [
  'oooooooooooooooo',
  full > 0.5 ? `o${'bbbsbbbbbsbbbbb'.slice(i % 4, i % 4 + 10).padEnd(14, 'b')}o` : 'oeeeeeeeeeeeeeeo',
  full > 0 && full <= 0.5 ? '.obbbbbbbbbbbbo.' : '.omrrrrrrrrrrro.',
  '..oooooooooooo..',
]
const TIN = ['.oooooooooooo.', '.obbbbbbbbbbo.', '.obsbbbbbbbbo.', '.obbbbbbbbbbo.', '.oooooooooooo.']
const LID = ['.oooooooooooooo.', 'obsssbbbbbbbbbbo', '.oooooooooooooo.']
const BANG = ['mm', 'mm', 'mm', '..', 'mm']

// ---------- helpers for the puppet ----------
const calm = { mouth: 'flat', lidL: 0.25, lidR: 0.25 }
const sleepy = { lidL: 0.75, lidR: 0.75, mouth: 'flat', earL: 1, earR: 1 }
const asleep = { lidL: 1, lidR: 1, mouth: 'cat', earL: 1, earR: 1 }
const wrap = { curl: 1, bend: [37, 21], tip: [15, 19], swish: 0.4 } // the tail laid round his feet
// Letters of sleep going up one after the other. i = steps.
const zeds = (i, x = 30, y = 4) => [0, 1].map(n => (i + n * 45) % 90).filter(t => t < 70).map(t => [x + t / 14 + Math.sin(t / 9), y - t / 7, ZED[t > 30 ? 1 : 0]])
// Where the pointer is from his face, each -1..1, and how far in dots.
function pointer(body) {
  const c = body.cursor()
  const [dx, dy] = [(c.x - body.x) / body.dot - 24.5, (c.y - body.y) / body.dot - 35]
  return { dx, dy, far: Math.hypot(dx, dy), x: Math.max(-1, Math.min(1, dx / 26)), y: Math.max(-1, Math.min(1, dy / 22)) }
}
const facing = ({ x, y }) => ({ turn: 2.6 * x, nod: y > 0 ? 0.8 * y : 1.2 * y, gx: 1.3 * x, gy: 1.3 * y })

class Antics {
  // ---------- idle life ----------
  // Front low and hips up, then the other way round, one hind leg out behind. Yawns in the middle of it.
  *stretch() {
    const { stand } = P.POSES
    const bow = { ...stand, hip: [22, 30], chest: [33, 38.5], head: [34, 29.5], fn: [46, 43], ff: [49, 43], hn: [24, 43], hf: [20, 43], bend: [13, 27], tip: [15, 17], eyes: 'half', ears: 1 }
    const lean = { ...stand, hip: [27, 34], chest: [39, 30], head: [37, 20], fn: [39, 43], ff: [42, 43], hn: [24, 43], hf: [11, 41], bend: [18, 38], tip: [12, 32], eyes: 'shut', ears: 1 }
    yield* this.into(stand, 5)
    yield* this.into(bow, 16)
    yield* this.keep(26, i => ({ ...bow, chest: [33 + 0.8 * Math.sin(i / 5), 38.5], head: [34 + soft(Math.min(1, i / 10)), 29.5 - 2 * soft(Math.min(1, i / 10))], tip: [15 + 2 * Math.sin(i / 6), 17], eyes: 'shut', mouth: i > 5 && i < 22 ? 'yawn' : 'shut' }))
    yield* this.into(stand, 12)
    yield* this.into(lean, 14)
    yield* this.keep(18, i => ({ ...lean, hf: [11 + (i % 4 < 2 ? 0 : 0.7), 41 - (i % 4 < 2 ? 0 : 0.6)] }))
    yield* this.into(stand, 12)
    yield* this.turn({ ...calm, eyes: 'happy', mouth: 'smile' }, 8)
    yield* this.stay(20)
  }
  // Licks a paw, wipes it over his ear, and halfway through forgets what he was doing, tongue out.
  *groom() {
    const lick = (i, side = 1) => ({ pawR: [19.5, 13 + 1.2 * Math.sin(i / 2.4)], mouth: i % 15 < 8 ? 'lickR' : 'flat', hy: 1 + 0.6 * Math.sin(i / 2.4), lidL: 1, lidR: 1, tilt: 0.6 * side })
    const wipe = i => { const u = 0.5 - 0.5 * Math.cos((TAU * i) / 18); return { pawR: [24 - 2 * u, 4 + 9 * u], hy: 1.5, tilt: 1 + 0.5 * u, earR: u < 0.4 ? 2 : 0, lidL: 1, lidR: 1, mouth: 'flat' } }
    yield* this.turn(lick(0), 9)
    for (let round = 0; round < 2; round++) {
      yield* this.stay(32, lick)
      yield* this.turn(wipe(0), 8)
      yield* this.stay(54, wipe)
      yield* this.turn(lick(0), 8)
    }
    yield* this.turn({ mouth: 'blep', pawR: [20, 12], hy: 1, pupil: 0.7, earL: -1, earR: -1 }, 6)
    yield* this.stay(46)
    yield* this.turn({ mouth: 'blep', gx: 1, turn: 1 }, 7)
    yield* this.stay(16)
    yield* this.turn(calm, 7)
  }
  // Tucks everything in and becomes bread.
  *loaf() {
    const bread = { legs: 'loaf', hy: 1.5, wide: 2, ...wrap, ...calm }
    yield* this.turn({ hy: -1, mouth: 'flat' }, 8)
    yield* this.turn({ ...bread, hy: 3, lidL: 0.5, lidR: 0.5 }, 9, out)
    yield* this.turn(bread, 8)
    yield* this.stay(120, i => ({ earR: i % 63 > 55 ? (i % 4 < 2 ? 1 : 0) : 0, tip: [15 + 1.5 * Math.sin(i / 11), 19] }))
    yield* this.turn({ ...bread, eyes: 'happy', mouth: 'smile', blush: true }, 6)
    yield* this.stay(60)
    yield* this.turn(calm, 10)
  }
  // Aah.. aaah.. CHOO, and looks round for who that was.
  *sneeze() {
    for (const [n, back] of [[14, 1], [12, 2], [10, 3]]) {
      yield* this.turn({ hy: -back, nod: -1, lidL: 0.75, lidR: 0.75, mouth: 'o', earL: 0.5, earR: 0.5 }, n)
      yield* this.stay(4)
      if (back < 3) yield* this.turn({ mouth: 'wobble', lidL: 0.5, lidR: 0.5, hy: 0 }, 7)
    }
    yield* this.turn({ hy: 2.5, nod: 0, wide: 1.5, eyes: 'squeeze', mouth: 'wide', earL: 2, earR: 2, y: 0 }, 2, out)
    this.puff(8)
    this.puff(40)
    yield* this.stay(12, i => ({ hx: i % 2 }), i => [[[4 - i, 17 + i / 3, SPRAY], [22 + i, 17 + i / 3, SPRAY]]])
    yield* this.turn({ hy: -1, pupil: 0.8, mouth: 'flat', earL: -1, earR: -1 }, 6)
    for (const way of [-1, 1]) {
      yield* this.turn({ gx: 1.3 * way, turn: 2.5 * way, mouth: 'flat', earL: -1, earR: -1 }, 7)
      yield* this.stay(14)
    }
    yield* this.turn({ ...calm, mouth: 'smirk' }, 7)
    yield* this.stay(18)
  }
  // Shakes himself like a wet dog: the head first, the tail last.
  *shake() {
    yield* this.turn({ hy: 1, eyes: 'squeeze', earL: 1, earR: 1, mouth: 'flat' }, 6)
    const [bend, tip] = [[37, 16], [35, 6]]
    for (let i = 0; i < 44; i++) {
      const [a, b] = [Math.min(1, i / 8) * Math.min(1, Math.max(0, (34 - i) / 8)), Math.min(1, Math.max(0, i - 6) / 8) * Math.min(1, (44 - i) / 8)]
      const w = Math.sin(i * 1.25)
      this.puppet({ ...this.fp, hx: 2.6 * a * w, tilt: 1.2 * a * w, earL: 1 + a * w, earR: 1 - a * w, x: 0.8 * b * Math.sin(i * 1.25 - 1), wide: 1.5 * b, curl: 1, bend, tip: [tip[0] + 4 * b * Math.sin(i * 1.25 - 2), tip[1]], fat: 1.6 * b, mouth: 'wobble', eyes: 'squeeze' },
        a > 0.5 ? [[0 - (i % 6), 6 + (i % 5), ['l']], [29 + (i % 6), 5 + (i % 4), ['l']], [12, -2 - (i % 4), ['l.l']]] : [])
      yield
    }
    yield* this.turn({ wide: 2, fat: 0.5, mouth: 'flat', curl: 1, bend, tip }, 5)
    yield* this.stay(12)
    yield* this.turn(calm, 10)
  }
  // The secret genius: sums float by, a paw on his chin, and there it is.
  *think() {
    const chin = { pawR: [19, 16.5], tilt: 1, hy: 1, gx: 0.8, gy: -1, turn: 1, mouth: 'flat', lidL: 0.25, lidR: 0.25 }
    const sums = i => CHALK.map((c, n) => [c, i - n * 22, [32, 0, 33, 2][n]]).filter(([, t]) => t > 0 && t < 80).map(([c, t, x]) => [x + Math.sin(t / 10), 1 - t / 5, c.map(r => r.slice(0, Math.ceil(t / 3)))])
    yield* this.turn(chin, 12)
    yield* this.stay(110, i => ({ gx: Math.cos(i / 17), pawR: [19 + 0.5 * Math.sin(i / 4), 16.5] }), i => [sums(i)])
    yield* this.turn({ earL: -1, earR: -1, hy: -2, pupil: 0.8, mouth: 'o', pawR: [28, 5] }, 4, out, () => [[[12, -7, BULB[1]]]])
    yield* this.stay(26, () => ({}), i => [[[12, -7 + (i < 6 ? (i % 2) : 0), BULB[i % 8 < 1 ? 0 : 1]], ...(i % 10 < 6 ? [[7, -5, ['yy']], [20, -5, ['yy']], [8, -9, ['y.', '.y']], [19, -9, ['.y', 'y.']]] : [])]])
    yield* this.turn({ lidL: 0.5, lidR: 0.5, mouth: 'smirk', hx: -1, tilt: -1, gx: 0 }, 8)
    yield* this.stay(34)
  }
  // Glasses, newspaper. Turns a page, and judges you over the edge of it.
  *readBook() {
    const at = { hy: 1, gy: 1, nod: 0, mouth: 'flat', pawL: [3, 15], pawR: [26, 15], lidL: 0.25, lidR: 0.25 }
    const paper = (y, page = 0) => [[6, 7, GLASSES], [4, y, PAPER.map((r, j) => (page > 0 && page < 1 && j ? r.slice(0, 11) + r.slice(11, 11 + Math.round(10 * Math.abs(1 - 2 * page))).padEnd(10, '.') + r[21] : r))], [1, 14, ['.ooo.', 'owwwo', 'owwwo', '.ooo.']], [24, 14, ['.ooo.', 'owwwo', 'owwwo', '.ooo.']]]
    const show = y => () => [paper(y)]
    yield* this.turn(at, 12, soft, p => [paper(20 - 8.5 * p)])
    yield* this.stay(60, i => ({ gx: Math.max(-1, Math.min(1, 1.4 * Math.sin(i / 8))) }), show(11.5))
    yield* this.stay(12, () => ({}), i => [paper(11.5, i / 12)])
    yield* this.stay(40, i => ({ gx: Math.max(-1, Math.min(1, 1.4 * Math.sin(i / 8))) }), show(11.5))
    yield* this.turn({ ...at, gy: 0, lidL: 0.5, lidR: 0.5, hy: -1, brow: 1 }, 6, soft, p => [paper(11.5 + 2 * p)])
    yield* this.stay(36, () => ({}), show(13.5))
    yield* this.turn({ ...at, gy: 1 }, 6, soft, p => [paper(13.5 - 2 * p)])
    yield* this.stay(26, () => ({}), show(11.5))
    yield* this.turn(calm, 10, soft, p => [p < 0.8 ? paper(11.5 + 9 * p) : []])
  }
  // Paw to the forehead, sways, falls flat. One eye checks whether it worked.
  *faint() {
    yield* this.turn({ pawR: [15, 6], tilt: -1, nod: -1, lidL: 0.75, lidR: 0.75, brow: -1, mouth: 'pout' }, 9)
    yield* this.stay(40, i => ({ lean: 3 * Math.sin(i / 7), hx: Math.sin(i / 7) }))
    yield* this.turn({ pawR: [15, 6], lean: -5, tilt: -2, lidL: 1, lidR: 1, mouth: 'o', brow: -1 }, 8, p => p * p)
    const flat = { hy: 5, wide: 6, legs: 'loaf', pawL: [-3, 18], pawR: [32, 18], lidL: 1, lidR: 1, earL: 2, earR: 2, mouth: 'tongue', curl: 1, bend: [36, 20], tip: [38, 18.5], swish: 0 }
    yield* this.turn(flat, 5, p => p * p)
    this.puff(8)
    this.puff(42)
    yield* this.stay(60)
    yield* this.turn({ ...flat, lidL: 0, gx: 1, mouth: 'blep' }, 4)
    yield* this.stay(26, i => ({ gx: i < 12 ? 1 : -1 }))
    yield* this.turn(flat, 4)
    yield* this.stay(40)
    yield* this.turn({ ...calm, hy: -1, mouth: 'smirk', lidL: 0.5, lidR: 0.5 }, 12)
    yield* this.stay(24)
  }
  // Hop, tail like a brush, back arched. Then it was nothing, of course.
  *startle() {
    const brush = { curl: 1, bend: [37, 12], tip: [36, -4], fat: 1.8, swish: 1.5, earL: 2, earR: 2, eyes: 'small', mouth: 'wide' }
    const way = pointer(this).dx > 0 ? -1 : 1
    const [low, high] = this.range()
    const from = this.x
    const to = Math.max(low, Math.min(high, from + way * 12 * this.dot))
    yield* this.turn({ ...brush, hy: 3, wide: 2 }, 3, out)
    for (let i = 1; i <= 11; i++) {
      const u = i / 11
      this.x = from + (to - from) * u
      this.puppet({ ...this.fp, hy: -1, wide: 0, legs: 'hang', long: 1, y: -3 - 34 * u * (1 - u), pawL: [0, 12], pawR: [29, 12] }, [[-5, -6, BANG]])
      yield
    }
    this.puff(12)
    this.puff(38)
    yield* this.turn({ ...brush, hy: 3, wide: 2.5 }, 3, out)
    yield* this.stay(30, i => ({ hx: i % 4 < 2 ? 0 : 0.6, ...facing(pointer(this)) }))
    yield* this.turn({ ...calm, curl: 1, bend: [36, 17], tip: [34, 8], fat: 0.6, mouth: 'flat' }, 14)
    yield* this.turn({ turn: -3 * way * -1, lidL: 1, lidR: 1, mouth: 'pout', hy: -1 }, 8)
    yield* this.stay(24)
    yield* this.turn(calm, 8)
  }

  // ---------- the pointer ----------
  // Watches it, judging more and more.
  *watch() {
    let [p, bored] = [facing(pointer(this)), 0]
    yield* this.turn({ ...p, pupil: 0.7, earL: -1, earR: -1 }, 8)
    for (let i = 0; i < 230; i++) {
      const goal = facing(pointer(this))
      p = Object.fromEntries(Object.entries(goal).map(([k, n]) => [k, p[k] + (n - p[k]) * 0.18]))
      bored = Math.min(1, i / 190)
      const blink = i % 74 > 69
      this.puppet({ ...this.fp, ...p, hx: p.turn * 0.4, pupil: 0.8 - 0.6 * bored, lidL: blink ? 1 : 0.5 * bored, lidR: blink ? 1 : 0.5 * bored, brow: bored > 0.7 ? 1 : 0, mouth: bored > 0.7 ? 'pout' : 'flat', earL: -1 + bored, earR: -1 + bored })
      yield
    }
    yield* this.turn({ ...calm, lidL: 1, lidR: 1, hy: 1 }, 8)
    yield* this.stay(16)
  }
  // Goes to where the pointer is and bats at it. If it is too high he claims he did not want it.
  *swat() {
    const c = this.cursor()
    const [low, high] = this.range()
    const x = c.x - this.W / 2
    const side = this.x < x ? -1 : 1
    const goal = Math.max(low, Math.min(high, x + side * 27 * this.dot))
    if (Math.abs(goal - this.x) > 6 * this.dot) yield* this.go(goal, this.run * 0.55, 'lariKecil')
    let hits = 0
    yield* this.turn({ hy: 4, wide: 1, pupil: 1, earL: -1, earR: -1, swish: 2 }, 7)
    yield* this.stay(26, i => ({ ...facing(pointer(this)), x: i > 8 ? 1.2 * Math.sin(i * 0.9) : 0 }))
    for (let n = 0; n < 5; n++) {
      const p = pointer(this)
      if (p.far > 70) break
      const paw = p.dx > 0 ? 'pawR' : 'pawL'
      const reach = [Math.max(-8, Math.min(36, 14.5 + p.dx * 0.9)), Math.max(-10, Math.min(16, 11 + p.dy * 0.9))]
      const look = { ...facing(p), pupil: 1, earL: -1, earR: -1, hy: 1 }
      yield* this.turn({ ...look, [paw]: [p.dx > 0 ? 24 : 5, 6], hx: -p.x }, 4)
      yield* this.turn({ ...look, [paw]: reach, hx: 2 * p.x, mouth: 'open' }, 3, out)
      yield* this.turn({ ...look, [paw]: [p.dx > 0 ? 23 : 6, 13] }, 5)
      hits++
    }
    yield* this.turn(hits ? { ...calm, mouth: 'smirk', hy: -1 } : { turn: -3, lidL: 1, lidR: 1, mouth: 'pout', hy: -1 }, 9)
    yield* this.stay(26)
    yield* this.turn(calm, 7)
  }

  // ---------- moods ----------
  // Sunglasses come down from above and land on his nose.
  *shades() {
    const on = (y, i = 99) => [[5, y, SHADES], ...(i < 14 ? [[8 + i, y + 1, ['w', 'w']]] : [])]
    yield* this.turn({ gy: -1, nod: -1, mouth: 'flat' }, 8, soft, p => [on(-22 + 8 * p)])
    yield* this.stay(20, () => ({}), i => [on(-14 + 21 * soft((i + 1) / 20))])
    yield* this.turn({ hy: 1, mouth: 'smirk' }, 3, out, () => [on(8)])
    yield* this.turn({ hy: 0, mouth: 'smirk', hx: -1 }, 7, soft, () => [on(7)])
    yield* this.stay(90, i => ({ hy: i % 24 < 12 ? 0 : 0.6 }), i => [[...on(7 + (i % 24 < 12 ? 0 : 1), i % 60)].map(([x, y, p]) => [x - 1, y, p])])
    yield* this.turn({ hy: -1, mouth: 'smirk' }, 6, soft, p => [on(7 - 9 * p)])
    yield* this.turn({ ...calm, mouth: 'smirk', hy: 0 }, 10, soft, p => [on(-2 - 26 * p)])
  }
  // Headphones on, world off.
  *vibe() {
    const cans = (hx, hy) => [[3 + hx, 1 + hy, ['..ooooooooooooooooooooo..', '.o.....................o.']], [-1 + hx, 5 + hy, CANS.cup], [26 + hx, 5 + hy, ['ooo.', 'ommo', 'ommo', 'ommo', 'ooo.']]]
    const notes = i => [0, 1].map(n => (i + n * 26) % 52).map((t, n) => [n ? -6 - Math.sin(t / 6) : 32 + Math.sin(t / 6), 6 - t / 4, NOTES[n]])
    yield* this.turn({ hy: 0, lidL: 0.5, lidR: 0.5, mouth: 'flat' }, 8, soft, p => [cans(0, -14 * (1 - p))])
    const beat = i => { const u = Math.abs(Math.sin((Math.PI * i) / 15)); return { hy: 2 * (1 - u), tilt: 1.3 * Math.sin((Math.PI * i) / 30), hx: Math.sin((Math.PI * i) / 30), pawL: [7, 17 - (i % 30 < 6 ? 2 : 0)] } }
    yield* this.turn({ eyes: 'happy', mouth: 'smile', hy: 2 }, 6, soft, () => [cans(0, 0)])
    for (let i = 0; i < 210; i++) {
      const b = beat(i)
      this.puppet({ ...this.fp, ...b, swish: 2 }, [...cans(Math.round(b.hx), Math.round(b.hy)), ...notes(i)])
      yield
    }
    yield* this.turn(calm, 9, soft, p => [cans(0, -20 * p)])
  }
  // Hmph. Back turned as far as he can be bothered, and a look whether you noticed.
  *sulk() {
    const off = { turn: -3, hx: -1, hy: 1, lidL: 1, lidR: 1, mouth: 'pout', brow: 1, earL: 1, earR: 1, ...wrap }
    yield* this.turn({ hy: -1.5, brow: 1, mouth: 'pout' }, 6)
    yield* this.turn(off, 7, out)
    yield* this.stay(50, i => ({ tip: [15, 19 - (i % 25 < 5 ? 2 : 0)] }))
    yield* this.turn({ ...off, turn: -2, lidR: 0.25, gx: 1.3 }, 5)
    yield* this.stay(20)
    yield* this.turn(off, 4)
    yield* this.stay(40, i => ({ hy: i > 10 && i < 26 ? 2 : 1 }))
    yield* this.turn(calm, 10)
  }
  // Walks forwards and goes backwards.
  *moonwalk() {
    const [low, high] = this.range()
    const way = this.x > (low + high) / 2 ? -1 : 1
    const end = Math.max(low, Math.min(high, this.x + way * 70 * this.dot))
    this.left = way > 0
    yield* this.into({ ...P.POSES.stand, eyes: 'happy', mouth: 'smile' }, 8)
    for (let v = 0; Math.abs(end - this.x) > 1;) {
      v = Math.min(this.walk, v + this.walk / 8, Math.max(0.5 * this.pace, Math.abs(end - this.x) / 6))
      this.x += Math.sign(end - this.x) * Math.min(v, Math.abs(end - this.x))
      // The feet go as if he walked on, while he slides the other way.
      this.pace1('jalan', v * 1.15, undefined, { eyes: 'happy', mouth: 'smile', head: [33 + Math.sin(this.steps / 4), 25.5 + 0.8 * Math.cos(this.steps / 4)], tip: [11 + 3 * Math.sin(this.steps / 5), 26] })
      yield
    }
    yield* this.turn({ lidL: 0.5, lidR: 0.5, mouth: 'smirk', pawR: [26, 6], hx: -1, tilt: -1 }, 9, soft)
    yield* this.stay(30, () => ({}), i => [i % 16 < 9 ? [[31, 0, STAR]] : []])
    yield* this.turn(calm, 8)
  }
  // Sport. One and a half push-ups.
  *pushup() {
    const { stand } = P.POSES
    const up = { ...stand, hip: [22, 34], chest: [36, 32], head: [34, 23], hn: [15, 43], hf: [12, 43], bend: [14, 33], tip: [11, 26], eyes: 'open' }
    const down = { ...up, hip: [22, 38], chest: [36, 39], head: [34, 31], eyes: 'shut', mouth: 'grit' }
    yield* this.into(up, 10)
    yield* this.into(down, 14)
    yield* this.into(up, 18)
    yield* this.keep(8, i => ({ ...up, chest: [36, 32 + (i % 2) * 0.6] }))
    yield* this.into(down, 14)
    const half = P.mix(down, up, 0.45)
    yield* this.into(half, 16)
    yield* this.keep(26, i => ({ ...half, eyes: 'shut', mouth: 'grit', chest: [36, half.chest[1] + (i % 2) * 0.8], hip: [22, half.hip[1] + ((i + 1) % 2) * 0.6] }))
    const flop = { ...down, chest: [37, 39.5], head: [35, 32], fn: [46, 43], ff: [49, 43], hn: [13, 43], hf: [9, 43], bend: [12, 41], tip: [6, 42], eyes: 'shut', mouth: 'tongue', ears: 2 }
    yield* this.into(flop, 5, p => p * p)
    this.puff(this.left ? 14 : 46)
    yield* this.keep(56, i => ({ ...flop, chest: [37, 39.5 - 0.6 * Math.sin(i / 5)] }))
    yield* this.into(stand, 14)
    yield* this.turn({ ...calm, mouth: 'smirk' }, 8)
    yield* this.stay(14)
  }

  // ---------- hunting and toys ----------
  // Creeps, wiggles, flies, and lands on nothing at all.
  *pounce() {
    const [low, high] = this.range()
    const way = this.x > (low + high) / 2 ? -1 : 1
    const fit = x => Math.max(low, Math.min(high, x))
    yield* this.go(fit(this.x + way * 34 * this.dot), this.walk * 0.7, 'intaiLaser')
    const aim = { ...P.POSES.crouch, eyes: 'wide', ears: 1 }
    yield* this.into(aim, 8)
    yield* this.keep(14)
    yield* this.jump(fit(this.x + way * 48 * this.dot), this.floor(), 20 * this.dot, 3)
    yield* this.land(40)
    const pin = { ...P.POSES.stand, hip: [22, 35], chest: [35, 37], head: [34, 29.5], fn: [43, 43], ff: [46, 43], eyes: 'down' }
    yield* this.into(pin, 6)
    yield* this.keep(20)
    yield* this.into({ ...pin, fn: [43, 38], head: [34, 31] }, 7) // lifts the paw: empty
    yield* this.keep(18, i => ({ ...this.at, tip: [12.5 + 2 * Math.sin(i / 4), 29] }))
    yield* this.turn({ gx: 0, lidL: 0.25, lidR: 0.25, mouth: 'flat' }, 7)
    yield* this.stay(16)
    yield* this.turn({ turn: -3, lidL: 1, lidR: 1, mouth: 'pout', hy: -1 }, 7)
    yield* this.stay(22)
    yield* this.turn(calm, 7)
  }
  // Round and round after his own tail, faster and faster, until the room goes on without him.
  *tailChase() {
    const [low, high] = this.range()
    const middle = Math.max(low + 12 * this.dot, Math.min(high - 12 * this.dot, this.x))
    yield* this.turn({ turn: 3, gx: 1.3, gy: 1, pupil: 0.9, earL: -1, earR: -1, curl: 1, bend: [37, 18], tip: [37, 10], swish: 2 }, 8)
    yield* this.stay(24, i => ({ tip: [37 + 1.5 * Math.sin(i / 3), 10] }))
    let v = this.run * 0.35
    for (let n = 0; n < 7; n++) {
      const x = middle + (n % 2 ? -1 : 1) * 9 * this.dot
      this.left = x < this.x
      v = Math.min(this.run * 0.85, v * 1.18)
      while (Math.abs(x - this.x) > v) {
        this.x += this.left ? -v : v
        this.pace1('lariKecil', v, null, { eyes: 'back', bend: [14, 28], tip: [24, 21 + Math.sin(this.steps)], head: [31, 25] })
        yield
      }
    }
    this.x = Math.max(low, Math.min(high, this.x))
    yield* this.turn({ eyes: 'dizzy', mouth: 'wobble', hy: 1 }, 5)
    yield* this.stay(70, i => ({ hx: 2 * Math.sin(i / 6), tilt: 1.4 * Math.sin(i / 6 + 1), lean: 1.5 * Math.sin(i / 6) }), i => [[0, 1, 2].map(n => [13 + 13 * Math.cos(i / 7 + (n * TAU) / 3), -1 + 3 * Math.sin(i / 7 + (n * TAU) / 3), STAR])])
    yield* this.turn({ ...calm, eyes: 'open', mouth: 'flat' }, 12)
  }
  // A ball of wool: tap, tap, a big swipe, and it comes back.
  *yarn() {
    const wool = (x, y = 0) => [Math.round(x), 12 - Math.round(y), YARN[Math.abs(Math.round(x / 3)) % 2]]
    const rope = x => [27, 19, ['m'.repeat(Math.max(0, Math.round(x) - 26))]]
    const at = x => [[rope(x), wool(x)]]
    yield* this.turn({ turn: 2.5, gx: 1.3, gy: 1, pupil: 0.8, earL: -1, earR: -1, curl: 1, bend: [20, 22], tip: [2, 18] }, 9, soft, p => at(46 - 16 * p))
    for (let n = 0; n < 4; n++) {
      yield* this.turn({ ...this.fp, pawR: [27, 9], hy: 1, pupil: 1 }, 5, soft, () => at(30))
      yield* this.turn({ ...this.fp, pawR: [31, 14], hx: 1 }, 3, out, () => at(30))
      yield* this.stay(26, i => ({ pawR: i < 6 ? [31 - i, 14 + i / 2] : [22, 17], hx: 0, gx: 1.3 }), i => at(30 + (n === 3 ? 14 : 8) * Math.sin((Math.PI * (i + 1)) / 27)))
    }
    yield* this.turn({ turn: 1, gx: 1, eyes: 'happy', mouth: 'smile', pawR: [32, 12], hy: 1 }, 8, soft, () => at(30))
    yield* this.stay(40, i => ({ hx: Math.sin(i / 5), tilt: Math.sin(i / 5) }), () => at(30))
    yield* this.turn(calm, 10, soft, p => at(30 + 20 * p))
  }
  // Soap bubbles drift by. He pops them, one gets him on the nose.
  *bubbles() {
    const list = [{ x: 34, y: 16, s: 2, t: 0 }, { x: -6, y: 15, s: 1, t: 34 }, { x: 33, y: 17, s: 2, t: 68 }]
    const all = i => list.filter(b => i >= b.t && !b.gone).map(b => { const u = i - b.t; return [b.x + 2.5 * Math.sin(u / 8), b.y - u / 4, BUBBLES[b.pop ? 3 : u < 8 ? 0 : u < 16 ? 1 : b.s]] })
    let i = 0
    yield* this.turn({ gx: 1, turn: 1.5, pupil: 0.8, earL: -1, earR: -1 }, 8, soft, () => [all(i++)])
    for (const b of list) {
      const right = b.x > 14
      const look = { gx: right ? 1.3 : -1.3, turn: right ? 2.5 : -2.5, pupil: 1, earL: -1, earR: -1, hy: 1 }
      while (i < b.t + 34) { this.puppet({ ...this.fp, ...look, turn: this.fp.turn + (look.turn - this.fp.turn) * 0.2, gy: -1 }, all(i++)); yield }
      const [x, y] = [right ? 34 : -4, 9]
      const paw = right ? 'pawR' : 'pawL'
      yield* this.turn({ ...look, [paw]: [right ? 27 : 2, 13], gy: -1 }, 5, soft, () => [all(i++)])
      yield* this.turn({ ...look, [paw]: [x, y], mouth: 'open' }, 3, out, () => [all(i++)])
      b.pop = true
      for (let n = 0; n < 4; n++) { this.puppet(this.fp, all(i)); yield }
      b.gone = true
      yield* this.turn({ ...look, mouth: 'smile' }, 6, soft, () => [all(i++)])
    }
    const nose = t => [[12.5, -14 + 22 * Math.min(1, t), BUBBLES[1]]]
    yield* this.turn({ gy: -1, nod: -1, mouth: 'flat', pupil: 0.8 }, 6, soft, p => [nose(p * 0.2)])
    yield* this.stay(26, k => ({ gy: k > 18 ? 1 : -1 }), k => [nose(0.2 + 0.8 * (k / 25))])
    yield* this.turn({ eyes: 'squeeze', mouth: 'pout', hy: 2, earL: 2, earR: 2 }, 3, out, () => [[[12, 8, BUBBLES[3]]]])
    yield* this.stay(14)
    yield* this.turn(calm, 8)
  }
  // If it fits, he sits.
  *box() {
    const front = (dy = 0) => [[-1, 14 + dy, BOX], [-5, 13 + dy, FLAP], [28, 13 + dy, FLAP]]
    const back = (dy = 0) => [[-1, 11 + dy, BACK]]
    const all = (dy, ddy = dy) => [front(dy), back(ddy)]
    yield* this.turn({ gx: -1, gy: 1, hy: -2, earL: -1, earR: -1, pupil: 0.8 }, 10, soft, p => all(12 * (1 - p)))
    yield* this.stay(24, i => ({ hx: Math.sin(i / 4), hy: -2 + Math.sin(i / 4) }), () => all(0))
    const hop = { legs: 'hang', earL: 1, earR: 1, pupil: 0.8, curl: 1, bend: [34, 12], tip: [36, 2] }
    for (let i = 1; i <= 12; i++) { this.puppet({ ...this.fp, ...hop, hx: 0, hy: 0, y: -2 - 40 * (i / 12) * (1 - i / 12), pawL: [2, 10], pawR: [27, 10] }, ...all(0)); yield }
    this.puff(6)
    this.puff(44)
    const tail = { curl: 1, bend: [31, 9], tip: [34, 1] }
    yield* this.turn({ hy: 5, eyes: 'happy', mouth: 'smile', earL: 1, earR: 1, ...tail }, 4, out, () => all(0))
    yield* this.turn({ hy: 1, eyes: 'happy', mouth: 'smile', ...tail }, 6, soft, () => all(0))
    yield* this.stay(50, i => ({ tip: [34 + 2 * Math.sin(i / 7), 1] }), () => all(0))
    yield* this.turn({ hy: 9, earL: 1, earR: 1, ...tail, tip: [31, 12] }, 8, soft, () => all(0)) // gone
    yield* this.stay(24, () => ({}), () => all(0))
    yield* this.turn({ hy: 3, pupil: 1, earL: -1, earR: -1, mouth: 'flat', ...tail }, 9, soft, () => all(0)) // only his eyes over the edge
    yield* this.stay(60, i => ({ gx: i < 14 ? 0 : i < 34 ? 1.3 : -1.3, turn: i < 14 ? 0 : i < 34 ? 1.5 : -1.5 }), () => all(0))
    yield* this.turn({ hy: -1, mouth: 'wide', pupil: 1, earL: -1, earR: -1, pawL: [1, 6], pawR: [28, 6], ...tail }, 4, out, () => all(0))
    yield* this.stay(24, () => ({}), () => all(0))
    yield* this.turn({ hy: 1, ...calm, eyes: 'happy', mouth: 'smile', blush: true, ...tail }, 9, soft, () => all(0))
    yield* this.stay(50, () => ({}), () => all(0))
    yield* this.turn(calm, 12, soft, p => all(13 * p))
  }

  // ---------- sleep ----------
  // Bread that nods off: the head sinks, jerks up, and gives in.
  *doze(seconds = this.between(18, 34)) {
    const bread = { legs: 'loaf', wide: 2, ...wrap }
    yield* this.turn({ ...bread, hy: 1, ...sleepy, lidL: 0.5, lidR: 0.5 }, 12)
    for (const deep of [3, 4]) {
      yield* this.turn({ ...bread, ...asleep, hy: deep }, 34)
      yield* this.turn({ ...bread, hy: 0, pupil: 0.8, earL: -1, earR: -1, mouth: 'flat' }, 4, out)
      yield* this.stay(12)
      yield* this.turn({ ...bread, ...sleepy, hy: 1 }, 14)
    }
    yield* this.turn({ ...bread, ...asleep, hy: 4.4 }, 30)
    yield* this.sleep(seconds, i => ({ hy: 4 + 0.6 * Math.sin(i / 14), earR: i % 97 > 92 ? 0 : 1 }))
    yield* this.turn({ ...bread, ...sleepy, hy: 1 }, 14)
    yield* this.turn({ mouth: 'yawn', lidL: 1, lidR: 1, hy: -2, earL: 1, earR: 1 }, 10)
    yield* this.stay(16)
    yield* this.turn(calm, 9)
  }
  // Slow frames: asleep he costs next to nothing. A bubble at his nose, letters above.
  dozing() { this.sleptAt = this.steps }
  *sleep(seconds, each = () => ({})) {
    const p = this.fp
    for (let t = 0; t < seconds * 7; t++) {
      this.dozing()
      const i = t * 4.3
      const size = Math.sin(i / 14)
      this.puppet({ ...p, ...each(i) }, [...zeds(i), ...(size > 0.2 ? [[18, 12, BUBBLES[size > 0.75 ? 1 : 0]]] : [])])
      yield 143
    }
    this.fp = p
  }
  // Side view, legs in the air and running: he dreams of a pika.
  *dream(seconds = this.between(14, 26)) {
    const { stand } = P.POSES
    const lie = { ...stand, hip: [19, 38.5], chest: [32, 38.5], head: [32, 30.5], fn: [40, 43], ff: [45, 42], hn: [27, 43], hf: [21, 43], bend: [9, 40], tip: [7, 42], eyes: 'shut', ears: 1 }
    yield* this.into({ ...lie, eyes: 'half' }, 16)
    yield* this.into(lie, 10)
    for (let t = 0; t < seconds * 10; t++) {
      this.dozing()
      const chase = t % 70 > 34 && t % 70 < 62
      const w = chase ? Math.sin(t * 1.4) : 0
      const breath = 0.5 * Math.sin(t / 6)
      const p = { ...lie, chest: [32, 38.5 - breath], hip: [19, 38.5 - breath * 0.6], fn: [41 + 2 * w, 42.5 - Math.abs(w)], ff: [45 - 2 * w, 41.5], hn: [27 - 2 * w, 42.5], tip: [7 + w, 42 - Math.abs(w)], mouth: chase && t % 6 < 3 ? 'open' : 'shut', ears: chase ? 0 : 1 }
      const x = this.left ? 8 : 47
      this.pose(p, [...zeds(t * 3, 0, 0).map(([a, b, z]) => [x + a - 4, 24 + b, z]), ...(chase ? [[x - 6, 13, ['.oo..oo..', 'occoocco.', 'occccccco', 'okcccccco', 'pccccccco', '.ooooooo.']], [x - 3, 21, ['ww']], [x - 1, 24, ['w']]] : [])])
      yield 100
    }
    yield* this.into({ ...lie, eyes: 'wide', ears: -1, head: [32, 28] }, 4, out)
    yield* this.keep(16)
    yield* this.into({ ...lie, eyes: 'half' }, 8)
    yield* this.into(stand, 14)
  }

  // ---------- when he is teased ----------
  // Flat on the floor, all four in the air so to speak. One eye checks whether you are sorry.
  *sprawl() {
    this.on = 'floor'
    this.y = this.floor()
    this.puff(4)
    this.puff(24)
    this.puff(46)
    const flat = { legs: 'loaf', hy: 4.5, wide: 4, eyes: 'squeeze', mouth: 'tongue', earL: 2, earR: 2, pawL: [-4, 18], pawR: [33, 18], curl: 1, bend: [36, 19], tip: [43, 18], swish: 0 }
    yield* this.turn({ ...flat, hy: 2.5, wide: 2, pawL: [1, 17], pawR: [28, 17], bend: [37, 14], tip: [41, 10] }, 5)
    yield* this.turn(flat, 5, out)
    yield* this.stay(44, i => (i > 26 && i < 32 ? { hy: 4 } : {}))
    yield* this.turn({ ...flat, eyes: 'open', lidL: 1, lidR: 0.25, mouth: 'flat', pupil: 0.5 }, 6)
    yield* this.stay(26)
    yield* this.turn({ hy: -1.5, brow: 1, mouth: 'pout', earL: 1, earR: 1, wide: -1 }, 10)
    yield* this.stay(26, i => ({ tilt: i > 8 && i < 18 ? 1 : 0 }))
    yield* this.turn(calm, 8)
  }
  // The room goes on turning without him. A few steps that go nowhere, sits, shakes his head, fine again.
  *stagger() {
    const from = this.x
    const [low, high] = this.range().map((edge, i) => (i ? Math.max(edge, from) : Math.min(edge, from)))
    const wide = 9 * this.dot
    const base = { eyes: 'dizzy', mouth: 'wobble', earL: 1, earR: 1 }
    yield* this.turn(base, 6, soft, () => [stars(this.steps)])
    for (let i = 0; i < 100; i++) {
      const fade = Math.sin((Math.PI * i) / 100)
      this.x = Math.max(low, Math.min(high, from + wide * fade * Math.sin(i / 9)))
      const s = Math.sin(i / 9 + 1)
      this.puppet({ ...this.fp, lean: 3.2 * s * fade, hx: 2 * s * fade, tilt: -1.5 * s * fade, hy: 0.8 + Math.abs(s), pawL: [7, 17 - 3 * Math.max(0, Math.sin(i / 3)) * fade], pawR: [22, 17 - 3 * Math.max(0, -Math.sin(i / 3)) * fade] }, stars(this.steps))
      yield
    }
    this.x = Math.max(low, Math.min(high, from))
    yield* this.turn({ ...base, hy: 2 }, 6, soft, () => [stars(this.steps)])
    yield* this.stay(30, i => ({ hx: Math.sin(i / 5) }), () => [stars(this.steps)])
    yield* this.turn({ eyes: 'squeeze', mouth: 'flat', earL: 1.5, earR: 1.5 }, 5)
    yield* this.stay(16, i => ({ hx: 2 * Math.sin(i * 1.4), tilt: -Math.sin(i * 1.4) }))
    yield* this.turn({ ...calm, brow: 1 }, 7)
    yield* this.stay(14)
    yield* this.turn(calm, 6)
  }
  // Had enough of it. 1: a look. 2: shows you his back. 3: the same, for longer. over() = you made up with him.
  *grudge(level = 1, over = () => false) {
    yield* this.turn({ hy: -1.5, brow: 1, mouth: 'pout', earL: 1.4, earR: 1.4, lidL: 0.25, lidR: 0.25 }, 6)
    yield* this.stay(level > 1 ? 14 : 34, i => ({ curl: 1, bend: [36, 18], tip: [38, i % 16 < 4 ? 14 : 18] }))
    if (level > 1) {
      const back = { back: true, hy: 0.5, earL: 1, earR: 1, curl: 1, bend: [24, 19], tip: [36, 18], fat: 0.4, swish: 0 }
      yield* this.turn({ turn: 3, hx: 1, gx: 1.3, brow: 1, mouth: 'pout', earL: 1, earR: 1, y: -1, curl: 1, bend: [33, 18], tip: [38, 18] }, 6)
      this.cut = true
      yield* this.turn(back, 6)
      for (let n = 0; n < (level > 2 ? 9 : 4) && !over(); n++) {
        // Thump. Thump. The tail says it all. An ear listens whether you are still there.
        yield* this.stay(30, i => ({ tip: [36, i % 15 < 4 ? 13 : 18], earR: n % 2 && i > 8 && i < 20 ? 0 : 1 }))
      }
      this.cut = true
      yield* this.turn({ turn: 3, gx: 1.3, lidL: 0.5, lidR: 0.5, mouth: over() ? 'smile' : 'pout', earL: 0.5, earR: 0.5 }, 7)
      yield* this.stay(16)
    }
    yield* this.turn(calm, 8)
  }

  // ---------- food and water ----------
  // Laps from the bowl: quick tongue, eyes shut, now and then up for air.
  *lap(rounds, tell) {
    const at = (full, i) => [[[6, 16, bowl(full, i)]]]
    const low = { hy: 1.8, lidL: 1, lidR: 1, earL: 0.6, earR: 0.6, mouth: 'cat' }
    yield* this.turn({ ...low, mouth: 'tongue' }, 9, soft, () => at(1, 0))
    tell?.()
    for (let n = 0; n < rounds; n++) {
      yield* this.stay(40, i => ({ hy: 1.8 + 0.8 * Math.sin((i * TAU) / 8), mouth: i % 8 < 4 ? 'tongue' : 'cat', earL: i > 20 && i < 24 ? 1.4 : 0.6 }), i => at(n < rounds - 1 ? 1 : 0.4, i >> 2))
      yield* this.turn({ hy: -1, lidL: 0.4, lidR: 0.4, mouth: 'blep' }, 6, soft, () => at(n < rounds - 1 ? 1 : 0.4, 0))
      yield* this.stay(14, () => ({}), i => at(n < rounds - 1 ? 1 : 0.4, i >> 2))
      if (n < rounds - 1) yield* this.turn(low, 7, soft, () => at(1, 0))
    }
  }
  // Someone gives him water.
  *drink(tell) {
    const slide = p => [[[6 + 34 * (1 - p), 16, bowl(1, 0)]]]
    yield* this.turn({ gx: 1.2, gy: 1, turn: 1.5, pupil: 0.8, earL: -1, earR: -1 }, 16, out, slide)
    yield* this.stay(12, i => ({ hx: 0.6 * Math.sin(i / 3), gx: 0 }), () => slide(1))
    yield* this.lap(3, tell)
    yield* this.turn({ eyes: 'happy', mouth: 'smile', blush: true, hy: -0.5 }, 7, soft, () => [[[6, 16, bowl(0.4)]]])
    yield* this.stay(34, i => ({ mouth: i < 16 ? 'lickR' : 'smile' }), () => [[[6, 16, bowl(0.4)]]])
    yield* this.turn(calm, 12, soft, p => [[[6, 16 + 7 * p, bowl(0.4)]]])
  }
  // Empty bowl. Looks at it, looks at you, looks at nothing in particular.
  *emptyBowl() {
    const at = dy => () => [[[6, 16 + dy, bowl(0)]]]
    yield* this.turn({ hy: 2, gy: 1.3, nod: 1, mouth: 'flat', earL: 0.5, earR: 0.5 }, 12, soft, p => at(7 * (1 - p))())
    yield* this.stay(30, () => ({}), at(0))
    yield* this.turn({ hy: 0, gy: 0, lidL: 0.3, lidR: 0.3, mouth: 'flat', earL: 0.5, earR: 0.5 }, 7, soft, at(0))
    yield* this.stay(30, () => ({}), at(0))
    yield* this.turn({ turn: -2.5, gx: -1.3, gy: -0.8, mouth: 'o', earL: 0.5 }, 8, soft, at(0))
    yield* this.stay(26, () => ({}), at(0))
    yield* this.turn(calm, 12, soft, p => at(7 * p)())
  }
  // Is anybody looking?
  *shifty() {
    yield* this.turn({ hy: 1, turn: -2, gx: -1.3, earL: 0.5, earR: 0.5, mouth: 'flat' }, 7)
    yield* this.stay(12)
    yield* this.turn({ hy: 1, turn: 2, gx: 1.3, earL: 0.5, earR: 0.5, mouth: 'flat' }, 8)
    yield* this.stay(12)
  }
  // Helps himself: creeps off to his secret stash, digs, trots back with a fish and eats it with his back to nobody.
  *snack(tell) {
    const [low, high] = this.range()
    const way = this.x > (low + high) / 2 ? 1 : -1 // the wall is where things are hidden
    const home = this.x
    const stash = Math.max(low, Math.min(high, home + way * 60 * this.dot))
    yield* this.shifty()
    if (Math.abs(stash - home) > 8 * this.dot) yield* this.go(stash, this.walk * 0.7, 'ngendap')
    this.left = way < 0
    const dig = { ...P.POSES.crouch, head: [35, 33], eyes: 'down', ears: 1 }
    yield* this.into(dig, 8)
    for (let i = 0; i < 36; i++) {
      if (i % 9 === 4) this.puff(this.left ? 16 : 44)
      this.pose({ ...dig, fn: [39 + 3 * Math.sin(i / 1.8), 42 - Math.max(0, 2 * Math.cos(i / 1.8))], ff: [40 - 3 * Math.sin(i / 1.8), 42 - Math.max(0, -2 * Math.cos(i / 1.8))] })
      yield
    }
    const hold = () => [[this.left ? 2 : 58 - FISH[0].length, Math.round((this.at?.head[1] ?? 25) + 8), this.left ? FISH.map(r => [...r].reverse().join('')) : FISH]]
    const back = Math.max(low, Math.min(high, stash - way * 34 * this.dot))
    yield* this.go(back, this.run * 0.45, 'lariKecil', hold)
    // Sits down with it between his paws. Bite by bite.
    const wide = FISH[0].length
    const fish = left => FISH.map(r => r.slice(0, Math.max(0, Math.round(left))))
    const paws = { pawL: [5, 17], pawR: [24, 17], hy: 2.5, gy: 1 }
    const show = left => () => [left > 0 ? [[15 - wide / 2, 15, fish(left)]] : []]
    yield* this.turn({ ...paws, pupil: 0.7, mouth: 'smile' }, 8, soft, show(wide))
    tell?.()
    for (let n = 1; n <= 3; n++) {
      yield* this.turn({ ...paws, hy: 4.5, mouth: 'open', eyes: 'happy' }, 5, soft, show(wide * (1 - (n - 1) / 3)))
      yield* this.stay(26, i => ({ hy: 2.5 + 0.5 * Math.sin(i / 2), mouth: i % 8 < 4 ? 'chewL' : 'chewR' }), show(wide * (1 - n / 3)))
    }
    yield* this.turn({ lidL: 0.5, lidR: 0.5, mouth: 'lickR', gx: 1 }, 7)
    yield* this.stay(20, i => ({ mouth: i < 10 ? 'lickR' : 'smirk' }))
    yield* this.turn(calm, 9)
  }
  // The terminal is closed, so is the kitchen. He came prepared: slides out a lunchbox, lifts the lid, a fish.
  *lunchbox(tell) {
    const tin = (x, open, fish) => [...(open > 0.3 && fish > 0 ? [[x + 1, 12, FISH.map(r => r.slice(0, Math.round(fish)))]] : []), [x, 15, TIN], [x - 1 + 19 * open, 13 - 6 * Math.sin(Math.PI * open) + 4 * open, LID]]
    const wide = FISH[0].length
    yield* this.shifty()
    yield* this.turn({ turn: 1.5, gx: 1.3, gy: 1, hy: 1, pawR: [31, 15] }, 8, soft, p => [tin(46 - 6 * p, 0, wide)])
    yield* this.turn({ turn: 0, gx: 0, gy: 1, hy: 1, pawR: [23, 16] }, 14, soft, p => [tin(40 - 31 * p, 0, wide)])
    yield* this.turn({ gy: 1, hy: -1, pupil: 1, mouth: 'smile', pawL: [5, 10], pawR: [24, 10] }, 9, soft, p => [tin(9, p, wide)])
    yield* this.stay(16, () => ({}), () => [tin(9, 1, wide)])
    tell?.()
    for (let n = 1; n <= 3; n++) {
      yield* this.turn({ hy: 4, mouth: 'open', eyes: 'happy', pawL: [6, 16], pawR: [24, 16] }, 5, soft, () => [tin(9, 1, wide * (1 - (n - 1) / 3))])
      yield* this.stay(26, i => ({ hy: 1.5 + 0.5 * Math.sin(i / 2), mouth: i % 8 < 4 ? 'chewL' : 'chewR' }), () => [tin(9, 1, wide * (1 - n / 3))])
    }
    yield* this.turn({ eyes: 'open', lidL: 0.5, lidR: 0.5, mouth: 'lickR', hy: 0 }, 8, soft, p => [tin(9, 1 - p, 0)])
    yield* this.stay(16, () => ({}), () => [tin(9, 0, 0)])
    yield* this.turn({ ...calm, mouth: 'smirk', pawL: [7, 17], pawR: [22, 17] }, 14, soft, p => [tin(9 + 42 * p, 0, 0)])
    yield* this.turn(calm, 7)
  }
  // Helps himself to water: hooks the bowl over with a paw, pours, laps a little.
  *pour(tell) {
    const dish = (x, full, i) => [x, 16, bowl(full, i)]
    yield* this.shifty()
    const reach = { turn: 1.5, gx: 1.3, gy: 1, hy: 1, mouth: 'flat' }
    yield* this.turn({ ...reach, pawR: [31, 15] }, 8, soft, p => [[dish(40 - 8 * p, 0)]])
    yield* this.turn({ ...reach, pawR: [20, 16] }, 14, soft, p => [[dish(32 - 26 * p, 0)]])
    const jug = (x, y, tipped) => [x, y, JUG[tipped ? 1 : 0]]
    const pouring = { gy: 1, turn: 1, lidL: 0.4, lidR: 0.4, mouth: 'flat', hx: -1 }
    yield* this.turn({ ...pouring, pawR: [28, 4] }, 10, soft, p => [[dish(6, 0), jug(28, 14 - 15 * p, false)]])
    yield* this.turn({ ...pouring, pawR: [27, 4] }, 6, soft, p => [[dish(6, 0), jug(28 - 6 * p, -1, p > 0.5)]])
    yield* this.stay(44, () => ({}), i => {
      const stream = Array.from({ length: Math.min(10, i) }, (_, y) => ((y + i) % 4 ? 'bb' : 'sb'))
      return [[dish(6, i < 14 ? 0 : i < 30 ? 0.4 : 1, i >> 2), ...(stream.length ? [[19, 5, stream]] : []), jug(22, -1, true)]]
    })
    yield* this.turn({ ...pouring, pawR: [28, 8] }, 8, soft, p => [[dish(6, 1), jug(22 + 8 * p, -1 + 18 * p * p, p < 0.4)]])
    yield* this.lap(2, tell)
    yield* this.turn({ mouth: 'smirk', lidL: 0.5, lidR: 0.5 }, 7, soft, () => [[dish(6, 0.4)]])
    yield* this.turn(calm, 12, soft, p => [[[6, 16 + 7 * p, bowl(0.4)]]])
  }
}
const mixin = Object.fromEntries(Object.getOwnPropertyNames(Antics.prototype).filter(n => n !== 'constructor').map(n => [n, Antics.prototype[n]]))

module.exports = { BACK, BOX, FLAP, asleep, calm, sleepy, stars, wrap, zeds, antics: mixin, NEW: Object.keys(mixin).filter(n => !['sleep', 'lap', 'shifty', 'dozing'].includes(n)) }
