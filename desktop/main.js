const { app, BrowserWindow, Menu, Notification, Tray, ipcMain, nativeImage, powerMonitor, powerSaveBlocker, screen, session } = require('electron')
const path = require('path')
const { Body, pickAntic, DOT } = require('./body')
const { startEngine } = require('./engine')
const { LIB } = require('./lib-path')
const { macFullscreen, macIcons } = require('./icons-mac')
const { windowsIcons } = require('./icons-windows')
const { Mischief } = require('./mischief')
const { LOGIN, openTerminal, wantsTerminal } = require('./terminal-windows')
const { HIGH, Toy, WIDE } = require('./toys')
const { readIntent, saysYes } = require(path.join(LIB, 'maksud'))
const { BEAT, createPresence } = require(path.join(LIB, 'presence'))
const { DUDUK: SITTING, WARNA: COLORS } = require(path.join(LIB, 'gambar'))

const PANEL = { width: 320, height: 440 }
const WINDOWS = process.platform === 'win32'
const MAC = process.platform === 'darwin'
const AWAY = 10 * 60 // seconds without anyone touching the computer: no antics

let pet, panel, tray, engine, body
let quitting = false
let asking = false // to quit; waiting for the icons to go back
let hidden = false // hidden from the menu; he is still here
let still = false // "diem dulu"
let locked = false
let here = false // he is on this desktop right now
let leaving = false
let chatting = false
let frame = { art: null, text: '', bar: null, list: null }

// ---------- the icon prank is one piece ----------
// While body.sealed is true nothing else moves him, and the engine stands still. Whatever is asked in the meantime waits here.
let waiting = []
const wait = job => body.sealed && !!waiting.push(job)
function sealOver() {
  engine.hold(false)
  updatePanel()
  for (const job of waiting.splice(0)) if (!wait(job)) job()
}

app.disableHardwareAcceleration() // one small canvas: a GPU process would only cost memory
app.setAppUserModelId('alex-pet.desktop')
const only = app.requestSingleInstanceLock()
if (!only) app.exit()

const presence = createPresence('out', { launch: { command: process.execPath, args: app.isPackaged ? [] : [__dirname] } })

// ---------- screen ----------
const area = point => screen.getDisplayNearestPoint(point).workArea
// No other monitor right behind that edge.
function outer(a, side) {
  const x = side === 'left' ? a.x - 60 : a.x + a.width + 60
  const y = a.y + a.height - 40
  return !screen.getAllDisplays().some(({ bounds: b }) => x >= b.x && x < b.x + b.width && y >= b.y && y < b.y + b.height)
}

