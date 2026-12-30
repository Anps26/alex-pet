// What fits which hour. The hours themselves are the engine's (kebiasaan.js, ucapan.js); nothing here changes them.
// Slots: subuh, pagi, siang, sore, malam, tengahMalam. Rhythm: aktif (dawn and dusk), santai (lounging by day), lelap (the den).
const path = require('path')
const { LIB } = require('./lib-path')
const { suasanaKini } = require(path.join(LIB, 'kucing'))

// Weights by rhythm. The third number is the energy he needs for it.
const RHYTHM = {
  aktif: [['stroll', 5], ['climb', 3, 45], ['hops', 2, 45], ['butterfly', 3, 40], ['chaseBall', 2, 50], ['hunt', 1.5, 45], ['roll', 1, 50], ['zoomies', 1.5, 60], ['peek', 2], ['pounce', 3, 40], ['tailChase', 1.5, 50], ['swat', 2, 35], ['yarn', 2, 35], ['box', 1.5], ['moonwalk', 1, 40], ['shake', 1], ['stretch', 1], ['farRun', 1, 50]],
  santai: [['stroll', 3], ['nap', 3], ['loaf', 3], ['groom', 3], ['stretch', 2], ['watch', 2], ['readBook', 1.5], ['vibe', 1.5], ['shades', 1.5], ['think', 1.5], ['box', 2], ['yarn', 1, 40], ['bubbles', 1.5], ['peek', 1], ['sneeze', 0.6], ['faint', 1], ['sulk', 0.8], ['pushup', 0.8, 40], ['climb', 1, 60], ['butterfly', 1, 60], ['swat', 1, 40]],
  lelap: [['doze', 5], ['dream', 3], ['loaf', 3], ['groom', 1.5], ['readBook', 1.5], ['think', 1.5], ['watch', 1], ['sulk', 0.5], ['stroll', 1.5], ['sneeze', 0.3]],
}
// On top of that, what belongs to the time of day.
const SLOTS = {
  subuh: [['stretch', 2], ['doze', 2], ['shake', 1]],
  pagi: [['stretch', 3], ['groom', 3], ['pushup', 1.5, 40], ['shake', 1]],
  siang: [['shades', 2], ['loaf', 1], ['nap', 1], ['bubbles', 1], ['faint', 1]],
  sore: [['vibe', 2], ['bubbles', 1], ['tailChase', 1, 50], ['moonwalk', 1, 40], ['readBook', 1]],
  malam: [['loaf', 1], ['vibe', 1], ['think', 1], ['readBook', 1]],
  tengahMalam: [['doze', 2], ['think', 2]],
}
const DAYLIGHT = ['butterfly', 'shades', 'bubbles'] // looks wrong in the dark
const NIGHT = ['malam', 'tengahMalam', 'subuh']

const now = (at = Date.now()) => { const { bagian, waktu } = suasanaKini(at); return { slot: bagian, rhythm: waktu } }
// Everything he may pick by himself at that hour, as [name, weight].
function choices(energy, { slot, rhythm }) {
  const all = new Map()
  for (const [name, weight, need = 0] of [...RHYTHM[rhythm], ...SLOTS[slot]]) {
    if (energy >= need && !(NIGHT.includes(slot) && DAYLIGHT.includes(name))) all.set(name, (all.get(name) ?? 0) + weight)
  }
  return [...all]
}
// usable(name) = false when what it needs is not here (items.js).
function pickAntic(energy, last, random = Math.random, when = now(), usable = () => true) {
  const list = choices(energy, when).filter(([name]) => name !== last && usable(name))
  let r = random() * list.reduce((n, [, weight]) => n + weight, 0)
  return (list.find(([, weight]) => (r -= weight) < 0) ?? list.at(-1))[0]
}

module.exports = { RHYTHM, SLOTS, DAYLIGHT, NIGHT, now, choices, pickAntic }
