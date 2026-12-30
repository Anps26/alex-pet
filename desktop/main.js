const { app, BrowserWindow, Menu, Notification, Tray, ipcMain, nativeImage, powerMonitor, powerSaveBlocker, screen, session, systemPreferences } = require('electron')
const path = require('path')
const commute = require('./commute')
const { Body, DOT } = require('./body')
const about = require('./about')
const { BUTTONS, CHAT, PANEL, boardFor, place } = require('./board')
const { startEngine } = require('./engine')
const { covering, watchWindows } = require('./fullscreen')
const { LIB } = require('./lib-path')
const { macFullscreen, macIcons } = require('./icons-mac')
const { windowsIcons } = require('./icons-windows')
const { Mischief } = require('./mischief')
const { NAPS } = require('./naps')
const needs = require('./needs')
const { Tease } = require('./tease')
const { now, pickAntic } = require('./schedule')
const { LOGIN, openTerminal, wantsTerminal } = require('./terminal-windows')
const { HIGH, Toy, WIDE } = require('./toys')
const { LAZY, TRICKS, readRoom, readTrick } = require('./wishes')
const { readIntent, saysYes } = require(path.join(LIB, 'maksud'))
const { BEAT, createPresence } = require(path.join(LIB, 'presence'))
const { PICTURES, createItems, fetchLine, needsFor } = require(path.join(LIB, 'items'))
const { openHistory } = require(path.join(LIB, 'history'))
const { DUDUK: SITTING, WARNA: COLORS } = require(path.join(LIB, 'gambar'))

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
  if (engine && using !== inUse()) showLying() // at once, or for a second there would be two of it
}
// Only his own pixels catch the mouse; everywhere else the click goes to whatever is behind.
function hover() {
  const c = screen.getCursorScreenPoint()
  const on = pet.isVisible() && covered === null && (body.name === 'held' || !!grip || body.touches(c.x, c.y))
  if (on !== solid) pet.setIgnoreMouseEvents(!(solid = on), { forward: true })
  stroke(on, c)
  rush(on, c)
  toyHover(c)
}
const condition = () => ({ language: engine.language(), energy: engine.mind().energy, ...needs.levels(engine.needs()) })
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
  if (body.name === 'petted' || engine.mind().calm || ![undefined, null, 'stroll', 'nap', 'loaf', 'watch', 'swat', 'groom', 'readBook', 'vibe', 'grudge'].includes(body.name)) return
  cuddle(1500)
}
function cuddle(ms) {
  const now = Date.now()
  body.petUntil = now + ms
  if (tease.forgive(now)) engine.speak('forgiven')
  else if (now - pettedAt > 25_000 && !frame.text) engine.speak('petted')
  pettedAt = now
  if (body.name !== 'petted') body.start('petted', true)
}
// Lifted, shaken, spun, thrown, poked: see tease.js. Not in a serious talk, and never while a prank runs.
const tease = new Tease()
let liftedAt = 0
const madeUp = () => tease.temper(Date.now()) === 0
const teased = (what, by) => {
  const level = tease.annoy(Date.now(), by)
  engine.speak(level > 2 ? 'enough' : what)
  return level
}
function lift() {
  const now = Date.now()
  anyway = true // carried onto a fullscreen window: then he may be there
  tease.lift(now, body.dot)
  const wave = () => {
    if (engine.mind().calm) return {}
    const how = tease.wave(screen.getCursorScreenPoint(), Date.now())
    if (how.news) teased(how.news)
    return how
  }
  if (body.sealed) body.abort('held', wave)
  else body.start('held', true, wave)
  if (engine.mind().calm || now - liftedAt < 30_000) return
  liftedAt = now
  engine.speak('lifted')
}
function putDown() {
  if (engine.mind().calm) return body.start('letGo', true, { quiet: true })
  const how = tease.release(Date.now())
  if (how.thrown) teased('thrown')
  const cross = how.thrown || how.dizzy || how.shaken ? tease.level(Date.now()) : 0
  body.start('letGo', true, { ...how, cross, over: madeUp })
}
// A click on him while he sleeps. He was not asleep, he says.
function woken() {
  if (!body.asleep || body.sealed) return false
  engine.wake()
  if (!engine.mind().calm) engine.speak('caught')
  body.start('caught', true)
  return true
}
// True when that click was one too many: he turns away instead of opening the panel.
function poked() {
  if (body.sealed || game || engine.mind().calm || (body.antic && body.asked && body.name !== 'grudge') || !tease.poke(Date.now())) return false
  chat(false)
  engine.wake()
  body.start('grudge', true, teased('poked'), madeUp)
  return true
}
// The pointer racing across him makes him jump, now and then.
let lastPointer = null
let startledAt = 0
function rush(on, c) {
  const now = Date.now()
  const before = lastPointer
  lastPointer = { ...c, t: now }
  if (!on || !before || now - before.t > 120 || now === before.t || now - startledAt < 5 * 60_000 || body.antic) return
  if (Math.hypot(c.x - before.x, c.y - before.y) / (now - before.t) < 3.5 || !unoccupied()) return
  startledAt = now
  if (Math.random() < 0.6) body.start('startle')
}
// It dawdles close to him: he looks up, or goes and bats at it.
let noticedAt = 0
let pointerWas = null
function notice() {
  const c = screen.getCursorScreenPoint()
  const moved = pointerWas && Math.hypot(c.x - pointerWas.x, c.y - pointerWas.y) > 12
  pointerWas = c
  const [dx, dy] = [c.x - body.x - body.W / 2, c.y - body.y - body.H / 2]
  if (!moved || Math.hypot(dx, dy) > 70 * body.dot || Date.now() - noticedAt < 4 * 60_000 || Math.random() > 0.15) return false
  noticedAt = Date.now()
  body.start(engine.mind().energy > 40 && now().rhythm !== 'lelap' && Math.random() < 0.6 ? 'swat' : 'watch')
  return true
}
let tail = null
let edge = null // the upper edge of the button panel inside its window, as the panel reports it
const shelf = () => (chatting && !mini && board() && edge !== null && panel.isVisible() ? panel.getBounds().y + edge : null)
// now = at once: it is just being opened.
function placePanel(now = false) {
  if (hiding) return
  if (body.name === 'drape') return panel.showInactive() // he is on it: it stays where it is
  if (mini && !now && (body.antic || gliding)) return // you are reading: it does not run along, it comes after him
  const { bounds, tail: head } = place(body, body.here(), chatting && (mini ? 'chat' : tab === 'about' && !folded() ? 'about' : 'play'))
  if (mini && !now) glide(panel, bounds)
  else {
    stopGlide(panel)
    moveTo(panel, bounds)
  }
  if (tail !== head) panel.webContents.send('tail', (tail = head))
}
function moveTo(w, bounds) {
  const b = w.getBounds()
  if (['x', 'y', 'width', 'height'].some(k => b[k] !== bounds[k])) w.setBounds(bounds)
}
// A window that goes somewhere or changes size: one short, soft movement.
const GLIDE = 320
let gliding = null // { w, timer }
function stopGlide(w) {
  if (gliding?.w !== w) return
  clearInterval(gliding.timer)
  gliding = null
}
function glide(w, to, done = () => {}) {
  if (gliding) stopGlide(gliding.w)
  const from = w.getBounds()
  const keys = ['x', 'y', 'width', 'height']
  if (systemPreferences?.getAnimationSettings?.().prefersReducedMotion || keys.every(k => from[k] === to[k])) {
    moveTo(w, to)
    return done()
  }
  const began = Date.now()
  gliding = { w, timer: setInterval(() => {
    if (w.isDestroyed()) return stopGlide(w)
    const t = Math.min(1, (Date.now() - began) / GLIDE)
    const way = 1 - (1 - t) ** 4
    moveTo(w, Object.fromEntries(keys.map(k => [k, Math.round(from[k] + (to[k] - from[k]) * way)])))
    if (t < 1) return
    stopGlide(w)
    done()
  }, 12) }
}
const folded = () => popped || !!engine.desktop().folded
// No buttons in a serious talk. While he is busy with an icon they are there, but off.
function board() {
  const { bond, calm } = engine.mind()
  if (!chatting || calm || leaving) return null
  return {
    ...boardFor({ ...condition(), bond, game: game?.kind, still, busy: !!body.sealed, folded: folded(), canGrow: body.dot < biggest(), canShrink: body.dot > DOT.min }),
    about: tab === 'about' ? { ...about.aboutFor(engine.known(), engine.language()), said } : null,
  }
}
let hiding = null
const LEAVES = 170 // the panel shrinks back into him first, see motion.js
function hidePanel() {
  clearTimeout(hiding)
  hiding = null
  stopGlide(panel)
  panel.hide()
}
let grown = false // it takes over from the window, so it is there at once
function updatePanel() {
  // Balloons wait during the prank. In the chat room they are there already.
  const { text, bar, list } = body.sealed || mini || (inRoom() && (room.isFocused() || leafing)) ? { text: '', bar: null, list: null } : frame
  panel.webContents.send('frame', { text, bar, list, chatting, mini, grown, board: board() })
  const wanted = here && !hidden && !grip && (chatting || !!text || !!bar || !!list)
  if (!wanted) {
    if (!panel.isVisible()) return
    if (grip || !here) return hidePanel()
    return void (hiding ??= setTimeout(hidePanel, LEAVES))
  }
  clearTimeout(hiding)
  hiding = null
  if (panel.isVisible()) return placePanel()
  placePanel(true)
  panel.showInactive()
}
function onFrame(next) {
  const meter = next.bar && !frame.bar && talk && (mini || inRoom()) ? next.bar : null // "energi": in the chat that is an answer too
  frame = next
  if (meter) onSaid({ text: `${meter.isi}${meter.kosong} ${meter.persen}`, last: true })
  if (body.sealed) return body.rest(next.art ?? body.resting)
  if (engine.leaving() && body.name !== 'leave') body.start('leave', true)
  else if (frame.art) body.rest(frame.art)
  // Talking, eating, sleeping: whatever he was up to by himself stops.
  if (body.antic && !body.asked && !engine.mind().idle) body.calmDown()
  updatePanel()
}