// ---------- drawing ----------
let drawn = null
let solid = false
function onBody() {
  if (!pet || !here) return
  const [x, y] = [Math.round(body.x), Math.round(body.y)]
  const b = pet.getBounds()
  if (b.x !== x || b.y !== y || b.width !== body.W) pet.setBounds({ x, y, width: body.W, height: body.H })
  if (drawn !== body.picture) pet.webContents.send('picture', (drawn = body.picture))
  if (panel.isVisible()) placePanel()
  hover()
}
// Only his own pixels catch the mouse; everywhere else the click goes to whatever is behind.
function hover() {
  const c = screen.getCursorScreenPoint()
  const on = pet.isVisible() && (body.name === 'held' || !!grip || body.touches(c.x, c.y))
  if (on !== solid) pet.setIgnoreMouseEvents(!(solid = on), { forward: true })
  stroke(on, c)
  toyHover(c)
}
// Moving the pointer back and forth over him is petting.
let strokes = []
let lastStroke = null
let pettedAt = 0
function stroke(on, c) {
  const now = Date.now()
  if (!on || grip || game || leaving) return void (lastStroke = null)
  const dx = lastStroke ? c.x - lastStroke.x : 0
  if (lastStroke && Math.abs(dx) < 4) return
  const way = Math.sign(dx)
  if (lastStroke && way && lastStroke.way && way !== lastStroke.way) strokes = [...strokes.filter(t => now - t < 1800), now]
  lastStroke = { x: c.x, way: way || (lastStroke?.way ?? 0) }
  if (strokes.length < 3 || now - strokes.at(-1) > 1500 || body.on !== 'floor') return
  body.petUntil = now + 1500
  if (body.name === 'petted' || engine.mind().calm || !['', undefined, null, 'stroll', 'nap'].includes(body.name)) return
  if (now - pettedAt > 25_000 && !frame.text) engine.speak('petted')
  pettedAt = now
  body.start('petted', true)
}
let tail = null
function placePanel() {
  const x = Math.round(body.x)
  const { W, H, dot } = body
  const a = area({ x: Math.round(x + W / 2), y: Math.round(body.y + H / 2) })
  const head = x + 24 * dot
  const left = Math.max(a.x, Math.min(a.x + a.width - PANEL.width, head - PANEL.width / 2))
  const top = Math.max(a.y, Math.round(body.y) + H - (body.on === 'floor' ? 20 * dot : H) - PANEL.height - 4)
  const b = panel.getBounds()
  if (b.x !== left || b.y !== top) panel.setBounds({ x: left, y: top, ...PANEL })
  if (tail !== head - left) panel.webContents.send('tail', (tail = head - left))
}
function updatePanel() {
  const { text, bar, list } = body.sealed ? { text: '', bar: null, list: null } : frame // balloons wait too
  panel.webContents.send('frame', { text, bar, list, chatting })
  const wanted = here && !hidden && !grip && (chatting || !!text || !!bar || !!list)
  if (wanted === panel.isVisible()) return
  if (!wanted) return panel.hide()
  placePanel()
  panel.showInactive()
}
function onFrame(next) {
  frame = next
  if (body.sealed) return body.rest(next.art ?? body.resting)
  if (engine.leaving() && body.name !== 'leave') body.start('leave', true)
  else if (frame.art) body.rest(frame.art)
  // Talking, eating, sleeping: whatever he was up to by himself stops.
  if (body.antic && !body.asked && !engine.mind().idle) body.calmDown()
  updatePanel()
}

// ---------- chat ----------
function chat(on) {
  if (on && (!here || hidden)) return
  chatting = on
  if (on) body.calmDown()
  panel.setFocusable(on)
  updatePanel()
  if (on) {
    panel.focus()
    panel.webContents.send('type')
  } else panel.blur()
}
let asked = null // { intent, until }: he asked "did you mean ..?", or invited to play
function say(text) {
  if (body.sealed && engine.serious(text)) {
    waiting.unshift(() => say(text)) // before anything else that was asked
    return body.abort()
  }
  if (wait(() => say(text))) return
  const answer = asked && Date.now() < asked.until && saysYes(text) ? asked.intent : null
  asked = null
  // In a serious talk only the engine answers. No jokes, no walking off. An answer to his riddle comes first too.
  const free = !engine.mind().calm && !leaving && !engine.answers(text)
  const wish = !free ? null : answer ? { intent: answer } : game?.waiting && saysYes(text) ? { intent: 'ball' } : readIntent(text, { at: 'out', game: game?.kind ?? null, moved: mischief.moved })
  // The owner asks for it on the spot: no 10 minute wait, no daily limit.
  if (free && /^\W*(?:lex\W+)?usil (?:sekarang|now)\b/i.test(text)) return mischiefNow()
  if (wish && !wish.unsure) return obey(wish.intent)
  if (wish && !engine.mind().meeting && !engine.topic(text)) {
    asked = { intent: wish.intent, until: Date.now() + 60_000 }
    return engine.line(`tanya-${wish.intent}`)
  }
  engine.say(text)
  if (engine.mind().calm) endGame()
}
function obey(wish) {
  if (wait(() => obey(wish))) return
  if (wish === 'home') return presence.claim('home') // noticed by the next look()
  if (wish === 'stop') return stopGame()
  if (['ball', 'hide', 'laser', 'treat'].includes(wish)) return play(wish)
  if (['bigger', 'smaller', 'normal'].includes(wish)) return changeSize(wish)
  if (wish === 'putback') return mischief.putBack().then(n => { if (here) engine.speak(n ? 'putback' : 'putbackNone') })
  if (wish.startsWith('mischief')) return setMischief(wish === 'mischief on')
  if (wish.startsWith('login')) return engine.speak(startAtLogin(wish === 'login on') ? (wish === 'login on' ? 'loginOn' : 'loginOff') : 'loginNo')
  if (wish === 'still' || wish === 'play') return stayStill(wish === 'still')
  endGame()
  engine.speak('asked')
  body.start(wish, true)
}
function stayStill(on) {
  if (wait(() => stayStill(on))) return
  still = on
  if (on) {
    endGame()
    body.calmDown()
  }
  engine.speak(on ? 'still' : 'play')
}

