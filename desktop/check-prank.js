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
Date.now = () => began + (realNow() - began) * FAST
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
  hide() { this.visible = false }
}
for (const name of ['setAlwaysOnTop', 'setIgnoreMouseEvents', 'setVisibleOnAllWorkspaces', 'setFocusable', 'focus', 'blur', 'destroy']) BrowserWindow.prototype[name] = () => {}
const display = { bounds: { x: 0, y: 0, width: 1600, height: 1000 }, workArea: { x: 0, y: 25, width: 1600, height: 900 } }
const asWindows = process.argv[2] === 'windows'
if (asWindows) Object.defineProperty(process, 'platform', { value: 'win32' })
let login = null
const app = Object.assign(new EventEmitter(), {
  setLoginItemSettings: s => { login = s }, getLoginItemSettings: s => ({ openAtLogin: !!login?.openAtLogin && String(login.args) === String(s.args) }),
  disableHardwareAcceleration() {}, setAppUserModelId() {}, requestSingleInstanceLock: () => true, isPackaged: asWindows, dock: { hide() {} },
  whenReady: () => Promise.resolve(), getPath: () => home, quit: () => app.emit('before-quit', { preventDefault() {} }), exit() {},
})
const screen = Object.assign(new EventEmitter(), { getDisplayNearestPoint: () => display, getAllDisplays: () => [display], getCursorScreenPoint: () => ({ ...cursor }) })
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
let terminals = 0 // how many were opened
const load = Module._load
Module._load = function (name, ...rest) {
  if (name === 'electron') return electron
  if (name === './icons-mac') return { macIcons: () => icons, macFullscreen: async () => false }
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

  // Everything else, from the moment he sets off until he is done.
  before = JSON.stringify(desk)
  const file = path.join(home, '.alex-pet.json')
  const terminal = createPresence('home')
  await until(() => !body.antic, 'is down again')
  await wait(4000)
  await prank()
  const data = JSON.parse(fs.readFileSync(file))
  fs.writeFileSync(file, JSON.stringify({ ...data, pengingat: [{ t: Date.now() + 4000, isi: 'minum' }] }))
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
    if (i % 7 === 0) screen.emit('display-metrics-changed')
    if (i % 11 === 0) app.emit('second-instance')
    if (i === 5) for (const item of menu()) if (!/Keluar|Panggil|Nyala/.test(item.label)) item.click({ checked: true })
    if (i === 20) terminal.claim('home') // called back by the terminal
    assert(wrong.length || body.name === 'pushIcon' || !body.sealed)
    await wait(100)
  }
  assert.deepStrictEqual([...new Set(wrong)], [])
  assert(rounds > 60, `thrown at him ${rounds} times`)
  assert(mine.size > 60)
  assert.strictEqual(notes.length, 0, 'the reminder waited')
  await until(() => notes.length || !pet.visible, 'the reminder still comes', 40_000)
  terminal.close()

  // Something serious is said: that comes before the prank.
  tray.emit('click')
  if (/Panggil/.test(tray.menu.items[0].label)) tray.menu.items[0].click()
  await until(() => pet.visible, 'is back', 60_000)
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