// ---------- chat ----------
// quietly = he opens it himself (popBar): only the chat bar, and the keyboard stays with the app you are in.
let popped = false
function chat(on, quietly = false) {
  if (on && (!here || hidden)) return
  chatting = on
  popped = on && quietly
  if (!on) mini = false
  usedAt = Date.now()
  if (on ? !['grudge', 'caught'].includes(body.name) : body.name === 'drape') body.calmDown() // sulking he goes on sulking
  if (WINDOWS && quietly) hidePanel() // setFocusable() on a visible window there passes the keyboard on to some other window
  panel.setFocusable(on)
  if (WINDOWS && quietly) panel.setSkipTaskbar(true)
  updatePanel()
  if (quietly) return
  if (on) {
    panel.focus()
    panel.webContents.send('type')
  } else panel.blur()
}
// His answer asks for one, or invites it: the chat bar comes back by itself. Not after an order he carries out, not on his way out.
function popBar() {
  if (chatting || inRoom() || !here || hidden || leaving || locked || asking || game || grip || engine.leaving() || wait(popBar)) return
  chat(true, true)
}
const POPPED = 45_000 // nobody clicked on it for this long: away again

// ---------- one conversation: his answers, what is kept, the chat room ----------
const history = openHistory()
let talk = null // { until, keep, invited }: what you said last, and until when what he says is the answer to it
let untold = [] // not written down before he has told you that he does
function note(who, text, keep) {
  const message = { t: Date.now(), who, text }
  toChat('message', message)
  if (!keep) return
  if (engine.toldHistory()) history.add(who, text, message.t)
  else untold = [...untold, message].slice(-200)
}
function nowTold() {
  if (!engine.toldHistory()) engine.tellHistory()
  for (const { who, text, t } of untold.splice(0)) history.add(who, text, t)
}
// Once, after the first chat: not in a serious one, and not while he waits for your answer.
function tellAboutHistory() {
  if (!untold.length || engine.toldHistory() || !here || hidden || leaving || body.sealed || talk || Date.now() - usedAt < 10_000) return
  const { calm, meeting } = engine.mind()
  if (calm || meeting || (frame.text && !body.asleep && !/^z/.test(frame.text)) || (untold.at(-1).who === 'alex' && engine.invites(untold.at(-1).text) && Date.now() - usedAt < 60_000)) return
  engine.speak('savedChats')
  nowTold()
}
const typing = on => toChat('typing', on)
// Whatever you type, in the bar or in the room.
function hear(text) {
  if (!text.trim()) return say(text) // the next page of the list
  const way = engine.care(text) ? null : readRoom(text)
  if (way) return way === 'open' ? openRoom() : closeRoom()
  const keep = engine.mayKeep(text)
  note('you', text.trim(), keep)
  talk = { until: Date.now() + 10_000, keep, invited: false }
  typing(true)
  say(text)
}
function onSaid({ text, last, thinking, idle }) {
  const answer = talk && Date.now() < talk.until
  if (thinking) return void (answer && (talk.until = Date.now() + 10_000))
  if (!answer) return void (!idle && inRoom() && note('alex', text, engine.mayKeep(''))) // a reminder, a remark
  note('alex', text, talk.keep && !engine.crisis())
  talk.invited ||= engine.invites(text)
  talk.until = Date.now() + 60_000
  if (!last) return
  const { invited } = talk
  talk = null
  typing(false)
  if (invited) popBar()
}
// Every second: he did not say anything to that, and a bar nobody uses goes away.
function endTalk() {
  if (talk && !body.sealed && Date.now() > talk.until) {
    talk = null
    typing(false)
  }
  if (popped && !panel.isFocused() && Date.now() - usedAt > POPPED && !talk) chat(false)
  if (mini && !panel.isFocused() && Date.now() - usedAt > 15 * 60_000) chat(false) // forgotten
}
// `written` = the files are gone already ("lupain semua").
function wipe(written = false) {
  const gone = written || history.clear()
  untold = []
  above = null
  shown = []
  toChat('wiped', gone)
}