// ---------- how big he is ----------
// Always small enough for the smallest screen, with room for what he says.
const biggest = () => Math.max(DOT.min, Math.min(DOT.max, ...screen.getAllDisplays().map(({ workArea: a }) => Math.floor(Math.min(a.width / 70, (a.height - 160) / 44)))))
function setSize(dot) {
  const next = Math.max(DOT.min, Math.min(biggest(), Math.round(dot)))
  if (next === body.dot) return false
  body.resize(next)
  if (game?.toy) game.toy.dot = next
  tail = null
  return true
}
function changeSize(wish) {
  if (wait(() => changeSize(wish))) return
  const changed = setSize(wish === 'normal' ? DOT.normal : body.dot + (wish === 'bigger' ? 1 : -1))
  if (changed) engine.keep({ dot: body.dot })
  engine.speak(changed || wish === 'normal' ? wish : wish === 'bigger' ? 'biggest' : 'smallest')
}
let scrolled = 0
function onScroll(way) {
  if (body.sealed || Date.now() - scrolled < 120 || Math.abs(way) !== 1) return
  scrolled = Date.now()
  if (setSize(body.dot + way)) engine.keep({ dot: body.dot })
}

// ---------- games ----------
// { kind, toy, waiting, until }: one at a time. The score is only for this session.
let game = null
const score = { caught: 0, found: 0, won: 0 }
let toyWindow = null
let toyReady = null
let toyTimer = null
let toyDrawn = null
let toySolid = false
function showToy(toy) {
  if (!toyWindow) {
    ;[toyWindow, toyReady] = makeWindow({ width: WIDE * body.dot, height: HIGH * body.dot }, 'toy.html', STAYS)
    toyReady.then(() => toyWindow?.webContents.send('colors', COLORS))
  }
  toyDrawn = null
  clearInterval(toyTimer)
  toyTimer = setInterval(moveToy, 33)
  return toy
}
function moveToy() {
  const toy = game?.toy
  if (!toy || !here) return
  const c = screen.getCursorScreenPoint()
  if (toy.held) toy.drag(c, Date.now())
  else if (toy.kind === 'laser') Object.assign(toy, { x: c.x + 8, y: c.y + 8 }) // next to the pointer, so it can still click
  toy.step(area({ x: Math.round(toy.x), y: Math.round(toy.y) }))
  if (game.kind === 'ball' && toy.resting && !toy.held && Date.now() > game.until) {
    endGame()
    return engine.speak('ballOver')
  }
  if (game.kind === 'laser' && Date.now() > game.until) {
    endGame()
    return engine.speak('laserBored')
  }
  if (!toyWindow || toyWindow.webContents.isLoading()) return
  const bounds = { x: Math.round(toy.x), y: Math.round(toy.y), width: WIDE * toy.dot, height: HIGH * toy.dot }
  const b = toyWindow.getBounds()
  if (['x', 'y', 'width'].some(k => b[k] !== bounds[k])) toyWindow.setBounds(bounds)
  const picture = toy.picture()
  if (picture !== toyDrawn) toyWindow.webContents.send('picture', (toyDrawn = picture))
  if (toy.hidden || hidden) { if (toyWindow.isVisible()) toyWindow.hide() } else if (!toyWindow.isVisible()) toyWindow.showInactive()
  toyHover(c)
}
// Only the ball can be picked up.
function toyHover(c) {
  const toy = game?.toy
  if (!toyWindow || !toy) return
  const on = toy.kind === 'ball' && (toy.held || (!toy.hidden && c.x >= toy.x - 4 && c.x <= toy.x + toy.size + 4 && c.y >= toy.y - 4 && c.y <= toy.y + toy.size + 4))
  if (on !== toySolid) toyWindow.setIgnoreMouseEvents(!(toySolid = on), { forward: true })
}
function play(kind) {
  const again = game?.kind === 'ball' && kind === 'ball' ? game : null
  if (kind !== 'treat' && engine.mind().energy < 25) return engine.line('main-capek', { n: String(Math.round(engine.mind().energy)) })
  if (kind === 'hide' && !body.outerSides().length) return engine.speak('hideNo')
  still = false
  nextInvite = 45 * 60 + Math.random() * 4500
  engine.wake()
  engine.tire(kind === 'treat' ? 6 : -4)
  const a = body.here()
  const middle = body.x + body.W / 2
  if (again && !again.toy.held) {
    toss(again.toy)
    game.waiting = false
    return engine.line('main-bola-mulai')
  }
  endGame()
  if (kind === 'hide') {
    game = { kind }
    engine.line('main-umpet-mulai')
    return body.start('hide', true, what => {
      if (what === 'ready') return engine.speak('hideReady')
      score.won++
      game = null
      hideScore('main-umpet-menang')
    })
  }
  const toy = new Toy(kind, middle, a.y, body.dot)
  game = { kind, toy, until: Infinity }
  showToy(toy)
  if (kind === 'ball') {
    toss(toy)
    engine.line('main-bola-mulai')
    body.start('playBall', true, toy, what => {
      if (!game) return
      score.caught++
      game.until = Date.now() + 60_000
      game.waiting = true
      if (score.caught % 3 === 0) engine.line('main-bola-hitung', { n: String(score.caught) })
      else engine.line(what === 'midair' ? 'main-bola-udara' : 'main-bola-dapet')
    })
  } else if (kind === 'laser') {
    game.until = Date.now() + 3 * 60_000
    engine.speak('laserOn')
    body.start('chaseLaser', true, () => ({ x: toy.x, y: toy.y }))
  } else {
    toy.x = Math.max(a.x, Math.min(a.x + a.width - 11 * toy.dot, middle + (Math.random() < 0.5 ? -1 : 1) * (150 + Math.random() * 250) * body.pace))
    engine.line('main-camilan-mulai')
    body.start('catchTreat', true, toy, () => {
      endGame(false)
      engine.line('main-camilan-habis')
    })
  }
}
// From beside him in a high arc to the wide side of the screen.
function toss(toy) {
  const a = body.here()
  const way = body.x + body.W / 2 < a.x + a.width / 2 ? 1 : -1
  toy.x = body.x + body.W / 2
  toy.y = body.y + body.H / 2
  toy.toss(way * (9 + Math.random() * 9), -(16 + Math.random() * 8))
}
function foundHim() {
  game = null
  score.found++
  body.start('found', true, () => hideScore('main-umpet-ketemu'))
}
const hideScore = line => (score.found + score.won) % 3 ? engine.line(line) : engine.line('main-umpet-skor', { n: String(score.found), m: String(score.won) })
// stopHim = also stop what he is doing for the game.
function endGame(stopHim = true) {
  const was = game
  game = null
  clearInterval(toyTimer)
  toySolid = false
  toyWindow?.destroy()
  toyWindow = null
  if (!was || !stopHim || !['playBall', 'hide', 'chaseLaser', 'catchTreat'].includes(body.name)) return
  const [low, high] = body.range()
  body.x = Math.max(low, Math.min(high, body.x))
  body.start('drop', true)
}
function stopGame() {
  endGame()
  engine.line('main-udahan')
}

