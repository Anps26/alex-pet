// How full he is: food and water, 0..100, kept in ~/.alex-pet.json under `needs` ({ food, water, t, told }).
// `trip` = { for: 'food' | 'water' | 'nap', t }: he is on his way home for that (see commute.js). Whoever has him then deals with it.
// Only the levels at time `t` are stored; what is left now follows from the clock, so it goes on while the app is closed.
// Nothing happens to him when they are low. He mentions it once in a while, and later he helps himself to a little.
const HOUR = 3600_000
const DROP = { food: 5, water: 7 } // per hour
const AWAY = 8 * HOUR // however long nobody looked: never more than this goes off at once
const LOWEST = 5
const LOW = 35 // he mentions it
const HELPS = 25 // he goes and gets something himself ...
const SELF = { by: 30, upTo: 60 } // ... which only fills it part of the way
const QUIET = 4 * HOUR // between two remarks, over restarts too

const fine = v => typeof v === 'number' && Number.isFinite(v)
const within = v => Math.max(LOWEST, Math.min(100, v))

// Whatever is in the file, made usable, as of now.
function levels(stored, now = Date.now()) {
  const { food, water, t, told } = stored && typeof stored === 'object' ? stored : {}
  const gone = fine(t) ? Math.max(0, Math.min(AWAY, now - t)) / HOUR : 0 // a clock set back changes nothing
  const left = (v, name) => within((fine(v) ? within(v) : 80) - gone * DROP[name])
  return { food: left(food, 'food'), water: left(water, 'water'), t: Math.max(now, fine(t) ? t + 1 : 0), told: fine(told) ? Math.min(told, now) : 0 }
}
// Given by the owner: full again. By himself: a part.
function filled(stored, name, byHimself = false, now = Date.now()) {
  const n = levels(stored, now)
  return { ...n, [name]: byHimself ? Math.max(n[name], Math.min(SELF.upTo, n[name] + SELF.by)) : 100 }
}
// The one he would mention now, or null.
function remark(stored, now = Date.now()) {
  const n = levels(stored, now)
  return now - n.told < QUIET ? null : lowest(n, LOW)
}
const lowest = (n, below) => (Math.min(n.food, n.water) >= below ? null : n.food < n.water ? 'food' : 'water')

// Off home for it. The one at home answers it: fills up, and leaves `trip` out.
const sentHome = (stored, what, now = Date.now()) => { const n = levels(stored, now); return { ...n, trip: { for: what, t: n.t } } }

module.exports = { sentHome, DROP, AWAY, HELPS, HOUR, LOW, LOWEST, QUIET, SELF, filled, levels, lowest, remark }
