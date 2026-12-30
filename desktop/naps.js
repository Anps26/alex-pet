// The odd places he falls asleep on the desktop. Rare, and never on purpose, if you ask him.
// Each one may talk through say(line), names from outing.js. Woken by a click, he denies everything (`caught`).
const { BOX, BACK, FLAP, asleep, calm, sleepy, wrap, zeds } = require('./antics')
const P = require('./poses')

const soft = p => p * p * (3 - 2 * p)
const out = p => 1 - (1 - p) ** 2
const quiet = () => {}
const WOOL = [0, 1].map(turn => Array.from({ length: 11 }, (_, y) => Array.from({ length: 17 }, (_, x) => {
  const d = Math.hypot((x - 8) / 8.5, (y - 5) / 5.6)
  return d > 1 ? '.' : d > 0.82 ? 'o' : (x + (turn ? y : -y) + 22) % 5 < 1 ? 'p' : 'm'
}).join('')))

class Naps {
  // To the edge of the screen, out of your way. Watches you work until he no longer does.
  *keepCompany(say = quiet, seconds = this.between(40, 90)) {
    const [low, high] = this.range()
    const left = this.x < (low + high) / 2
    yield* this.go(left ? low : high, this.walk, 'jalan')
    const at = left ? 1 : -1 // where you are
    yield* this.turn({ ...calm, turn: 1.5 * at, gx: at, ...wrap }, 10)
    yield* this.stay(50, i => ({ gy: i % 50 > 34 ? -1 : 0 }))
    say('company')
    yield* this.stay(60, i => ({ mouth: i % 8 < 4 ? 'flat' : 'o' }))
    yield* this.drift(-1.5 * at)
    yield* this.sleep(seconds, i => ({ hy: 3.5 + 0.6 * Math.sin(i / 14), lean: -1.5 * at }))
    yield* this.comeRound()
  }
  // Nods off, is awake again, nods off.
  *drift(lean = 0) {
    for (const deep of [2.5, 3.5]) {
      yield* this.turn({ ...sleepy, hy: 1, gx: 0, gy: 0, lean: lean / 2 }, 16)
      yield* this.turn({ ...asleep, hy: deep, lean }, 30)
      yield* this.turn({ hy: -0.5, lean: 0, pupil: 0.8, lidL: 0, lidR: 0, earL: -1, earR: -1, mouth: 'flat' }, 5, out)
      yield* this.stay(14)
    }
    yield* this.turn({ ...sleepy, hy: 1.5, lean: lean / 2 }, 18)
    yield* this.turn({ ...asleep, hy: 3.5, lean }, 30)
  }
  *comeRound() {
    yield* this.turn({ ...sleepy, hy: 1, lean: 0 }, 14)
    yield* this.turn({ mouth: 'yawn', lidL: 1, lidR: 1, hy: -2, earL: 1, earR: 1 }, 10)
    yield* this.stay(16)
    yield* this.turn(calm, 9)
  }
  // Has something important to say. Nearly.
  *nodOff(say = quiet) {
    say('nodOff')
    const talk = i => ({ mouth: i % 8 < 4 ? 'flat' : 'o' })
    yield* this.turn({ ...calm, hy: -1, pawR: [27, 9] }, 7)
    yield* this.stay(34, i => ({ ...talk(i), pawR: [27, 9 + Math.sin(i / 4)] }))
    yield* this.turn({ ...sleepy, hy: 1, pawR: [27, 11] }, 16)
    yield* this.stay(24, i => (i < 14 ? talk(i / 2) : { mouth: 'o' }))
    yield* this.turn({ ...asleep, mouth: 'o', hy: 3.5, pawR: [22, 17] }, 26)
    yield* this.sleep(this.between(8, 13), i => ({ hy: 3.5 + 0.6 * Math.sin(i / 14) }))
    yield* this.turn({ hy: -1.5, pupil: 0.9, lidL: 0, lidR: 0, earL: -1, earR: -1, mouth: 'flat' }, 5, out)
    yield* this.stay(16)
    say('nodOffEnd')
    yield* this.turn({ ...calm, mouth: 'smirk', pawR: [27, 9] }, 8)
    yield* this.stay(40)
    yield* this.turn(calm, 9)
  }
  // Asleep sitting up. Leans. Leans further.
  *tipOver() {
    yield* this.turn({ ...sleepy, hy: 1, ...wrap }, 16)
    yield* this.turn({ ...asleep, hy: 3 }, 30)
    yield* this.sleep(5, i => ({ lean: 1.5 * Math.sin(i / 20) }))
    for (const [lean, n] of [[-3, 26], [4, 34], [-5, 40]]) {
      yield* this.turn({ ...asleep, lean, tilt: lean / 4, hy: 3 }, n)
      yield* this.stay(8)
    }
    this.left = false
    yield* this.turn({ ...asleep, lean: 8, tilt: 2, hy: 4 }, 24, t => t * t)
    this.puff(40)
    this.puff(46)
    yield* this.dream(this.between(14, 22))
  }
  // A ball is a pillow that rolls. He finds out.
  *ballNap() {
    const wool = (x, i = 0) => [[Math.round(x), 9, WOOL[Math.abs(Math.floor(i / 3)) % 2]]]
    const on = { legs: 'loaf', y: -8, wide: 1, curl: 1, bend: [33, 14], tip: [34, 24], swish: 0.5 }
    yield* this.turn({ turn: 2.5, gx: 1.3, pupil: 0.8, earL: -1, earR: -1 }, 18, soft, p => [[], wool(52 - 14 * p, 14 * p)])
    yield* this.stay(16, () => ({}), () => [[], wool(38)])
    const from = this.fp
    for (let i = 1; i <= 14; i++) { // over it, and it goes under him
      const p = i / 14
      this.puppet({ ...from, legs: 'hang', turn: 2 * (1 - p), y: -8 * p - 44 * p * (1 - p), pawL: [4, 11], pawR: [25, 11], curl: 1, bend: [34, 12], tip: [36, 4] }, [], wool(38 - 32 * p, i))
      yield
    }
    const under = roll => () => [[], wool(6 + roll, roll * 2)]
    yield* this.turn({ ...on, hy: 3, eyes: 'happy', mouth: 'smile' }, 6, out, under(0))
    yield* this.stay(30, i => ({ lean: 1.5 * Math.sin(i / 5) }), i => under(1.5 * Math.sin(i / 5))())
    yield* this.turn({ ...on, ...asleep, hy: 3.5 }, 34, soft, under(0))
    const p = this.fp
    for (let t = 0; t < 150; t++) {
      const sway = Math.sin(t / 11) * Math.min(1, t / 40) * 2
      this.dozing()
      this.puppet({ ...p, lean: sway, hy: 3.5 + 0.5 * Math.sin(t / 5) }, zeds(t * 3, 30, -4), under(sway)()[1])
      yield 100
    }
    this.fp = p
    yield* this.turn({ ...on, ...asleep, lean: -5, tilt: -1, hy: 3 }, 16, t => t * t, q => [[], wool(6 + 9 * q, 9 * q)])
    const slip = this.fp
    for (let i = 1; i <= 9; i++) {
      this.puppet({ ...slip, legs: 'hang', y: -8 + 8 * (i / 9) ** 2, lean: -5 + 0.4 * i, eyes: 'small', mouth: 'open', lidL: 0, lidR: 0 }, [], wool(15 + 3 * i, 9 + 3 * i))
      yield
    }
    this.puff(4)
    this.puff(40)
    yield* this.turn({ y: 0, hy: 4, wide: 3, eyes: 'squeeze', mouth: 'flat', earL: 2, earR: 2 }, 4, out, q => [[], wool(42 + 10 * q, 36 + 10 * q)])
    yield* this.turn({ hy: -1, turn: 2.5, gx: 1.3, pupil: 0.6, mouth: 'pout', brow: 1 }, 10)
    yield* this.stay(34)
    yield* this.turn(calm, 9)
  }
  // In the box, chin on the edge.
  *boxNap() {
    const all = dy => [[[-1, 14 + dy, BOX], [-5, 13 + dy, FLAP], [28, 13 + dy, FLAP]], [[-1, 11 + dy, BACK]]]
    const here = () => all(0)
    const tail = { curl: 1, bend: [31, 9], tip: [34, 3] }
    yield* this.turn({ gx: -1, gy: 1, hy: -2, pupil: 0.7 }, 10, soft, p => all(12 * (1 - p)))
    for (let i = 1; i <= 12; i++) { this.puppet({ ...this.fp, legs: 'hang', earL: 1, earR: 1, hx: 0, hy: 0, y: -2 - 40 * (i / 12) * (1 - i / 12), pawL: [2, 10], pawR: [27, 10], ...tail }, ...all(0)); yield }
    yield* this.turn({ hy: 4, eyes: 'happy', mouth: 'smile', ...tail }, 6, out, here)
    yield* this.turn({ hy: 1, ...sleepy, ...tail }, 16, soft, here)
    yield* this.stay(24, () => ({}), here)
    yield* this.turn({ hy: 3, ...asleep, ...tail, tip: [33, 11] }, 34, soft, here)
    const p = this.fp
    const n = Math.round(this.between(120, 220))
    for (let t = 0; t < n; t++) {
      this.dozing()
      this.puppet({ ...p, hy: 3 + 0.6 * Math.sin(t / 3.3), earR: t % 40 > 37 ? 0 : 1 }, [...zeds(t * 4.3), ...all(0)[0]], all(0)[1])
      yield 143
    }
    this.fp = p
    yield* this.turn({ hy: 0, mouth: 'yawn', lidL: 1, lidR: 1, ...tail }, 12, soft, here)
    yield* this.stay(16, () => ({}), here)
    yield* this.turn(calm, 14, soft, q => all(13 * q))
  }
  // On top of the panel like on a warm television. top() = where its upper edge is now, null when it is gone.
  *drape(top) {
    const y = () => top() - this.H + 4 * this.dot
    if (top() === null) return
    yield* this.jump(this.x, y(), 24 * this.dot)
    this.on = 'panel'
    yield* this.cushion(20)
    const flat = { legs: 'loaf', y: -4, wide: 3, pawL: [3, 18], pawR: [26, 18], curl: 1, bend: [36, 13], tip: [38, 20], swish: 0.5 }
    yield* this.turn({ ...flat, hy: 1, ...calm }, 10)
    yield* this.stay(40, i => ({ tip: [38 + 1.5 * Math.sin(i / 9), 20] }))
    yield* this.turn({ ...flat, hy: 2, ...sleepy }, 20)
    yield* this.turn({ ...flat, hy: 4, ...asleep }, 34)
    for (let n = 0; n < 20 && top() !== null; n++) yield* this.sleep(3, i => ({ hy: 4 + 0.6 * Math.sin((i + n * 90) / 14) }))
    yield* this.turn({ hy: 1, ...sleepy }, 12)
    yield* this.drop()
  }
  // Woken up. Was not asleep. Was thinking.
  *caught() {
    yield* this.turn({ hy: -2, y: -1, pupil: 1, lidL: 0, lidR: 0, earL: -1.5, earR: -1.5, mouth: 'o' }, 5, out)
    yield* this.stay(12)
    yield* this.turn({ y: 0, hy: 0, gx: -1.3, turn: -1.5, pupil: 0.5, earL: 0, earR: 0, mouth: 'flat' }, 8)
    yield* this.stay(22)
    yield* this.turn({ gx: 0, turn: 0, hy: -1, mouth: 'smirk', lidL: 0.5, lidR: 0.5, pawL: [2, 9] }, 9)
    yield* this.stay(40, i => ({ mouth: i < 26 && i % 8 < 4 ? 'o' : 'smirk' }))
    yield* this.turn(calm, 9)
  }
}
const naps = Object.fromEntries(Object.getOwnPropertyNames(Naps.prototype).filter(n => n !== 'constructor').map(n => [n, Naps.prototype[n]]))

module.exports = { naps, SCENES: ['keepCompany', 'nodOff', 'tipOver', 'ballNap', 'boxNap'], NAPS: ['keepCompany', 'nodOff', 'tipOver', 'ballNap', 'boxNap', 'drape', 'caught'] }