// ---------- mischief: nudging desktop icons (rules in mischief.js) ----------
let mischief = null
function setMischief(on) {
  if (wait(() => setMischief(on))) return
  if (!mischief.possible) return engine.speak('mischiefNo')
  mischief.setOn(on)
  engine.speak(on ? 'mischiefOn' : 'mischiefOff')
}
function mischiefNow(only) {
  if (wait(() => mischiefNow(only))) return
  if (!mischief.possible) return engine.speak('mischiefNo')
  mischief.setOn(true)
  engine.speak('mischiefOn')
  chat(false)
  setTimeout(() => nudge(true, only), 3000)
}
let planning = false
// What happened at each step, so a push that does not happen can be explained.
const trace = text => { try { require('fs').appendFileSync(path.join(app.getPath('userData'), 'mischief.log'), `${new Date().toLocaleTimeString()} ${text}\n`) } catch {} }
async function nudge(forced = false, only) {
  if (body.sealed) return
  if (forced) trace(`asked: here=${here} planning=${planning} blocked=${mischief.blocked}`)
  if (planning || (!forced && !mischief.ready()) || (!forced && MAC && await macFullscreen(screen.getAllDisplays().map(d => d.bounds)))) return
  planning = true
  const plan = await mischief.plan(body.here(), only).catch(() => null)
  planning = false
  if (forced) trace(`plan=${plan ? JSON.stringify([plan.from, plan.to]) : 'none'} why=${mischief.why} here=${here}`)
  if (mischief.blocked === 'arranged' && !engine.desktop().toldArranged) {
    engine.keep({ toldArranged: true })
    return engine.speak('arranged')
  }
  // Asked for on the spot and nothing to push: say why, and keep it for the next look.
  if (forced && !plan) {
    engine.keep({ mischiefWhy: mischief.why ?? 'unknown' })
    return engine.speak('mischiefWhy', { x: String(mischief.why ?? '?').slice(0, 60) })
  }
  if (!plan) return
  // Asked for: he finishes coming down from wherever he is first.
  if (forced) {
    body.calmDown()
    for (let i = 0; body.antic && i < 100; i++) await new Promise(done => setTimeout(done, 100))
  }
  if (!here || hidden || leaving || locked || grip || game || body.antic || engine.mind().calm || (!forced && !unoccupied())) return
  const icon = mischief.carry(plan)
  let awake
  let took
  body.onEnd = async () => {
    body.onEnd = null
    powerSaveBlocker.stop(awake)
    const time = took()
    const quiet = !waiting.length && !chatting
    sealOver()
    const ok = await icon.result
    if (forced) trace(`done: moved=${ok}, ${icon.steps} steps of ${Math.round(icon.time / (icon.steps || 1))} ms; ${time}`)
    const { idle, calm } = engine.mind()
    if (ok && quiet && (idle || forced) && !calm && here && !hidden && !leaving && !locked && !asking && !chatting && !body.antic) engine.speak('pushed')
  }
  engine.hold(true)
  awake = powerSaveBlocker.start('prevent-app-suspension') // or macOS slows his steps down half way
  const [began, steps] = [Date.now(), body.steps]
  took = () => `${Math.round((Date.now() - began) / 1000)} s, ${Math.round((Date.now() - began) / (body.steps - steps))} ms a step`
  if (forced) trace('sets off')
  body.start('pushIcon', true, icon)
  updatePanel()
}
// ---------- here or at home ----------
function look() {
  presence.tick()
  // At home with the terminal closed, a reminder is due: he comes out to tell.
  if (!here && !presence.otherAlive() && engine.due()) presence.claim('out')
  const mine = presence.mayShow()
  if (mine && !here) comeOut()
  else if (!mine && here && !leaving && !grip && !body.sealed) goHome() // the prank first; the next look sends him
}
// The Windows package opens his home as well. He starts there, and comes out if it does not open after all.
let opened = 0
function openHome(argv = process.argv) {
  if (!wantsTerminal({ windows: WINDOWS, packaged: app.isPackaged, argv, alive: presence.otherAlive() })) return false
  if (Date.now() - opened < 20_000) return true // clicked twice: it is on its way
  if (!openTerminal()) return false
  opened = Date.now()
  presence.claim('home')
  setTimeout(() => { if (!presence.otherAlive()) presence.claim('out') }, 20_000)
  return true
}
let met = false
function comeOut() {
  here = true
  hidden = false
  presence.setShowing(true)
  const c = screen.getCursorScreenPoint()
  const a = area(c)
  body.x = c.x > a.x + a.width / 2 ? a.x + a.width - body.W : a.x
  body.y = body.floor(a)
  body.start('enter', true)
  onBody()
  pet.showInactive()
  engine.pause(false)
  if (met) engine.greet() // the first time the engine greets by itself
  met = true
}
function goHome() {
  leaving = true
  endGame()
  chat(false)
  if (hidden) return gone()
  const quick = presence.otherAlive()
  // No jokes on the way out of a serious talk.
  if (!engine.mind().calm) engine.speak(quick ? 'leave' : 'leaveAlone', { bar: WINDOWS ? label('pojok kanan bawah', 'bottom right corner') : 'menu bar' })
  setTimeout(() => {
    body.onIdle = gone
    body.start('leave', true)
  }, quick ? 2000 : 5000)
}
function gone() {
  body.onIdle = null
  here = leaving = false
  pet.hide()
  panel.hide()
  engine.pause(true)
  presence.setShowing(false)
}

