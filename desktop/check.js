// node check.js: the merging of the shared file, who has Alex, what people can say, and the engine without a window.
const assert = require('assert')
const fs = require('fs')
const os = require('os')
const path = require('path')

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'alex-check-'))
process.env.HOME = process.env.USERPROFILE = home // never touches the real data
const { SharedStore } = require('./shared-store')
const { LINES } = require('./outing')
const { LIB } = require('./lib-path')
const { createPresence, desktopCommand, launchDesktop } = require(path.join(LIB, 'presence'))
const { readIntent, saysYes } = require(path.join(LIB, 'maksud'))
const { Body } = require('./body')
const { change } = require('./blend')
const { NEW } = require('./antics')
const { NAPS, SCENES } = require('./naps')
const schedule = require('./schedule')
const { TRICKS, readRoom, readTrick } = require('./wishes')
const P = require('./poses')
const { Mischief } = require('./mischief')
const { macIcons } = require('./icons-mac')
const { Toy } = require('./toys')
const wait = ms => new Promise(r => setTimeout(r, ms))

// ---------- shared file ----------
{
  const file = path.join(home, 'store.json')
  const disk = () => JSON.parse(fs.readFileSync(file, 'utf8'))
  const terminal = data => fs.writeFileSync(file, JSON.stringify(data)) // rewrites everything from its own memory
  const later = Date.now() + 1e7
  const [a, b, c] = ['a', 'b', 'c'].map((isi, i) => ({ t: later + i, isi }))
  const start = { bahasa: 'id', pengingat: [a], dekat: { poin: 5 }, ingatan: { isi: [{ t: 1, kata: 'x' }] }, other: 1 }
  terminal(start)
  const store = new SharedStore(file)
  let mine = store.load()
  assert.deepStrictEqual(mine, start)

  mine = { ...mine, bahasa: 'en', pengingat: [a, b], ingatan: { isi: [], mati: true } }
  store.save(mine)
  assert.deepStrictEqual(disk(), mine)

  // The terminal does not know any of that and writes its old state plus a reminder of its own.
  terminal({ ...start, pengingat: [a, c], dekat: { poin: 7 } })
  mine = store.poll()
  assert.strictEqual(mine.bahasa, 'en')
  assert.deepStrictEqual(mine.pengingat.map(r => r.isi).sort(), ['a', 'b', 'c'])
  assert.strictEqual(mine.dekat.poin, 7)
  assert.deepStrictEqual(mine.ingatan, { isi: [], mati: true }, 'forgotten stories stay forgotten')
  assert.deepStrictEqual(disk(), mine)
  assert.strictEqual(store.poll(), null)

  // A terminal that has read our state knows better: its changes win.
  terminal(mine)
  store.poll()
  terminal({ ...mine, bahasa: 'id', pengingat: [a] })
  mine = store.poll()
  assert.strictEqual(mine.bahasa, 'id')
  assert.deepStrictEqual(mine.pengingat, [a])

  // After he went home the terminal has read the file: removing what we added is final.
  mine = { ...mine, pengingat: [a, b] }
  store.save(mine)
  store.handOver()
  terminal({ ...mine, pengingat: [] })
  mine = store.poll()
  assert.deepStrictEqual(mine.pengingat, [])

  fs.writeFileSync(file, '{"bahasa":"i') // caught halfway through a write
  assert.strictEqual(store.poll(), null)
  store.save({ ...mine, other: 2 })
  assert.strictEqual(disk().other, 2)
}

// ---------- one place at a time ----------
{
  let clock = 1e12
  const dead = new Set()
  const make = place => createPresence(place, { dir: path.join(home, 'presence'), now: () => clock, alive: () => !dead.has(place === 'home' ? 'out' : 'home'), launch: { command: process.execPath, args: ['x'] } })
  const out = make('out')
  out.claim('out')
  assert(out.mayShow(), 'works alone')
  out.setShowing(true)

  const term = make('home')
  term.tick()
  assert(!term.mayShow() && out.mayShow(), 'he stays where he is')
  term.claim('home')
  assert(!out.mayShow() && !term.mayShow(), 'nobody shows him while he is leaving')
  out.setShowing(false)
  assert(term.mayShow())
  term.setShowing(true)

  for (let i = 0; i < 20; i++) { clock += 1000; out.tick() } // the terminal hangs or crashed
  assert(out.mayShow(), 'a dead app does not keep him')
  term.tick()
  assert(!out.mayShow(), 'and it gets him back when it was only asleep')
  dead.add('home')
  assert(out.mayShow(), 'process gone = gone at once')

  clock += 1000
  out.claim('home')
  assert.strictEqual(out.where(), 'home', 'home also works with the terminal closed')
  clock += 1e9
  assert(!out.mayShow())
  out.claim('out')
  assert(out.mayShow())
  out.close()
  dead.clear()
  term.tick()
  assert(term.mayShow(), 'desktop closed: he is at home')

  term.claim('out')
  assert(!term.mayShow(), 'on his way out')
  clock += 26_000
  term.tick()
  assert(term.mayShow(), 'the desktop app never opened')
  // Claude Code (the mod writes claude.json) is the third place.
  const note = more => fs.writeFileSync(path.join(home, 'presence', 'claude.json'), JSON.stringify({ v: 1, beat: clock, showing: false, ...more }))
  term.setShowing(true)
  assert(!term.otherAlive('claude'), 'closed')
  note()
  assert(term.otherAlive('claude'))
  term.claim('claude')
  assert(!term.mayShow(), 'on his way to Claude Code')
  term.setShowing(false)
  note({ showing: true })
  assert(!term.mayShow())
  term.claim('home')
  assert(!term.mayShow(), 'he walks out there first')
  note()
  assert(term.mayShow())
  let ran
  assert.strictEqual(desktopCommand(path.join(home, 'nowhere')), null)
  assert(launchDesktop({ dir: path.join(home, 'presence'), run: (...a) => { ran = a; return { on() {}, unref() {} } } }))
  assert.deepStrictEqual(ran.slice(0, 2), [process.execPath, ['x']])
}

// ---------- what people say (the long lists are in the engine's own tests) ----------
const means = (text, at = { at: 'out' }) => { const w = readIntent(text, at); return w && (w.unsure ? `${w.intent}?` : w.intent) }
for (const t of ['pulang lex', '/pulang', 'udah malem pulang gih', 'balik ke terminal', 'go home alex']) assert.strictEqual(means(t), 'home', t)
for (const t of ['sini lex main ke desktop', 'desktop yuk lex', 'main ke dekstop', 'go play outside', 'come out and play']) assert.strictEqual(means(t, { at: 'home' }), 'out', t)
for (const t of ['ke claude', 'lex ke claude dong', 'go to claude']) for (const at of ['home', 'out']) assert.strictEqual(means(t, { at }), 'claude', t)
assert.strictEqual(means('gua pake claude'), null)
for (const [t, want] of Object.entries({
  'diem dulu': 'still', 'main lagi': 'play', manjat: 'climb', 'kejar kursor lex': 'hunt', lari: 'zoomies', 'main bola yuk': 'ball', 'petak umpet': 'hide', 'main laser': 'laser', 'nih ikan buat lu': 'treat',
  gedein: 'bigger', 'kecilin dikit': 'smaller', 'ukuran normal': 'normal', 'jangan usil': 'mischief off', 'no mischief': 'mischief off', 'boleh usil': 'mischief on', 'you can be naughty': 'mischief on', 'balikin ikon gua': 'putback', 'here is a treat': 'treat', 'play laser': 'laser', 'put it back': 'putback',
  'nyala otomatis': 'login on', 'jangan nyala otomatis': 'login off', "don't start at login": 'login off', 'lu mau pulang ga': 'home?',
  'gua mau pulang': null, 'gua pulang dulu ya': null, 'gua lari dari masalah': null, 'gua diem aja': null, 'lu gede banget': null, 'kemarin gua main bola': null, 'jangan main bola': null, joget: null,
})) assert.strictEqual(means(t, { at: 'out', moved: true }), want, t)
assert(saysYes('iya lex') && !saysYes('iya kemarin gua ke sana'))
const { lakonUntuk } = require(path.join(LIB, 'aksi'))
for (const lines of Object.values(LINES)) for (const l of Object.values(lines).flat()) if (l.startsWith('*')) assert(lakonUntuk(l), `no gesture for ${l}`)