// The chat has two sizes with the same page in them (room.js): the panel stretched, and a window like any other, which can be
// minimised. A button in each goes to the other one, and the last choice is remembered. Only one is open at a time.
let mini = false
let room = null // exists only while it is open
let shown = [] // the messages in it, so that the other size goes on from there
let above = null // where the messages above those begin
let told = '' // what it last heard about him
let leafing = false // reading the list for it, page by page
const FULL = { width: 380, height: 580 }
const inRoom = () => (mini ? panel.isVisible() : !!room && room.isVisible() && !room.isMinimized())
const listening = () => inRoom() && ((mini ? panel : room).isFocused() || Date.now() - usedAt < 3 * 60_000) // he sits with you
function toChat(name, value) {
  if (!mini && !room) return
  if (name === 'message') shown.push(value)
  ;(mini ? panel : room).webContents.send(name, value)
}
function openRoom() {
  usedAt = Date.now()
  if (room) {
    chat(false)
    if (room.isMinimized()) room.restore()
    return showRoom()
  }
  if (here && hidden) setHidden(false)
  if (mini) return panel.focus()
  if (!here || leaving || hidden || engine.desktop().chatView === 'full') {
    chat(false)
    if (here && !leaving) body.calmDown()
    return openFull()
  }
  mini = true
  chat(true)
  startChat()
}
function closeRoom() {
  if (mini) chat(false)
  room?.close()
}
// from, carry: it takes over from the small one, and grows out of it.
function openFull(from, carry) {
  const { workArea: a } = displayAt(...(here ? [body.x + body.W / 2, body.y] : Object.values(screen.getCursorScreenPoint())))
  const [width, height] = [Math.min(FULL.width, a.width), Math.min(FULL.height, a.height)]
  const inside = (v, low, room) => Math.round(Math.max(low, Math.min(low + room, v)))
  const b = from ?? { x: a.x + a.width / 2, y: a.y + (a.height - height) / 2, width: 0, height }
  const to = { x: inside(b.x + (b.width - width) / 2, a.x, a.width - width), y: inside(b.y + b.height - height, a.y, a.height - height), width, height }
  const mine = room = new BrowserWindow({
    ...(from ?? to), title: 'Alex', show: false, fullscreenable: false, autoHideMenuBar: true, backgroundColor: '#f2ede2', icon: trayIcon(),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
  })
  room.on('closed', () => { if (room === mine) room = null; updatePanel() })
  for (const e of ['focus', 'blur', 'minimize', 'restore']) room.on(e, () => { if (room === mine) updatePanel() })
  room.loadFile(path.join(__dirname, 'room.html')).then(() => {
    if (room !== mine) return
    if (mini) {
      chat(false)
      hidePanel()
    }
    room.webContents.send('colors', COLORS)
    startChat(carry)
    showRoom()
    const settle = () => { if (room === mine) room.setMinimumSize(300, 360) }
    if (from) glide(room, to, settle)
    else settle()
  }, () => {})
}
function showRoom() {
  room.show()
  if (MAC) app.focus({ steal: true }) // you asked for it
  room.focus()
}
// carry = { draft, at }: the same messages, at the same place, and what you were typing.
function startChat(carry) {
  told = ''
  tellRoom()
  if (!engine.known().ingatan.mati) nowTold() // it says so itself, below the messages
  if (carry) toChat('page', { messages: shown, more: !!above, first: true, ...carry })
  else {
    shown = []
    above = null
    older(true)
  }
  typing(!!talk)
}
function swap(carry) {
  if (gliding || !inRoom() || (mini && room) || !carry || typeof carry !== 'object') return
  const at = Number.isInteger(carry.at?.i) && Number.isFinite(carry.at.y) ? { i: carry.at.i, y: carry.at.y } : null
  const kept = { draft: String(carry.draft ?? '').slice(0, 300), at }
  usedAt = Date.now()
  if (mini) {
    engine.keep({ chatView: 'full' })
    const b = panel.getBounds()
    const [width, height] = [Math.min(CHAT.width, b.width), Math.min(CHAT.height, b.height)]
    return openFull({ x: b.x + Math.round((b.width - width) / 2), y: b.y + b.height - height, width, height }, kept)
  }
  if (!here || leaving) return
  engine.keep({ chatView: 'mini' })
  if (hidden) setHidden(false)
  const old = room
  old.setMinimumSize(1, 1)
  const { bounds: b } = place(body, body.here(), 'chat')
  const [width, height] = [Math.min(CHAT.width, b.width), Math.min(CHAT.height, b.height)]
  glide(old, { x: b.x + Math.round((b.width - width) / 2), y: b.y + b.height - height, width, height }, () => {
    if (room !== old) return // closed on the way
    if (!here || leaving || hidden) return old.setMinimumSize(300, 360) // he left in the meantime
    room = null
    mini = grown = true
    chat(true)
    grown = false
    startChat(kept)
    setTimeout(() => old.close(), 60) // once the small one is drawn on top of it
  })
}
function older(first = false) {
  if ((!mini && !room) || (first !== true && !above)) return
  const { messages, before } = history.page(above)
  above = before
  shown = [...messages, ...shown]
  toChat('page', { messages, more: !!before, first: first === true })
}
function tellRoom() {
  if (!mini && !room) return
  const w = ROOM_WORDS[engine.language()]
  const off = !!engine.known().ingatan.mati
  const now = { language: engine.language(), ...w, status: here && !leaving ? w.here : w.away, away: !here, note: off ? w.off : w.kept, face: SITTING.slice(2, 17).map(r => r.slice(0, 29)) }
  if (JSON.stringify(now) !== told) toChat('room', (told = JSON.stringify(now), now))
}
const ROOM_WORDS = {
  id: { say: 'ngomong apa kek...', here: 'dengerin lu', typing: 'lagi ngetik...', away: 'lagi di terminal', call: 'Panggil ke sini', kept: 'Obrolan disimpen di komputer ini aja.', off: 'Obrolan ga disimpen. Lu yang minta.', wipe: 'Hapus riwayat', grow: 'Jadiin jendela', shrink: 'Kecilin, balik ke dekat dia', back: 'Balik ke tombol', shut: 'Tutup', sure: 'Hapus semua obrolan? Ga bisa dibalikin.', yes: 'Hapus', no: 'Batal', wiped: 'Riwayat udah dihapus.', failed: 'Ada yang ga kehapus. Coba lagi.', empty: 'Belum ada obrolan. Mulai aja, dia pura-pura ga nunggu.', today: 'Hari ini', yesterday: 'Kemarin' },
  en: { say: 'say something...', here: 'listening', typing: 'typing...', away: 'at home, in the terminal', call: 'Call him over', kept: 'Chats are kept on this computer only.', off: 'Chats are not kept. You asked for that.', wipe: 'Delete history', grow: 'Open as a window', shrink: 'Smaller, back next to him', back: 'Back to the buttons', shut: 'Close', sure: 'Delete all chats? This can not be undone.', yes: 'Delete', no: 'Cancel', wiped: 'History deleted.', failed: 'Some of it is still there. Try again.', empty: 'No chats yet. Go ahead, he pretends he is not waiting.', today: 'Today', yesterday: 'Yesterday' },
}
const ROOM_HANDLERS = {
  say(text) {
    if (typeof text !== 'string' || !text.trim() || !here) return
    hear(text)
    // His list: all pages at once, as one message.
    const rows = []
    leafing = true
    for (let i = 0; frame.list && !body.sealed && i < 40; i++) {
      rows.push(...frame.list.slice(i ? 1 : 0, -1))
      engine.say('')
    }
    leafing = false
    if (!rows.length) return
    toChat('message', { t: Date.now(), who: 'alex', text: rows.map(r => r.replace(/^  (.{31})/, (_, a) => `  ${a.trim()}: `)).join('\n'), list: true })
    talk = null
    typing(false)
    updatePanel()
  },
  older: () => older(),
  swap,
  wipe: () => wipe(),
  act: name => { if (name === 'call' && !here) { anyway = true; presence.claim('out'); look() } },
}

