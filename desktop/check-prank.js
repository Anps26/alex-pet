// node check-prank.js: the whole app (main.js) with a stand-in for Electron and Finder, ten times as fast.
// `node check-prank.js windows` checks how the Windows package starts, without a Windows computer.
// While he is busy with an icon everything that could disturb him is thrown at him. The check fails if one other frame shows.
const assert = require('assert')
const { EventEmitter } = require('events')
const fs = require('fs')
const Module = require('module')
const os = require('os')
const path = require('path')

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'alex-prank-'))
process.env.HOME = process.env.USERPROFILE = home // never touches the real data
const FAST = 10
const [realTimeout, realInterval, realNow] = [setTimeout, setInterval, Date.now]
const began = realNow()
let skipped = 0 // hours go by at once
Date.now = () => began + (realNow() - began) * FAST + skipped
global.setTimeout = (f, ms = 0, ...a) => realTimeout(f, ms / FAST, ...a)
global.setInterval = (f, ms = 0, ...a) => realInterval(f, ms / FAST, ...a)
const wait = ms => new Promise(done => setTimeout(done, ms))
const until = async (test, what, limit = 90_000) => {
  for (const start = Date.now(); !test();) {
    assert(Date.now() - start < limit, `never: ${what}`)
    await wait(30)
  }
}

// ---------- stand-ins ----------
const cursor = { x: 5, y: 5 }
const windows = []
const notes = []
class BrowserWindow extends EventEmitter {
  constructor(options) {
    super()
    this.bounds = { x: 0, y: 0, width: options.width, height: options.height }
    this.visible = false
    this.webContents = Object.assign(new EventEmitter(), { sent: [], isLoading: () => false, send: (name, value) => { this.webContents.sent.push([name, value]); this.webContents.emit(name, value) } })
    windows.push(this)
  }
  loadFile(file) { this.page = path.basename(file); return Promise.resolve() }
  getBounds() { return { ...this.bounds } }
  setBounds(b) { this.bounds = { ...this.bounds, ...b } }
  isVisible() { return this.visible }
  showInactive() { this.visible = true }
  show() { this.visible = true }
  hide() { this.visible = false }
  isDestroyed() { return !!this.gone }
  destroy() { this.visible = false; this.gone = true }
  isMinimized() { return !!this.small }
  minimize() { this.small = true; this.emit('minimize') }
  restore() { this.small = false }
  isFocused() { return !!this.focused }
  focus() { this.focused = true }
  blur() { this.focused = false }
  close() { this.visible = this.focused = false; this.emit('closed') }
}
for (const name of ['setAlwaysOnTop', 'setIgnoreMouseEvents', 'setVisibleOnAllWorkspaces', 'setFocusable', 'setSkipTaskbar', 'setMinimumSize']) BrowserWindow.prototype[name] = () => {}
const display = { id: 1, bounds: { x: 0, y: 0, width: 1600, height: 1000 }, workArea: { x: 0, y: 25, width: 1600, height: 900 } }
const displays = [display]
const asWindows = process.argv[2] === 'windows'
if (asWindows) Object.defineProperty(process, 'platform', { value: 'win32' })
let login = null
const app = Object.assign(new EventEmitter(), {
  setLoginItemSettings: s => { login = s }, getLoginItemSettings: s => ({ openAtLogin: !!login?.openAtLogin && String(login.args) === String(s.args) }),
  disableHardwareAcceleration() {}, setAppUserModelId() {}, requestSingleInstanceLock: () => true, isPackaged: asWindows, dock: { hide() {} },
  whenReady: () => Promise.resolve(), getPath: () => home, quit: () => app.emit('before-quit', { preventDefault() {} }), exit() {}, focus() {},
})
const screen = Object.assign(new EventEmitter(), { getDisplayNearestPoint: p => displays.find(({ bounds: b }) => p.x >= b.x && p.x < b.x + b.width) ?? display, getAllDisplays: () => displays, getCursorScreenPoint: () => ({ ...cursor }) })
const powerMonitor = Object.assign(new EventEmitter(), { getSystemIdleTime: () => 0 })
const ipcMain = new EventEmitter()
let tray
const electron = {
  app, BrowserWindow, ipcMain, powerMonitor, screen,
  powerSaveBlocker: { start: () => 1, stop() {} },
  Menu: { buildFromTemplate: items => ({ items, popup() {} }) },
  Notification: class extends EventEmitter { constructor(note) { super(); notes.push(note) } show() {} },
  Tray: class extends EventEmitter { constructor() { super(); tray = this } setToolTip() {} popUpContextMenu(menu) { this.menu = menu } },
  nativeImage: { createFromBitmap: () => ({}) },
  session: { defaultSession: { webRequest: { onBeforeRequest() {} }, setPermissionRequestHandler() {} } },
}
const desk = [300, 600, 900, 1200].flatMap(x => [200, 480].map(y => ({ name: `${x},${y}`, x, y })))
const start = JSON.stringify(desk)
const icons = {
  list: async () => desk.map(i => ({ ...i })),
  move: async (name, x, y) => { Object.assign(desk.find(i => i.name === name), { x, y }); return true },
  hold: async name => {
    const icon = desk.find(i => i.name === name)
    await wait(300)
    return { at: { ...icon }, to: async (x, y) => { await wait(60); Object.assign(icon, { x, y }) }, letGo: async () => ({ x: icon.x, y: icon.y }) }
  },
}
let look = null // tells the app which windows there are
let terminals = 0 // how many were opened
const load = Module._load
Module._load = function (name, ...rest) {
  if (name === 'electron') return electron
  if (name === './icons-mac') return { macIcons: () => icons, macFullscreen: async () => false }
  if (name === './fullscreen') return { ...load.call(this, name, ...rest), watchWindows: f => { look = f; return { stop() { look = null } } } }
  if (name === './icons-windows') return { windowsIcons: () => icons }
  if (name === './terminal-windows' && asWindows) return { ...load.call(this, name, ...rest), openTerminal: () => { terminals++; return true } }
  return load.call(this, name, ...rest)
}

