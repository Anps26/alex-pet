// Mischief: now and then he pushes ONE desktop icon a little. This file has the rules and remembers where the icon was.
// Only positions exist here. There are no file commands in it, and the callers (icons-mac.js, icons-windows.js) only know how to
// read positions and to set one.
const MINUTE = 60_000
const WAIT = 10 * MINUTE // between the warning and the first push
const EVERY = 30 * MINUTE
const PER_DAY = 5
const ROOM = 70 // no other icon this close to the new spot
const NEAR = 3 // the system may round a position

const SIZE = 64 // of an icon, when the system does not tell

const close = (a, b) => Math.abs(a.x - b.x) <= NEAR && Math.abs(a.y - b.y) <= NEAR

// Somewhere on the way from m.from to m.to.
function onTheWay(p, { from, to }) {
  const [dx, dy] = [to.x - from.x, to.y - from.y]
  const part = Math.max(0, Math.min(1, ((p.x - from.x) * dx + (p.y - from.y) * dy) / (dx * dx + dy * dy || 1)))
  return close(p, { x: from.x + dx * part, y: from.y + dy * part })
}

// icons = { list(): Promise<[{ name, x, y }] | { blocked }>, move(name, x, y): Promise<boolean>,
//   hold(name): Promise<{ at, to(x, y): Promise, letGo(): Promise<{ x, y }> }>, size }, or null when this system has none.
// notes = what is kept in his data file: { on, warned, times, moved: [{ name, from, to, going }] }; keep(notes) saves it.
// going = he is (or was, before a crash) busy with it: the icon is somewhere between from and to.
class Mischief {
  constructor({ icons, notes = {}, keep, now = Date.now, random = Math.random }) {
    Object.assign(this, { icons, keep, now, random })
    this.notes = { on: true, warned: 0, times: [], moved: [], ...notes }
    this.blocked = null // 'denied' or 'arranged': found out by asking
    this.queue = Promise.resolve()
  }
  get possible() { return !!this.icons }
  get on() { return this.possible && this.notes.on }
  get moved() { return this.notes.moved.length > 0 }
  save(change) {
    this.notes = { ...this.notes, ...change }
    this.keep(this.notes)
  }
  // He has to say so first, and that sentence has to have been on the screen.
  needsWarning() { return this.on && !this.notes.warned && !this.blocked }
  warned() { this.save({ warned: this.now() }) }
  setOn(on) {
    this.save({ on, warned: on ? this.now() : 0 }) // being told "boleh usil" is an answer to the warning, but the 10 minutes still count
    if (!on) return this.putBack()
    this.blocked = null
    return Promise.resolve(0)
  }
  ready() {
    const { warned, times } = this.notes
    const now = this.now()
    if (!this.on || this.blocked || !warned || now - warned < WAIT) return false
    const today = times.filter(t => new Date(t).toDateString() === new Date(now).toDateString())
    return today.length < PER_DAY && !times.some(t => Math.abs(now - t) < EVERY)
  }
  // Which icon, and to where. null = nothing suitable. area = the usable part of the screen he is on; only = this icon (for testing).
  async plan(area, only) {
    const list = await this.look()
    if (!list) return null
    const cell = this.icons.cell?.() // only where icons sit on a grid (Windows)
    const inside = cell
      // Positions are a cell's top left corner, and the first column and row are ordinary places there.
      ? p => p.x >= 0 && p.x <= area.width - cell.x && p.y >= 0 && p.y <= area.height - cell.y
      : p => p.x > area.x + 50 && p.x < area.x + area.width - 50 && p.y > area.y + 50 && p.y < area.y + area.height - 60
    const known = new Set(this.notes.moved.map(m => m.name))
    const twice = name => list.filter(i => i.name === name).length > 1
    const free = list.filter(i => inside(i) && !known.has(i.name) && !twice(i.name) && (!only || i.name === only))
    for (let i = 0; i < 12 && free.length; i++) {
      const icon = free[Math.floor(this.random() * free.length)]
      const way = this.random() < 0.5 ? -1 : 1
      // On a grid: the next cell, sideways or up and down.
      const to = !cell
        ? { x: Math.round(icon.x + way * (50 + this.random() * 20)), y: Math.round(icon.y + (this.random() - 0.5) * 16) }
        : this.random() < 0.5 ? { x: icon.x + way * cell.x, y: icon.y } : { x: icon.x, y: icon.y + way * cell.y }
      if (inside(to) && list.every(o => o === icon || Math.hypot(o.x - to.x, o.y - to.y) >= ROOM)) return { name: icon.name, from: { x: icon.x, y: icon.y }, to }
    }
    this.why = `no free icon among ${list.length}, screen ${area.width}x${area.height}`
    return null
  }
  // The icon in his mouth or against his paws, for body.pushIcon(). Nothing happens before take(); after letGo() it is over.
  // `done` = how far the system has really brought it (0 to 1). result: did it move?
  carry({ name, from, to }) {
    let finish
    let hand = null
    let wanted = 0
    let busy = Promise.resolve()
    const over = new Promise(ok => { finish = ok })
    const icon = { from, to, size: this.icons.size?.() ?? SIZE, state: 'idle', done: 0, steps: 0, time: 0, result: Promise.resolve(false) }
    // One step at a time; when he asks faster than the system can follow, only the newest place counts.
    const step = async () => {
      while (hand && icon.state === 'held' && wanted > icon.done) {
        const part = wanted
        const asked = this.now()
        await hand.to(Math.round(from.x + (to.x - from.x) * part), Math.round(from.y + (to.y - from.y) * part))
        icon.done = part
        icon.steps++
        icon.time += this.now() - asked
      }
    }
    let stepping = false
    icon.move = part => {
      wanted = Math.max(wanted, Math.min(1, part))
      if (stepping || icon.state !== 'held') return
      stepping = true
      busy = step().catch(() => { icon.state = 'lost' }).finally(() => { stepping = false })
    }
    icon.letGo = () => {
      if (icon.state !== 'lost') icon.state = 'over'
      finish()
    }
    icon.take = () => {
      if (icon.state !== 'idle') return
      icon.state = 'waiting'
      icon.result = this.after(async () => {
        if (!this.on || icon.state !== 'waiting') return false
        hand = await this.icons.hold(name).catch(() => null)
        // Gone, or moved by its owner in the meantime.
        if (!hand || !close(hand.at, from) || icon.state !== 'waiting') {
          if (icon.state === 'waiting') icon.state = 'lost'
          await hand?.letGo().catch(() => {})
          return false
        }
        // The old place is written down before anything moves.
        const note = { name, from, to, going: true }
        const now = this.now()
        this.save({ moved: [...this.notes.moved, note], times: [...this.notes.times.filter(t => now - t < 86_400_000), now] })
        icon.state = 'held'
        await over
        await busy
        const at = await hand.letGo().catch(() => null)
        if (!at) return icon.done > 0 // unknown: stays written down as being on its way
        const moved = !close(at, from)
        this.save({ moved: this.notes.moved.flatMap(m => (m !== note ? [m] : moved ? [{ name, from, to: at }] : [])) })
        return moved
      })
    }
    return icon
  }
  // Everything back. An icon that is no longer where he left it was moved by its owner: that one stays.
  // Resolves to how many went back; a failed one stays written down for the next time.
  putBack() {
    return this.after(async () => {
      if (!this.icons || !this.notes.moved.length) return 0
      const list = await this.look()
      if (!list) return 0
      let back = 0
      const left = []
      for (const m of this.notes.moved) {
        const is = list.filter(i => i.name === m.name)
        if (is.length !== 1 || !(m.going ? onTheWay(is[0], m) : close(is[0], m.to))) continue
        if (await this.icons.move(m.name, m.from.x, m.from.y).catch(() => false)) back++
        else left.push(m)
      }
      this.save({ moved: left })
      return back
    })
  }
  async look() {
    const list = await this.icons.list().catch(() => null)
    if (Array.isArray(list)) return list
    if (list?.blocked) this.blocked = list.blocked
    this.why = list?.blocked || list?.error || 'no answer'
    return null
  }
  // One at a time: a push and a "put back" never overlap.
  after(job) {
    const done = this.queue.then(job)
    this.queue = done.catch(() => {})
    return done
  }
}

module.exports = { Mischief, WAIT, EVERY, PER_DAY }
