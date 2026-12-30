// His body on the screen: where the pet window is, which frame it shows, and the antics he gets up to.
// Every antic is a generator; one `yield` = one step (30 a second, or `yield ms` to wait longer).
// While no antic runs there is no timer at all and he just shows what the engine draws.
// Whatever comes next, he never snaps into it: show() lets the outline of the old picture grow into the new one (blend.js).
const P = require('./poses')
const { NEUTRAL, drawFront, front, mixFront } = require('./front')
const { STEPS, STRIDE, bound, farPicture, sizeAt } = require('./far')
const { between, change } = require('./blend')
const { naps } = require('./naps')
const { stars, antics } = require('./antics')

const DOT = { min: 2, normal: 4, max: 8 } // screen pixels per dot
const STEP = 33
const GRAVITY = 1.15 // pixels per step per step, at normal size
const LEDGE = 20 // column under his hind paws where the edge he climbed over is
const soft = p => p * p * (3 - 2 * p)
const out = p => 1 - (1 - p) ** 2
const SNAP = 0.24 // an outline that changes more than this from one picture to the next gets blended (1 = nothing left of the old one)
const MOST = 0.56 // and more than this never happens in one step, whatever he does
// The engine's names for ways of getting about, and what the skeleton does for them.
const GAITS = {
  jalan: ['walk'], lariKecil: ['trot'], lari: ['run'], ngendap: ['sneak'], intaiLaser: ['sneak', { eyes: 'wide', ears: 1 }],
  jalanDumel: ['walk', { eyes: 'half', mouth: 'grit', ears: 1 }], bawaBola: ['trot', { mouth: 'grit' }], lesu: ['walk', { eyes: 'half', ears: 1 }],
}
const PUFFS = [['.l.', 'lll'], ['.ll.', 'l..l'], ['l..l', '....'], ['l...l', '.....']]
// Antics that begin wherever he is; for all others he comes down to the floor first.
const ANYWHERE = ['drop', 'held', 'letGo', 'enter', 'leave', 'found', 'hide']
const RESTLESS = ['fetch', 'drop', 'held', 'enter', 'leave', 'playBall', 'hide', 'found', 'chaseLaser', 'catchTreat']

class Body {
  // area(point) = usable part of the screen there; outer(area, side) = no other screen behind that edge
  constructor({ area, outer, cursor, random = Math.random, onChange, onEnd }) {
    Object.assign(this, { area, outer, cursor, random, onChange, onEnd })
    this.dot = DOT.normal
    this.x = 0
    this.y = 0
    this.on = 'floor' // or 'left' / 'right' wall
    this.left = false // facing
    this.steps = 0
    this.antic = null
    this.name = null
    this.puffs = []
    this.load = null // what he has in his paws (items.js)
    this.round = 0 // where he is in his step
    this.sealed = false // during the icon prank: nothing but abort() gets through
    this.resting = P.act('diam', 10)
    this.show(this.resting)
  }

  // ---------- size: everything he does is measured in his own dots ----------
  get W() { return P.WIDTH * this.dot }
  get H() { return P.HEIGHT * this.dot }
  get pad() { return P.SIDE * this.dot } // empty dots beside his sprite
  get pace() { return this.dot / DOT.normal }
  get walk() { return 2.4 * this.pace } // pixels per step
  get run() { return 8 * this.pace }
  // Bigger or smaller on the spot: his feet stay where they are.
  resize(dot) {
    if (dot === this.dot || this.sealed) return
    const [middle, feet] = [this.x + this.W / 2, this.y + this.H]
    this.dot = dot
    this.x = middle - this.W / 2
    this.y = feet - this.H
    if (this.on !== 'floor') this.grab(this.on, this.here())
    this.settle()
    this.onChange()
  }

  // ---------- picture ----------
  // linked = the same skeleton or puppet as in the last picture, moved on: that is a movement, not a jump.
  // 'far' = he is running in or out of the distance: every step is another size, and none of them starts a blend.
  show(art, props, linked = false) {
    this.at = this.fp = null
    if (art === this.art && !props?.length && !this.props?.length && !this.blend && !this.cut) return
    this.art = art
    this.props = props
    const next = this.smooth(P.compose(art, props), linked)
    if (!this.picture || next.some((r, i) => r !== this.picture[i])) this.picture = next // the same picture is not sent twice
  }
  // The one place where pictures follow each other. A new antic, or an outline that jumps, starts a blend; meanwhile he goes on moving.
  smooth(next, linked) {
    const old = this.picture
    if (!old) return next
    const begin = () => { this.blend = { from: old, since: this.steps - 1, steps: Math.max(4, Math.min(9, Math.round(3 + 5 * change(old, next)))) } }
    const draw = () => {
      let p = (this.steps - this.blend.since) / this.blend.steps
      let picture = p < 1 ? between(this.blend.from, next, soft(p)) : next
      // Where he is going moves too, sometimes a lot at once: then it takes a little longer. Always forward, or it would never end.
      const least = (this.blend.p ?? 0) + 0.25 / this.blend.steps
      while (p > least && change(old, picture) > MOST) {
        p = Math.max(least, Math.min(1, p) - 0.4 / this.blend.steps)
        picture = p < 1 ? between(this.blend.from, next, soft(p)) : next
        this.blend.since = this.steps - p * this.blend.steps
      }
      this.blend.p = p
      if (p < 1) return picture
      this.blend = null
      return next
    }
    if (this.cut || (!this.blend && linked !== 'far' && change(old, next) > (linked ? MOST : SNAP))) begin()
    this.cut = false
    if (!this.blend || this.steps < this.blend.since) { this.blend = null; return next }
    const age = this.steps - this.blend.since
    const picture = draw()
    if (age < 3 || linked === 'far' || change(old, picture) <= SNAP * 1.4) return picture
    begin() // what he was turning into has jumped itself
    return draw()
  }
  // A frame of the skeleton in rig.js. The next move starts from it.
  pose(p, props) {
    this.show(P.rig(p, this.left), this.dust(props), !!this.at && this.at.left === this.left)
    this.at = { ...p, left: this.left }
  }
  // A frame of the puppet in front.js, with things in front of him and behind him.
  puppet(p, more, behind) {
    this.show(drawFront(p, 2 * Math.sin(this.steps / 15.5), more, behind), this.dust(), !!this.fp)
    this.fp = p
  }
  // Little clouds stay where his feet hit the floor.
  puff(column) { this.puffs.push({ x: this.x + column * this.dot, y: this.y, born: this.steps }) }
  dust(props = []) {
    if (!this.puffs.length) return props
    this.puffs = this.puffs.filter(p => this.steps >= p.born && this.steps - p.born < 12)
    return [...props, ...this.puffs.map(p => [(p.x - this.x) / this.dot - 2, 42 + (p.y - this.y) / this.dot, PUFFS[Math.floor((this.steps - p.born) / 3)]])]
  }
  // What the engine draws while he is not up to something. Sitting there, he keeps an eye on the pointer.
  rest(art) {
    this.resting = art
    if (this.antic) return
    this.show(this.gaze(art))
    this.onChange()
    if (this.blend) this.tick33()
  }
  gaze(art) {
    const row = art.findIndex(r => /ywkyy.{8}ywkyy/.test(r))
    if (row < 1 || !/ykkky.{8}ykkky/.test(art[row + 1] ?? '')) return art
    const c = this.cursor()
    const [dx, dy] = [c.x - this.x - 24 * this.dot, c.y - this.y - 34 * this.dot]
    if (Math.abs(dx) < 14 * this.dot || Math.hypot(dx, dy) > 700) return art
    const swap = (r, from, to) => r.replace(new RegExp(`${from}(.{8})${from}`), `${to}$1${to}`)
    const [a, b] = dx > 0 ? ['yywky', 'yykkk'] : ['wkyyy', 'kkkyy']
    const key = `${row}${a}`
    if (this.gazed?.art !== art || this.gazed.key !== key) this.gazed = { art, key, rows: art.map((r, i) => (i === row ? swap(r, 'ywkyy', a) : i === row + 1 ? swap(r, 'ykkky', b) : r)) }
    return this.gazed.rows
  }
  touches(px, py) {
    const [x, y] = [Math.floor((px - this.x) / this.dot), Math.floor((py - this.y) / this.dot)]
    return [-1, 0, 1].some(dy => [-1, 0, 1].some(dx => (this.picture[y + dy]?.[x + dx] ?? '.') !== '.'))
  }