// ---------- watching every frame ----------
const { Body } = require('./body')
let body
let stepping = false
let mine = new Set() // the pictures the prank itself has drawn
const wrong = []
const { step, show, start: startAntic } = Body.prototype
Body.prototype.start = function (...a) { body = this; return startAntic.apply(this, a) }
Body.prototype.step = function () {
  const before = stepping
  stepping = this.name === 'pushIcon'
  try { return step.call(this) } finally { stepping = before }
}
Body.prototype.show = function (...a) {
  show.apply(this, a)
  if (!this.sealed) return
  if (!stepping || this.name !== 'pushIcon') wrong.push(`a frame from outside: ${new Error().stack.split('\n')[2]}`)
  mine.add(this.picture)
}

async function main() {
  const { createPresence } = require(path.join(require('./lib-path').LIB, 'presence'))
  fs.writeFileSync(path.join(home, '.alex-pet.json'), JSON.stringify({ bahasa: 'id', pemilik: { nama: 'Sam', panggil: '' } }))
  // A fixed answer now and then, so that the check does not depend on chance.
  const J = require(path.join(require('./lib-path').LIB, 'jawaban'))
  const { obrol } = J
  let fixed = null
  J.obrol = (...a) => (fixed ? { kata: fixed, serius: true } : obrol(...a))
  require('./main')
  await until(() => windows.length > 1 && body, 'comes out')
  const [pet, panel] = windows
  pet.webContents.on('picture', picture => { if (body.sealed && !mine.has(picture)) wrong.push('another picture was sent') })
  panel.webContents.on('frame', f => { if (body.sealed && (f.text || f.bar || f.list)) wrong.push(`a balloon: ${f.text}`) })
  const send = (name, value) => ipcMain.emit(name, { sender: pet.webContents }, value)
  const menu = () => { tray.emit('click'); return tray.menu.items.flatMap(i => i.submenu ?? [i]).filter(i => i.click) }
  const prank = async () => {
    await until(() => !body.antic, 'has his hands free')
    mine = new Set()
    send('say', 'usil sekarang')
    await until(() => body.sealed, 'sets off')
  }
  const moving = () => until(() => JSON.stringify(desk) !== before, 'the icon moves')
  let before = start
  const over = body => () => { cursor.x = Math.round(body.x + body.W / 2); cursor.y = Math.round(body.y + body.H - 8 * body.dot) }

  // The buttons: a click opens them, each one does its thing, Esc closes them.
  const board = () => panel.webContents.sent.filter(([name]) => name === 'frame').at(-1)[1]
  await until(() => !body.antic, 'has arrived')
  send('grab'); send('release')
  assert(board().chatting && board().board.buttons.every(b => !b.off || b.name === 'bigger'), 'buttons are there')
  const stored = () => JSON.parse(fs.readFileSync(path.join(home, '.alex-pet.json'))).desktop?.folded
  send('act', 'fold')
  assert(board().chatting && board().board.folded, 'folded: only the chat bar')
  send('close'); send('grab'); send('release')
  assert(board().board.folded, 'and it stays that way')
  await until(() => stored() === true, 'is written down')
  send('act', 'fold')
  assert(!board().board.folded)
  const was = body.dot
  send('act', 'smaller')
  assert(body.dot === was - 1 && board().board, 'smaller, and the panel stays')
  send('act', 'bigger')
  send('act', 'pet')
  assert(body.name === 'petted' && board().chatting)
  send('act', 'nonsense')
  send('act', '__proto__')
  // The ball is at home: he walks off for it first, and then it is here.
  const things = () => JSON.parse(fs.readFileSync(path.join(home, '.alex-pet-presence', 'items.json')))
  send('act', 'ball')
  assert(body.name === 'fetch' && !board().chatting, 'off to get it')
  await until(() => body.name === 'playBall', 'is back with the ball and plays')
  assert(things().items.ball.at === 'out' && !things().carrying, 'one ball, on the desktop')
  assert(!board().chatting, 'off after the ball, and out of the way')
  send('grab'); send('release')
  assert(board().board.buttons.find(b => b.name === 'ball').on)
  send('act', 'ball')
  assert(body.name !== 'playBall', 'the same button stops it')
  // It stays on the floor, one of it, and can be thrown there.
  const toys = () => windows.filter(w => w.page === 'toy.html' && w.visible)
  await until(() => toys().length === 1 && !body.antic, 'the ball lies there')
  const ball = toys()[0]
  const touch = name => ipcMain.emit(name, { sender: ball.webContents })
  Object.assign(cursor, { x: 800, y: 300 })
  touch('grab')
  await until(() => Math.abs(ball.bounds.x - 800) < 40 && ball.bounds.y < 400, 'is in the hand')
  await wait(2500)
  assert(ball.bounds.y < 400, 'and stays in it')
  for (let i = 0; i < 6; i++) { cursor.x += 30; await wait(33) }
  touch('release')
  const thrownFrom = things().items.ball.x
  await until(() => things().items.ball.x !== thrownFrom, 'where it comes to rest is written down')
  const rests = things().items.ball
  assert.strictEqual(rests.at, 'out')
  await wait(2500)
  assert(Math.abs(ball.bounds.x - rests.x) <= 1 && toys().length === 1, 'and there it lies')
  Object.assign(cursor, { x: 5, y: 5 })
  send('grab'); send('release')
  send('act', 'doze')
  assert.strictEqual(body.name, 'doze')
  send('grab'); send('release')
  assert(board().chatting)
  send('close')
  assert(!board().chatting)

  // Food and water: from you it is full again, and it is written down.
  const known = () => JSON.parse(fs.readFileSync(path.join(home, '.alex-pet.json')))
  await until(() => known().needs, 'keeps count')
  await until(() => !body.antic, 'is done')
  const closeness = known().dekat?.poin ?? 0
  send('grab'); send('release')
  assert.deepStrictEqual(board().board.meters.map(m => m.name), ['energy', 'food', 'water'])
  send('act', 'drink')
  assert(body.name === 'drink' && !board().chatting)
  await until(() => known().needs.water > 99, 'has had water')
  assert(known().dekat.poin >= closeness)
  await until(() => !body.antic, 'is done drinking')
  const { openHistory } = require(path.join(require('./lib-path').LIB, 'history'))
  const saved = () => openHistory().page(null, 500).messages
  send('say', 'kasih minum')
  assert.strictEqual(body.name, 'drink')
  assert(!saved().length, 'a chat is not written down before he has told')
  await until(() => !body.antic, 'is done again')
  // How he is: in the panel, no hovering needed.
  send('grab'); send('release')
  if (!board().chatting) { send('grab'); send('release') }
  assert.strictEqual(board().board.meters.length, 3)
  send('close')
  // Nobody gave him anything for a long time: after a while he helps himself, and only to a part.
  for (let i = 0; i < 2; i++) { skipped += 7 * 3600_000; await wait(3000) }
  assert(!['lunchbox', 'pour'].includes(body.name), 'not at once')
  skipped += 45 * 60_000
  await until(() => ['lunchbox', 'pour'].includes(body.name), 'gets something himself')
  await until(() => Math.max(known().needs.food, known().needs.water) > 30, 'and has had it')
  assert(Math.max(known().needs.food, known().needs.water) <= 60, 'only a part')
  await until(() => !body.antic, 'is done with it')

  await until(() => saved().length, 'has told, and keeps the chats', 120_000)
  assert(known().historyTold && saved()[0].who === 'you' && saved()[0].text === 'kasih minum', 'from the very first word')
  // The tab about you: what is filled in is his real memory.
  send('grab'); send('release')
  send('about', { do: 'tab', tab: 'about' })
  assert(board().board.about.fields.length === 7)
  for (const odd of [null, 5, {}, { do: 'set' }, { do: 'set', field: '__proto__', value: 'x' }, { do: 'set', field: 'name', value: 7 }, { do: 'forget', t: 'x' }]) send('about', odd)
  send('about', { do: 'set', field: 'call', value: 'kapten' })
  send('about', { do: 'set', field: 'food', value: 'soto' })
  send('about', { do: 'set', field: 'birthday', value: 'kapan2' })
  assert(!board().board.about.said.ok)
  assert(known().pemilik.panggil === 'kapten' && known().pemilik.nama === 'Sam', 'in the shared file, the rest untouched')
  assert(known().ingatan.isi.some(c => /soto/.test(c.kata)))
  send('about', { do: 'forgetAll' })
  assert(known().pemilik.panggil === '' && known().ingatan.isi.length === 0 && !saved().length, 'the chats too')
  send('about', { do: 'tab', tab: 'play' })
  assert(!board().board.about)
  send('close')

  // A chat: kept once he has said so, and the bar comes back by itself when he asks something.
  await until(() => !body.antic, 'has nothing to do')
  const talkTo = async (text, reply) => {
    fixed = reply
    send('say', text)
    fixed = null
    await wait(300)
  }
  const frames = () => panel.webContents.sent.filter(([name]) => name === 'frame').at(-1)[1]
  send('grab'); send('release')
  assert(panel.focused, 'opened by a click: ready to type')
  panel.focused = false
  send('close', 'blur')
  await talkTo('bos gua marah', '*nengok* mang eak? terus terus')
  assert(frames().chatting && frames().board.folded, 'the bar is back')
  assert(panel.visible && !panel.focused, 'without taking the keyboard')
  await wait(50_000)
  assert(!frames().chatting, 'and gone again when nobody uses it')
  assert.deepStrictEqual(saved().slice(-2).map(m => [m.who, m.text]), [['you', 'bos gua marah'], ['alex', '*nengok* mang eak? terus terus']])
  await talkTo('oke', '*manggut* sip')
  assert(!frames().chatting, 'nothing asked, no bar')
  await talkTo('bos gua marah lagi', 'terus?')
  send('close')
  await wait(3000)
  assert(!frames().chatting, 'closed is closed')
  await talkTo('dan lagi', 'terus?')
  panel.focused = true // clicked, to type
  await wait(60_000)
  assert(frames().chatting, 'stays while it is used')
  send('act', 'fold')
  assert(!frames().board.folded && known().desktop.folded !== true, 'the small arrow opens the buttons, and that is all')
  panel.focused = false
  send('close', 'blur')
  const count = saved().length
  await talkTo('password gua kucing123', 'jangan ditulis di sini')
  assert.strictEqual(saved().length, count, 'a password is not kept')

  // The chat, small: the panel stretched.
  const chatOf = w => ({
    got: name => w.webContents.sent.filter(([n]) => n === name).map(([, v]) => v),
    inside: (name, value) => ipcMain.emit(name, { sender: w.webContents }, value),
  })
  const small = chatOf(panel)
  const texts = list => list.map(m => m.text)
  send('say', 'buka chat')
  assert(frames().mini && frames().chatting && panel.visible && panel.focused && windows.at(-1).page !== 'room.html', 'the small one by default')
  assert.deepStrictEqual(texts(small.got('page').at(-1).messages), texts(saved().slice(-40)))
  assert(small.got('room').at(-1).status)
  small.inside('say', 'halo lex')
  assert(small.got('typing').includes(true) && small.got('message').some(m => m.text === 'halo lex'))
  await until(() => small.got('typing').at(-1) === false && small.got('message').at(-1).who === 'alex', 'answers in the chat')
  assert(saved().at(-1).who === 'alex' && frames().mini && !frames().text, 'and not in a balloon as well')
  small.inside('close', 'blur')
  assert(!frames().chatting && !frames().mini, 'closed')
  send('grab'); send('release')
  small.inside('act', 'room')
  assert(frames().mini, 'opens from the panel')
  small.inside('act', 'fold')
  assert(frames().chatting && !frames().mini && frames().board, 'and goes back to the buttons')
  small.inside('act', 'room')

  // The other size: the same messages, the same place, the same draft.
  small.inside('swap', { draft: 'belum sel', at: { i: 1, y: -4 } })
  await until(() => windows.at(-1).page === 'room.html' && windows.at(-1).visible, 'the window opens')
  let room = windows.at(-1)
  let { got, inside } = chatOf(room)
  assert(room.focused && !frames().chatting && !panel.visible && known().desktop.chatView === 'full')
  assert.deepStrictEqual([got('page')[0].draft, got('page')[0].at, texts(got('page')[0].messages)], ['belum sel', { i: 1, y: -4 }, texts(small.got('page').at(-1).messages)])
  await until(() => room.getBounds().width === 380 && room.getBounds().height === 580, 'has grown')
  inside('say', 'list')
  assert(got('message').at(-1).list && /manjat/.test(got('message').at(-1).text) && /keluar/.test(got('message').at(-1).text), 'the whole list at once')
  await talkTo('dan?', 'terus?')
  assert(!frames().chatting, 'no bar while the chat is open')
  await until(() => !body.antic, 'sits')
  inside('say', 'ngulet')
  assert.strictEqual(body.name, 'stretch', 'orders work there')
  inside('grab')
  inside('older')
  assert(got('page').length === 1, 'there is nothing older')
  await until(() => !body.antic, 'sits again')
  await wait(1000)
  const pages = small.got('page').length
  inside('swap', { draft: 'eh', at: null })
  await until(() => frames().mini && panel.visible, 'small again')
  await until(() => !room.visible, 'and the window is gone')
  assert(small.got('page').length === pages + 1 && small.got('page').at(-1).draft === 'eh' && small.got('page').at(-1).messages.at(-1).text === got('message').at(-1).text)
  assert(known().desktop.chatView === 'mini' && !small.got('frame').at(-1).grown)
  small.inside('swap', 'nonsense')
  assert(frames().mini)
  small.inside('swap', { draft: '', at: null })
  await until(() => windows.at(-1) !== room && windows.at(-1).visible, 'large again')
  room = windows.at(-1)
  room.close()

  // The last choice is remembered. Older ones on asking.
  for (let i = 0; i < 100; i++) openHistory().add('you', `n${i}`)
  send('grab'); send('release'); send('act', 'room')
  await until(() => windows.at(-1) !== room && windows.at(-1).visible, 'opens as a window')
  room = windows.at(-1)
  ;({ got, inside } = chatOf(room))
  for (let i = 0; i < 9; i++) inside('older')
  assert(got('page').length >= 3 && !got('page').at(-1).more)
  assert.deepStrictEqual(texts(got('page').reverse().flatMap(p => p.messages)), texts(saved()), 'older ones on asking')
  room.minimize()
  tray.emit('click')
  tray.menu.items.find(i => /Ruang/.test(i.label)).click()
  assert(!room.small && windows.at(-1) === room, 'the same one comes back')
  // Deleted from the room, and by asking him.
  inside('wipe')
  assert(got('wiped')[0] === true && !saved().length)
  await talkTo('halo', 'hai')
  assert(saved().length === 2)
  inside('say', 'lupain semua')
  await until(() => got('wiped').length === 2, 'is wiped')
  assert(!saved().some(m => m.text === 'halo'))
  inside('say', 'tutup chat')
  assert(!room.visible)

  // Something fills the screen: he walks off, and comes back afterwards.
  const film = { pid: 77, name: 'Film', layer: 0, ...display.bounds, solid: 1 }
  const show = (...list) => look({ front: 77, windows: list })
  const mail = { ...film, name: 'Mail', y: 25, height: 900 }
  await until(() => !body.antic, 'has nothing to do')
  show(mail)
  assert(body.name !== 'leave' && pet.visible, 'an ordinary big window')
  show(film)
  assert.strictEqual(body.name, 'leave')
  const again = setInterval(() => look?.(filling), 2000)
  let filling = { front: 77, windows: [film] }
  await until(() => !pet.visible, 'is gone')
  fs.writeFileSync(path.join(home, '.alex-pet.json'), JSON.stringify({ ...known(), pengingat: [{ t: Date.now() + 1000, isi: 'minum' }] }))
  await until(() => notes.length, 'the reminder still comes', 40_000)
  assert(notes[0].silent && !pet.visible && !panel.visible, 'quietly')
  notes.length = 0
  filling = { front: 77, windows: [mail] }
  await until(() => pet.visible, 'is back')
  await until(() => !body.antic, 'has arrived')
  filling = { front: 77, windows: [film] }
  await until(() => !pet.visible, 'is gone again')
  const item = name => { tray.emit('click'); return tray.menu.items.find(i => name.test(i.label)) }
  item(/Munculkan/).click()
  await wait(8000)
  assert(pet.visible, 'called on purpose he stays')
  filling = { front: 77, windows: [mail] }
  await wait(4000)
  // Another display: the one with the film is the only one he leaves.
  displays.push({ id: 2, bounds: { x: 1600, y: 0, width: 1600, height: 1000 }, workArea: { x: 1600, y: 25, width: 1600, height: 900 } })
  filling = { front: 77, windows: [{ ...film, x: 1600 }] }
  await wait(5000)
  assert(pet.visible && body.name !== 'leave', 'the other display')
  displays.pop()
  filling = { front: 77, windows: [film] }
  await until(() => !pet.visible, 'is gone once more')
  item(/layar penuh/).click()
  await until(() => pet.visible, 'switched off: he is back')
  assert(!look && known().desktop.fullscreen === false)
  item(/layar penuh/).click()
  assert(look && known().desktop.fullscreen === true)
  clearInterval(again)
  await until(() => !body.antic, 'has arrived again')

  // The engine knows these too (or will); here it is the run through the distance.
  for (const text of ['tancap gas', 'floor it', 'lari sini', 'run away']) {
    await until(() => !body.antic, 'has nothing to do')
    send('say', text)
    assert.strictEqual(body.name, 'farRun', text)
  }

  // Teased: shaken in the hand, let go, then clicked again and again. Petting makes up for it.
  await until(() => !body.antic, 'has nothing to do')
  over(body)()
  const poke = n => { for (let i = 0; i < n; i++) { send('grab'); send('release') } }
  send('grab')
  cursor.y -= 60
  await until(() => body.name === 'held', 'is lifted')
  let news = null
  const { Tease } = require('./tease')
  const { annoy } = Tease.prototype
  Tease.prototype.annoy = function (...a) { return (news = annoy.apply(this, a)) }
  const { x } = cursor
  for (let i = 0; i < 400 && !news; i++) { cursor.x = x + (i % 8 < 4 ? 80 : -80); await wait(5) }
  assert(news, 'notices that he is shaken')
  send('release')
  assert.strictEqual(body.name, 'letGo')
  await until(() => !body.antic, 'is down')
  send('say', 'maaf')
  news = null
  poke(3)
  assert(body.name !== 'grudge' && board().chatting)
  poke(1)
  assert(body.name === 'grudge' && news === 1 && !board().chatting, 'one click too many')
  poke(4)
  assert.strictEqual(news, 2, 'crosser')
  poke(1)
  assert(body.name === 'grudge' && board().chatting, 'you can still open the panel, he goes on sulking')
  send('act', 'pet')
  assert.strictEqual(body.name, 'petted')
  send('close')
  await until(() => !body.antic, 'has forgiven')
  poke(4)
  assert.strictEqual(news, 1, 'forgiven, starts from the beginning')
  send('say', 'maaf')
  await until(() => !body.antic, 'sulks to the end')

  // Picked up half way.
  await prank()
  await moving()
  over(body)()
  send('grab')
  cursor.y -= 60
  await until(() => body.name === 'held', 'can be picked up')
  assert(!body.sealed)
  send('release')
  await until(() => !body.antic, 'falls')

  // The screen is locked half way.
  before = JSON.stringify(desk)
  await prank()
  await moving()
  powerMonitor.emit('lock-screen')
  assert(!body.sealed, 'stops when the screen is locked')
  powerMonitor.emit('unlock-screen')

  // Asleep where he should not be: a click wakes him, and he denies it. The panel opens all the same.
  await until(() => !body.antic, 'has nothing to do')
  body.start('boxNap', true)
  await until(() => body.asleep, 'has dropped off')
  send('grab'); send('release')
  assert(body.name === 'caught' && board().chatting)
  await until(() => !body.antic, 'was not asleep')
  // Nobody touches the open panel for a while: he lies down on it, and it stays where it is.
  ipcMain.emit('top', { sender: panel.webContents }, panel.bounds.height - 230)
  body.x = panel.bounds.x + panel.bounds.width / 2 - 24 * body.dot
  let drapes = false
  powerMonitor.getSystemIdleTime = () => 30
  skipped += 4 * 60_000
  for (let i = 0; i < 40 && !(drapes ||= body.name === 'drape'); i++) await wait(500)
  powerMonitor.getSystemIdleTime = () => 0
  if (drapes) { // only when he is not too lively
    const stays = { ...panel.bounds }
    await until(() => body.on === 'panel', 'is on the panel')
    assert.deepStrictEqual(panel.bounds, stays)
    assert(Math.abs(body.y + body.H - 4 * body.dot - (stays.y + stays.height - 230)) < 2, 'on its edge')
  }
  send('close')
  await until(() => !body.antic && body.y === body.floor(), 'is down')

  // Hungry, and the terminal is open: he goes home for it. Afterwards he may come back.
  const kitchen = createPresence('home')
  kitchen.tick()
  const open = setInterval(() => kitchen.tick(), 1000)
  const empty = async () => { // nobody feeds him for a day or so
    for (let i = 0; i < 3; i++) { skipped += 7 * 3600_000; await wait(3000) }
  }
  // He may be busy with something when an hour is skipped, so more than one goes by.
  const later = async (test, what) => { for (let i = 0; i < 12 && !test(); i++) { skipped += 45 * 60_000; for (let k = 0; k < 40 && !test(); k++) await wait(500) } assert(test(), `never: ${what}`) }
  const seen = []
  const watch = name => { const f = Body.prototype[name]; Body.prototype[name] = function (...a) { seen.push(name); return f.apply(this, a) } }
  ;['leave', 'snack', 'pour', 'lunchbox'].forEach(watch)
  // The ball that lies here goes along: he walks up to it first.
  const { random } = Math
  Math.random = () => (/bringHome/.test(new Error().stack) ? 0.9 : random())
  let picked = null
  const { leave } = Body.prototype
  Body.prototype.leave = function (way, take) {
    return leave.call(this, way, take && { ...take, pick: () => { picked = { off: Math.abs(this.x + this.W / 2 - things().items.ball.x), one: toys().length === 1 }; take.pick(); picked.floor = toys().length; picked.load = !!this.load } })
  }
  await empty()
  await later(() => !pet.visible, 'goes home')
  Math.random = random
  assert(picked?.off < body.W && picked.one, 'picks it up where it lies')
  assert(!picked.floor && picked.load, 'then it is in his paws and not on the floor')
  assert(things().carrying === 'ball')
  require(path.join(require('./lib-path').LIB, 'items')).createItems().putDown('home')
  assert(kitchen.mayShow() && !seen.includes('lunchbox') && !seen.includes('snack'))
  const { trip } = known().needs
  assert(['food', 'water'].includes(trip.for) && trip.t === known().needs.t, 'and it is written down what for')
  assert(known().desktop.trips.n === 1)
  // What the terminal does: shows him, fills up, forgets the errand, sends him out again.
  kitchen.setShowing(true)
  const { needs: were, ...others } = known()
  fs.writeFileSync(path.join(home, '.alex-pet.json'), JSON.stringify({ ...others, needs: { food: 90, water: 90, t: Date.now(), told: were.told } }))
  kitchen.setShowing(false)
  kitchen.claim('out')
  await until(() => pet.visible, 'comes back')
  await until(() => !body.antic, 'has arrived again')
  assert(known().needs.food > 60 && known().needs.water > 60 && !known().needs.trip, 'has had enough')
  // Told to stay, he stays, and sees to himself.
  send('say', 'di sini aja')
  await until(() => known().desktop.homebody === true, 'remembers it')
  seen.length = 0
  await empty()
  await later(() => seen.some(n => ['snack', 'pour'].includes(n)), 'helps himself here')
  assert(pet.visible && !seen.includes('leave'))
  send('say', 'boleh pulang kalau laper')
  await until(() => known().desktop.homebody === false, 'may go again')
  clearInterval(open)
  kitchen.close()

  // Everything else, from the moment he sets off until he is done.
  before = JSON.stringify(desk)
  const file = path.join(home, '.alex-pet.json')
  const terminal = createPresence('home')
  await until(() => !body.antic, 'is down again')
  await wait(4000)
  await prank()
  const data = JSON.parse(fs.readFileSync(file))
  fs.writeFileSync(file, JSON.stringify({ ...data, pengingat: [{ t: Date.now() + 4000, isi: 'minum' }] }))
  const { BUTTONS } = require('./board')
  const presses = Object.keys(BUTTONS)
  const says = ['lari', 'sini lex', 'main bola', 'manjat', 'gedein', 'diem dulu', 'main lagi', 'balikin ikon gua', 'halo lex', 'usil sekarang', 'jangan usil', 'boleh usil', 'joget', 'list']
  let rounds = 0
  while (body.sealed) {
    const i = rounds++
    over(body)()
    cursor.x += i % 2 ? 40 : -40 // petting
    send('hover')
    if (i % 3 === 0) send('scroll', i % 2 ? 1 : -1)
    if (i % 5 === 0) { send('grab'); send('release') } // a click: the chat box, nothing more
    if (i % 4 === 0) send('say', says[(i / 4) % says.length])
    if (i % 6 === 0) send('act', presses[(i / 6) % presses.length])
    if (i % 7 === 0) screen.emit('display-metrics-changed')
    if (i % 11 === 0) app.emit('second-instance')
    if (i === 5) for (const item of menu()) if (!/Keluar|Panggil|Nyala/.test(item.label)) item.click({ checked: true })
    if (i === 20) terminal.claim('home') // called back by the terminal
    assert(wrong.length || body.name === 'pushIcon' || !body.sealed)
    await wait(100)
  }
  assert.deepStrictEqual([...new Set(wrong)], [])
  assert(rounds > 60, `thrown at him ${rounds} times`)
  assert(mine.size > 60, `only ${mine.size} pictures in ${rounds} rounds`)
  assert.strictEqual(notes.length, 0, 'the reminder waited')
  await until(() => notes.length || !pet.visible, 'the reminder still comes', 40_000)
  await until(() => !pet.visible, 'has gone home, as he was told in between', 40_000)
  terminal.close()

  // Something serious is said: that comes before the prank.
  tray.emit('click')
  if (/Panggil/.test(tray.menu.items[0].label)) tray.menu.items[0].click()
  await until(() => pet.visible, 'is back', 60_000)
  for (const w of windows) if (w.page === 'room.html' && w.visible) w.close() // opened from the menu during the prank
  send('close')
  send('say', 'boleh usil')
  send('say', 'main lagi')
  send('say', 'udahan')
  await until(() => !body.antic, 'has nothing to do')
  before = JSON.stringify(desk)
  await prank()
  await moving()
  send('say', 'gua mau mati aja')
  assert(!body.sealed, 'stops for a serious talk')
  await wait(500)
  assert(panel.webContents.sent.filter(([name]) => name === 'frame').at(-1)[1].text, 'and answers')

  // Serious on his way to fetch something: he turns back and does not play. And he does not set off at all while it lasts.
  const { TRICKS } = require('./wishes')
  const boxPlease = () => { tray.emit('click'); tray.menu.items.flatMap(i => i.submenu ?? []).find(i => i.label === TRICKS.box[0]).click() }
  const it = require(path.join(require('./lib-path').LIB, 'items')).createItems()
  for (const item of [it.carrying(), 'box']) if (item && it.pickUp(item)) it.putDown('home')
  await until(() => !body.antic, 'is done')
  let calm = true // the clock here has skipped hours, his memory of the talk goes by the real one
  J.lagiSerius = () => calm
  boxPlease()
  assert(body.name !== 'fetch', 'not in a serious talk')
  calm = false
  boxPlease()
  assert.strictEqual(body.name, 'fetch', 'otherwise he does')
  await wait(1000)
  calm = true
  send('say', 'gua mau mati aja')
  assert(body.name !== 'fetch', 'turns back')
  for (let i = 0; i < 40; i++) { assert(!['fetch', 'box'].includes(body.name), body.name); await wait(300) }

  app.quit() // his icons go back
  await until(() => JSON.stringify(desk) === start, 'every icon is back')
  assert.deepStrictEqual([...new Set(wrong)], [])
  fs.rmSync(home, { recursive: true, force: true })
  console.log('ok: not one other frame')
  process.exit(0)
}
async function windowsStart() {
  const { wantsTerminal } = require('./terminal-windows')
  const real = load.call(module, './terminal-windows', module)
  // The command: no path in it, and the folder may have spaces and signs.
  let ran
  const folder = 'C:\\Users\\Sam & Co\\100% Alex (1)\\terminal'
  assert(real.openTerminal({ folder, exists: () => true, env: {}, run: (...a) => { ran = a; return { on() {}, unref() {} } } }))
  assert.strictEqual(ran[1].at(-1), '"start "Alex" /max .\\node.exe alex.js"')
  assert(ran[2].cwd === folder && ran[2].detached && ran[2].windowsVerbatimArguments)
  assert(!real.openTerminal({ folder, exists: () => false }), 'no terminal version there')
  const by = more => wantsTerminal({ windows: true, packaged: true, argv: ['Alex.exe'], alive: false, ...more })
  assert(by() && !by({ alive: true }) && !by({ argv: ['Alex.exe', '--login'] }) && !by({ windows: false }) && !by({ packaged: false }))

  const { createPresence } = require(path.join(require('./lib-path').LIB, 'presence'))
  const terminal = createPresence('home')
  const pet = () => windows.find(w => w.page === 'pet.html')
  require('./main')
  await until(() => terminals === 1, 'opens the terminal')
  app.emit('second-instance', {}, ['Alex.exe']) // an impatient second double click
  await wait(3000)
  assert(terminals === 1 && !pet().visible, 'he starts at home')
  terminal.claim('home') // what the terminal does when it opens
  assert(terminal.mayShow())
  terminal.setShowing(true)
  const beat = setInterval(() => terminal.tick(), 1000)
  await wait(25_000)
  assert(!pet().visible, 'and stays there')
  app.emit('second-instance', {}, ['Alex.exe'])
  await wait(1000)
  assert.strictEqual(terminals, 1, 'no second terminal while one is alive')
  terminal.setShowing(false)
  await until(() => pet().visible, 'comes to the desktop')
  terminal.setShowing(false)
  clearInterval(beat)
  terminal.close()
  await wait(5000)
  assert(pet().visible, 'the desktop stays when the terminal is closed')
  app.emit('second-instance', {}, ['Alex.exe', '--login'])
  assert.strictEqual(terminals, 1, 'not at login')
  app.emit('second-instance', {}, ['Alex.exe'])
  assert.strictEqual(terminals, 2, 'opened again: his home comes back')
  // This time it never opens: he comes out by himself.
  await until(() => !pet().visible, 'goes in', 20_000)
  await until(() => pet().visible, 'comes out when his home does not open', 30_000)
  tray.emit('click')
  tray.menu.items.find(i => /Nyala|Start at/.test(i.label)).click({ checked: true })
  assert.deepStrictEqual(login, { openAtLogin: true, args: ['--login'] })
  tray.emit('click')
  assert(tray.menu.items.find(i => /Nyala|Start at/.test(i.label)).checked)
  fs.rmSync(home, { recursive: true, force: true })
  console.log('ok: Windows start (simulated)')
  process.exit(0)
}
(asWindows ? windowsStart : main)().catch(e => { console.error(e); process.exit(1) })