// ---------- something fills the screen (see fullscreen.js) ----------
// Then he is not on that display. Reminders come as a silent notification; calling or carrying him there brings him out all the same.
let watcher = null
let onScreen = { t: 0, list: null }
let covered = null // the display he hides from. `hidden` is true then too
let anyway = false // he was asked to be there, so he stays until that display is free again
const bars = new Set() // displays that have had the Mac menu bar; a fullscreen app takes it away
function filled() {
  const displays = screen.getAllDisplays().map(({ id, bounds, workArea }) => {
    if (workArea.y > bounds.y) bars.add(id)
    return { id, bounds, bar: bars.has(id) }
  })
  return watcher && onScreen.list && Date.now() - onScreen.t < 15_000 ? covering(onScreen.list, displays) : []
}
const toPoints = w => (WINDOWS && screen.screenToDipRect ? { ...w, ...screen.screenToDipRect(null, { x: w.x, y: w.y, width: w.width, height: w.height }) } : w)
function watchScreens() {
  const on = engine.desktop().fullscreen !== false // also while he is at home: he has to know before he comes out
  if (on && !watcher) watcher = watchWindows(({ front, windows }) => {
    onScreen = { t: Date.now(), list: { front, windows: windows.map(toPoints) } }
    minding()
  })
  else if (!on && watcher) {
    watcher.stop()
    watcher = null
    onScreen.list = null
  }
  minding()
}
function minding() {
  if (!here || leaving || locked || asking) return
  const full = filled()
  if (covered !== null) {
    if (!full.includes(covered) && body.name !== 'leave') comeBack()
    return
  }
  if (!full.includes(displayAt(body.x + body.W / 2, body.y + body.H / 2).id)) anyway = false
  else if (!anyway && !hidden && !grip) hideFrom(displayAt(body.x + body.W / 2, body.y + body.H / 2).id)
}
const displayAt = (x, y) => screen.getDisplayNearestPoint({ x: Math.round(x), y: Math.round(y) })
// He walks out first; no words, no balloon.
function hideFrom(id) {
  endGame()
  chat(false)
  body.abort()
  covered = id
  hidden = true
  updatePanel()
  body.onIdle = () => {
    body.onIdle = null
    pet.hide()
  }
  body.start('leave', true, body.outerSides().length ? 'side' : 'far')
}
function comeBack() {
  covered = null
  hidden = false
  body.onIdle = null
  arrive()
  updatePanel()
}
// Onto the display of the pointer, or another one when that is full.
function arrive() {
  const c = screen.getCursorScreenPoint()
  const full = anyway ? [] : filled()
  const at = displayAt(c.x, c.y)
  const { workArea: a } = [at, ...screen.getAllDisplays()].find(d => !full.includes(d.id)) ?? at
  body.x = c.x > a.x + a.width / 2 ? a.x + a.width - body.W : a.x
  body.y = body.floor(a)
  body.start('enter', true, engine.mind().calm ? 'side' : undefined)
  onBody()
  pet.showInactive()
}

