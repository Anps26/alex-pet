// One of each of the things he carries around: it is where it was last put down, until he takes it along.
// The same file and rules as mandiri/src/items.ts: ~/.alex-pet-presence/items.json, { v, items: { ball: { at, x?, t } }, carrying? }.
// Over here nothing lies on a floor, so he never leaves a thing behind when he goes home.
import { lakonUntuk } from './aksi'
import type { NamaLakon } from './lakon'
import type { Disk, Place } from './places'

export type Item = 'ball' | 'toy' | 'box' | 'pillow' | 'book' | 'umbrella'
export const ITEMS: readonly Item[] = ['ball', 'toy', 'box', 'pillow', 'book', 'umbrella']

const NEEDS: Partial<Record<NamaLakon, Item>> = { bola: 'ball', tendangBola: 'ball', sundulBola: 'ball', kardus: 'box', sodorBantal: 'pillow', readBook: 'book', umbrella: 'umbrella' }
export const needsFor = (act: string | undefined): Item | null => (act && Object.hasOwn(NEEDS, act) ? NEEDS[act as NamaLakon]! : null)

// Everything he can not do as long as his things are elsewhere.
export const awayActs = (atHand: (item: Item) => boolean): string[] => Object.entries(NEEDS).filter(([, item]) => !atHand(item)).map(([act]) => act)
// No *kicks the ball* when the ball is elsewhere.
export const withoutAway = (line: string, atHand: (item: Item) => boolean, language: string): string =>
  line.replace(/\*[^*"]{1,60}\*\s*/g, s => { const item = needsFor(lakonUntuk(s) ?? undefined); return item && !atHand(item) ? '' : s }) || (line && (language === 'en' ? '*whistles*' : '*siul*'))

// Small enough for a paw.
export const PICTURES: Record<Item, readonly string[]> = {
  ball: ['.ooo.', 'omwmo', 'owmwo', 'omwmo', '.ooo.'], toy: ['.ooo.', 'ommmo', 'ommmo', '.ooo.'], box: ['ooooooo', 'owwwwwo', 'owwwwwo', 'ooooooo'],
  pillow: ['.ooooo.', 'owwwwwo', '.ooooo.'], book: ['ooooo', 'owowo', 'owowo', 'ooooo'], umbrella: ['.ooo.', 'ommmo', '..o..', '..o..'],
}
// Lays the thing over his frame, by his mouth.
export function withItem(frame: readonly string[], item: Item, left: boolean): string[] {
  const art = PICTURES[item]
  const [x, y] = [left ? 1 : frame[0]!.length - art[0]!.length - 1, frame.length - art.length - 3]
  return frame.map((row, j) => [...row].map((c, i) => { const d = art[j - y]?.[i - x]; return d && d !== '.' ? d : c }).join(''))
}

const NAMES: Record<Item, readonly [string, string]> = { ball: ['bola', 'ball'], toy: ['mainan', 'toy'], box: ['kardus', 'box'], pillow: ['bantal', 'pillow'], book: ['buku', 'book'], umbrella: ['payung', 'umbrella'] }
const PLACE_NAMES: Record<Place, readonly [string, string]> = { home: ['di rumah', 'at home'], out: ['di desktop', 'on the desktop'], claude: ['di Claude Code', 'over in Claude Code'] }
export function fetchLine(item: Item, from: Place, language: string): string {
  return language === 'en' ? `*sighs* "my ${NAMES[item][1]} is ${PLACE_NAMES[from][1]}. genius problems. one sec"` : `*hela napas* "${NAMES[item][0]} gua ${PLACE_NAMES[from][0]}. bentar, jenius lagi repot"`
}

type State = { v: 1; items: Partial<Record<Item, { at: Place; x?: number; t: number }>>; carrying?: Item | undefined }
const PLACES: readonly Place[] = ['home', 'out', 'claude']
// An odd entry counts as "at home": a thing is never lost. null = not readable at all, perhaps half-written by another session.
function parse(text: string): State | null {
  const state: State = { v: 1, items: {} }
  try {
    const o = JSON.parse(text)
    if (!o || typeof o !== 'object') return null
    for (const item of ITEMS) {
      const s = o?.items?.[item]
      if (s && PLACES.includes(s.at)) state.items[item] = { at: s.at, t: Number(s.t) || 0, ...(Number.isFinite(s.x) ? { x: s.x } : {}) }
    }
    if (ITEMS.includes(o.carrying)) state.carrying = o.carrying
  } catch {
    return null
  }
  return state
}

export type Items = ReturnType<typeof createItems>
export function createItems(disk: Disk) {
  let seen: State = { v: 1, items: {} } // the last good reading
  const where = (item: Item): Place => seen.items[item]?.at ?? 'home'
  async function look() {
    const found = await disk.read('items.json').catch(() => undefined)
    if (found !== undefined) seen = found ? (parse(found.text) ?? seen) : { v: 1, items: {} }
  }
  // Read, change, write; again when somebody else was quicker. null = nothing to change.
  // Trouble with the files never stops him: what he was asked goes on.
  async function change(to: (now: State) => State | null) {
    for (let i = 0; i < 4; i++) {
      const found = await disk.read('items.json').catch(() => undefined)
      if (found === undefined) return
      const good = found ? parse(found.text) : { v: 1 as const, items: {} }
      if (!good && i < 2) continue
      const now = good ?? seen
      const next = to(now)
      if (!next) return void (seen = now)
      if (await disk.write('items.json', JSON.stringify(next), found?.version ?? 0).catch(() => false)) return void (seen = next)
    }
  }
  return {
    look,
    where,
    carrying: () => seen.carrying ?? null,
    // Here to use: lying in Claude Code, or already in his paws.
    atHand: (item: Item) => seen.carrying === item || where(item) === 'claude',
    pickUp: (item: Item) => change(s => (s.carrying ? null : { ...s, carrying: item })),
    putDown: (t: number) => change(({ carrying, ...s }) => (carrying ? { ...s, items: { ...s.items, [carrying]: { at: 'claude', t } } } : null)),
    // What goes home with him.
    bringHome: () => change(s => {
      const item = s.carrying ? undefined : ITEMS.find(i => s.items[i]?.at === 'claude')
      return item ? { ...s, carrying: item } : null
    }),
  }
}
