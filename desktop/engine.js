// Runs the terminal version (mandiri/lib/alex.js) unchanged, with a stand-in terminal.
// Instead of the text it prints, we pick up what it is about to draw: sprite, balloon, energy bar, list page.
const fs = require('fs')
const os = require('os')
const path = require('path')
const vm = require('vm')
const { LIB } = require('./lib-path')
const { LINES, listRows, outing, pick } = require('./outing')
const { SharedStore } = require('./shared-store')

const COLUMNS = 40 // exactly his width: walking around is up to body.js
const ROWS = 24
const BALLOON = [40, 8] // splits long answers into balloons of at most 8 x 32 letters
const PAGE = 10 // lines per list page
const POLL = 3000

// Appended to the engine's own source, because its state lives in module variables.
const BRIDGE = `
;__bridge({
  settings: () => ({ language: bahasa, bell: simpanan.bel !== false }),
  mind: () => ({ energy: k.energi, meeting: !!kenalan, idle: !jawaban && !sesaat && !tirai && !kenalan && !menunggu && daftar === null && !menujuPengingat && babak_free() && (0, kucing_1.menganggur)(k) }),
  leaving: () => tirai?.arah === 'keluar',
  due: () => (0, pengingat_1.jatuhTempo)(pengingat, Date.now()).length > 0,
  speak: text => { jawaban = sesaat = null; bicara(text) },
  greet: text => { if (!tirai && !jawaban) k = (0, kucing_1.menyambut)((0, kucing_1.dimunculkan)(k), text) },
  say: (name, values) => { jawaban = sesaat = null; bicara((0, jawaban_1.kalimat)(name, pemakai(), values)) },
  tire: n => { k = { ...k, energi: Math.max(0, Math.min(100, k.energi + n)), lapar: n > 0 ? Math.max(0, k.lapar - 30) : k.lapar } },
  desktop: () => simpanan.desktop ?? {},
  keep: change => { simpanan.desktop = { ...simpanan.desktop, ...change }; simpan() },
  wake: () => { k = (0, kucing_1.dimunculkan)({ ...k, kesal: undefined }) },
  adopt: state => pakaiSimpanan(state),
})`.replace('babak_free()', '(0, kucing_1.babak)(ngoding, Date.now()) < 0')