// What mischief.carry() gives him, with a system that needs a few steps for everything.
function fakeIcon(from, to, trouble) {
  let clock = 0
  let wanted = 0
  const icon = {
    from, to, size: 64, state: 'idle', done: 0, places: [],
    take() { icon.state = 'waiting'; clock = 0 },
    move(part) { wanted = part },
    letGo() { if (icon.state !== 'lost') icon.state = 'over' },
    tick() {
      clock++
      if (icon.state === 'waiting' && clock > 9 && trouble !== 'waiting') icon.state = trouble === 'lost' ? 'lost' : 'held'
      if (icon.state !== 'held' || trouble || clock % 3 || wanted <= icon.done) return
      icon.done = wanted
      icon.places.push(wanted)
    },
  }
  return icon
}

async function main() {
  // ---------- body: every antic ends on the floor, inside the screen ----------
  const a = { x: -500, y: 25, width: 1400, height: 800 }
  const realTimeout = setTimeout
  let queue
  global.setTimeout = f => { queue = f }
  for (const dot of [2, 4, 8]) for (const sides of [['left', 'right'], ['left'], []]) {
    const body = new Body({ area: () => a, outer: (_, s) => sides.includes(s), cursor: () => ({ x: 100, y: 600 }), onChange() {} })
    body.resize(dot)
    const { W, H } = body
    body.x = 0
    body.y = body.floor()
    for (const name of ['enter', 'stroll', 'nap', 'peek', 'climb', 'climb', 'climb', 'hops', 'butterfly', 'chaseBall', 'hunt', 'roll', 'zoomies', 'near', 'away', ...(dot === 4 || sides.length > 1 ? NEW : []), 'drop', 'letGo']) {
      if (name === 'letGo' || name === 'drop') body.y = a.y + 50
      body.start(name)
      for (let i = 0; body.antic; i++) {
        assert(i < 5000, `${name} never ends`)
        assert(body.picture.length === 44 && body.picture.every(r => r.length === 60), name)
        queue()
      }
      assert.strictEqual(body.y, a.y + a.height - H, name)
      assert(body.x >= a.x - body.pad && body.x <= a.x + a.width - W + body.pad, name)
      assert.strictEqual(body.on, 'floor')
    }
    body.start('climb')
    for (let i = 0; i < 260 && body.antic; i++) queue()
    body.calmDown()
    while (body.antic) queue()
    assert.strictEqual(body.y, body.floor())

    // ---------- games ----------
    const told = []
    const run = (n, each) => { for (let i = 0; i < n && body.antic; i++) { each?.(); queue() } }
    const ball = new Toy('ball', 100, a.y, dot)
    ball.toss(12, -10)
    body.start('playBall', true, ball, w => told.push(w))
    run(3000, () => { ball.step(a); assert(ball.x >= a.x && ball.x <= a.x + a.width && ball.y >= a.y && ball.y <= a.y + a.height, 'ball stays on the screen') })
    assert(told.length === 1 && ball.resting, `brings the ball back once (${told}) at size ${dot}`)
    ball.grab()
    for (let t = 0; t < 5; t++) ball.drag({ x: 100 + t * 40, y: 300 - t * 20 }, 1000 + t * 16)
    ball.release()
    assert(ball.vx > 20 && ball.vy < 0, 'thrown with the speed of the hand')
    body.freeze()
    if (sides.length) {
      told.length = 0
      body.start('hide', true, w => told.push(w))
      run(5000)
      assert.deepStrictEqual(told, ['ready', 'won'])
      assert.strictEqual(body.y, body.floor())
    }
    const fish = new Toy('treat', 300, a.y, dot)
    body.start('catchTreat', true, fish, w => told.push(w))
    run(3000, () => fish.step(a))
    assert(told.at(-1) === 'eaten' && !body.antic)
    // ---------- the icon prank: the icon goes with him, and nothing else gets through ----------
    const spots = [[-420, a.y + 100, 60], [-420, a.y + a.height - 70, -60], [200, a.y + 300, 60], [840, a.y + 60, -60], [840, a.y + 500, 60]]
    for (const [x, y, by] of sides.length === 2 ? spots : []) {
      const prank = disturb => {
        let seed = 5
        body.freeze()
        Object.assign(body, { x: 0, y: body.floor(), on: 'floor', at: null, left: false, steps: 0, picture: null, blend: null, puffs: [], round: 0, random: () => (seed = (seed * 16807) % 2147483647) / 2147483647 })
        const icon = fakeIcon({ x, y }, { x: x + by, y: y + 5 })
        const shown = []
        let ended = 0
        body.onChange = () => shown.push([body.x, body.y, body.picture.join('')].join())
        body.onEnd = () => ended++
        body.start('pushIcon', true, icon)
        let hold = null
        for (let i = 0; body.antic; i++) {
          assert(i < 5000, 'the prank never ends')
          if (icon.state === 'held') {
            const now = body.x - (x + by * icon.done)
            hold ??= now
            assert(Math.abs(now - hold) < 0.01, 'he and the icon move together')
          }
          disturb?.(i)
          icon.tick()
          queue()
        }
        assert.strictEqual(icon.done, 1)
        assert(icon.places.length >= 6, 'in many small steps')
        assert.strictEqual(icon.state, 'over')
        assert.strictEqual(ended, 1)
        assert.strictEqual(body.y, body.floor())
        assert(!body.sealed)
        return shown
      }
      const alone = prank()
      if (dot !== 4) continue
      const names = Object.getOwnPropertyNames(Body.prototype).filter(n => !['constructor', 'step', 'pushIcon'].includes(n))
      const other = Array(20).fill('w'.repeat(40))
      const disturbed = prank(i => {
        body.rest(other)
        body.calmDown()
        body.resize(dot === 4 ? 5 : 4)
        body.settle()
        body.freeze()
        body.start(['held', 'leave', 'drop', 'petted', 'near', ...names][i % (names.length + 5)], i % 2 === 0)
      }).filter((s, i, all) => s !== all[i - 1])
      assert.deepStrictEqual(disturbed.map(s => s.slice(0, 60)), alone.filter((s, i, all) => s !== all[i - 1]).map(s => s.slice(0, 60)))
      assert(disturbed.every((s, i) => i === disturbed.length - 1 || !s.includes('w'.repeat(40))), 'not one frame of the engine')
      body.resting = P.act('diam', 10)
      // Broken off half way: lets go at once and comes down; or into the hand that grabs him.
      for (const next of [undefined, 'held']) {
        const icon = fakeIcon({ x, y }, { x: x + by, y })
        body.start('pushIcon', true, icon)
        while (icon.done < 0.4) { icon.tick(); queue() }
        body.abort(next)
        assert(icon.state === 'over' && !body.sealed)
        assert.strictEqual(body.name, next ?? (body.antic ? 'drop' : null))
        body.freeze()
      }
      // Finder does not answer, or the icon is gone: he gives up by himself.
      for (const state of ['waiting', 'lost', 'stuck']) {
        const icon = fakeIcon({ x, y }, { x: x + by, y }, state)
        body.start('pushIcon', true, icon)
        for (let i = 0; body.antic; i++) { assert(i < 5000, state); icon.tick(); queue() }
        assert.strictEqual(icon.done, 0)
      }
      body.onChange = () => {}
      body.onEnd = null
      body.random = Math.random
    }
    let where = { x: 0, y: a.y + a.height - 50 }
    body.start('chaseLaser', true, () => where)
    run(300, () => { where = { x: where.x + 1, y: where.y } })
    assert(body.antic, 'until told to stop')
    body.freeze()
    body.petUntil = 0
    body.start('petted', true)
    run(100)
    assert(!body.antic)
  }
  global.setTimeout = realTimeout

  // ---------- mischief ----------
  {
    let clock = new Date(2026, 5, 1, 9).getTime()
    const MIN = 60_000
    const desk = [['a', 200, 200], ['b', 200, 320], ['c', 700, 500]].map(([name, x, y]) => ({ name, x, y }))
    const start = JSON.stringify(desk)
    let state = 'ok'
    const icons = { list: async () => (state === 'ok' ? desk.map(i => ({ ...i })) : { blocked: state }), move: async (name, x, y) => { Object.assign(desk.find(i => i.name === name), { x, y }); return true } }
    let kept
    const at = name => desk.find(i => i.name === name)
    icons.hold = async name => (at(name) ? { at: { ...at(name) }, to: async (x, y) => { assert(kept.moved.some(m => m.name === name), 'written down first'); Object.assign(at(name), { x, y }) }, letGo: async () => { return { x: at(name).x, y: at(name).y } } } : null)
    const make = notes => new Mischief({ icons, notes, keep: n => { kept = JSON.parse(JSON.stringify(n)) }, now: () => clock })
    const screen = { x: 0, y: 0, width: 1400, height: 900 }
    let m = make()
    assert(m.needsWarning() && !m.ready(), 'says so first')
    m.warned()
    clock += 9 * MIN
    assert(!m.ready())
    clock += 2 * MIN
    const nudge = async () => { const p = await m.plan(screen); assert(p); assert(Math.hypot(p.to.x - p.from.x, p.to.y - p.from.y) < 80); const icon = m.carry(p); await bring(icon, 1); icon.letGo(); assert(await icon.result); assert.deepStrictEqual([at(p.name).x, at(p.name).y], [p.to.x, p.to.y]) }
    const bring = async (icon, part) => { icon.take(); while (icon.state === 'waiting') await wait(0); while (icon.state === 'held' && icon.done < part) { icon.move(Math.min(part, icon.done + 0.2)); await wait(0) } }
    assert(m.ready())
    await nudge()
    assert(JSON.stringify(desk) !== start && kept.moved.length === 1 && !m.ready(), 'one per 30 minutes')
    clock += 31 * MIN
    await nudge()
    m = make(kept) // the app was closed hard; the notes are still there
    assert.strictEqual(await m.putBack(), 2)
    assert.strictEqual(JSON.stringify(desk), start, 'everything back')
    assert(!kept.moved.length)
    const before = m.notes.times
    // Broken off half way: the place where it is now is what gets remembered. A crash half way: found on the way, and put back.
    clock += 31 * MIN
    for (const crash of [false, true]) {
      const p = await m.plan(screen)
      const icon = m.carry(p)
      await bring(icon, 0.4)
      assert(kept.moved[0].going && JSON.stringify(desk) !== start)
      if (crash) m = make(kept)
      else { icon.letGo(); assert(await icon.result); assert(!kept.moved[0].going && kept.moved[0].to.x === at(p.name).x) }
      assert.strictEqual(await m.putBack(), 1)
      assert.strictEqual(JSON.stringify(desk), start, 'back from half way')
    }
    // Its owner moved it while he was on his way there.
    {
      const p = await m.plan(screen)
      const icon = m.carry(p)
      at(p.name).x += 30
      await bring(icon, 1)
      icon.letGo()
      assert(!(await icon.result) && icon.state === 'lost' && !kept.moved.length)
      at(p.name).x -= 30
      const never = m.carry(p) // called off before he got there
      never.letGo()
      assert(!(await never.result) && !kept.moved.length && JSON.stringify(desk) === start)
    }
    m.save({ times: before })
    for (let i = 0; i < 3; i++) { clock += 31 * MIN; await nudge() }
    clock += 31 * MIN
    assert(!m.ready(), '5 a day')
    const own = desk.find(i => i.name === 'c')
    Object.assign(own, { x: 900, y: 100 }) // its owner moved it
    await m.setOn(false)
    assert.deepStrictEqual([own.x, own.y], [900, 100], 'what the owner moved stays')
    assert.strictEqual(JSON.stringify(desk.slice(0, 2)), JSON.stringify(JSON.parse(start).slice(0, 2)))
    clock += 24 * 60 * MIN
    assert(!m.ready() && !m.needsWarning(), 'off is off')
    await m.setOn(true)
    assert(!m.ready())
    clock += 11 * MIN
    assert(m.ready())
    state = 'denied'
    assert.strictEqual(await m.plan(screen), null)
    assert(!m.ready() && !m.needsWarning(), 'permission denied: silent')
    assert(!new Mischief({ icons: null, keep() {} }).on, 'no icons on this system')
    // What the Mac caller really runs: only reading and setting a position, and the name never becomes part of the script.
    const ran = []
    const mac = macIcons((file, args, _, done) => { ran.push(args); done(null, args[0] === 'read' ? 'GroupBy = None;' : '10\t20\ta b.txt\n') })
    assert.deepStrictEqual(await mac.list(), [{ name: 'a b.txt', x: 10, y: 20 }])
    await mac.move('x" & (do shell script "id")', 1, 2)
    assert(!ran.at(-1)[1].includes('id') && ran.at(-1)[2].startsWith('x"'))
    const denied = macIcons((file, args, _, done) => (args[0] === 'read' ? done(null, '') : done(new Error('x'), '', 'Not authorized to send Apple events to Finder. (-1743)')))
    assert.deepStrictEqual(await denied.list(), { blocked: 'denied' })
    assert.deepStrictEqual(await macIcons((f, args, _, done) => done(null, 'GroupBy = Kind;')).list(), { blocked: 'arranged' })
    // Holding on to an icon: one script that stays, told where to go on its input.
    if (process.platform === 'darwin') {
      const calls = []
      const echo = (file, args, options) => { calls.push(args); return require('child_process').spawn(process.execPath, ['-e', "let p='5\\t6\\n';process.stdout.write(p);process.stdin.on('data',d=>process.stdout.write(p=String(d))).on('end',()=>process.stdout.write(p))"], options) }
      const hand = await macIcons(undefined, echo).hold('x" & (do shell script "id")')
      assert.deepStrictEqual(hand.at, { x: 5, y: 6 })
      assert.deepStrictEqual(await hand.to(10.4, 20), { x: 10, y: 20 })
      assert.deepStrictEqual(await hand.letGo(), { x: 10, y: 20 })
      assert(!calls[0][1].includes('id")') && calls[0][2].startsWith('x"'))
      await assert.rejects(macIcons(undefined, () => require('child_process').spawn('/usr/bin/false')).hold('x'))
    }
    for (const f of ['mischief.js', 'icons-mac.js', 'icons-windows.js']) assert(!/require\('fs|unlink|rename|\brm\b|\bdelete\b|\btrash|Remove-Item|Move-Item|duplicate|\bopen\b/i.test(fs.readFileSync(path.join(__dirname, f), 'utf8')), `${f}: no file commands`)
  }

  // ---------- from any antic to any other: no picture and no place he snaps to ----------
  {
    const all = ['stroll', 'nap', 'peek', 'climb', 'hops', 'butterfly', 'chaseBall', 'hunt', 'roll', 'zoomies', 'near', 'away', 'petted', 'held', 'letGo', 'leave', 'enter', 'farRun', 'drop', 'hide', 'playBall', 'chaseLaser', 'catchTreat', ...NEW, ...NAPS]
    const b = { x: 0, y: 25, width: 1440, height: 800 }
    global.setTimeout = f => { queue = f }
    let seed = 7
    const body = new Body({ area: () => b, outer: () => true, cursor: () => ({ x: 700, y: 500 }), random: () => (seed = (seed * 16807) % 2147483647) / 2147483647, onChange() {} })
    let last
    const look = what => {
      const seen = body.x + body.W > b.x && body.x < b.x + b.width
      if (last && seen) {
        const jump = change(last.picture, body.picture)
        const dots = last.picture.reduce((n, r, y) => n + [...r].filter((c, x) => (c === '.') !== (body.picture[y][x] === '.')).length, 0)
        assert(jump < 0.62 || dots < 110, // small in the distance, a few dots are a lot of him
           `${what}: his outline snaps (${jump.toFixed(2)})`)
        const far = Math.hypot(body.x - last.x, body.y - last.y) / body.dot
        assert(far < (body.name === 'held' ? 50 : Math.max(6, last.far + 2.5)), `${what}: jumps ${far.toFixed(1)} dots`) // falling he gets faster bit by bit
        last.far = far
      }
      last = { picture: body.picture, x: body.x, y: body.y, far: last?.far ?? 0 }
    }
    let toy = null
    const begin = name => {
      const kind = { playBall: 'ball', catchTreat: 'treat' }[name]
      toy = kind ? new Toy(kind, 300, 100, body.dot) : null
      body.start(name, false, ...(toy ? [toy, () => {}] : name === 'chaseLaser' ? [() => ({ x: 1000, y: 700 })] : name === 'hide' ? [() => {}] : name === 'drape' ? [() => 430] : []))
    }
    const go = (what, n) => { for (let i = 0; i < n && (body.antic || body.blend); i++) { toy?.step(b); queue(); look(what) } }
    for (const from of all) for (const to of [...all, 'calmDown']) {
      if (to === 'enter') continue // he is not on the screen before that
      if (from === 'leave' && to === 'held') continue // main.js does not let anyone pick him up on his way out
      body.freeze()
      Object.assign(body, { x: 600, y: body.floor(), on: 'floor', at: null, fp: null, blend: null, puffs: [], petUntil: 0 })
      body.picture = null
      body.show(body.resting)
      last = null
      const what = `${from} -> ${to}`
      begin(from)
      go(what, 12 + Math.floor(body.random() * 170))
      if (to === 'calmDown') body.calmDown()
      else begin(to)
      look(what)
      go(what, 14)
      if (from === to) go(what, 3000) // and to its end, back to sitting
    }
    body.freeze()
    global.setTimeout = realTimeout
  }

  // ---------- a blend always ends, whatever he turns into meanwhile ----------
  {
    const body = new Body({ area: () => ({ x: 0, y: 0, width: 1440, height: 800 }), outer: () => true, cursor: () => ({ x: 0, y: 0 }), onChange() {} })
    const [a, b] = [body.picture, body.picture.map((_, i, all) => all[all.length - 1 - i])]
    for (const jumps of [1, 2, 3, 5]) {
      Object.assign(body, { picture: a, blend: null, cut: true })
      for (let i = 0; i < 100; i++) { body.steps++; body.picture = body.smooth(i < 40 && Math.floor(i / jumps) % 2 ? a : b, true) }
      assert(!body.blend && body.picture === b, `never gets there (${jumps})`)
    }
  }

  // ---------- lifted, shaken, spun, thrown, poked ----------
  {
    const { COOLS, Tease } = require('./tease')
    // way(ms) = where the pointer is, in dots.
    const handle = (way, dot = 4, ms = 2500, every = 33) => {
      const t = new Tease()
      t.lift(0, dot)
      const news = []
      for (let now = 0; now <= ms; now += every) {
        const how = t.wave({ x: way(now)[0] * dot, y: way(now)[1] * dot }, now)
        assert(how.puff >= 0 && how.puff <= 1 && how.dizzy >= 0 && how.dizzy <= 1)
        if (how.news) news.push(how.news)
      }
      return { news: news.join(), ...t.release(ms) }
    }
    const circle = (r, round, squash = 1) => ms => [200 + r * Math.cos((ms / round) * 2 * Math.PI), 100 + r * squash * Math.sin((ms / round) * 2 * Math.PI)]
    for (const dot of [2, 4, 8]) for (const every of [33, 50]) {
      const see = way => handle(way, dot, 2500, every)
      for (const r of [15, 40]) for (const round of [500, 900]) for (const way of [1, -1]) assert.strictEqual(see(circle(r, way * round, 0.7)).news, 'spun', `circles of ${r} dots`)
      for (const [x, y] of [[1, 0], [0, 1], [0.7, 0.7], [0.7, -0.7]]) assert.strictEqual(see(ms => { const s = 25 * Math.sin(ms / 60); return [200 + x * s, 100 + y * s] }).news, 'shaken', `to and fro ${x} ${y}`)
      // Held still, a trembling hand, carried across the screen and set down, moved to and fro slowly, one single circle.
      for (const way of [() => [100, 100], ms => [100 + 3 * Math.sin(ms / 40), 100 + 3 * Math.cos(ms / 47)], ms => [Math.min(250, ms / 7), 100], ms => [200 + 40 * Math.sin(ms / 400), 100], ms => circle(30, 1000)(Math.min(ms, 1000))]) {
        const how = see(way)
        assert(!how.news && !how.dizzy && !how.shaken && !how.thrown, `nothing to complain about: ${JSON.stringify(how)}`)
      }
      const flung = see(ms => [100 + Math.max(0, ms - 2200) * 0.35, 100 - Math.max(0, ms - 2200) * 0.2])
      assert(flung.thrown && flung.vx > 0 && flung.vy < 0, 'thrown, that way')
    }
    // Temper: rises with every time, cools down by itself, gone at once when you make up.
    const t = new Tease()
    assert.strictEqual(t.level(0), 0)
    assert.deepStrictEqual([t.annoy(0), t.annoy(1000), t.annoy(2000), t.annoy(3000)], [1, 2, 3, 3])
    assert(t.level(3000 + COOLS) === 2 && t.level(3000 + 3 * COOLS) === 0)
    assert(t.forgive(4000) && t.level(4000) === 0 && !t.forgive(4000))
    const clicks = (...at) => at.map(ms => t.poke(ms)).join()
    assert.strictEqual(clicks(0, 500, 1000, 1500), 'false,false,false,true')
    assert.strictEqual(clicks(10_000, 12_000, 14_000, 16_000, 18_000), 'false,false,false,false,false', 'opening and closing the panel is no poking')
    for (const language of ['id', 'en']) for (const name of ['lifted', 'shaken', 'spun', 'thrown', 'poked', 'enough', 'forgiven']) assert(LINES[language][name].length > 1, name)

    // What he does then: from any height, at every size, near every edge, thrown any way. Always back on the floor, on the screen, sitting.
    global.setTimeout = f => { queue = f }
    const a = { x: 0, y: 25, width: 1440, height: 800 }
    for (const dot of [2, 4, 8]) for (const at of [0, 0.5, 1]) for (const up of [0, 0.5, 1]) for (const after of [{}, { quiet: true }, { dizzy: true, cross: 3 }, { thrown: true, vx: 30, vy: -30, cross: 2 }, { thrown: true, vx: -9, vy: 9 }, { thrown: true, dizzy: true, vx: -30, vy: -5 }]) {
      const body = new Body({ area: () => a, outer: () => true, cursor: () => ({ x: 700, y: 400 }), onChange() {} })
      body.resize(dot)
      const [low, high] = body.range()
      Object.assign(body, { x: low + (high - low) * at, y: body.floor() - (body.floor() - a.y) * up })
      body.show(body.resting)
      body.start('letGo', true, after)
      for (let n = 0, last = body.y; body.antic; n++) {
        queue()
        assert(n < 1500 && Math.abs(body.y - last) <= Math.max(26, 8 * dot) && body.y >= a.y - 45 * dot, `${JSON.stringify(after)}: ${last} to ${body.y}`)
        last = body.y
      }
      assert(body.y === body.floor() && body.x >= low - 1 && body.x <= high + 1 && body.on === 'floor', `down again ${JSON.stringify(after)} ${dot} ${at} ${up}`)
      body.freeze()
    }
    // He turns round again as soon as you have made up.
    const length = over => {
      const body = new Body({ area: () => a, outer: () => true, cursor: () => ({ x: 700, y: 400 }), onChange() {} })
      body.y = body.floor()
      body.start('grudge', true, 3, over)
      let n = 0
      while (body.antic) { queue(); n++ }
      body.freeze()
      return n
    }
    assert(length(() => true) < length() / 2)
    global.setTimeout = realTimeout
  }

  // ---------- food and water ----------
  {
    const { AWAY, HOUR, LOWEST, QUIET, SELF, filled, levels, lowest, remark, sentHome } = require('./needs')
    const at = 1_800_000_000_000
    const full = { food: 100, water: 100, t: at, told: 0 }
    const later = h => levels(full, at + h * HOUR)
    assert(later(1).food === 95 && later(1).water === 93, 'drops with the clock')
    assert.deepStrictEqual([later(300).food, later(300).water], [later(AWAY / HOUR).food, later(AWAY / HOUR).water], 'a long absence counts as a short one')
    let n = full
    for (let h = 1; h < 200; h++) n = levels(n, at + h * HOUR)
    assert(n.food === LOWEST && n.water === LOWEST, 'never empty')
    assert.strictEqual(levels(full, at - 5 * HOUR).food, 100, 'a clock set back')
    assert(levels(full, at - 5 * HOUR).t > at, 'still the newest')
    for (const odd of [undefined, null, 'x', [], {}, { food: NaN, water: '5', t: 'x' }, { food: 1e9, water: -4, t: at }]) {
      const v = levels(odd, at)
      assert(v.food >= LOWEST && v.food <= 100 && v.water >= LOWEST && v.water <= 100 && v.t >= at, `odd data ${JSON.stringify(odd)}`)
    }
    assert(filled(n, 'food', false, n.t).food === 100 && filled(n, 'food', false, n.t).water === LOWEST, 'from you: full')
    assert.strictEqual(filled(n, 'water', true, n.t).water, LOWEST + SELF.by, 'by himself: a part')
    assert.strictEqual(filled({ ...full, water: 50 }, 'water', true, at).water, SELF.upTo)
    assert.strictEqual(filled(full, 'water', true, at).water, 100, 'never less than before')
    assert(remark(full, at) === null && remark({ ...full, water: 20 }, at) === 'water' && remark({ food: 10, water: 20, t: at }, at) === 'food')
    assert(remark({ ...full, water: 20, told: at }, at + QUIET - HOUR) === null && remark({ ...full, water: 20, told: at }, at + QUIET + 1) === 'water', 'hardly ever says so')
    assert.strictEqual(lowest({ food: 30, water: 24 }, 25), 'water')
    // Home for it, or not.
    const { APART, NAPS: ODDLY, SLEEPY, TRIPS, dropsOff, mayGo, oneMore, reason } = require('./commute')
    const sent = sentHome(n, 'food', n.t + 5)
    assert(sent.trip.for === 'food' && sent.trip.t === sent.t && !levels(sent, sent.t + 9).trip, 'the errand is gone once someone has counted again')
    assert(reason({ ...full, water: 10 }, 5, at) === 'water' && reason(full, SLEEPY - 1, at) === 'nap' && reason(full, 90, at) === null)
    let kept = {}
    let gone = 0
    const noon = new Date(2027, 0, 15, 0, 30).getTime()
    for (let t = noon; t < noon + 23 * HOUR; t += HOUR / 12) if (mayGo(kept, true, t)) { gone++; kept = { trips: oneMore(kept.trips, t) } }
    assert.strictEqual(gone, TRIPS, 'a few a day')
    assert(mayGo(kept, true, noon + 30 * HOUR), 'the next day again')
    assert(!mayGo({}, false, noon) && !mayGo({ homebody: true }, true, noon) && !mayGo({ trips: oneMore(null, noon) }, true, noon + APART - 1))
    for (const odd of [null, 'x', 5, {}, { day: 4, n: 'x' }, { n: NaN }]) assert(mayGo({ trips: odd }, true, noon), 'odd data')
    const [night, day] = [{ rhythm: 'lelap', slot: 'tengahMalam' }, { rhythm: 'santai', slot: 'siang' }]
    assert(SCENES.every(s => [...Array(60)].some((_, i) => dropsOff({}, 60, noon, () => i / 60, night) === s)), 'every scene has its turn')
    assert(dropsOff({}, 90, noon, Math.random, day) === null && dropsOff({}, 30, noon, () => 0, day) !== 'keepCompany', 'by day only when tired')
    assert(dropsOff({ naps: { day: new Date(noon).toDateString(), n: ODDLY, t: 0 } }, 10, noon, Math.random, night) === null, 'rare')
    // The terminal writes back what it knew: the newest one stays.
    const f = path.join(home, 'needs.json')
    fs.writeFileSync(f, JSON.stringify({ bahasa: 'id', needs: { ...full, food: 50 } }))
    const s = new SharedStore(f)
    const mine = s.load()
    s.save({ ...mine, needs: { ...full, t: at + 10 } })
    fs.writeFileSync(f, JSON.stringify({ bahasa: 'en', needs: { ...full, food: 50 } }))
    s.poll()
    const both = JSON.parse(fs.readFileSync(f))
    assert(both.bahasa === 'en' && both.needs.food === 100)
  }

  // ---------- what he knows about you ----------
  {
    const { FIELDS, STEPS, WORDS, aboutFor, bondOf, forgetAll, forgetNote, keepFields, readDay, setField, valuesOf } = require('./about')
    const { bacaIngatan } = require(path.join(LIB, 'ingatan'))
    const { bacaPemilik } = require(path.join(LIB, 'kenal'))
    const { acaraHariIni, rapikanTanggal, soalUltah } = require(path.join(LIB, 'tanggal'))
    const { obrol } = require(path.join(LIB, 'jawaban'))
    const { tingkatDekat } = require(path.join(LIB, 'dekat'))
    for (const [text, language, day] of [['17 agustus', 'id', '08-17'], ['Aug 17', 'en', '08-17'], ['17-8', 'id', '08-17'], ['8/17', 'en', '08-17'], ['5/3', 'id', '03-05'], ['5/3', 'en', '05-03'], ['17 agustus 1999', 'id', '08-17'], ['17-08-1999', 'id', '08-17'], ['29 feb', 'id', '02-29'], ['31 feb', 'id', null], ['0-0', 'id', null], ['besok', 'id', null], ['', 'id', null]]) assert.strictEqual(readDay(text, language), day, text)
    // As the engine reads it back from the file, much later.
    const reread = (k, later = 0) => JSON.parse(JSON.stringify({ pemilik: bacaPemilik(k.pemilik), tanggal: rapikanTanggal(k.tanggal), ingatan: bacaIngatan(k.ingatan, Date.now() + later), dekat: k.dekat }))
    for (const language of ['id', 'en']) {
      let known = { pemilik: { nama: '', panggil: '' }, tanggal: [{ tgl: '01-02', label: 'ultah mama' }], ingatan: { isi: [{ t: Date.now() - 9e6, topik: 'hewan', kata: 'kucing gua sakit', nama: [], rasa: 'sedih' }], kabar: true }, dekat: { poin: 20, hari: 4 } }
      const set = (name, text) => { const { change, why } = setField(known, name, text, language); if (change) known = reread({ ...known, ...change }); return why }
      for (const [name, f] of Object.entries(FIELDS)) {
        assert(!set(name, { birthday: '17 aug', call: 'kapten' }[name] ?? f[2]), name)
        assert(valuesOf(known, language)[name], `${name} is kept`)
        assert(aboutFor(known, language).fields.find(x => x.name === name).value.length <= 40)
      }
      const other = language === 'en' ? 'id' : 'en'
      assert.strictEqual(valuesOf(known, other).food, FIELDS.food[2], 'found again in the other language')
      set('food', 'soto')
      assert(valuesOf(known, language).food === 'soto' && known.ingatan.isi.filter(c => /favorit/.test(c.kata)).length === 1, 'replaced, not added')
      known = reread(known, 300 * 86_400_000)
      assert.strictEqual(valuesOf(known, language).food, 'soto', 'does not fade')
      set('hobby', 'x'.repeat(500))
      assert(valuesOf(known, language).hobby.length <= FIELDS.hobby[4] + 2)
      set('name', '<b>"Sam"*\n{x}</b> yang panjang sekali namanya')
      assert(/^[\p{L}\p{N} .-]{1,24}$/u.test(known.pemilik.nama))
      assert.strictEqual(set('other', 'password gua kucing123'), 'secret')
      assert.strictEqual(set('birthday', '2 jan'), 'taken')
      assert.strictEqual(set('birthday', 'entah'), 'day')
      assert.strictEqual(set('food', '***'), 'empty')
      for (const bad of ['__proto__', 'constructor', 'dekat']) assert.strictEqual(set(bad, 'x'), 'empty')
      assert.strictEqual(setField(known, 'name', { a: 1 }, language).why, 'empty')
      // He uses it: in answers, and on the day.
      const said = obrol(language === 'en' ? 'do you remember my favorite food?' : 'lu inget makanan favorit gua?', { bahasa: language, acak: () => 0.3, kini: new Date(), ingatan: known.ingatan, nama: '' }).kata
      assert(/soto/.test(said), said)
      assert(soalUltah(acaraHariIni(known.tanggal, new Date(2027, 7, 17).getTime())), 'a birthday')
      // Many stories later the details are still there.
      for (let i = 0; i < 80; i++) {
        known.ingatan.isi = [...known.ingatan.isi, { t: 1e6 * i + Date.now(), topik: 'lain', kata: `cerita nomor ${i}`, nama: [], rasa: 'biasa' }].slice(-30)
        Object.assign(known, keepFields(known))
      }
      assert.strictEqual(valuesOf(known, language).food, 'soto', 'not pushed out')
      const a = aboutFor(known, language)
      assert(a.told.length === 2 && a.more > 0 && a.told.every(x => !/soto/.test(x.text)))
      assert(!forgetNote(known, a.told[0].t).ingatan.isi.some(c => c.t === a.told[0].t))
      for (const name of Object.keys(FIELDS)) { set(name, ''); assert.strictEqual(valuesOf(known, language)[name], '', `${name} cleared`) }
      set('name', 'Sam')
      set('birthday', '3 maret')
      const gone = { ...known, ...forgetAll(known) }
      assert(Object.values(valuesOf(gone, language)).every(v => v === '') && gone.ingatan.isi.length === 0)
      assert(gone.tanggal.length === 1 && gone.dekat.poin === 20, 'other dates and closeness stay')
      for (const poin of [0, 11, 12, 44, 45, 109, 110, 999]) {
        const b = bondOf({ poin, hari: 3 }, language)
        assert(b.level === tingkatDekat({ poin }) && b.percent >= 0 && b.percent <= 100 && b.title && b.next)
      }
      assert(Object.keys(WORDS[language].why).length === 5)
    }
    assert.deepStrictEqual(Object.keys(WORDS.id), Object.keys(WORDS.en))
    assert(STEPS.every((n, i) => n > (STEPS[i - 1] ?? 0)))
  }

  // ---------- the button panel ----------
  {
    const { BUTTONS, PANEL, boardFor, place } = require('./board')
    for (const a of [{ x: 0, y: 25, width: 1440, height: 800 }, { x: -1280, y: 0, width: 1280, height: 600 }, { x: 0, y: 0, width: 800, height: 440 }])
      for (let dot = 2; dot <= 8; dot++) for (const on of ['floor', 'left', 'right']) for (const open of ['play', 'about', false])
        for (const px of [0, 0.3, 0.5, 0.9, 1]) for (const py of on === 'floor' ? [1] : [0, 0.4, 1]) {
          const [W, H] = [60 * dot, 44 * dot]
          const him = { W, H, dot, on, x: a.x - 10 * dot + px * (a.width - W + 20 * dot), y: a.y + py * (a.height - H) }
          const { bounds: b, tail } = place(him, a, open)
          assert(b.x >= a.x && b.x + b.width <= a.x + a.width && b.y >= a.y && b.y + b.height <= a.y + a.height, `panel on screen ${JSON.stringify([a, him, b])}`)
          assert(tail >= -40 * dot && tail <= PANEL.width + 40 * dot)
          assert(Object.values(b).every(Number.isInteger), 'whole pixels')
        }
    const board = boardFor({ language: 'en', energy: 63.4, food: 40, water: -3, bond: 2, game: 'ball', busy: false, canGrow: true, canShrink: false })
    assert.deepStrictEqual(board.meters.map(m => m.level), [63, 40, 0])
    assert(board.buttons.find(b => b.name === 'ball').text === 'Stop' && board.buttons.find(b => b.name === 'smaller').off)
    assert(boardFor({ language: 'id', energy: 1, bond: 0, busy: true }).buttons.every(b => b.off))
    const drawn = fs.readFileSync(path.join(__dirname, 'panel.js'), 'utf8')
    const ICONS = eval(`(${drawn.match(/const ICONS = (\{[^}]*\})/)[1]})`)
    for (const name of Object.keys(BUTTONS)) assert(ICONS[name].length === 12 && ICONS[name].every(r => r.length === 12), `icon ${name}`)
  }

  // ---------- out of the distance, and into it ----------
  {
    const { STEPS, bound, farPicture, sizeAt } = require('./far')
    const wide = rows => { const x = rows.flatMap(r => [r.search(/[^.]/), r.search(/[^.]\.*$/)]).filter(n => n >= 0); return Math.max(...x) - Math.min(...x) + 1 }
    const still = { rows: bound(0, false).rows, air: [] }
    assert(sizeAt(0) === 1 && farPicture(still, 1).every((r, y) => r === still.rows[y]), 'close by he is his normal self')
    let before = wide(still.rows)
    for (let i = 1; i <= STEPS; i++) {
      const now = wide(farPicture(still, sizeAt(i / STEPS)))
      assert(now <= before + 1 && before - now <= 4, `shrinks bit by bit (${before} to ${now})`)
      before = now
    }
    assert(before <= 5, 'a speck in the end')
    global.setTimeout = f => { queue = f }
    for (const a of [{ x: 0, y: 25, width: 1440, height: 800 }, { x: -1280, y: 0, width: 1280, height: 600 }]) for (const dot of [2, 4, 8]) for (const at of [0, 0.5, 1]) for (const name of ['farRun', 'leave', 'enter']) {
      const body = new Body({ area: () => a, outer: () => true, cursor: () => ({ x: a.x + 5, y: a.y + 5 }), onChange() {} })
      body.resize(dot)
      const [low, high] = body.range()
      Object.assign(body, { x: low + (high - low) * at, y: body.floor() })
      body.start(name, true, name === 'farRun' ? undefined : 'far')
      let [smallest, n] = [99, 0]
      while (body.antic) {
        const [x, y] = [body.x, body.y]
        queue()
        smallest = Math.min(smallest, wide(body.picture))
        assert(body.y >= a.y - 24 * dot && body.y <= body.floor() && body.x >= low - 1 && body.x <= high + 1, `${name} stays on the screen`)
        if (n) assert(Math.hypot(body.x - x, body.y - y) < 9 * dot * Math.max(1, a.width / dot / 360), `${name}: no jump`)
        assert(n++ < 600)
      }
      assert(smallest <= 5, `${name} gets small`)
      if (name !== 'leave') assert(body.y === body.floor() && body.dot === dot, 'and is back on the floor at his own size')
      body.freeze()
    }
    global.setTimeout = realTimeout
  }

  // ---------- leaning: only against a real screen edge ----------
  {
    const body = new Body({ area: () => ({ x: 0, y: 0, width: 1440, height: 800 }), outer: (_, s) => s === 'left', cursor: () => ({ x: 0, y: 0 }), onChange() {} })
    const [low, high] = body.range()
    body.y = body.floor()
    for (const [x, side] of [[low, 'left'], [low + 40 * body.dot, null], [high, null]]) { // no wall on the right: another screen is there
      body.x = x
      assert.strictEqual(body.wall(), side)
    }
    body.x = low
    body.y -= 50
    assert.strictEqual(body.wall(), null, 'not in mid-air')
    assert.strictEqual(low + body.pad, 0, 'column 0 of the sprite, where the wall is drawn, is the edge')
    const { sesuaiTempat } = require(path.join(LIB, 'panggung'))
    assert.strictEqual(sesuaiTempat('nyender', 39, 39), 'nyenderKanan')
  }

  // ---------- every hour and every activity has a picture ----------
  {
    const engineNames = require(path.join(LIB, 'lakon')).LAKON
    const { CERITA, pilihMomen } = require(path.join(LIB, 'cerita'))
    for (const name of [...Object.values(CERITA).flatMap(c => c.babak.map(b => b.pose))]) if (!['duduk', 'tidur'].includes(name)) assert(engineNames[name], `no picture for ${name}`)
    for (let hour = 0; hour < 24; hour++) {
      const when = schedule.now(new Date(2026, 5, 3, hour).getTime())
      assert(schedule.RHYTHM[when.rhythm] && schedule.SLOTS[when.slot], `hour ${hour}`)
      for (const energy of [0, 30, 60, 100]) {
        const list = schedule.choices(energy, when)
        assert(list.length >= 4, `enough to do at ${hour}`)
        for (const [name] of list) assert(typeof Body.prototype[name] === 'function', `no antic ${name}`)
        if (energy === 0) assert(!list.some(([n]) => ['climb', 'zoomies', 'hunt'].includes(n)))
        if (when.rhythm === 'lelap') assert(!list.some(([n]) => ['zoomies', 'hops', 'butterfly', 'shades'].includes(n)), `quiet at ${hour}`)
      }
      for (let i = 0; i < 40; i++) {
        assert(schedule.pickAntic(50, 'stroll', Math.random, when) !== 'stroll')
        const pose = pilihMomen({ waktu: when.rhythm, ditemani: i % 2 > 0, bagian: when.slot, energi: 60, lapar: 20 }, [], Math.random)
        assert(engineNames[pose], pose)
        P.act(pose, i)
      }
    }
    const picked = new Set([...Object.values(schedule.RHYTHM), ...Object.values(schedule.SLOTS)].flat().map(([n]) => n))
    for (const name of NEW) {
      if (['snack', 'pour', 'emptyBowl', 'lunchbox', 'sprawl', 'stagger', 'grudge'].includes(name)) continue // when he is hungry, thirsty or teased, see needs.js and tease.js
      assert(picked.has(name) || ['startle', 'drink'].includes(name), `${name} is never picked`)
      assert(TRICKS[name], `${name} can not be asked for`)
    }
  }
  for (const [name, t] of Object.entries(TRICKS)) {
    assert(typeof Body.prototype[name] === 'function' || ['farHome', 'stayHere', 'mayGo'].includes(name), name)
    for (const ask of [t[0], t[1], `${t[0]} dong lex`, `please ${t[1]}`]) {
      assert.strictEqual(readTrick(ask), name, ask)
      assert(!readIntent(ask, { at: 'out', game: null, moved: false }), `${ask} already means something else`)
    }
  }
  for (const t of ['gua mimpi buruk semalem', 'jangan ngambek', 'gua lagi mikir', 'laptop gua kena drama', 'did you sneeze?', 'gua pingsan tadi', 'box', 'gua baca buku', 'kemarin gua push up', 'gua haus', 'minum', 'gua udah minum', 'gua minum dulu ya', 'water']) assert.strictEqual(readTrick(t), null, t)

  for (const [t, want] of Object.entries({ 'buka chat': 'open', 'Buka chat dong lex': 'open', 'open chat': 'open', 'open the chat room please': 'open', 'buka ruang ngobrol': 'open', 'tutup chat': 'close', 'close the chat': 'close', 'buka chat?': null, 'gua buka chat dia': null, 'chat': null, 'buka laptop': null, 'dia ga bales chat': null })) assert.strictEqual(readRoom(t), want, t)

  // ---------- does something fill the screen ----------
  {
    const { covering, readList, watchWindows } = require('./fullscreen')
    const [one, two] = [{ id: 1, bounds: { x: 0, y: 0, width: 1920, height: 1080 }, bar: true }, { id: 2, bounds: { x: 1920, y: -100, width: 1280, height: 800 }, bar: true }]
    const win = (more = {}) => ({ pid: 5, name: 'Film', layer: 0, ...one.bounds, solid: 1, framed: false, ...more })
    const bar = { pid: 1, name: 'Window Server', layer: 24, x: 0, y: 0, width: 1920, height: 24, solid: 1 }
    const mac = (windows, front = 5, displays = [one, two]) => covering({ front, windows }, displays, { mac: true, me: 9 })
    assert.deepStrictEqual(mac([win()]), [1])
    assert.deepStrictEqual(mac([win(two.bounds)]), [2], 'only that display')
    assert.deepStrictEqual(mac([win({ y: -100, width: 3200, height: 1180 }), bar]), [1, 2], 'one game over both')
    assert.deepStrictEqual(mac([win({ layer: 101 })]), [1], 'a game above everything')
    for (const [why, list, front] of [
      ['maximised', [bar, win({ y: 25, height: 1055 })]], ['nearly', [win({ width: 1900 })]], ['nothing', []],
      ['an overlay of an app in the background', [win({ layer: 101 })], 6], ['see-through', [win({ solid: 0 })]], ['himself', [win({ pid: 9 })]], ['the system', [win({ name: 'Dock' })]],
      ['someone works in front of it', [win({ pid: 6, x: 100, y: 100, width: 900, height: 700 }), win()]],
    ]) assert.deepStrictEqual(mac(list, front), [], why)
    assert.deepStrictEqual(mac([win({ pid: 6, x: 9, y: 9, width: 200, height: 90 }), win()]), [1], 'a small notice in front changes nothing')
    // A camera in the screen: it starts below that, and the menu bar is gone.
    const below = win({ y: 37, height: 1043 })
    assert.deepStrictEqual(mac([below]), [1])
    assert.deepStrictEqual(mac([bar, below]), [])
    // No menu bar there at all: maximised looks the same, so he stays.
    assert.deepStrictEqual(mac([win()], 5, [{ ...one, bar: false }]), [])
    const pc = (...windows) => covering({ front: 5, windows }, [{ ...one, bar: false }], { mac: false, me: 9 })
    assert.deepStrictEqual(pc(win()), [1])
    assert.deepStrictEqual(pc(win({ x: -8, y: -8, width: 1936, height: 1096, framed: true })), [], 'maximised, with a task bar that hides itself')
    assert.deepStrictEqual(pc(win({ name: 'Progman' })), [], 'the desktop itself')
    assert.strictEqual(readList('nonsense'), null)
    // The script: its lines come in pieces; what makes no sense is left out.
    for (const platform of ['darwin', 'win32']) {
      const { EventEmitter } = require('events')
      const child = Object.assign(new EventEmitter(), { stdout: Object.assign(new EventEmitter(), { setEncoding() {} }), kill() { child.killed = true } })
      const [lists, ran] = [[], []]
      const watch = watchWindows(l => lists.push(l), { platform, start: (...a) => { ran.push(a); return child } })
      child.stdout.emit('data', 'rubbish\n[5,[[5,"Fi')
      child.stdout.emit('data', 'lm",0,0,0,1920,1080,1,0]]]\n')
      assert.deepStrictEqual(lists, [{ front: 5, windows: [win()] }])
      assert(ran[0][1].join(' ').length < 30_000, 'fits on a command line')
      watch.stop()
      assert(child.killed)
      child.emit('close')
    }
    watchWindows(() => {}, { platform: 'linux', start: () => assert.fail() }).stop()
    if (process.platform === 'darwin') { // the real script
      const list = await new Promise(done => { const w = watchWindows(l => { w.stop(); done(l) }) })
      assert(Array.isArray(list.windows) && list.windows.every(w => Number.isFinite(w.x) && Number.isFinite(w.width)))
    }
  }

  // ---------- the real engine ----------
  const data = path.join(home, '.alex-pet.json')
  fs.writeFileSync(data, JSON.stringify({ bahasa: 'id', pemilik: { nama: 'Sam', panggil: '' }, latar: 'kamar', pengingat: [{ t: Date.now() + 500, isi: 'minum' }] }))
  const { startEngine } = require('./engine')
  const seen = []
  const moves = []
  const reminders = []
  let exited = false
  const said = []
  let forgot = 0
  let last
  const engine = startEngine({ onFrame: f => { last = f; if (f.text && seen.at(-1) !== f.text) seen.push(f.text) }, onMove: m => moves.push(m), onReminder: r => reminders.push(r), onExit: () => { exited = true }, busy: () => false, onSaid: s => said.push(s), onForget: () => { forgot++ } })
  await wait(600)
  assert.strictEqual(seen.length, 0, 'quiet while he is at home')
  engine.pause(false)
  await wait(3500)
  assert(seen.length, 'greets')
  assert(last.art.length === 20 && last.art[0].length === 40)
  engine.say('list')
  assert(last.list.some(l => l.includes('manjat')) && last.list.length <= 15)
  engine.say('')
  assert(last.list.length > 2)
  engine.say('sini lex')
  assert.deepStrictEqual(moves, ['sini'])
  engine.say('ingetin gua makan 1 jam lagi')
  await wait(200)
  assert(JSON.parse(fs.readFileSync(data)).pengingat.some(r => r.isi === 'makan'))
  for (let i = 0; i < 300 && !reminders.length; i++) await wait(100)
  assert.deepStrictEqual(reminders, [{ text: 'minum', silent: false }])
  engine.keep({ dot: 5 })
  assert.strictEqual(JSON.parse(fs.readFileSync(data)).desktop.dot, 5)
  engine.line('main-bola-dapet')
  await wait(250)
  assert(/lagi/.test(last.text), last.text)
  const before = engine.mind().energy
  engine.tire(-4)
  assert(engine.mind().energy < before)
  // Every balloon is reported once, the last one as the last; "lupain semua" deletes the saved chats.
  said.length = 0
  engine.say('lex')
  assert(said.length === 1 && said[0].last && !said[0].thinking && !said[0].idle, JSON.stringify(said))
  const { openHistory } = require(path.join(LIB, 'history'))
  openHistory().add('you', 'x')
  engine.say('lupain semua')
  assert(forgot === 1 && !openHistory().page().messages.length)
  assert(engine.mayKeep('halo') && !engine.mayKeep('gua mau mati aja') && !engine.crisis())
  // Maybe danger: he asks first, and only the engine hears the answer (no antics, no orders).
  assert(!engine.care('iya') && !engine.care('sini main bola'))
  assert(engine.care('gua mau mati wkwk'))
  engine.say('gua mau mati wkwk')
  await wait(300)
  assert(/beneran/.test(last.text) && engine.mind().calm, last.text)
  assert(engine.care('iya') && engine.care('becanda'))
  engine.say('becanda')
  await wait(300)
  assert(!engine.mind().calm, 'a joke is a joke')
  engine.say('gua mau mati aja')
  await wait(200)
  assert(engine.mind().calm, 'serious talk = no antics')
  const saved = JSON.parse(fs.readFileSync(data))
  assert.strictEqual(saved.latar, 'kamar')
  assert(!('kabarLatar' in saved))
  engine.quit()
  assert(exited)
  fs.rmSync(home, { recursive: true, force: true })
  console.log('ok')
  process.exit(0)
}
main().catch(e => { console.error(e); process.exit(1) })
