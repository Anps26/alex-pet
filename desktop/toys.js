// The things he plays with on the screen: the ball, the laser dot, a fish. Only where they are and how they move; toy.html shows them.
const path = require('path')
const { LIB } = require('./lib-path')
const { BOLA: BALL } = require(path.join(LIB, 'gerak'))
const { IKAN: FISH } = require(path.join(LIB, 'lakon'))

const WIDE = 12 // the toy window, in dots
const HIGH = 6
const DOT = ['.mm.', 'mwmm', 'mmmm', '.mm.']

class Toy {
  constructor(kind, x, y, dot) {
    Object.assign(this, { kind, x, y, dot, vx: 0, vy: 0, held: false, resting: false, hidden: false, turned: 0 })
    this.trail = []
  }
  get size() { return (this.kind === 'ball' ? 5 : 4) * this.dot }
  picture() { return this.kind === 'ball' ? BALL[Math.floor(this.turned / 40) & 1] : this.kind === 'laser' ? DOT : FISH }
  // One step (33 ms). area = usable part of the screen it is on.
  step(area) {
    if (this.kind === 'treat') return void (this.y += 1.5 * this.dot)
    if (this.kind !== 'ball' || this.held || this.hidden || this.resting) return
    const floor = area.y + area.height - this.size
    const [left, right] = [area.x, area.x + area.width - this.size]
    this.vy += 1.3
    this.x += this.vx
    this.y += this.vy
    this.turned += Math.abs(this.vx)
    if (this.x < left || this.x > right) {
      this.x = Math.max(left, Math.min(right, this.x))
      this.vx *= -0.7
    }
    if (this.y < area.y) {
      this.y = area.y
      this.vy = Math.abs(this.vy) * 0.5
    }
    if (this.y >= floor) {
      this.y = floor
      this.vy = this.vy > 5 ? -this.vy * 0.62 : 0
      this.vx *= 0.94
    }
    if (Math.abs(this.vx) < 0.2) this.vx = 0
  }
  // ---------- in the hand ----------
  grab() {
    this.held = true
    this.resting = false
    this.trail = []
  }
  drag(c, now) {
    this.x = c.x - this.size / 2
    this.y = c.y - this.size / 2
    this.trail = [...this.trail.filter(p => now - p.t < 120), { ...c, t: now }]
  }
  // Let go: it keeps the speed of the hand.
  release() {
    this.held = false
    const [a, b] = [this.trail[0], this.trail.at(-1)]
    const steps = a && b ? (b.t - a.t) / 33 : 0
    const speed = v => Math.max(-45, Math.min(45, steps ? v / steps : 0))
    this.toss(speed(b ? b.x - a.x : 0), speed(b ? b.y - a.y : 0))
  }
  toss(vx, vy) { Object.assign(this, { vx, vy, resting: false, hidden: false }) }
  // He lays it down.
  put({ x, y }) { Object.assign(this, { x, y, vx: 0, vy: 0, resting: true, hidden: false }) }
}

module.exports = { Toy, WIDE, HIGH }