let asked = null // { intent, until }: he asked "did you mean ..?", or invited to play
let usedAt = 0 // the panel, last
function say(text) {
  usedAt = Date.now()
  tease.pokes = []
  if (body.sealed && engine.serious(text)) {
    waiting.unshift(() => say(text)) // before anything else that was asked
    return body.abort()
  }
  if (wait(() => say(text))) return
  if (talk) talk.until = Math.max(talk.until, Date.now() + 10_000) // it may have waited for the prank
  const care = engine.care(text)
  const answer = !care && asked && Date.now() < asked.until && saysYes(text) ? asked.intent : null
  asked = null
  // In a serious talk only the engine answers. No jokes, no walking off. An answer to his riddle comes first too.
  const free = !care && !engine.mind().calm && !leaving && !engine.answers(text)
  const wish = !free ? null : answer ? { intent: answer } : game?.waiting && saysYes(text) ? { intent: 'ball' } : readIntent(text, { at: 'out', game: game?.kind ?? null, moved: mischief.moved })
  // The owner asks for it on the spot: no 10 minute wait, no daily limit.
  if (free && !madeUp() && /^\W*(?:(?:oke?|iya|aduh|lex|alex)\W+)*(?:maaf|maap|sori|sorry|ampun)\b.{0,20}$/i.test(text)) {
    tease.forgive(Date.now())
    return engine.speak('forgiven')
  }
  if (free && /^\W*(?:lex\W+)?usil (?:sekarang|now)\b/i.test(text)) return mischiefNow()
  const trick = free && !engine.mind().meeting ? readTrick(text) : null
  if (['farRun', 'stayHere', 'mayGo'].includes(trick)) return obey(trick) // `lari sini` is more than just running
  if (wish && !wish.unsure) return obey(wish.intent)
  if (trick) return obey(trick)
  if (wish && !engine.mind().meeting && !engine.topic(text)) {
    asked = { intent: wish.intent, until: Date.now() + 60_000 }
    return engine.line(`tanya-${wish.intent}`)
  }
  engine.say(text)
  if (engine.mind().calm) {
    endGame()
    if (body.name === 'fetch') body.start('drop', true) // back on the spot, with or without it
    tease.forgive(Date.now()) // no sulking now
    if (['grudge', 'stagger', ...NAPS].includes(body.name)) body.calmDown()
  }
}
function obey(wish) {
  if (wait(() => obey(wish))) return
  if (wish === 'home') return presence.claim('home') // noticed by the next look()
  if (wish === 'claude') return presence.otherAlive('claude') ? presence.claim('claude') : engine.speak('noClaude')
  if (wish === 'stop') return stopGame()
  if (wish === 'room') return openRoom()
  if (hidden && !/^(?:login|mischief|putback|stayHere|mayGo|still$|play$)/.test(wish)) setHidden(false) // asked for in the chat room
  const item = needsFor(wish === 'ball' ? 'playBall' : wish)
  if (item && !atHand(item) && !(wish === 'ball' && engine.mind().energy < 25)) return fetchThing(item, () => obey(wish))
  if (['ball', 'hide', 'laser', 'treat'].includes(wish)) return play(wish)
  if (wish === 'drink') return water()
  if (wish === 'stayHere' || wish === 'mayGo') {
    engine.keep({ homebody: wish === 'stayHere' })
    return engine.speak(wish)
  }
  if (wish === 'farHome') {
    wayOut = 'far'
    return obey('home')
  }
  if (['bigger', 'smaller', 'normal'].includes(wish)) return changeSize(wish)
  if (wish === 'putback') return mischief.putBack().then(n => { if (here) engine.speak(n ? 'putback' : 'putbackNone') })
  if (wish.startsWith('mischief')) return setMischief(wish === 'mischief on')
  if (wish.startsWith('login')) return engine.speak(startAtLogin(wish === 'login on') ? (wish === 'login on' ? 'loginOn' : 'loginOff') : 'loginNo')
  if (wish === 'still' || wish === 'play') return stayStill(wish === 'still')
  endGame()
  engine.speak(LAZY.includes(wish) ? 'askedLazy' : 'asked')
  body.start(wish, true)
}
// ---------- the things he carries around (mandiri/src/items.ts) ----------
const barang = createItems()
const atHand = item => barang.carrying() === item || barang.here(item, 'out')
const usable = name => !needsFor(name) || atHand(needsFor(name))
// Asked for something that is elsewhere: he walks off the screen and comes back with it. Also with the terminal closed.
function fetchThing(item, then) {
  if (!here || leaving || hidden || locked || body.sealed || body.name === 'fetch' || engine.mind().calm) return
  const line = fetchLine(item, barang.where(item), engine.language())
  endGame()
  setDown()
  engine.wake()
  engine.tell(line)
  body.start('fetch', true, () => {
    barang.pickUp(item)
    body.load = PICTURES[item]
  }, () => {
    setDown()
    // The walk is still the running antic here. A lot can have happened on the way; and when it could not be written down
    // he does not go round in circles.
    setTimeout(() => { if (here && !leaving && !hidden && !locked && !engine.mind().calm && atHand(item)) then() }, 0)
  })
}
// What is in his paws goes on the floor in front of him.
function setDown() {
  if (barang.carrying()) barang.putDown('out', body.front().x)
  body.load = null
}
// What lies on this floor while he is not using it, also when he has gone home. Only the ball can be thrown.
const lying = new Map() // item -> { toy, window, solid, timer }
let using = null
const inUse = () => (!here ? null : game?.kind === 'ball' ? 'ball' : needsFor(body.antic ? body.name : engine.acting()))
function showLying() {
  using = inUse()
  const full = filled()
  for (const item of ['ball', 'toy', 'box']) {
    let thing = lying.get(item)
    const spot = barang.here(item, 'out') ? (barang.read().items[item] ?? {}) : null
    const start = screen.getAllDisplays()[0].workArea
    const at = spot && { x: Math.round(spot.x ?? start.x + start.width / 2), y: Math.round(start.y + start.height / 2) }
    if (!spot || using === item || locked || (here && hidden) || full.includes(displayAt(at.x, at.y).id)) {
      if (thing) {
        clearInterval(thing.timer)
        thing.window.destroy()
        lying.delete(item)
      }
      continue
    }
    if (!thing) {
      const toy = new Toy(item === 'ball' ? 'ball' : 'thing', at.x, 0, body.dot)
      const [window, ready] = makeWindow({ width: WIDE * body.dot, height: HIGH * body.dot }, 'toy.html', STAYS)
      lying.set(item, (thing = { toy, window, solid: false }))
      ready.then(() => {
        if (window.isDestroyed()) return
        window.webContents.send('colors', COLORS)
        window.webContents.send('picture', item === 'ball' ? toy.picture() : PICTURES[item])
        moveThing(thing)
        window.showInactive()
      })
    }
    if (thing.timer) continue // in your hand, or still rolling
    const a = area(at)
    thing.toy.dot = body.dot
    Object.assign(thing.toy, { x: Math.max(a.x, Math.min(a.x + a.width - thing.toy.size, at.x)), y: a.y + a.height - (item === 'ball' ? thing.toy.size : PICTURES[item].length * body.dot) })
    moveThing(thing)
  }
}
const moveThing = ({ toy, window }) => window.setBounds({ x: Math.round(toy.x), y: Math.round(toy.y), width: WIDE * toy.dot, height: HIGH * toy.dot })
// The owner throws the ball he left lying: where it comes to rest is written down.
function throwLying(thing) {
  clearInterval(thing.timer)
  thing.toy.grab()
  thing.timer = setInterval(() => {
    const { toy, window } = thing
    if (window.isDestroyed()) return clearInterval(thing.timer)
    if (toy.held) toy.drag(screen.getCursorScreenPoint(), Date.now())
    toy.step(area({ x: Math.round(toy.x), y: Math.round(toy.y) }))
    moveThing(thing)
    window.webContents.send('picture', toy.picture())
    const a = area({ x: Math.round(toy.x), y: Math.round(toy.y) })
    if (toy.held || Math.abs(toy.vx) >= 0.2 || Math.abs(toy.vy) >= 5 || toy.y < a.y + a.height - toy.size - 1) return
    clearInterval(thing.timer)
    thing.timer = null
    barang.moved('ball', 'out', toy.x)
  }, 33)
}
function lyingPointer(name, sender) {
  const thing = lying.get('ball')
  if (!thing || thing.window.webContents !== sender) return
  if (name === 'grab') return throwLying(thing)
  if (name === 'release') return void (thing.toy.held && thing.toy.release())
  if (name !== 'hover') return
  const { toy } = thing
  const c = screen.getCursorScreenPoint()
  const on = toy.held || (c.x >= toy.x - 4 && c.x <= toy.x + toy.size + 4 && c.y >= toy.y - 4 && c.y <= toy.y + toy.size + 4)
  if (on !== thing.solid) thing.window.setIgnoreMouseEvents(!(thing.solid = on), { forward: true })
}