// onFrame({ art, text, bar, list }), onMove('sini' | 'sono' | 'near' | 'gelinding'), onReminder({ text, silent }), onExit(), busy()
function startEngine({ onFrame, onMove, onReminder, onExit, busy }) {
  const file = path.join(os.homedir(), '.alex-pet.json')
  const store = new SharedStore(file)
  const lib = name => require(path.join(LIB, name))
  const talk = lib('jawaban')
  const frame = { art: null, text: '', bar: null, list: null }
  const timers = new Set()
  let energy = null
  let sent = {}
  let input = () => {}
  let bridge
  let stopped = false
  let paused = true
  let held = false // everything stands still for a moment
  let missed = []
  const language = () => (bridge.settings().language === 'en' ? 'en' : 'id')
  const calm = () => !!talk.lagiSerius(Date.now())

  // `kabarLatar` = he already mentioned his rooms. They are at home, so he need not here; the file keeps its own value.
  let toldAboutRooms
  const forEngine = state => {
    toldAboutRooms = state.kabarLatar
    return { ...state, kabarLatar: true }
  }

  const hooks = {
    // x is only non-zero while he walks through the edge of the stand-in terminal; body.js does that for real.
    './tirai': m => ({ ...m, potong: (art, x) => { if (x === 0) frame.art = art; return { gambar: [], kiri: 0 } } }),
    './ukuran': m => ({
      ...m,
      tataLetak: p => {
        frame.list = null
        frame.text = p.teks
        frame.bar = p.bar ? energy : null
        return { ...m.tataLetak({ ...p, teks: '' }), bentuk: 'desktop' } // rooms are only drawn for 'penuh'
      },
      bagiBalon: text => m.bagiBalon(text, ...BALLOON),
    }),
    './kucing': m => ({
      ...m,
      energiBar: (...a) => (energy = m.energiBar(...a)),
      maju: outing(m, { language, calm, busy }),
      mendekat: (...a) => { onMove('near'); return m.mendekat(...a) },
      disuruh: (k, to, ...rest) => {
        if (to !== 'rebah') onMove(to)
        return to === 'gelinding' ? m.menyapa(k, pick(lib('ucapan').GELINDING.mulai)) : m.disuruh(k, to, ...rest)
      },
    }),
    './ucapan': m => Object.defineProperties({ ...m }, { MASUK: { get: () => LINES[language()].arrive }, PAMIT: { get: () => LINES[language()].leave } }),
    './daftar': m => ({
      ...m,
      halamanDaftar: (lang, page) => {
        // His own list plus the desktop rows, cut into pages again.
        const all = m.halamanDaftar(lang, 0, 100, 1000).baris
        const rows = [...listRows(lang === 'en' ? 'en' : 'id'), ...all.slice(1, -1)]
        const jumlah = Math.ceil(rows.length / PAGE)
        const last = page + 1 >= jumlah
        const foot = lang === 'en' ? (last ? 'Enter: close' : `Enter: next page (${page + 1}/${jumlah})`) : last ? 'Enter: tutup' : `Enter: halaman berikutnya (${page + 1}/${jumlah})`
        if (page < jumlah) frame.list = [all[0], ...rows.slice(page * PAGE, (page + 1) * PAGE), foot]
        return { baris: frame.list, jumlah }
      },
    }),
    './jawaban': m => ({
      ...m,
      kalimat: (name, user, values) => {
        if (/^ingat-(?:pas|telat)/.test(name)) onReminder({ text: values.x.replaceAll('\0', ''), silent: !bridge.settings().bell || calm() })
        return m.kalimat(name, user, values)
      },
    }),
    // Who has him is main.js's business; inside this engine he is simply here.
    './presence': m => ({ ...m, desktopCommand: () => null }),
    // main.js has read the sentence already; what gets here is chat or an old command.
    './maksud': m => ({ ...m, readIntent: () => null }),
    fs: m => ({
      ...m,
      readFileSync: (f, ...a) => (f === file ? JSON.stringify(forEngine(store.load())) : m.readFileSync(f, ...a)),
      writeFileSync: (f, data, ...a) => {
        if (f !== file) return m.writeFileSync(f, data, ...a)
        store.save({ ...JSON.parse(data), kabarLatar: toldAboutRooms })
      },
    }),
  }
  const cache = {}
  const load = name => (cache[name] ??= (hooks[name] ?? (m => m))(name.startsWith('./') ? lib(name) : require(name)))
  const terminal = {
    platform: process.platform,
    env: process.env,
    stdout: { isTTY: true, columns: COLUMNS, rows: ROWS, write() {}, on() {}, getColorDepth: () => 24 },
    stdin: { isTTY: true, setRawMode() {}, setEncoding() {}, resume() {}, on: (_, f) => { input = f } },
    on() {},
    exit() { stop(); onExit() },
  }
  function emit() {
    if (stopped) return
    const changed = ['art', 'text', 'list'].some(k => frame[k] !== sent[k]) || frame.bar?.isi !== sent.bar?.isi || frame.bar?.persen !== sent.bar?.persen
    if (!changed) return
    sent = { ...frame }
    onFrame(sent)
  }
  const timer = (set, f, ms) => {
    const run = () => {
      if (stopped || paused) return
      if (held) return void (set === setTimeout && missed.push(run))
      f()
      emit()
    }
    const t = set(run, ms)
    timers.add(t)
    return t
  }
  function stop() {
    stopped = true
    timers.forEach(t => clearTimeout(t))
  }
  function sync() {
    const state = store.poll()
    if (state) bridge.adopt(forEngine(state))
  }

  const main = path.join(LIB, 'alex.js')
  const run = vm.compileFunction(fs.readFileSync(main, 'utf8') + BRIDGE, ['exports', 'require', 'process', 'setInterval', 'setTimeout', 'globalThis', '__bridge'], { filename: main })
  // An empty globalThis: the engine's update check finds no fetch and stays quiet. Nothing here uses the network.
  run({}, load, terminal, (f, ms) => timer(setInterval, f, ms), (f, ms) => timer(setTimeout, f, ms), {}, b => { bridge = b })
  timers.add(setInterval(sync, POLL))

  return {
    say(text) {
      input(`${String(text).replace(/[\x00-\x1f\x7f]+/g, ' ').slice(0, 300)}\r`)
      emit()
    },
    speak(kind, values = {}) {
      bridge.speak(pick(LINES[language()][kind]).replace(/\{(\w+)\}/g, (_, k) => values[k]))
      emit()
    },
    // A line of the terminal version (cadangan.ts), by name.
    line(name, values) {
      bridge.say(name, values)
      emit()
    },
    // An answer to his riddle, an introduction, or a topic he has a lot to say about: that comes first.
    answers: text => talk.dijawabMain(text),
    topic: text => talk.topikObrolan(text),
    tire: n => bridge.tire(n),
    wake: () => bridge.wake(),
    desktop: () => bridge.desktop(),
    keep: change => bridge.keep(change),
    greet: () => bridge.greet(pick(LINES[language()].arrive)),
    // Paused = he is not here. The file is still followed, so he comes back knowing what happened at home.
    pause(on) {
      paused = on
      store.announcing = !on
      sync()
      if (on) store.handOver()
    },
    // No thoughts, no words, no reminders until it is over; nothing gets lost. What he is saying stays as it is.
    hold(on) {
      held = on
      if (!on) missed.splice(0).forEach(run => run())
    },
    // The same tests the engine uses on what people say.
    serious: text => !!lib('bahaya').rawan(text) || !!lib('serius').cariSerius(text),
    quit: () => input('\x03'),
    mind: () => ({ ...bridge.mind(), calm: calm() }),
    due: () => bridge.due(),
    leaving: () => bridge.leaving(),
    language,
  }
}

module.exports = { startEngine }
