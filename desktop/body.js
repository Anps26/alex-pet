// His body on the screen: where the pet window is, which frame it shows, and the antics he gets up to.
// Every antic is a generator; one `yield` = one step (30 a second, or `yield ms` to wait longer).
// While no antic runs there is no timer at all and he just shows what the engine draws.
const P = require('./poses')

const DOT = { min: 2, normal: 4, max: 8 } // screen pixels per dot
const STEP = 33
const GRAVITY = 1.15 // pixels per step per step, at normal size
const LEDGE = 20 // column under his hind paws where the edge he climbed over is
const soft = p => p * p * (3 - 2 * p)
const out = p => 1 - (1 - p) ** 2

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
  show(art, props) {
    this.at = null
    if (art === this.art && !props && !this.props) return
    this.art = art
    this.props = props
    this.picture = P.compose(art, props)
  }
  // A frame of the skeleton in rig.js. The next blend starts from it.
  pose(p) {
    this.show(P.rig(p, this.left))
    this.at = p
  }
  // What the engine draws while he is not up to something.
  rest(art) {
    this.resting = art
    if (this.antic) return
    this.show(art)
    this.onChange()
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
    this.antic = this[name](...args)
    this.name = name
    this.asked = asked
    this.step()
  }
  step() {
    const { value, done } = this.antic.next()
    this.steps++
    const sealed = this.sealed
    if (done) {
      this.antic = this.name = null
      this.sealed = false
      this.show(this.resting)
    } else this.timer = setTimeout(() => this.step(), value ?? STEP)
    this.onChange()
    if (!done) return
    if (sealed) this.onEnd?.()
    this.onIdle?.()
  }
  // The only way to break off the icon prank: serious talk, screen lock, quitting, or being picked up ('held').
  abort(next) {
    if (!this.sealed) return
    clearTimeout(this.timer)
    this.antic.return() // lets go of the icon
    this.sealed = false
    if (next) this.start(next, true)
    else this.calmDown()
    this.onEnd?.()
  }
  // Stop fooling around: come down if he is up somewhere.
  calmDown() {
    if (!this.antic || this.sealed || ['drop', 'held', 'enter', 'leave', 'playBall', 'hide', 'found', 'chaseLaser', 'catchTreat'].includes(this.name)) return
    if (this.on !== 'floor' || this.y < this.floor() - 1) return this.start('drop')
    clearTimeout(this.timer)
    this.antic = this.name = null
    this.show(this.resting)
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
  nearest(sides) {
    const [low, high] = this.range()
    return sides.length < 2 ? sides[0] : this.x - low < high - this.x ? 'left' : 'right'
  }

  // ---------- moves ----------
  *play(name, seconds = P.lasts(name)) {
    for (let t = 0; t < seconds * 10; t++) {
      this.show(P.act(name, t, this.left))
      yield 100
    }
  }
  *go(x, speed, gait, props) {
    const a = this.here()
    this.on = 'floor'
    this.y = this.floor(a)
    while (Math.abs(x - this.x) > speed) {
      this.left = x < this.x
      this.x += this.left ? -speed : speed
      this.show(P.act(gait, this.tick, this.left), props?.())
      yield
    }
    this.x = x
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
    yield* this.into(launch, 3, p => p)
  }
  // One throw under gravity: `height` above the higher end of the jump.
  *fly(x, y, height, keys) {
    const from = { x: this.x, y: this.y }
    const g = GRAVITY * this.pace
    const peak = Math.min(from.y, y) - Math.max(8, height)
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
    const hard = Math.max(0.4, Math.min(1, drop / 260))
    yield* this.into(P.mix(stand, squash, hard), 3, out)
    yield* this.keep(Math.round(hard * 4))
    yield* this.into({ ...stand, hip: [23, 33], chest: [36, 32.6], head: [33, 24.4] }, 5)
    yield* this.into(stand, 4)
    if (drop > 420) yield* this.play('puyeng', 1.8)
  }
  // From the side view to one of the engine's front views and back, down low where the two look alike.
  *face(name, seconds) {
    const low = P.mix(P.POSES.stand, P.POSES.crouch, 0.8)
    yield* this.into(low, 4)
    for (const f of [0.7, 0.85]) { this.show(P.landing(f)); yield 45 }
    yield* this.play(name, seconds)
    for (const f of [0.85, 0.7]) { this.show(P.landing(f)); yield 45 }
    this.pose(low)
    yield* this.into(P.POSES.stand, 5)
  }
  // Lands on his behind, seen from the front.
  *land(drop) {
    this.on = 'floor'
    this.y = this.floor()
    if (this.at) return yield* this.cushion(drop)
    for (const f of drop > 60 ? [0.75, 0.5, 0.42, 0.42, 0.5, 0.64, 0.8, 0.92, 1] : [0.85, 0.75, 0.85, 1]) {
      this.show(P.landing(f))
      yield 45
    }
    if (drop > 420) yield* this.play('puyeng', 1.8)
  }
  *drop() {
    const a = this.here()
    const [low, high] = this.range(a)
    this.on = 'floor'
    this.x = Math.max(low, Math.min(high, this.x))
    const top = this.y
    for (let v = 1; this.y < this.floor(a); v = Math.min(24, v + 1.1)) {
      this.y = Math.min(this.floor(a), this.y + v)
      this.show(P.falling(this.tick))
      yield
    }
    yield* this.land(this.y - top)
  }

  // ---------- coming, going, being carried ----------
  *enter() {
    const side = this.nearest(this.outerSides())
    const a = this.here()
    if (side) {
      const [low, high] = this.range(a)
      this.x = side === 'left' ? low - this.W : high + this.W
      yield* this.go(side === 'left' ? low + this.between(200, 420) * this.pace : high - this.between(200, 420) * this.pace, this.run, 'lari')
    } else {
      this.y = a.y
      yield* this.drop()
    }
  }
  *leave() {
    if (this.on !== 'floor' || this.y < this.floor() - 1) yield* this.drop()
    const side = this.nearest(this.outerSides())
    const [low, high] = this.range()
    if (side) yield* this.go(side === 'left' ? low - this.W : high + this.W, this.run * 1.4, 'lari')
  }
  *held() {
    let sway = 0
    this.on = 'floor'
    for (;;) {
      const c = this.cursor()
      const [x, y] = [c.x - 25 * this.dot, c.y - 12 * this.dot] // by the scruff
      sway += (Math.max(-8, Math.min(8, (this.x - x) / 3)) - sway) * 0.25
      this.x = x
      this.y = y
      this.show(P.held(Math.round(sway), this.tick % 40 < 30 ? 'bulat' : 'sipit'))
      yield
    }
  }
  // Let go: grabs the wall when it is close, otherwise down he goes.
  *letGo() {
    const a = this.here()
    const [low, high] = this.range(a)
    const side = this.x - low < 50 ? 'left' : high - this.x < 50 ? 'right' : null
    if (!side || !this.outer(a, side) || this.y > this.floor(a) - 120) return yield* this.drop()
    this.grab(side, a)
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
      this.show(P.act('ngendap', this.tick, this.left))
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
    yield* this.into(launch, 3, p => p)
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
    while (Math.abs(this.x - inside) > 3) {
      this.x += Math.sign(inside - this.x) * 3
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
    yield* this.play('buangMuka', 4) // did not want it anyway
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
      this.show(P.act('lari', this.tick, this.left))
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
        this.show(P.act(Math.abs(off) > this.run ? 'lari' : 'ngincer', this.tick, this.left))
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
    this.x = Math.max(low, Math.min(high, this.x))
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
        this.show(P.act(Math.abs(off) < 60 * this.dot ? 'intaiLaser' : 'lari', this.tick, this.left))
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
        this.show(P.act('lari', this.tick, this.left))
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
  *petted() {
    while (Date.now() < this.petUntil) {
      this.show(P.act('purrKeras', this.tick))
      yield 100
    }
    yield* this.play('merem', 1.5)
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
    yield* this.play('nguap')
    yield* this.play(this.random() < 0.5 ? 'meringkuk' : 'selonjor', this.between(25, 50))
  }
}

// What he picks by himself, with weights. The energetic ones need energy.
const ANTICS = [['stroll', 5], ['nap', 2], ['peek', 2], ['climb', 3, 45], ['hops', 2, 45], ['butterfly', 3, 40], ['chaseBall', 2, 50], ['hunt', 1.5, 45], ['roll', 1, 50], ['zoomies', 1, 60]]
function pickAntic(energy, last, random = Math.random) {
  const list = ANTICS.filter(([name, , need = 0]) => name !== last && energy >= need)
  let r = random() * list.reduce((n, [, weight]) => n + weight, 0)
  return (list.find(([, weight]) => (r -= weight) < 0) ?? list.at(-1))[0]
}

module.exports = { Body, pickAntic, DOT }