// ---------- what he does by himself ----------
let nextAntic = 25 // seconds
let lastAntic = null
let beats = 0
let nextInvite = 30 * 60 + Math.random() * 3600
let outFor = 0 // seconds
// Nobody is talking to him, nothing serious is going on, and someone is there.
function unoccupied() {
  if (!here || hidden || leaving || still || locked || chatting || grip || game) return false
  const { idle, calm } = engine.mind()
  return idle && !calm && powerMonitor.getSystemIdleTime() <= AWAY
}
function everySecond() {
  look()
  if (game && engine.mind().calm) endGame()
  if (body.sealed && engine.mind().calm) body.abort()
  if (here) outFor++
  if (body.antic || !unoccupied()) return
  const { energy } = engine.mind()
  if (++beats % (BEAT / 1000) === 0 && presence.restless()) return presence.claim('home')
  if (outFor > 90 && mischief.needsWarning()) {
    mischief.warned()
    return engine.speak('warn')
  }
  if (--nextInvite < 0) {
    nextInvite = 45 * 60 + Math.random() * 4500
    if (energy >= 55) {
      const kind = ['ball', 'ball', 'hide', 'laser'][Math.floor(Math.random() * 4)]
      asked = { intent: kind, until: Date.now() + 120_000 }
      return engine.line(`main-ajak-${kind}`)
    }
  }
  if (--nextAntic > 0) return
  nextAntic = 40 + Math.random() * 70
  if (mischief.ready() && Math.random() < 0.4) return void nudge()
  body.start((lastAntic = pickAntic(energy, lastAntic)))
}

