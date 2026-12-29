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
const { Body, pickAntic } = require('./body')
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
  let ran
  assert.strictEqual(desktopCommand(path.join(home, 'nowhere')), null)
  assert(launchDesktop({ dir: path.join(home, 'presence'), run: (...a) => { ran = a; return { on() {}, unref() {} } } }))
  assert.deepStrictEqual(ran.slice(0, 2), [process.execPath, ['x']])
}

// ---------- what people say (the long lists are in the engine's own tests) ----------
const means = (text, at = { at: 'out' }) => { const w = readIntent(text, at); return w && (w.unsure ? `${w.intent}?` : w.intent) }
for (const t of ['pulang lex', '/pulang', 'udah malem pulang gih', 'balik ke terminal', 'go home alex']) assert.strictEqual(means(t), 'home', t)
for (const t of ['sini lex main ke desktop', 'desktop yuk lex', 'main ke dekstop', 'go play outside', 'come out and play']) assert.strictEqual(means(t, { at: 'home' }), 'out', t)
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
    for (const name of ['enter', 'stroll', 'nap', 'peek', 'climb', 'climb', 'climb', 'hops', 'butterfly', 'chaseBall', 'hunt', 'roll', 'zoomies', 'near', 'away', 'drop', 'letGo']) {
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
        Object.assign(body, { x: 0, y: body.floor(), on: 'floor', at: null, left: false, steps: 0, random: () => (seed = (seed * 16807) % 2147483647) / 2147483647 })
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
  for (let i = 0; i < 200; i++) assert(!['climb', 'zoomies', 'hunt'].includes(pickAntic(20, null)))

  // ---------- the real engine ----------
  const data = path.join(home, '.alex-pet.json')
  fs.writeFileSync(data, JSON.stringify({ bahasa: 'id', pemilik: { nama: 'Sam', panggil: '' }, latar: 'kamar', pengingat: [{ t: Date.now() + 500, isi: 'minum' }] }))
  const { startEngine } = require('./engine')
  const seen = []
  const moves = []
  const reminders = []
  let exited = false
  let last
  const engine = startEngine({ onFrame: f => { last = f; if (f.text && seen.at(-1) !== f.text) seen.push(f.text) }, onMove: m => moves.push(m), onReminder: r => reminders.push(r), onExit: () => { exited = true }, busy: () => false })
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
