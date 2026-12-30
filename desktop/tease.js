// How he is being handled: lifted, shaken, spun, thrown, poked. Only watches the pointer and keeps his temper; what he does about it
// is in body.js and antics.js, what he says in outing.js. Distances are in his own dots, so it feels the same at every size.
const TURN = 2 * Math.PI
const WINDOW = 1000 // ms of the pointer's way that count
const SWING = 9 // dots: a shorter move back is a trembling hand
const SHAKES = 4 // changes of direction within the window
const TURNS = 2 // rounds until he is dizzy
const THROWN = 4 // dots per step (33 ms), and at least ...
const FAST = 14 // ... this many screen dots, for the small sizes
const POKES = 4 // clicks ...
const POKING = 3500 // ... within this many ms
const COOLS = 150_000 // ms until he has forgotten one of three

class Tease {
  constructor() {
    this.anger = 0
    this.since = 0
    this.pokes = []
    this.lift(0, 1)
  }
  // ---------- temper: 0 fine .. 3 enough ----------
  temper(now) { return Math.max(0, Math.min(3, this.anger - (now - this.since) / COOLS)) }
  level(now) { return Math.max(0, Math.ceil(this.temper(now) - 0.05)) }
  annoy(now, by = 1) {
    this.anger = Math.min(3, this.temper(now) + by)
    this.since = now
    return this.level(now)
  }
  // True when there was something to forgive.
  forgive(now) {
    const cross = this.temper(now) >= 0.5
    this.anger = 0
    this.pokes = []
    return cross
  }

  // ---------- in the hand ----------
  lift(now, dot) {
    Object.assign(this, { path: [], dot, turns: 0, told: new Set(), axes: [0, 1].map(() => ({ way: 0, pivot: null, flips: [] })) })
  }
  // Call every step. { puff, dizzy } 0..1, and `news` the moment it becomes 'shaken' or 'spun'.
  wave({ x, y }, now) {
    const p = { x: x / this.dot, y: y / this.dot, t: now }
    const last = this.path.at(-1)
    this.path = [...this.path.filter(q => now - q.t < WINDOW), p]
    this.axes.forEach((a, i) => {
      const v = i ? p.y : p.x
      a.pivot ??= v
      if ((v - a.pivot) * a.way > 0) a.pivot = v
      else if (Math.abs(v - a.pivot) > SWING) {
        if (a.way) a.flips.push(now)
        a.way = Math.sign(v - a.pivot)
        a.pivot = v
      }
      a.flips = a.flips.filter(t => now - t < WINDOW)
    })
    // Round and round, or to and fro? A circle is about as wide as it is high, whichever way you look at it.
    const n = this.path.length
    const [cx, cy] = [this.path.reduce((s, q) => s + q.x, 0) / n, this.path.reduce((s, q) => s + q.y, 0) / n]
    let [xx, yy, xy] = [0, 0, 0]
    for (const q of this.path) { xx += (q.x - cx) ** 2 / n; yy += (q.y - cy) ** 2 / n; xy += ((q.x - cx) * (q.y - cy)) / n }
    const spread = Math.sqrt(((xx - yy) / 2) ** 2 + xy ** 2)
    const [long, short] = [(xx + yy) / 2 + spread, Math.max(0, (xx + yy) / 2 - spread)].map(Math.sqrt)
    const round = n > 6 && short > 4 && short > 0.45 * long
    if (round && last) {
      const angle = Math.atan2(p.y - cy, p.x - cx) - Math.atan2(last.y - cy, last.x - cx)
      this.turns += (angle - TURN * Math.round(angle / TURN)) / TURN
    } else this.turns *= 0.98
    const shakes = round ? 0 : Math.max(...this.axes.map(a => a.flips.length))
    const now3 = { puff: Math.min(1, shakes / SHAKES), dizzy: Math.min(1, Math.abs(this.turns) / TURNS) }
    const kind = now3.dizzy >= 1 ? 'spun' : now3.puff >= 1 ? 'shaken' : null
    if (!kind || this.told.has(kind)) return now3
    this.told.add(kind)
    return { ...now3, news: kind }
  }
  // Let go: how it went, for Body.letGo. Speed in dots per step.
  release(now) {
    const recent = this.path.filter(q => now - q.t < 130)
    const [a, b] = [recent[0], recent.at(-1)]
    const steps = a && b ? (b.t - a.t) / 33 : 0
    const [vx, vy] = steps >= 1 ? [(b.x - a.x) / steps, (b.y - a.y) / steps] : [0, 0]
    const thrown = Math.hypot(vx, vy) > Math.max(THROWN, FAST / this.dot)
    return { dizzy: this.told.has('spun'), shaken: this.told.has('shaken'), thrown, vx: thrown ? vx : 0, vy: thrown ? vy : 0 }
  }

  // ---------- poked ----------
  // True when that was one too many. When he is cross already it takes fewer.
  poke(now) {
    this.pokes = [...this.pokes.filter(t => now - t < POKING), now]
    if (this.pokes.length < POKES - (this.level(now) >= 2 ? 1 : 0)) return false
    this.pokes = []
    return true
  }
}

module.exports = { COOLS, POKES, Tease }