// ---------- menu ----------
const label = (id, en) => (engine.language() === 'en' ? en : id)
const loginArgs = WINDOWS ? { args: [LOGIN] } : {} // Windows only finds the entry again with the same arguments
const atLogin = () => app.isPackaged && app.getLoginItemSettings(loginArgs).openAtLogin
function startAtLogin(on) {
  if (!app.isPackaged) return false // would register the bare Electron
  app.setLoginItemSettings({ openAtLogin: on, ...loginArgs })
  return true
}
function setHidden(on) {
  if (wait(() => setHidden(on))) return
  hidden = on
  if (on) {
    endGame()
    chat(false)
    body.calmDown()
    pet.hide()
  } else pet.showInactive()
  updatePanel()
}
// From the menu: same as asking him, but never during a serious talk.
function ask(wish) {
  if (wait(() => ask(wish))) return
  if (hidden) setHidden(false)
  if (!engine.mind().calm && !leaving) obey(wish)
}
function menu() {
  const items = !here
    ? [{ label: label('Panggil Alex ke sini', 'Call Alex over'), click: () => { presence.claim('out'); look() } }]
    : [
        { label: label('Ajak ngobrol', 'Chat'), click: () => { if (hidden) setHidden(false); chat(true) } },
        { label: label('Diem dulu', 'Stay still'), type: 'checkbox', checked: still, click: () => stayStill(!still) },
        { label: label('Main', 'Play'), submenu: [
          { label: label('Lempar bola', 'Throw the ball'), click: () => ask('ball') },
          { label: label('Petak umpet', 'Hide and seek'), click: () => ask('hide') },
          { label: label('Laser', 'Laser'), click: () => ask('laser') },
          { label: label('Kasih camilan', 'Give a treat'), click: () => ask('treat') },
          { label: label('Udahan', 'Stop the game'), enabled: !!game, click: () => ask('stop') },
        ] },
        { label: label('Ukuran', 'Size'), submenu: [
          { label: label('Lebih besar', 'Bigger'), enabled: body.dot < biggest(), click: () => changeSize('bigger') },
          { label: label('Lebih kecil', 'Smaller'), enabled: body.dot > DOT.min, click: () => changeSize('smaller') },
          { label: label('Normal', 'Normal'), click: () => changeSize('normal') },
        ] },
        ...(mischief.possible ? [{ label: label('Boleh geser ikon', 'May nudge icons'), type: 'checkbox', checked: mischief.on, click: () => setMischief(!mischief.on) }] : []),
        ...(mischief.moved ? [{ label: label('Balikin ikon', 'Put icons back'), click: () => obey('putback') }] : []),
        { label: hidden ? label('Munculkan', 'Show') : label('Sembunyikan', 'Hide'), click: () => setHidden(!hidden) },
        { label: label('Suruh pulang', 'Send him home'), click: () => { presence.claim('home'); look() } },
      ]
  return Menu.buildFromTemplate([
    ...items,
    { type: 'separator' },
    { label: label('Nyala otomatis waktu login', 'Start at login'), type: 'checkbox', checked: atLogin(), enabled: app.isPackaged, click: item => startAtLogin(item.checked) },
    { label: label('Keluar', 'Quit'), click: () => app.quit() },
  ])
}
// His head from the sprite, 2 pixels per dot, on a square.
function trayIcon() {
  const side = 64
  const pixels = Buffer.alloc(side * side * 4)
  for (let y = 0; y < 30; y++) for (let x = 0; x < 58; x++) {
    const color = COLORS[SITTING[2 + (y >> 1)][x >> 1]]
    if (!color) continue
    const [r, g, b] = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16))
    pixels.set([b, g, r, 255], ((y + 17) * side + x + 3) * 4)
  }
  return nativeImage.createFromBitmap(pixels, { width: side, height: side, scaleFactor: WINDOWS ? 2 : 3 })
}