// ---------- food and water ----------
// From you: full again, and he remembers who it was.
function given(name) {
  engine.keepNeeds(needs.filled(engine.needs(), name))
  engine.closer()
  if (tease.forgive(Date.now())) engine.speak('forgiven')
  updatePanel()
}
function water() {
  endGame()
  engine.wake()
  engine.speak('drink')
  body.start('drink', true, () => given('water'))
}
let helpsAt = null // when he goes and gets something himself
let keptAt = 0
// True when he did or said something about it. Called when nobody needs him.
function lookAfterHimself() {
  const n = needs.levels(engine.needs())
  const { energy } = engine.mind()
  const what = commute.reason(n, energy)
  const short = what === 'nap' ? null : what
  if (!what) helpsAt = null
  else if (Date.now() >= (helpsAt ??= Date.now() + (10 + Math.random() * 30) * 60_000)) {
    helpsAt = null
    const open = presence.otherAlive()
    if (!short) {
      // Too tired for anything. Home to bed, if he makes it that far.
      if (Math.random() < commute.ODD && doze()) return true
      if (commute.mayGo(engine.desktop(), open)) return trip('nap')
      return body.start('nap', true), true
    }
    if (commute.mayGo(engine.desktop(), open)) return trip(short)
    if (short === 'food' && !open) {
      engine.speak('lunch')
      body.start('lunchbox', true, () => {
        engine.keepNeeds(needs.filled(engine.needs(), 'food', true))
        updatePanel()
      })
      return true
    }
    engine.speak(short === 'food' ? 'selfFood' : 'selfWater')
    body.start(short === 'food' ? 'snack' : 'pour', true, () => {
      engine.keepNeeds(needs.filled(engine.needs(), short, true))
      updatePanel()
    })
    return true
  }
  const wants = needs.remark(engine.needs())
  if (!wants || now().rhythm === 'lelap') return false
  engine.keepNeeds({ ...n, told: Date.now() })
  engine.speak(wants === 'food' ? 'wantFood' : 'wantWater')
  body.start('emptyBowl', true)
  return true
}
// Home for a bite, a drink or a nap. He says so, and what he comes for goes with him (needs.trip).
let errand = null
function trip(what) {
  errand = { what, t: Date.now() }
  engine.keep({ trips: commute.oneMore(engine.desktop().trips) })
  engine.keepNeeds(needs.sentHome(engine.needs(), what))
  presence.claim('home') // noticed by the next look()
  return true
}
// Falls asleep where he should not. False when he did not feel like it.
function doze() {
  const scene = commute.dropsOff(engine.desktop(), engine.mind().energy)
  if (!scene) return false
  engine.keep({ naps: commute.oneMore(engine.desktop().naps) })
  body.start(usable(scene) ? scene : 'nodOff', true, line => { if (!engine.mind().calm) engine.speak(line) })
  return true
}
// The panel is open and nobody has touched it for a while: a warm place to lie on.
let drapeAt = 0
function onThePanel() {
  if (!chatting || mini || body.antic || hidden || leaving || locked || grip || game || still || Date.now() - usedAt < 3 * 60_000 || Date.now() < drapeAt) return
  const { idle, calm, energy } = engine.mind()
  const a = body.here()
  const top = shelf()
  const b = panel.getBounds()
  const over = body.x + 5 * body.dot >= b.x && body.x + 44 * body.dot <= b.x + b.width // he goes straight up, so it has to be above him
  if (!idle || calm || energy > 70 || top === null || !over || top - 24 * body.dot < a.y || powerMonitor.getSystemIdleTime() < 20) return
  drapeAt = Date.now() + (1 + Math.random() * 2) * 3600_000
  body.start('drape', true, shelf)
}
function keepNeeds() {
  const n = needs.levels(engine.needs())
  if (n.food > 60) engine.sated()
  if (Date.now() - keptAt < 10 * 60_000) return
  keptAt = Date.now()
  engine.keepNeeds(n)
  const change = about.keepFields(engine.known())
  if (change) engine.learn(change)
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
    if (mini) chat(false) // it would give away where he is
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
      given('food')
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
  if (was?.kind === 'ball') barang.moved('ball', 'out', was.toy.x)
  game = null
  clearInterval(toyTimer)
  toySolid = false
  toyWindow?.destroy()
  toyWindow = null
  if (!was || !stopHim || !['playBall', 'hide', 'chaseLaser', 'catchTreat'].includes(body.name)) return
  body.start('drop', true) // walks back in from behind the edge by himself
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
  // In Claude Code he can not tell it either.
  if (!here && (!presence.otherAlive() || presence.where() === 'claude') && engine.due()) presence.claim('out')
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
  covered = null
  presence.settle()
  presence.setShowing(true)
  body.load = PICTURES[barang.carrying()] ?? null
  const c = screen.getCursorScreenPoint()
  const full = anyway ? [] : filled()
  if (screen.getAllDisplays().every(d => full.includes(d.id))) {
    covered = displayAt(c.x, c.y).id
    hidden = true
    body.y = body.floor(area(c))
    body.x = area(c).x
  } else arrive()
  engine.pause(false)
  // Back from a nap at home: rested, as long as he was gone.
  if (errand?.what === 'nap') engine.tire(Math.min(60, Math.round((Date.now() - errand.t) / 20_000)))
  errand = null
  if (met && !hidden) engine.greet() // the first time the engine greets by itself
  met = true
}
let wayOut // 'far' when asked for
function goHome() {
  leaving = true
  const way = engine.mind().calm ? 'side' : wayOut // nothing playful after a serious talk
  wayOut = undefined
  endGame()
  chat(false)
  if (hidden) return gone()
  const toClaude = presence.where() === 'claude'
  const quick = toClaude || presence.otherAlive()
  // No jokes on the way out of a serious talk.
  if (!engine.mind().calm) engine.speak(toClaude ? 'toClaude' : quick ? (errand ? { food: 'tripFood', water: 'tripWater', nap: 'tripNap' }[errand.what] : 'leave') : 'leaveAlone', { bar: WINDOWS ? label('pojok kanan bawah', 'bottom right corner') : 'menu bar' })
  setTimeout(() => {
    body.onIdle = gone
    // Going home he takes one thing along, if it is not a serious moment. What lies on another screen he leaves there.
    let item = toClaude || engine.mind().calm ? barang.carrying() : barang.bringHome('out')
    const thing = lying.get(item)?.toy
    if (thing && displayAt(thing.x, thing.y).id !== displayAt(body.x + body.W / 2, body.y).id) item = null
    const pick = () => {
      if (barang.pickUp(item)) body.load = PICTURES[item]
      showLying()
    }
    const x = lying.get(item)?.toy.x
    if (item && x === undefined) pick()
    body.start('leave', true, way, x === undefined ? undefined : { x, pick })
  }, quick ? (errand && !toClaude ? 3000 : 2000) : 5000)
}
function gone() {
  body.onIdle = null
  covered = null
  hidden = here = leaving = false
  body.load = null
  pet.hide()
  hidePanel()
  engine.pause(true)
  presence.setShowing(false)
}

