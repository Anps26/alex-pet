// Between the desktop and home: when he goes home to eat, drink or sleep, and when he simply drops off where he is.
// Only decisions; main.js does the walking. Kept in ~/.alex-pet.json under `desktop`: { trips: { day, n, t }, homebody }.
// What he went for travels in `needs.trip` = { for: 'food' | 'water' | 'nap', t }; see needs.js.
const needs = require('./needs')
const { SCENES } = require('./naps')
const { now: clock } = require('./schedule')

const HOUR = 3600_000
const TRIPS = 3 // a day at most ...
const APART = 1.5 * HOUR // ... and never right after one another
const SLEEPY = 22 // energy
const NAPS = 2 // odd places to sleep, a day
const DROWSY = 40 // energy; by day he has to be this tired for them
const ODD = 1 / 4 // when he is sleepy enough to go home: drops off on the way instead

const today = now => new Date(now).toDateString()
const count = (kept, now) => (kept && typeof kept === 'object' && kept.day === today(now) && Number.isFinite(kept.n) ? kept : { day: today(now), n: 0, t: Number.isFinite(kept?.t) && kept.t <= now ? kept.t : 0 })
const oneMore = (kept, now = Date.now()) => ({ day: today(now), n: count(kept, now).n + 1, t: now })

// What he would go home for, or null.
const reason = (stored, energy, now = Date.now()) => needs.lowest(needs.levels(stored, now), needs.HELPS) ?? (energy < SLEEPY ? 'nap' : null)
// home = the terminal is open. Told to stay here he stays, until you say otherwise.
function mayGo({ trips, homebody }, home, now = Date.now()) {
  const c = count(trips, now)
  return home && homebody !== true && c.n < TRIPS && now - c.t >= APART
}
// The name of a scene, or null. Asked now and then while nobody needs him.
function dropsOff({ naps }, energy, now = Date.now(), random = Math.random, { rhythm, slot } = clock(now)) {
  const c = count(naps, now)
  const late = rhythm === 'lelap' || slot === 'malam' || slot === 'tengahMalam'
  if (c.n >= NAPS || now - c.t < 2 * HOUR || (!late && energy > DROWSY)) return null
  // Late at night he keeps you company; everything else fits any hour.
  const list = late ? ['keepCompany', 'keepCompany', ...SCENES] : SCENES.filter(n => n !== 'keepCompany')
  return list[Math.floor(random() * list.length)]
}

module.exports = { APART, NAPS, ODD, SLEEPY, TRIPS, dropsOff, mayGo, oneMore, reason }