function onReminder({ text, silent }) {
  if (hidden) setHidden(false) // a reminder is worth coming back for
  if (WINDOWS) return tray.displayBalloon({ title: 'Alex', content: text, noSound: silent }) // toasts need an installed shortcut
  const note = new Notification({ title: 'Alex', body: text, silent })
  note.on('click', () => chat(true))
  note.show()
}

// ---------- mouse ----------
let grip = null
const HANDLERS = {
  hover,
  scroll: way => { if (here && !leaving && body.name !== 'hide') onScroll(way) },
  menu: () => menu().popup({ window: pet }),
  grab() {
    if (leaving || body.name === 'leave') return
    if (body.name === 'hide') return foundHim()
    grip = screen.getCursorScreenPoint()
    const started = grip
    // A click stays a click; only a real pull lifts him.
    const watch = setInterval(() => {
      if (grip !== started) return clearInterval(watch)
      const c = screen.getCursorScreenPoint()
      if (Math.hypot(c.x - grip.x, c.y - grip.y) < 6) return
      clearInterval(watch)
      endGame()
      updatePanel()
      if (body.sealed) body.abort('held')
      else body.start('held', true)
    }, 30)
  },
  release() {
    if (!grip) return
    grip = null
    if (body.name === 'held') body.start('letGo', true)
    else chat(!chatting)
    updatePanel()
  },
  say: text => { if (typeof text === 'string' && here) say(text) },
  close: () => chat(false),
  solid: on => panel.setIgnoreMouseEvents(on !== true, { forward: true }),
}

// The ball: press, drag, let go to throw.
const TOY_HANDLERS = {
  hover,
  grab() {
    if (game?.kind !== 'ball' || game.toy.hidden) return
    game.toy.grab()
    game.waiting = false
  },
  release() { if (game?.toy?.held) game.toy.release() },
}

// `desktop` windows stay where they are when macOS shows the desktop (F11, spreading four fingers): the very moment you want to
// see him at an icon. setAlwaysOnTop below still puts him in front of everything.
const STAYS = MAC ? { type: 'desktop' } : {}
function makeWindow(size, page, extra) {
  const w = new BrowserWindow({
    ...size,
    title: 'Alex',
    show: false,
    frame: false,
    transparent: true,
    hasShadow: false,
    resizable: false,
    maximizable: false,
    minimizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    focusable: false, // never takes the keyboard away from what you are doing
    acceptFirstMouse: true,
    enableLargerThanScreen: true, // lets him go past the edges
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
    ...extra,
  })
  w.setAlwaysOnTop(true, 'floating')
  w.setIgnoreMouseEvents(true, { forward: true })
  if (MAC) w.setVisibleOnAllWorkspaces(true, { skipTransformProcessType: true })
  w.on('close', e => { if (!quitting) e.preventDefault() })
  return [w, w.loadFile(path.join(__dirname, page))]
}