// ---------- what he does by himself ----------
let nextAntic = 25 // seconds
let lastAntic = null
let beats = 0
let nextInvite = 30 * 60 + Math.random() * 3600
let outFor = 0 // seconds
let slept = 0 // seconds
let nextDoze = 40 * 60 + Math.random() * 5400
// Nobody is talking to him, nothing serious is going on, and someone is there.
function unoccupied() {
  if (!here || hidden || leaving || still || locked || (chatting && !mini) || grip || game || listening()) return false
  const { idle, calm } = engine.mind()
  return idle && !calm && powerMonitor.getSystemIdleTime() <= AWAY
}
function everySecond() {
  look()
  watchScreens()
  endTalk()
  tellAboutHistory()
  tellRoom()
  if (here && !leaving) keepNeeds()
  onThePanel()
  if (body.asleep && ++slept % 20 === 0) engine.tire(1) // also in the wrong place it helps
  if (chatting) updatePanel() // his energy and the rest
  if (game && engine.mind().calm) endGame()
  if (body.sealed && engine.mind().calm) body.abort()
  // Arrived with something, or interrupted on the way: down it goes.
  if (here && !leaving && !hidden && !grip && !body.antic && barang.carrying()) setDown()
  showLying()
  if (here) outFor++
  if (body.antic || !unoccupied()) return
  if (lookAfterHimself() || notice() || bringUp()) return
  const { energy } = engine.mind()
  if (--nextDoze < 0) {
    nextDoze = 40 * 60 + Math.random() * 5400
    if (doze()) return
  }
  if (++beats % (BEAT / 1000) === 0 && !engine.desktop().homebody && presence.restless()) return presence.claim('home')
  if (outFor > 90 && mischief.needsWarning()) {
    mischief.warned()
    return engine.speak('warn')
  }
  if (--nextInvite < 0) {
    nextInvite = 45 * 60 + Math.random() * 4500
    if (energy >= 55 && now().rhythm !== 'lelap') {
      const kinds = (atHand('ball') ? ['ball', 'ball'] : []).concat('hide', 'laser')
      const kind = kinds[Math.floor(Math.random() * kinds.length)]
      asked = { intent: kind, until: Date.now() + 120_000 }
      return engine.line(`main-ajak-${kind}`)
    }
  }
  if (--nextAntic > 0) return
  nextAntic = 40 + Math.random() * 70
  if (mischief.ready() && Math.random() < 0.4) return void nudge()
  body.start((lastAntic = pickAntic(energy, lastAntic, Math.random, undefined, usable)))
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
  if (covered !== null && !on) {
    anyway = true
    return comeBack()
  }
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
// A button on the panel. The ones that send him running close it, or it would run along (and give away where he hides).
function press(name) {
  if (name === 'fold') { // only the look of the panel, so any time; remembered with his size
    if (mini) {
      mini = false
      updatePanel()
      return panel.webContents.send('type')
    }
    engine.keep({ folded: !folded() })
    popped = false
    return updatePanel()
  }
  usedAt = Date.now()
  tease.pokes = [] // using the panel is not poking him
  if (!Object.hasOwn(BUTTONS, name) || !here || leaving || body.sealed || engine.mind().calm) return
  if (!BUTTONS[name][4]) chat(false)
  if (name === game?.kind) return ask('stop')
  if (name === 'still') ask(still ? 'play' : 'still')
  else if (name !== 'pet') ask(name)
  else {
    endGame()
    cuddle(4000)
  }
  updatePanel()
}
// The tab about you. What is typed there goes into his memory (see about.js).
let tab = 'play'
let said = null // the last answer of the form: { n, field, ok, text }
function form(message) {
  if (!message || typeof message !== 'object' || !here || leaving) return
  usedAt = Date.now()
  const words = about.WORDS[engine.language()]
  const answer = (ok, text, field) => { said = { n: (said?.n ?? 0) + 1, field, ok, text } }
  const { field, value, t } = message
  if (message.do === 'tab') {
    tab = message.tab === 'about' ? 'about' : 'play'
    said = null
  } else if (message.do === 'set') {
    const { change, why } = about.setField(engine.known(), field, value, engine.language())
    if (change) engine.learn(change)
    answer(!!change, change ? (value.trim() ? words.saved : words.cleared) : words.why[why], Object.hasOwn(about.FIELDS, field) ? field : '')
  } else if (message.do === 'forget' && typeof t === 'number') {
    engine.learn(about.forgetNote(engine.known(), t))
    answer(true, words.cleared)
  } else if (message.do === 'forgetAll') {
    engine.learn(about.forgetAll(engine.known()))
    wipe()
    answer(true, words.gone)
  }
  updatePanel()
}
// Once in a few hours he brings up something you told him about yourself.
let nextAbout = Date.now() + (1 + Math.random() * 3) * 3600_000
function bringUp() {
  if (Date.now() < nextAbout || now().rhythm === 'lelap') return false
  nextAbout = Date.now() + (3 + Math.random() * 4) * 3600_000
  const values = about.valuesOf(engine.known(), engine.language())
  const options = [['food', 'aboutFood'], ['work', 'aboutWork'], ['hobby', 'aboutHobby']].filter(([name]) => values[name])
  if (!options.length) return false
  const [name, line] = options[Math.floor(Math.random() * options.length)]
  engine.speak(line, { x: values[name] })
  return true
}
function menu() {
  const items = !here
    ? [{ label: label('Panggil Alex ke sini', 'Call Alex over'), click: () => { anyway = true; presence.claim('out'); look() } }]
    : [
        { label: label('Ngobrol dan tombol', 'Chat and buttons'), click: () => { if (hidden) setHidden(false); mini = false; chat(true) } },
        { label: label('Ruang ngobrol', 'Chat room'), click: () => openRoom() },
        { label: label('Soal lu', 'About you'), click: () => { if (hidden) setHidden(false); if (folded()) press('fold'); form({ do: 'tab', tab: 'about' }); mini = false; chat(true) } },
        { label: label('Diem dulu', 'Stay still'), type: 'checkbox', checked: still, click: () => stayStill(!still) },
        { label: label('Main', 'Play'), submenu: [
          { label: label('Lempar bola', 'Throw the ball'), click: () => ask('ball') },
          { label: label('Petak umpet', 'Hide and seek'), click: () => ask('hide') },
          { label: label('Laser', 'Laser'), click: () => ask('laser') },
          { label: label('Kasih camilan', 'Give a treat'), click: () => ask('treat') },
          { label: label('Kasih minum', 'Give him water'), click: () => ask('drink') },
          { label: label('Udahan', 'Stop the game'), enabled: !!game, click: () => ask('stop') },
        ] },
        { label: label('Tingkah', 'Tricks'), submenu: Object.entries(TRICKS).filter(([name]) => name !== 'drink').map(([name, t]) => ({ label: label(t[0], t[1]), click: () => ask(name) })) },
        { label: label('Ukuran', 'Size'), submenu: [
          { label: label('Lebih besar', 'Bigger'), enabled: body.dot < biggest(), click: () => changeSize('bigger') },
          { label: label('Lebih kecil', 'Smaller'), enabled: body.dot > DOT.min, click: () => changeSize('smaller') },
          { label: label('Normal', 'Normal'), click: () => changeSize('normal') },
        ] },
        ...(mischief.possible ? [{ label: label('Boleh geser ikon', 'May nudge icons'), type: 'checkbox', checked: mischief.on, click: () => setMischief(!mischief.on) }] : []),
        ...(mischief.moved ? [{ label: label('Balikin ikon', 'Put icons back'), click: () => obey('putback') }] : []),
        { label: label('Ngumpet kalau ada yang layar penuh', 'Hide when something is fullscreen'), type: 'checkbox', checked: engine.desktop().fullscreen !== false, click: () => { engine.keep({ fullscreen: engine.desktop().fullscreen === false }); watchScreens() } },
        { label: hidden ? label('Munculkan', 'Show') : label('Sembunyikan', 'Hide'), click: () => setHidden(!hidden) },
        { label: label('Suruh pulang', 'Send him home'), click: () => { presence.claim('home'); look() } },
        ...(presence.otherAlive('claude') ? [{ label: label('Suruh ke Claude Code', 'Send him to Claude Code'), click: () => { presence.claim('claude'); look() } }] : []),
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
  const quiet = silent || covered !== null
  if (hidden && covered === null) setHidden(false) // a reminder is worth coming back for, but not in front of a film
  if (WINDOWS) return tray.displayBalloon({ title: 'Alex', content: text, noSound: quiet }) // toasts need an installed shortcut
  const news = new Notification({ title: 'Alex', body: text, silent: quiet })
  news.on('click', () => { if (hidden) setHidden(false); chat(true) })
  news.show()
}

// ---------- mouse ----------
let grip = null
let wasOpen = false
let closedAt = 0
const HANDLERS = {
  hover,
  scroll: way => { if (here && !leaving && body.name !== 'hide') onScroll(way) },
  menu: () => menu().popup({ window: pet }),
  grab() {
    if (leaving || body.name === 'leave') return
    // Read before the click can take focus off the panel and close it, or that same click would open it again.
    wasOpen = chatting || Date.now() - closedAt < 400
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
      lift()
    }, 30)
  },
  release() {
    if (!grip) return
    grip = null
    if (body.name === 'held') putDown()
    else if (!poked()) {
      const up = woken()
      chat(up || !wasOpen)
    }
    updatePanel()
  },
  say: text => { if (mini) ROOM_HANDLERS.say(text); else if (typeof text === 'string' && here) hear(text) },
  close: why => { if (chatting) { if (why === 'blur') closedAt = Date.now(); chat(false) } },
  act: press,
  about: form,
  top: y => { if (Number.isFinite(y)) edge = y },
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
  anyway = true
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
    else lyingPointer(name, e.sender)
  })
  for (const [name, f] of Object.entries(ROOM_HANDLERS)) ipcMain.on(name, (e, value) => { if ((room && e.sender === room.webContents) || (mini && !HANDLERS[name] && e.sender === panel.webContents)) f(value) })

  body = new Body({ area, outer, cursor: () => screen.getCursorScreenPoint(), onChange: onBody })
  engine = startEngine({
    onFrame,
    onReminder,
    onSaid,
    onForget: () => wipe(true),
    wall: () => body.wall(),
    onFetch: fetchThing,
    onMove(to) {
      if (to === 'sini' && hidden) setHidden(false)
      const how = { sini: 'near', near: 'near', gelinding: 'roll' }[to] ?? 'away'
      // Called or sent off: now and then the long way round, out of the distance.
      if (how === 'roll' || to === 'near' || engine.mind().calm || Math.random() > 0.35) return body.start(how, true)
      const pointer = screen.getCursorScreenPoint().x - body.W / 2
      body.start('farRun', true, how === 'near' ? pointer : undefined)
    },
    busy: () => !!body.antic,
    onExit() {
      // Not inside before-quit: Electron forgets a quit that starts while it is cancelling another one.
      const done = () => { quitting = true; watcher?.stop(); presence.close(); setImmediate(() => app.quit()) }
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