  // ---------- running antics ----------
  // `asked` = on request, so his own talking does not cut it short.
  start(name, asked = false, ...args) {
    if (this.sealed) return
    clearTimeout(this.timer)
    this.sealed = name === 'pushIcon'
    this.antic = this.perform(name, args)
    this.name = name
    this.asked = asked
    this.cut = true
    this.due = 0
    this.step()
  }
  *perform(name, args) {
    if (!ANYWHERE.includes(name) && (this.on !== 'floor' || this.y < this.floor() - 1)) yield* this.drop()
    yield* this[name](...args)
  }
  tick33() {
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.step(), STEP)
  }
  // One tick: the antic goes on when its own wait is over; a blend moves every tick.
  step() {
    this.steps++
    const sealed = this.sealed
    let done = false
    if (this.antic && this.due <= 0) {
      const next = this.antic.next()
      done = next.done
      this.due = next.value ?? STEP
      if (done) {
        this.antic = this.name = null
        this.sealed = false
        this.cut = true
        this.show(this.gaze(this.resting))
      }
    } else this.redraw()
    const wait = this.blend ? STEP : this.antic ? this.due : 0
    this.due -= wait
    if (wait) this.timer = setTimeout(() => this.step(), wait)
    this.onChange()
    if (!done) return
    if (sealed) this.onEnd?.()
    this.onIdle?.()
  }
  redraw() {
    const { at, fp } = this
    this.show(this.art, this.props, true)
    Object.assign(this, { at, fp })
  }
  // The only way to break off the icon prank: serious talk, screen lock, quitting, or being picked up ('held').
  abort(next, ...args) {
    if (!this.sealed) return
    clearTimeout(this.timer)
    this.antic.return() // lets go of the icon
    this.sealed = false
    if (next) this.start(next, true, ...args)
    else this.calmDown()
    this.onEnd?.()
  }
  // Stop fooling around: come down if he is up somewhere.
  calmDown() {
    if (!this.antic || this.sealed || RESTLESS.includes(this.name)) return
    if (this.on !== 'floor' || this.y < this.floor() - 1) return this.start('drop')
    this.antic = this.name = null
    this.cut = true
    this.show(this.gaze(this.resting))
    this.tick33()
    this.onChange()
  }
  freeze() {
    if (this.sealed) return
    clearTimeout(this.timer)
    this.antic = this.name = null
  }

  // ---------- the place ----------
  here() { return this.area({ x: Math.round(this.x + this.W / 2), y: Math.round(this.y + this.H / 2) }) }
  floor(a = this.here()) { return a.y + a.height - this.H }
  range(a = this.here()) { return [a.x - this.pad, a.x + a.width - this.W + this.pad] }
  // The screen changed under him (resolution, dock, a monitor unplugged).
  settle() {
    if (this.antic) return
    const a = this.here()
    const [low, high] = this.range(a)
    this.x = Math.max(low, Math.min(high, this.x))
    this.y = this.floor(a)
    this.onChange()
  }
  get tick() { return Math.floor((this.steps * STEP) / 100) }
  between(a, b) { return a + this.random() * (b - a) }
  outerSides(a = this.here()) { return ['left', 'right'].filter(s => this.outer(a, s)) }
  // The real screen edge he is standing against, if any: no monitor behind it. A wall drawn there is flush with it.
  wall() {
    if (this.on !== 'floor' || this.y < this.floor() - 1) return null
    const [low, high] = this.range()
    return this.outerSides().find(s => Math.abs(this.x - (s === 'left' ? low : high)) <= this.dot) ?? null
  }
  nearest(sides) {
    const [low, high] = this.range()
    return sides.length < 2 ? sides[0] : this.x - low < high - this.x ? 'left' : 'right'
  }

  // ---------- moves ----------
  *play(name, seconds = P.lasts(name)) {
    for (const e of [0.34, 0.67]) { this.show(P.act(name, 0, this.left, e)); yield 70 }
    for (let t = 0; t < seconds * 10; t++) {
      this.show(P.act(name, t, this.left))
      yield 100
    }
  }
  // One step of a gait over `far` pixels. His feet stay where they are on the floor; `far` < 0 = backwards.
  pace1(gait, far, props, more) {
    const [name, look] = GAITS[gait]
    const before = this.round
    this.round = (((this.round + far / this.dot / P.stride(name)) % 1) + 1) % 1
    const p = P.gait(name, this.round, { ...look, ...more })
    if (name === 'run' && this.round < before && far > 0) this.puff(this.left ? P.WIDTH - 20 : 20)
    if (gait === 'bawaBola') props = [...(props ?? []), [this.left ? 7 : 48, p.head[1] + 8, this.load ?? P.ball(0)]]
    this.pose(p, props)
  }
  // Gets going, goes, and slows down in time. Fast ones lean back first and slide to a stop.
  *go(x, speed, gait, props) {
    this.on = 'floor'
    this.y = this.floor()
    if (Math.abs(x - this.x) < 1) return void (this.x = x)
    this.left = x < this.x
    const fast = gait === 'lari' && Math.abs(x - this.x) > 50 * this.dot
    if (fast) yield* this.into({ ...P.POSES.stand, hip: [20, 37], chest: [33, 35.5], head: [30, 27.5], fn: [37, 43], ff: [41, 43], ears: 1 }, 5)
    for (let v = 0; Math.abs(x - this.x) > 0.5;) {
      const rest = Math.abs(x - this.x)
      v = Math.min(rest, speed, v + speed / 7, Math.max(0.5 * this.pace, Math.sqrt((rest * speed) / 3)))
      this.x += this.left ? -v : v
      this.pace1(gait, v, props?.())
      yield
    }
    this.x = x
    if (fast) {
      this.puff(this.left ? 14 : 46)
      yield* this.into({ ...P.POSES.stand, hip: [22, 36], chest: [34, 36.5], head: [32, 29.5], fn: [40, 43], ff: [44, 43], hn: [27, 43], hf: [23, 43], tip: [10, 24], ears: 1 }, 3, out)
      yield* this.into(P.POSES.stand, 6)
    }
  }
  // Blends from the pose he is in to the next one; each(p) can move him along.
  *into(target, steps, ease = soft, each) {
    const from = this.at ?? P.POSES.stand
    for (let i = 1; i <= steps; i++) {
      each?.(ease(i / steps))
      this.pose(P.mix(from, target, ease(i / steps)))
      yield
    }
  }
  // The same for the puppet. Whatever a pose leaves out is neutral.
  *turn(target, steps, ease = soft, props) {
    const [from, to] = [this.fp ?? NEUTRAL, front(target)] // from the side view the blend turns him round
    for (let i = 1; i <= steps; i++) {
      this.puppet(mixFront(from, to, ease(i / steps)), ...(props?.(i / steps) ?? []))
      yield
    }
  }
  // Stays like that for a while: breathing, a blink now and then. each(i) = what else moves.
  *stay(steps, each, props) {
    const p = this.fp ?? NEUTRAL
    const blink = 40 + Math.floor(this.random() * 50)
    for (let i = 0; i < steps; i++) {
      const lid = [0.5, 1, 1, 0.5][(i % blink) - blink + 5]
      this.puppet({ ...p, ...(lid && p.lidL < 0.6 ? { lidL: lid, lidR: lid } : {}), hy: p.hy + (i % 56 > 27 ? 0.5 : 0), ...each?.(i) }, ...(props?.(i) ?? []))
      yield
    }
    this.fp = p
  }
  *keep(steps, pose = () => this.at) {
    for (let i = 0; i < steps; i++) {
      this.pose(pose(i))
      yield
    }
  }
  // Down on his haunches, a wiggle, and off with the hind feet last.
  *spring(wiggles = 1) {
    const { crouch, launch } = P.POSES
    yield* this.into(crouch, 6)
    yield* this.keep(2 + 6 * wiggles, i => ({ ...crouch, hip: [crouch.hip[0] + (i % 6 < 3 ? 0 : 1), crouch.hip[1]], tip: [crouch.tip[0] + (i % 6 < 3 ? 0 : 2), crouch.tip[1]] }))
    yield* this.into(launch, 7)
  }
  // One throw under gravity: `height` above the higher end of the jump.
  *fly(x, y, height, keys) {
    const from = { x: this.x, y: this.y }
    const peak = Math.min(from.y, y) - Math.max(8, height)
    // High up he floats a little, or the start would be a shot from a gun.
    const g = Math.min(GRAVITY * this.pace, (5.5 * this.dot) ** 2 / (2 * (from.y - peak)))
    const up = Math.sqrt((2 * (from.y - peak)) / g)
    const time = up + Math.sqrt((2 * (y - peak)) / g)
    const n = Math.max(4, Math.round(time))
    for (let i = 1; i <= n; i++) {
      const t = (i / n) * time
      this.x = from.x + ((x - from.x) * i) / n
      this.y = i === n ? y : peak + (g * (t - up) ** 2) / 2
      const k = Math.max(1, keys.findIndex(([at]) => at >= i / n))
      this.pose(P.mix(keys[k - 1][1], keys[k][1], (i / n - keys[k - 1][0]) / (keys[k][0] - keys[k - 1][0])))
      yield
    }
  }
  *jump(x, y, height, wiggles) {
    const { launch, rise, tuck, reach, touch } = P.POSES
    this.on = 'floor'
    if (Math.abs(x - this.x) > 1) this.left = x < this.x
    yield* this.spring(wiggles)
    yield* this.fly(x, y, height, [[0, launch], [0.18, rise], [0.5, tuck], [0.82, reach], [1, touch]])
  }
  // Front paws first, then the weight comes down on them, and up again a little too far.
  *cushion(drop) {
    const { stand, squash } = P.POSES
    if (drop > 50) { this.puff(this.left ? 14 : 46); this.puff(this.left ? 38 : 22) }
    const hard = Math.max(0.4, Math.min(1, drop / 260))
    yield* this.into(P.mix(stand, squash, hard), 5, out)
    yield* this.keep(Math.round(hard * 4))
    yield* this.into({ ...stand, hip: [23, 33], chest: [36, 32.6], head: [33, 24.4] }, 5)
    yield* this.into(stand, 4)
    if (drop > 420) yield* this.play('puyeng', 1.8)
  }
  // From the side view to one of the engine's front views and back, ducking a little on the way.
  *face(name, seconds) {
    const low = P.mix(P.POSES.stand, P.POSES.crouch, 0.5)
    yield* this.into(low, 4)
    yield* this.play(name, seconds)
    this.cut = true
    yield* this.into(P.POSES.stand, 6)
  }
  // Lands on his behind, seen from the front: flat, up a little too far, and settled.
  *land(drop) {
    this.on = 'floor'
    this.y = this.floor()
    if (this.at) return yield* this.cushion(drop)
    const hard = Math.max(0.35, Math.min(1, drop / 200))
    if (drop > 40) { this.puff(11); this.puff(40) }
    yield* this.turn({ hy: 4 * hard, wide: 3 * hard, eyes: 'squeeze', mouth: 'flat', earL: 2 * hard, earR: 2 * hard, swish: 0 }, 3, out)
    yield* this.stay(Math.round(5 * hard))
    yield* this.turn({ hy: -2 * hard, wide: -hard, lidL: 0.5, lidR: 0.5, earL: -hard, earR: -hard }, 5)
    if (drop > 420) yield* this.play('puyeng', 1.8)
    else yield* this.turn({ lidL: 0.25, lidR: 0.25, mouth: 'flat' }, 5)
  }
  *drop() {
    const a = this.here()
    const [low, high] = this.range(a)
    this.on = 'floor'
    const top = this.y
    const [base, swim] = [front({ y: -4, long: 2, hy: -1.5, legs: 'hang', eyes: 'small', mouth: 'open', earL: 1, earR: 1, curl: 1, bend: [37, 10], tip: [35, 0], fat: 1.2, swish: 2 }), (i, k) => Math.sin(i / 1.9 + k)]
    for (let v = 1, i = 0; this.y < this.floor(a); v = Math.min(24, v + 1.1), i++) {
      this.y = Math.min(this.floor(a), this.y + v)
      this.x += Math.max(-this.run, Math.min(this.run, Math.max(low, Math.min(high, this.x)) - this.x))
      this.puppet({ ...base, x: swim(i, 1), pawL: [-1 + swim(i, 0), 8 + 4 * swim(i, 0)], pawR: [30 + swim(i, 2), 8 - 4 * swim(i, 1)], hy: -1.5 + 0.6 * swim(i, 3) })
      yield
    }
    const inside = Math.max(low, Math.min(high, this.x))
    if (Math.abs(inside - this.x) > 8 * this.dot) return yield* this.go(inside, this.run * 0.6, 'lariKecil') // from behind the edge
    yield* this.slip(inside)
    yield* this.land(this.y - top)
  }
  // A place he should not be in: he gets out of it step by step, as he is.
  *slip(x) {
    while (Math.abs(x - this.x) > 0.5) {
      this.x += Math.max(-this.run, Math.min(this.run, x - this.x))
      this.redraw()
      yield
    }
    this.x = x
  }

  // ---------- coming, going, being carried ----------
  // way = 'far' (out of the distance) or 'side'; left out, it is one or the other.
  *enter(way) {
    const side = this.nearest(this.outerSides())
    const a = this.here()
    const [low, high] = this.range(a)
    if (way !== 'side' && !this.load && (way === 'far' || this.random() < 0.5)) {
      this.x = low + (high - low) * this.between(0.25, 0.75)
      return yield* this.fromAfar()
    }
    if (side) {
      this.x = side === 'left' ? low - this.W : high + this.W
      yield* this.go(side === 'left' ? low + this.between(200, 420) * this.pace : high - this.between(200, 420) * this.pace, this.run, this.load ? 'bawaBola' : 'lari')
    } else {
      this.y = a.y
      yield* this.drop()
    }
  }
  // take = { x, pick() }: something on the floor that goes along.
  *leave(way, take) {
    if (this.on !== 'floor' || this.y < this.floor() - 1) yield* this.drop()
    if (take) {
      yield* this.go(this.toward(take.x), this.run * 0.8, 'lariKecil')
      take.pick()
    }
    const side = this.nearest(this.outerSides())
    const [low, high] = this.range()
    if (!(this.load && side) && (way === 'far' || (way !== 'side' && (!side || this.random() < 0.5)))) return yield* this.intoTheDistance()
    if (side) yield* this.go(side === 'left' ? low - this.W : high + this.W, this.run * 1.4, this.load ? 'bawaBola' : 'lari')
  }
  // Off the screen for something that is not here, and back with it. got() = out of sight he picks it up; put() = he sets it down.
  *fetch(got, put) {
    const side = this.nearest(this.outerSides())
    const [low, high] = this.range()
    const back = Math.max(low, Math.min(high, this.x))
    const there = side ? null : yield* this.intoTheDistance()
    if (side) yield* this.go(side === 'left' ? low - this.W : high + this.W, this.run, 'lari')
    got()
    yield 1500
    if (side) yield* this.go(back, this.run * 0.6, 'bawaBola')
    else {
      this.x = back
      yield* this.fromAfar(there)
    }
    put()
  }
  // Off into the distance, along the horizon for a moment, and back to `to`.
  *farRun(to) {
    const [low, high] = this.range()
    const from = yield* this.intoTheDistance()
    const x = Math.max(low, Math.min(high, to ?? low + (high - low) * this.between(0.15, 0.85)))
    const small = sizeAt(1)
    const [a, b] = [from.x + (this.x - from.x), from.x + (x - from.x) * small]
    for (let i = 1; i <= 22; i++) {
      this.x = a + (b - a) * soft(i / 22)
      this.farAway(1, i % 2 > 0, i / STRIDE)
      yield
    }
    this.x = x
    yield* this.fromAfar(from)
  }
  // Where the way ends: a point above the floor, more to the middle of the screen.
  horizon(a = this.here()) {
    const [low, high] = this.range(a)
    return { x: this.x + ((low + high) / 2 - this.x) * 0.45, up: Math.min(a.height * 0.5, 130 * this.dot, a.height - 60 * this.dot) }
  }
  farAway(u, back, round, more) {
    const frame = bound(((round % 1) + 1) % 1, back, more)
    this.show(farPicture(frame, sizeAt(u)), this.dust(), 'far')
    return frame.p
  }
  *intoTheDistance() {
    const from = this.x
    const there = this.horizon()
    const floor = this.floor()
    // Winds up, and hops round.
    yield* this.turn({ hy: 3, wide: 2, lidL: 0.4, lidR: 0.4, mouth: 'smirk', earL: 0.6, earR: 0.6 }, 6)
    yield* this.turn({ hy: -1, y: -4, wide: -1, turn: 3, gx: 1.3, legs: 'hang', curl: 1, bend: [33, 8], tip: [30, -2] }, 5, out)
    this.puff(10)
    this.puff(42)
    this.cut = true
    // His legs are off before he is.
    for (let i = -8; i <= STEPS; i++) {
      const u = Math.max(0, i) / STEPS
      const size = sizeAt(u)
      this.x = there.x + (from - there.x) * size
      this.y = floor - there.up * (1 - size)
      this.farAway(u, true, i / STRIDE)
      if (i % (i < 0 ? 4 : STRIDE) === 0 && size > 0.6) { this.puff(14); this.puff(36) }
      yield
    }
    return there
  }
  *fromAfar(there = this.horizon()) {
    const to = this.x
    const floor = this.floor()
    if (!this.at && this.name === 'enter') { this.picture = this.blend = null; this.cut = false } // he was not here a moment ago
    let p
    for (let i = STEPS; i >= 0; i--) {
      const u = i / STEPS
      const size = sizeAt(u)
      this.x = there.x + (to - there.x) * size
      this.y = floor - there.up * (1 - size)
      // Close by he digs his paws in and slides the rest.
      const brake = Math.max(0, Math.min(1, (0.17 - u) / 0.07))
      const paw = side => (brake > 0 ? { [`paw${side}`]: side === 'L' ? [4, 18] : [25, 18] } : {})
      p = this.farAway(u, false, (STEPS - i) / STRIDE, brake > 0 ? { y: 0, lean: 0, hx: 0, tilt: 0, hy: -1.5 * brake, wide: 2 * brake, earL: 1 - 2 * brake, earR: 1 - 2 * brake, eyes: 'open', pupil: 1, mouth: 'flat', tip: [36, 0], ...paw('L'), ...paw('R') } : {})
      if (brake > 0 && i % 3 === 0) { this.puff(12); this.puff(38) }
      yield
    }
    this.x = to
    this.y = floor
    this.on = 'floor'
    this.fp = p
    yield* this.turn({ hy: 3.5, wide: 3, eyes: 'squeeze', mouth: 'flat', earL: 1.4, earR: 1.4, swish: 0 }, 5, out)
    yield* this.turn({ hy: -1.5, wide: -1, lidL: 0.4, lidR: 0.4, earL: -0.5, earR: -0.5 }, 6)
    yield* this.turn({ lidL: 0.25, lidR: 0.25, mouth: 'smirk' }, 6)
  }
  // By the scruff: long body, legs and tail hanging, everything a little behind the hand. Now and then he kicks, then gives up.
  // Thrown, dropped from high up or let go with his head still spinning: flies, flails, lands flat and has an opinion about it.
  *tumble(dizzy = false, vx = 0, vy = 0) {
    const a = this.here()
    const [low, high] = this.range(a)
    const floor = this.floor(a)
    const most = 7.5 * this.dot
    const cap = v => Math.max(-most, Math.min(most, v * this.dot))
    ;[vx, vy] = [cap(vx), cap(vy)]
    this.on = 'floor'
    let top = this.y
    for (let i = 0; this.y < floor || i < 1; i++) {
      vy = Math.min(most, vy + 0.28 * this.dot)
      this.x += vx
      this.y = Math.min(floor, this.y + vy)
      top = Math.min(top, this.y)
      // The edges are soft: he comes back from them slower. Over the top he can not go either.
      if (this.x < low) { this.x += Math.min(most, low - this.x); vx = Math.abs(vx) * 0.45 }
      if (this.x > high) { this.x -= Math.min(most, this.x - high); vx = -Math.abs(vx) * 0.45 }
      if (this.y < a.y - 10 * this.dot) vy = Math.max(vy, this.dot)
      const s = k => Math.sin(i / 1.7 + k)
      this.puppet(front({ y: -4, long: 2, hy: -1.5 + 0.6 * s(3), x: s(1), lean: Math.max(-4, Math.min(4, (-vx / this.dot) * 0.7)), tilt: s(0), legs: 'hang', eyes: dizzy ? 'dizzy' : 'small', mouth: 'open', earL: 1, earR: 1, curl: 1, bend: [37, 10], tip: [35 + 2 * s(2), 0], fat: 1.2, swish: 0, pawL: [-1 + s(0), 8 + 4 * s(0)], pawR: [30 + s(2), 8 - 4 * s(1)] }))
      yield
    }
    const fell = (floor - top) / this.dot
    if (fell > 70) yield* this.sprawl()
    else yield* this.land(Math.min(400, fell * this.dot))
  }
  // wave() = how he is being handled (tease.js): puff 0..1 shaken, dizzy 0..1 spun.
  *held(wave) {
    let [sway, speed, puff, dizzy] = [0, 0, 0, 0]
    this.on = 'floor'
    const from = { x: this.x, y: this.y }
    for (let i = 1; ; i++) {
      const c = this.cursor()
      const reach = soft(Math.min(1, i / 7))
      const [x, y] = [c.x - 24 * this.dot, c.y - 19 * this.dot].map((n, k) => (k ? from.y : from.x) + (n - (k ? from.y : from.x)) * reach)
      speed = (speed + (Math.max(-9, Math.min(9, (this.x - x) / this.dot * 2.2)) - sway) * 0.22) * 0.82
      sway += speed
      this.x = x
      this.y = y
      const how = wave?.() ?? {}
      puff += ((how.puff ?? 0) - puff) * 0.2
      dizzy += ((how.dizzy ?? 0) - dizzy) * 0.12
      // Protests first, then hangs there like a wet towel. Now and then he tries once more.
      const kick = i < 26 ? 0.8 * Math.sin(i / 1.6) : i % 150 > 126 ? Math.sin(i / 1.6) : 0
      const shiver = puff > 0.3 ? puff * Math.sin(i * 2.1) : 0
      const s = Math.max(-9, Math.min(9, sway))
      this.puppet(front({
        y: -7, long: 5, legs: 'hang', hy: -1, lean: -s * 0.55, turn: s / 4, earL: 1, earR: 1, swish: 0,
        pawL: [6 + s * 0.4 + 2 * kick, 20 + 2 * kick], pawR: [23 + s * 0.4 + 2 * kick, 20 - 2 * kick],
        x: shiver, tilt: 1.2 * dizzy * Math.sin(i / 4), hx: 1.5 * dizzy * Math.cos(i / 4), fat: 1.5 * puff,
        curl: 1, bend: [33 + s * 0.6, 20 - 6 * puff], tip: [30 + s * 1.6 + 1.5 * Math.sin(i / 9), 25 - 14 * puff],
        ...(dizzy > 0.7 ? { eyes: 'dizzy', mouth: 'wobble' } : puff > 0.5 ? { eyes: 'small', mouth: i % 10 < 5 ? 'open' : 'wobble', earL: 1.6, earR: 1.6 } : kick || i < 24 ? { eyes: 'small', mouth: 'o' } : { lidL: i % 70 < 5 ? 1 : 0.5, lidR: i % 70 < 5 ? 1 : 0.5, mouth: 'pout' }),
      }), dizzy > 0.7 ? stars(this.steps, -9) : [])
      yield
    }
  }
  // Let go: grabs the wall when it is close, otherwise down he goes.
  // after = how he was handled: { dizzy, thrown, vx, vy, cross, over, quiet }, speeds in dots per step. quiet = no jokes now.
  *letGo(after = {}) {
    yield* this.comeDown(after)
    if (after.dizzy) yield* this.stagger()
    if (after.cross >= 2) yield* this.grudge(after.cross - 1, after.over)
  }
  get asleep() { return !!this.antic && this.steps - (this.sleptAt ?? -99) < 8 }
  highUp() { return this.floor() - this.y > 75 * this.dot }
  *comeDown({ thrown, dizzy, quiet, vx, vy }) {
    if (thrown || dizzy) return yield* this.tumble(dizzy, vx, vy)
    const a = this.here()
    const [low, high] = this.range(a)
    const side = this.x - low < 50 ? 'left' : high - this.x < 50 ? 'right' : null
    if (!side || !this.outer(a, side) || this.y > this.floor(a) - 120) return yield* (this.highUp() && !quiet ? this.tumble() : this.drop())
    const [x, y] = [this.x, this.y]
    this.grab(side, a)
    const [tx, ty] = [this.x, this.y]
    this.x = x
    this.y = y
    yield* this.into(P.onWall(0, 1), 7, soft, p => { this.x = x + (tx - x) * p; this.y = y + (ty - y) * p })
    yield* this.cling(2)
    yield* this.slide(a)
  }

  // ---------- antics ----------
  *stroll() {
    const [low, high] = this.range()
    yield* this.go(this.between(low, high), this.walk, this.random() < 0.2 ? 'ngendap' : 'jalan')
    yield* this.play(this.random() < 0.5 ? 'celingukan' : 'ngendus')
  }
  *zoomies() {
    const [low, high] = this.range()
    yield* this.play('kudaKuda', 1.2)
    for (let i = 0; i < 3; i++) yield* this.go(i % 2 ? this.between(low, low + 300 * this.pace) : this.between(high - 300 * this.pace, high), this.run * 1.3, 'lari')
    yield* this.play('ngos', 3)
  }
  *hops() {
    const [low, high] = this.range()
    const way = this.x > (low + high) / 2 ? -1 : 1
    for (let i = 0; i < 3; i++) {
      yield* this.jump(Math.max(low, Math.min(high, this.x + way * this.between(90, 170) * this.pace)), this.floor(), this.between(50, 120) * this.pace)
      yield* this.land(0)
    }
  }
  // ---------- climbing ----------
  grab(side, a) {
    const [low, high] = this.range(a)
    this.on = side
    this.left = side === 'left'
    this.x = this.left ? low : high
    this.y = Math.max(a.y, Math.min(this.floor(a), this.y))
  }
  // Hanging there: breathing, tail swinging, a look around now and then.
  *cling(seconds) {
    const sway = i => Math.sin(i / 9)
    yield* this.into(P.onWall(0, 1), 5)
    yield* this.keep(Math.round(seconds * 30), i => P.onWall(0, 1, 0, 0, {
      hip: [38 - (i % 40 < 20 ? 0 : 0.6), 32], head: [i % 90 > 60 ? 27 : 29, 6], tip: [26 + 2 * sway(i), 38 + sway(i)], eyes: i % 70 < 5 ? 'half' : 'open',
    }))
  }
  // Runs out of grip and scrapes down the wall.
  *slide(a) {
    for (let v = 1; this.y < this.floor(a); v = Math.min(7 * this.pace, v + 0.15 * this.pace)) {
      this.y = Math.min(this.floor(a), this.y + v)
      this.pose(this.scrape())
      yield
    }
    this.at = null
    this.on = 'floor'
    yield* this.land(80)
  }
  scrape() {
    const s = this.steps % 6 < 3 ? 1 : -1
    return P.onWall(-2, -1, 0, 0, { hf: [P.WALL - (s > 0 ? 2 : 0), 34 + s], hn: [P.WALL - (s < 0 ? 2 : 0), 36 - s], eyes: 'wide', mouth: 'open', tip: [24, 29 + s], bend: [29, 40] })
  }
  // Off the floor and onto the wall in front of him. The floor becomes a wall at column P.WALL of his window.
  *latch(side, top) {
    const from = this.y
    yield* this.spring()
    this.on = side
    yield* this.into(P.onWall(-2, 0), 9, out, p => { this.y = from + (Math.max(top, from - 16 * this.dot) - from) * p })
    yield* this.into(P.onWall(0, 1.5), 4)
  }
  // Paw over paw. A paw that holds stays where it is on the screen while the body goes past it.
  *scale(top, quick = false) {
    let pair = 1
    let slips = 0
    let rest = 3 + Math.floor(this.random() * 3)
    yield* this.into(P.onWall(4, -4), 5)
    while (this.y > top + 0.5) {
      const from = this.y
      const reach = Math.min(8, (this.y - top) / this.dot)
      const n = quick ? 8 : 11 + Math.floor(this.random() * 3)
      for (let i = 1; i <= n; i++) {
        const p = soft(i / n)
        this.y = from - reach * this.dot * p
        const [going, holding] = [4 - 8 * p, 8 * p - 4]
        const lift = 3.5 * Math.sin(Math.PI * p)
        const lean = pair * Math.sin(Math.PI * p)
        this.pose({
          ...(pair > 0 ? P.onWall(going, holding, lift, 0) : P.onWall(holding, going, 0, lift)),
          hip: [38 - 0.8 * lean, 32 + 1.2 * Math.sin(Math.PI * p)], chest: [38 + 0.5 * lean, 20], head: [29 + 0.6 * lean, 6 - Math.sin(Math.PI * p)],
          tip: [26 - 2 * lean, 38 - 2 * lean], eyes: 'open',
        })
        yield
      }
      pair = -pair
      if (--rest > 0 || this.y - top < 12 * this.dot) continue
      rest = 3 + Math.floor(this.random() * 4)
      const held = this.at
      if (slips < 2 && this.random() < 0.4) {
        slips++
        for (let v = 1.5 * this.pace, i = 0; i < 9; i++, v += 0.9 * this.pace) {
          this.y += v
          this.pose(this.scrape())
          yield
        }
        yield* this.into({ ...held, eyes: 'wide' }, 4, out)
        yield* this.keep(10)
      }
      yield* this.keep(quick ? 6 : 10 + Math.floor(this.random() * 14), i => ({ ...held, hip: [38, 32 + (i % 12 < 6 ? 0 : 0.6)], tip: [held.tip[0], held.tip[1] + 2 * Math.sin(i / 4)], eyes: i > 5 ? 'half' : 'open' }))
    }
    this.y = top
  }
  // Up to a place in the middle of the screen where he can stand: his window ends at x, y, and he faces `left` or right.
  *mount(x, y, left) {
    const way = left ? -1 : 1
    const [low, high] = this.range()
    const [aside, below] = [(P.WALL - LEDGE) * this.dot, 32 * this.dot]
    const fit = v => Math.max(low, Math.min(high, v))
    if (this.floor() - y < 48 * this.dot) {
      yield* this.go(fit(x - way * 34 * this.dot), this.run * 0.6, 'lariKecil')
      yield* this.jump(x, y, 12 * this.dot)
      yield* this.cushion(60)
    } else {
      const foot = fit(x - way * aside)
      yield* this.go(foot, this.run * 0.6, 'lariKecil')
      this.left = left
      yield* this.latch(left ? 'left' : 'right', y + below)
      yield* this.scale(y + below, this.y - y > 90 * this.dot)
      // Both paws over the edge, a kick with the hind legs, chest up, knees up, standing.
      const { hang, haul, crouch, stand } = P.POSES
      yield* this.into(hang, 6)
      yield* this.keep(14, i => ({ ...hang, hn: [P.WALL - (i % 8 < 4 ? 3 : 0), 33], hf: [P.WALL - (i % 8 < 4 ? 0 : 3), 37], hip: [38, 32 + (i % 8 < 4 ? 0 : 1)] }))
      const move = (a, b) => p => { this.x = foot + way * aside * (a + (b - a) * p); this.y = y + below * (1 - a - (b - a) * p) }
      yield* this.into(haul, 11, soft, move(0, 0.5))
      yield* this.keep(3)
      this.on = 'floor'
      yield* this.into(crouch, 9, soft, move(0.5, 1))
      yield* this.into(stand, 7)
    }
    if (Math.abs(x - this.x) > 1) yield* this.stride(x)
    this.left = left
  }
  // Walks at the height he is at.
  *stride(x) {
    while (Math.abs(x - this.x) > this.walk) {
      this.left = x < this.x
      this.x += this.left ? -this.walk : this.walk
      this.pace1('ngendap', this.walk)
      yield
    }
    this.x = x
  }
  *climb() {
    const a = this.here()
    const [low, high] = this.range(a)
    const side = this.nearest(this.outerSides(a))
    const height = this.between(180, 480)
    // Sometimes up the wallpaper instead: over an edge nobody else sees, a look around, and down.
    if ((!side || this.random() < 0.35) && high - low > 60 * this.dot) {
      const left = this.x < (low + high) / 2
      const x = left ? this.between(low, (low + high) / 2 - 15 * this.dot) : this.between((low + high) / 2 + 15 * this.dot, high)
      yield* this.mount(x, Math.max(a.y - 20 * this.dot, this.floor(a) - Math.max(height, 60 * this.dot)), left)
      yield* this.face('celingukan', 2.5)
      yield* this.hopDown()
      return
    }
    if (!side) return yield* this.hops()
    yield* this.go(side === 'left' ? low : high, this.run / 2, 'lariKecil')
    this.left = side === 'left'
    const top = Math.max(a.y, this.floor(a) - height)
    yield* this.latch(side, top)
    yield* this.scale(top)
    yield* this.cling(this.between(2, 5))
    if (this.random() < 0.4) return yield* this.slide(a)
    // Curls up, turns round against the wall and kicks off.
    const { curl, launch, tuck, reach, touch } = P.POSES
    const [from, way] = [this.y, this.left ? 1 : -1]
    const wall = this.x
    yield* this.into(curl, 7, soft, p => { this.x = wall - way * 9 * this.dot * p })
    this.left = !this.left
    this.on = 'floor'
    yield* this.into(launch, 7)
    yield* this.fly(Math.max(low, Math.min(high, wall + way * this.between(160, 320) * this.pace)), this.floor(a), 24 * this.pace, [[0, launch], [0.4, tuck], [0.8, reach], [1, touch]])
    yield* this.land(this.floor(a) - from)
  }
  // From wherever he stands down to the floor, towards the middle of the screen or away from `not`.
  *hopDown(way) {
    const [low, high] = this.range()
    const from = this.y
    way ??= this.x > (low + high) / 2 ? -1 : 1
    if (way > 0 ? this.x > high - 40 * this.dot : this.x < low + 40 * this.dot) way = -way
    yield* this.jump(Math.max(low, Math.min(high, this.x + way * this.between(110, 200) * this.pace)), this.floor(), 14 * this.pace)
    yield* this.land(this.floor() - from)
  }
  // Out of sight, then only his head from the side.
  *peek() {
    const side = this.nearest(this.outerSides())
    if (!side) return yield* this.stroll()
    const [low, high] = this.range()
    const away = side === 'left' ? low - this.W : high + this.W
    const inside = side === 'left' ? low - 14 * this.dot : high + 14 * this.dot
    yield* this.go(away, this.run / 2, 'lariKecil')
    yield 900
    const look = t => (side === 'left' ? P.mirror(P.act('celingukan', t)) : P.act('celingukan', t))
    const from = this.x
    for (let i = 1; i <= 34; i++) { // slowly, slowly
      this.x = from + (inside - from) * soft(i / 34)
      this.show(look(0))
      yield
    }
    for (let t = 0; t < 45; t++) {
      this.show(look(t))
      yield 100
    }
    yield* this.go(side === 'left' ? low + this.between(80, 300) * this.pace : high - this.between(80, 300) * this.pace, this.walk, 'jalan')
  }
  *roll(pace = 9 * this.pace) {
    const a = this.here()
    const [low, high] = this.range(a)
    this.y = this.floor(a)
    this.left = this.x > (low + high) / 2
    const end = this.left ? low : high
    while (Math.abs(end - this.x) > pace) {
      this.x += this.left ? -pace : pace
      this.show(P.rolling(this.x / (7.5 * this.dot)))
      yield
    }
    this.x = end
    for (let n = 18; n > 0; n--) {
      this.show(P.crash(this.left, n))
      yield 100
    }
  }
  *butterfly() {
    const [low, high] = this.range()
    const fly = () => {
      const t = this.steps / 9
      return [[(this.left ? 6 : 46) + 4 * Math.sin(t), 13 + 5 * Math.sin(t * 1.7), P.butterfly(this.tick)]]
    }
    for (let i = 0; i < 2; i++) {
      yield* this.go(this.between(low, high), this.run * 0.6, 'lariKecil', fly)
      for (let t = 0; t < 10; t++) {
        this.show(P.act('ngincer', t), fly())
        yield 100
      }
      yield* this.jump(Math.max(low, Math.min(high, this.x + (this.left ? -110 : 110) * this.pace)), this.floor(), 110)
      yield* this.land(0)
    }
    // It comes and sits on his head. He lets it. For a moment.
    const flap = (x, y) => [[x + 1.5 * Math.sin(this.steps / 6), y, P.butterfly(this.tick)]]
    const bored = { lidL: 0.4, lidR: 0.4, mouth: 'flat' }
    yield* this.turn({ gy: -1, pupil: 1 }, 24, soft, p => [flap(36 - 24 * p, -8 + 4 * Math.sin(p * 3) + 5 * p)])
    yield* this.turn({ ...bored, gy: -1 }, 10, soft, () => [flap(12, -3)])
    yield* this.stay(60, () => ({}), () => [flap(12, -3)])
    yield* this.turn({ hy: 1.5, eyes: 'squeeze', earL: 1, earR: 1, mouth: 'flat' }, 4, out, () => [flap(12, -3)])
    yield* this.turn({ gx: -1, gy: -1, mouth: 'smirk' }, 26, soft, p => [flap(12 - 30 * p, -3 - 26 * p * p)])
    yield* this.turn(bored, 8)
  }
  *chaseBall() {
    const [low, high] = this.range()
    const bounce = () => [[this.left ? 1 : 54, 39 - Math.abs(Math.sin(this.steps / 6)) * 9, P.ball(this.tick)]]
    for (let i = 0; i < 2; i++) yield* this.go(i ? this.between(low, high) : this.x > (low + high) / 2 ? low + 60 : high - 60, this.run * 0.7, 'lari', bounce)
    yield* this.play('tendangBola')
  }
  // After the mouse pointer. He stops next to it, never on top of it, so it stays free to click.
  *hunt() {
    const beside = c => {
      const [low, high] = this.range()
      const x = c.x - this.W / 2
      return Math.max(low, Math.min(high, x + (this.x < x ? -1 : 1) * 130 * this.pace))
    }
    yield* this.play('ngincer', 1.6)
    for (let i = 0; i < 180 && Math.abs(beside(this.cursor()) - this.x) > this.run; i++) {
      const goal = beside(this.cursor())
      this.left = goal < this.x
      this.x += this.left ? -this.run : this.run
      this.pace1('lari', this.run)
      yield
    }
    const c = this.cursor()
    const high = this.floor() + this.H - c.y
    if (high < 380) {
      yield* this.jump(beside(c), this.floor(), Math.max(50, Math.min(260, high - 60)))
      yield* this.land(80)
      yield* this.play('siul', 3)
    } else yield* this.play('liatLangit', 5)
  }
  // ---------- games (toys.js has the things; main.js the rules and the score) ----------
  // tell(what) = something happened that is worth a line.
  // On the floor in front of him, still on the screen.
  front() { return { x: Math.max(this.here().x, Math.min(this.here().x + this.here().width - 5 * this.dot, this.x + (this.left ? 3 : 52) * this.dot)), y: this.y + (P.HEIGHT - 5) * this.dot } }
  toward(px) { // x of his window so that his front paws are at px
    const [low, high] = this.range()
    return Math.max(low, Math.min(high, px - (px < this.x + this.W / 2 ? 16 : 44) * this.dot))
  }
  // Runs after the ball, catches it in the air when he can, and brings it back to the pointer.
  *playBall(ball, tell) {
    for (;;) {
      if (ball.held || ball.resting) {
        this.left = ball.x < this.x + this.W / 2
        this.show(P.act(ball.held ? 'ngincer' : 'dudukManis', this.tick))
        yield 100
        continue
      }
      let caught = false
      for (let i = 0; !ball.held && !caught; i++) {
        const goal = this.toward(ball.x)
        const off = goal - this.x
        const height = this.floor() + this.H - ball.y
        if (Math.abs(off) > this.run) {
          this.left = off < 0
          this.x += this.left ? -this.run : this.run
        } else if (height > 24 * this.dot && height < 60 * this.dot && ball.vy > 0) {
          yield* this.jump(this.toward(ball.x + ball.vx * 6), this.floor(), Math.max(30, height - 20 * this.dot))
          caught = !ball.held
          ball.hidden = caught
          yield* this.land(0)
          if (caught) {
            yield* this.play('menang', 1.2)
            tell('midair')
          }
          break
        } else if (height < 14 * this.dot) {
          caught = true
          break
        }
        if (Math.abs(off) > this.run) this.pace1('lari', this.run)
        else this.show(P.act('ngincer', this.tick))
        yield
      }
      if (!caught) continue
      const midair = ball.hidden
      ball.hidden = true
      const c = this.cursor()
      const home = this.toward(Math.abs(c.x - this.x - this.W / 2) > 150 * this.pace ? c.x : this.x + this.W / 2 + (this.left ? 260 : -260) * this.pace)
      yield* this.go(home, this.run * 0.6, 'bawaBola')
      ball.put(this.front())
      if (!midair) tell('caught')
    }
  }
  // Hides behind an edge of the screen and shows a bit of himself now and then. Clicking him then ends it (main.js).
  *hide(tell) {
    const sides = this.outerSides()
    yield* this.play('nyengir', 1)
    const a = this.here()
    const [low, high] = this.range(a)
    const away = side => (side === 'left' ? low - this.W : high + this.W)
    let side = this.nearest(sides)
    yield* this.go(away(side), this.run * 0.8, 'lariKecil')
    tell('ready')
    for (let i = 0; i < 9; i++) {
      yield this.between(1500, 3500)
      side = sides[Math.floor(this.random() * sides.length)]
      this.x = away(side)
      this.y = Math.max(a.y, this.floor(a) - (this.random() < 0.4 ? 0 : this.between(40, Math.min(500, a.height - this.H))))
      // First an ear, later his whole face.
      const inside = side === 'left' ? low - (22 - Math.min(9, i * 1.5)) * this.dot : high + (22 - Math.min(9, i * 1.5)) * this.dot
      const look = t => (side === 'left' ? P.mirror(P.act('ngintip', 12 + (t % 20))) : P.act('ngintip', 12 + (t % 20)))
      const face = t => (i < 3 ? look(t) : side === 'left' ? P.mirror(P.act('celingukan', t)) : P.act('celingukan', t))
      for (; Math.abs(this.x - inside) > this.run; this.x += Math.sign(inside - this.x) * this.run) { this.show(face(0)); yield }
      for (let t = 0; t < 13 + i; t++) { this.show(face(t)); yield 100 }
      for (; Math.abs(this.x - away(side)) > this.run; this.x += Math.sign(away(side) - this.x) * this.run) { this.show(face(0)); yield }
    }
    this.y = this.floor(a)
    yield* this.go(side === 'left' ? low + 120 * this.pace : high - 120 * this.pace, this.run / 2, 'lariKecil')
    tell('won')
    yield* this.play('menang', 4)
  }
  *found(tell) {
    const [low, high] = this.range()
    tell('found')
    yield* this.slip(Math.max(low, Math.min(high, this.x)))
    if (this.y < this.floor() - 1) yield* this.drop()
    yield* this.play('kalah', 4)
  }
  // The red dot is where the pointer is. He stays beside it, so it can still click.
  *chaseLaser(dot) {
    let still = 0
    let last = dot()
    for (;;) {
      const d = dot()
      still = Math.hypot(d.x - last.x, d.y - last.y) < 6 ? still + 1 : 0
      last = d
      const [low, high] = this.range()
      const side = this.x + this.W / 2 < d.x ? -1 : 1
      const goal = Math.max(low, Math.min(high, d.x - this.W / 2 + side * 34 * this.dot))
      const off = goal - this.x
      this.left = Math.abs(off) > this.run ? off < 0 : side > 0
      if (Math.abs(off) > this.run) {
        this.x += this.left ? -this.run : this.run
        this.pace1('lari', this.run)
        yield
        continue
      }
      const height = this.floor() + this.H - d.y
      if (still > 6 && still < 14 && height < 330 * this.pace) {
        if (height > 24 * this.dot) {
          yield* this.jump(this.x, this.floor(), height - 18 * this.dot)
          yield* this.land(0)
        } else yield* this.play('hap', 1.2)
        still = 14
        continue
      }
      this.show(P.act(still > 120 ? 'garuk' : 'ngincer', this.tick))
      yield 100
    }
  }
  // Something to eat comes down: he is under it in time.
  *catchTreat(fish, tell) {
    while (!fish.hidden) {
      const goal = fish.x - this.W / 2 + 14 * this.dot - 8 * this.dot
      const [low, high] = this.range()
      const x = Math.max(low, Math.min(high, goal))
      if (Math.abs(x - this.x) > this.run) {
        this.left = x < this.x
        this.x += this.left ? -this.run : this.run
        this.pace1('lari', this.run)
      } else this.show(P.act('ngincer', this.tick))
      if (fish.y > this.y + 22 * this.dot) fish.hidden = true
      yield
    }
    for (let t = 7; t < 22; t++) { this.show(P.act('tangkepCamilan', t)); yield 100 }
    yield* this.play('kunyah', 3.2)
    tell('eaten')
    yield* this.play('jilatBibir', 2)
  }
  // Stroked with the pointer; petUntil is pushed forward as long as it goes on.
  // He leans into the hand, wherever it is.
  *petted() {
    const bliss = { eyes: 'happy', mouth: 'smile', blush: true, earL: 1, earR: 1 }
    const side = () => Math.max(-1, Math.min(1, ((this.cursor().x - this.x) / this.dot - 24.5) / 14))
    const heart = i => [0, 30].map(n => (i + n) % 60).map((t, n) => [n ? 34 + Math.sin(t / 5) : 30 - Math.sin(t / 5), 5 - t / 5, ['m.m', 'mmm', '.m.']])
    yield* this.turn({ ...bliss, hy: -0.5 }, 6)
    let lean = 0
    for (let i = 0; Date.now() < this.petUntil; i++) {
      lean += (side() - lean) * 0.15
      this.puppet({ ...this.fp, hx: 2 * lean, tilt: -1.3 * lean, lean: 1.5 * lean, hy: 0.7 + 0.8 * Math.sin(i / 7), swish: 1.5 }, heart(i))
      yield
    }
    yield* this.turn({ ...bliss, blush: false, eyes: 'open', lidL: 1, lidR: 1 }, 8)
    yield* this.stay(24)
    yield* this.turn({ lidL: 0.25, lidR: 0.25, mouth: 'smile' }, 8)
  }
  // The icon prank. Goes to the icon, takes hold of it and moves it bit by bit, by its teeth (backwards) or with his paws.
  // icon = what mischief.js holds for him: { from, to, size, take(), state, done, move(part), letGo() }. Parts go from 0 to 1.
  // He moves by icon.done, what the system has really done, so he and the icon stay together however slow it is.
  *pushIcon(icon) {
    try {
      const { from, to, size } = icon
      const way = to.x > from.x ? 1 : -1
      const [low, high] = this.range()
      // Where his window has to be to have the near side of the icon in his mouth, or against his paws.
      const place = teeth => {
        const left = teeth ? way > 0 : way < 0
        const [column, row] = teeth ? [46, 37] : [49, 35]
        const edge = from.x + (left ? size / 2 : -size / 2)
        return { teeth, left, x: edge - (left ? P.WIDTH - column : column) * this.dot, y: Math.min(this.floor(), from.y - row * this.dot) }
      }
      // Teeth or paws decides which side he stands on: there has to be room for him, and for getting up there.
      const room = p => (p.left ? high - p.x : p.x - low) - (P.WALL - LEDGE) * this.dot
      const [a, b] = [place(true), place(false)]
      const { teeth, left, x, y } = room(a) >= 0 && room(b) >= 0 ? (this.random() < 0.5 ? a : b) : room(a) > room(b) ? a : b
      const { stand, bite, tug, paws, shove } = P.POSES
      const [loose, strain] = teeth ? [bite, tug] : [paws, shove]

      yield* this.mount(x, y, left)
      yield* this.face('celingukan', 1.4) // is anyone looking
      icon.take()
      yield* this.into(loose, 8)
      for (let i = 0; icon.state === 'waiting' && i < 240; i++) yield* this.keep(1, () => ({ ...loose, tip: [loose.tip[0] + 2 * Math.sin(i / 5), loose.tip[1]] }))
      const base = { x: this.x, y: this.y }
      const follow = () => {
        this.x = base.x + (to.x - from.x) * icon.done
        this.y = Math.min(this.floor(), base.y + (to.y - from.y) * icon.done)
      }
      const heaves = Math.max(3, Math.round(Math.hypot(to.x - from.x, to.y - from.y) / 11))
      for (let n = 1; n <= heaves && icon.state === 'held'; n++) {
        // Weight into it: trembling, and nothing moves yet.
        yield* this.into(strain, 7)
        yield* this.keep(5, i => ({ ...strain, hip: [strain.hip[0] + (i % 2 ? 0.6 : 0), strain.hip[1]] }))
        // It gives. His feet stay where they are while the rest of him goes along.
        const start = this.x
        const planted = more => {
          const d = Math.max(-7, Math.min(7, ((this.x - start) / this.dot) * (this.left ? 1 : -1)))
          const feet = Object.fromEntries((teeth ? ['fn', 'ff', 'hn', 'hf'] : ['hn', 'hf']).map(k => [k, [strain[k][0] + d, strain[k][1]]]))
          return { ...strain, ...feet, ...more }
        }
        for (let i = 1, still = 0; icon.state === 'held' && still < 90; i++) {
          const goal = (n - 1 + out(Math.min(1, i / 7))) / heaves
          const had = icon.done
          icon.move(goal)
          follow()
          this.pose(planted())
          yield
          if (i >= 7 && icon.done >= n / heaves - 0.001) break
          still = icon.done > had ? 0 : still + 1
          if (still === 90) icon.letGo()
        }
        follow()
        // Steps after it, one pair of feet and then the other.
        const after = planted({ eyes: 'half', mouth: loose.mouth })
        const step = k => ({ ...after, ...Object.fromEntries(k.map(f => [f, loose[f]])) })
        yield* this.into(step(['fn', 'hf']), 3)
        yield* this.into(loose, 4)
      }
      const moved = icon.done > 0
      icon.letGo()
      yield* this.into(stand, 7)
      yield* this.face(moved ? 'nyengir' : 'angkatPaw', 1.4)
      if (this.y < this.floor() - this.dot) yield* this.hopDown(left ? 1 : -1)
      else this.y = this.floor()
      yield* this.face('siul', 3) // was not him
    } finally {
      icon.letGo()
    }
  }
  // "sini" / "sono"
  *near() {
    const [low, high] = this.range()
    const c = this.cursor()
    const x = c.x - this.W / 2
    yield* this.go(Math.max(low, Math.min(high, x + (this.x < x ? -1 : 1) * 130 * this.pace)), this.run * 0.7, 'lariKecil')
  }
  *away() {
    const [low, high] = this.range()
    yield* this.go(this.x > (low + high) / 2 ? low : high, this.walk * 1.4, 'jalanDumel')
  }
  *nap() {
    yield* this.stroll()
    const way = this.random()
    if (way < 0.35) return yield* this.doze()
    if (way < 0.6) return yield* this.dream()
    yield* this.play('nguap')
    yield* this.play(this.random() < 0.5 ? 'meringkuk' : 'selonjor', this.between(25, 50))
  }
}

Object.assign(Body.prototype, antics, naps)

module.exports = { Body, DOT }