app.on('web-contents-created', (_, contents) => {
  contents.on('will-navigate', e => e.preventDefault())
  contents.setWindowOpenHandler(() => ({ action: 'deny' }))
})
app.on('second-instance', (_, argv = []) => { // opened again: he comes here, or his home opens again when it was closed
  if (!engine || argv.includes(LOGIN) || openHome(argv)) return
  if (hidden) setHidden(false)
  presence.claim('out')
  look()
})
app.on('before-quit', e => {
  if (quitting || !engine) return
  e.preventDefault()
  if (asking) return
  asking = true
  body.abort() // lets go of the icon, so it can go back too
  // His icons go back first. No answer in 6 seconds: they are still written down, and the next start tries again.
  const back = Promise.race([mischief.putBack(), new Promise(done => setTimeout(done, 6000))])
  back.catch(() => {}).then(() => engine.quit()) // saves first, then onExit
})

if (only) app.whenReady().then(async () => {
  if (MAC) app.dock.hide()
  session.defaultSession.webRequest.onBeforeRequest((d, done) => done({ cancel: !d.url.startsWith('file:') }))
  session.defaultSession.setPermissionRequestHandler((_, __, done) => done(false))

  const [[petWindow, petReady], [panelWindow, panelReady]] = [
    makeWindow({ width: 240, height: 176 }, 'pet.html', STAYS),
    makeWindow(PANEL, 'panel.html', MAC ? { type: 'panel' } : {}), // a mac panel can take typing while your app stays in front
  ]
  pet = petWindow
  panel = panelWindow
  await Promise.all([petReady, panelReady])
  for (const w of [pet, panel]) w.webContents.send('colors', COLORS)
  for (const [name, f] of Object.entries(HANDLERS)) ipcMain.on(name, (e, value) => {
    if (e.sender === pet.webContents || e.sender === panel.webContents) f(value)
    else if (toyWindow && e.sender === toyWindow.webContents) TOY_HANDLERS[name]?.()
  })

  body = new Body({ area, outer, cursor: () => screen.getCursorScreenPoint(), onChange: onBody })
  engine = startEngine({
    onFrame,
    onReminder,
    onMove: to => body.start({ sini: 'near', near: 'near', gelinding: 'roll' }[to] ?? 'away', true),
    busy: () => !!body.antic,
    onExit() {
      // Not inside before-quit: Electron forgets a quit that starts while it is cancelling another one.
      const done = () => { quitting = true; presence.close(); setImmediate(() => app.quit()) }
      if (body.name === 'leave') body.onIdle = done
      else done()
    },
  })

  mischief = new Mischief({ icons: MAC ? macIcons() : WINDOWS ? windowsIcons() : null, notes: engine.desktop().mischief, keep: notes => engine.keep({ mischief: notes }) })
  if (mischief.moved) mischief.putBack() // left over from a crash
  // For testing: --usil-now, or --usil-now=name of an icon.
  const test = process.argv.find(a => /^--usil-now(?:=|$)/.test(a))
  if (test) setTimeout(() => mischiefNow(test.split('=')[1]), 12_000)
  setSize(engine.desktop().dot ?? DOT.normal)

  tray = new Tray(trayIcon())
  tray.setToolTip('Alex')
  for (const e of ['click', 'right-click']) tray.on(e, () => tray.popUpContextMenu(menu()))
  for (const e of ['display-metrics-changed', 'display-removed', 'display-added']) screen.on(e, function changed() {
    if (wait(changed)) return
    if (body.dot > biggest()) setSize(biggest()) // back to the chosen size when the big screen returns is up to the owner
    if (here) body.settle()
  })
  powerMonitor.on('lock-screen', () => { locked = true; endGame(); body.abort(); body.calmDown() })
  powerMonitor.on('unlock-screen', () => { locked = false })

  if (!openHome()) presence.claim('out') // whoever opens the app wants him here
  // The very first time, an open terminal needs a moment to notice this app; until then it still shows him.
  setTimeout(() => {
    look()
    setInterval(everySecond, 1000)
  }, 2000)
})
