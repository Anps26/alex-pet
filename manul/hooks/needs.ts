// How full he is: food and water, 0..100, under `needs` in ~/.alex-pet.json. The same rules as mandiri/src/needs.ts and desktop/needs.js: keep them identical.
// Only the levels at time `t` are stored; what is left now follows from the clock. Nothing bad happens to him when they are low.

export type Need = 'food' | 'water'
export type Needs = { food: number; water: number; t: number; told: number }
const HOUR = 3600_000
const DROP = { food: 5, water: 7 } // per hour
const AWAY = 8 * HOUR // never more than this goes off at once
const LOWEST = 5
export const LOW = 35 // he mentions it
export const HELPS = 25 // he helps himself ...
const SELF = { by: 30, upTo: 60 } // ... to a part
const QUIET = 4 * HOUR // between two remarks, in all three places together

const fine = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const within = (v: number) => Math.max(LOWEST, Math.min(100, v))
export function levels(stored: unknown, now: number): Needs {
  const { food, water, t, told } = (stored && typeof stored === 'object' ? stored : {}) as Partial<Needs>
  const gone = fine(t) ? Math.max(0, Math.min(AWAY, now - t)) / HOUR : 0
  const left = (v: unknown, name: Need) => within((fine(v) ? within(v) : 80) - gone * DROP[name])
  return { food: left(food, 'food'), water: left(water, 'water'), t: Math.max(now, fine(t) ? t + 1 : 0), told: fine(told) ? Math.min(told, now) : 0 }
}
export function filled(stored: unknown, name: Need, byHimself: boolean, now: number): Needs {
  const n = levels(stored, now)
  return { ...n, [name]: byHimself ? Math.max(n[name], Math.min(SELF.upTo, n[name] + SELF.by)) : 100 }
}
export const lowest = (n: Needs, below: number): Need | null => (Math.min(n.food, n.water) >= below ? null : n.food < n.water ? 'food' : 'water')
export function remark(stored: unknown, now: number): Need | null {
  const n = levels(stored, now)
  return now - n.told < QUIET ? null : lowest(n, LOW)
}

// "lex nih makan", "kasih minum lex", "here is some water lex": his name is off already.
const FOOD = /^(?:makan(?: gih)?|(?:nih|ini) (?:makan|makanan|ikan|pika)|(?:kasih|isi|isiin)(?: lu)? (?:makan|makanan|ikan|pika|mangkuk makan)|(?:here is|heres|have|eat) (?:some |your |a )?(?:food|dinner|lunch|breakfast|fish|pika)|dinner time)(?: (?:buat lu|dong|nih|ya|for you))?$/
const WATER = /^(?:(?:nih|ini) (?:minum|air)|(?:kasih|isi|isiin|tuangin)(?: lu)? (?:minum|air|air minum|mangkuk minum)|minum(?: nih| gih)?|(?:here is|heres|have|drink) (?:some |your )?water)(?: (?:buat lu|dong|nih|ya|for you))?$/
export function feeds(text: string): Need | null {
  const t = text.toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim()
  return FOOD.test(t) ? 'food' : WATER.test(t) ? 'water' : null
}
