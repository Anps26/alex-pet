// One Alex on the whole computer: Claude Code, the terminal and the desktop app show him one at a time.
// The rules are those of mandiri/src/presence.ts. Each of the three writes only its own file in ~/.alex-pet-presence:
//   home.json (terminal), out.json (desktop), claude.json (here): { beat, showing, claim: { at, t } }     times in ms
// The newest claim says where he belongs. claude.json is shared by all sessions of Claude Code, so it also has a seat for each of them;
// they are written with a version, one after the other. What an owner types never gets in here.
export type Place = 'home' | 'out' | 'claude'
export type Other = Exclude<Place, 'claude'>
export type Claim = { at: Place; t: number }
type Seat = { beat: number; showing: boolean; used: number } // used = when the owner last typed there
type Note = { beat?: number; showing?: boolean; claim?: Claim | undefined }
type Own = Note & { v: 1; sessions: Record<string, Seat> }
export type Disk = {
  read: (name: string) => Promise<{ text: string; version: number } | null> // null = not there
  write: (name: string, text: string, ifVersion: number) => Promise<boolean>
}

export const BEAT = 5000
export const STALE = 15_000
const PLACES: readonly Place[] = ['home', 'out', 'claude']
const OTHERS: readonly Other[] = ['home', 'out']

const parse = (text: string): Note | null => {
  try {
    const n = JSON.parse(text)
    return n && typeof n === 'object' ? n : null
  } catch {
    return null
  }
}
const goodClaim = (c: Claim | undefined): c is Claim => !!c && Number.isFinite(c.t) && PLACES.includes(c.at)

export type Places = ReturnType<typeof createPlaces>
export function createPlaces(id: string, disk: Disk, started: number) {
  const seen: Record<Place, Note> = { home: {}, out: {}, claude: {} } // the last good reading of each
  let sessions: Record<string, Seat> = {}
  const seat: Seat = { beat: 0, showing: false, used: started }
  let now = started
  let graceUntil = 0 // just after the computer slept every heartbeat is old
  let first = true

  const fresh = (beat: number | undefined) => !!beat && (now - beat < STALE || now < graceUntil)
  const alive = (p: Place) => fresh(seen[p].beat)
  const newest = (): Claim | null => PLACES.map(p => seen[p].claim).filter(goodClaim).sort((a, b) => b.t - a.t)[0] ?? null
  // Several sessions share the file: read it, change it, and start again when another one was quicker.
  async function save(claim?: Place) {
    for (let i = 0; i < 4; i++) {
      const found = await disk.read('claude.json')
      const old = found ? (parse(found.text) as Own | null) : null
      if (found && !old) continue // half-written by another session
      const rest = Object.fromEntries(Object.entries(old?.sessions ?? {}).filter(([k, s]) => k !== id && fresh(s?.beat)))
      seen.claude = old ?? {}
      // An old wish of a session that is gone must not call him here.
      let mine = first && !Object.keys(rest).length ? undefined : old?.claim
      if (claim) mine = { at: claim, t: Math.max(now, (newest()?.t ?? 0) + 1) }
      const all = { ...rest, ...(seat.beat ? { [id]: { ...seat } } : {}) }
      const next: Own = { v: 1, beat: Math.max(0, ...Object.values(all).map(s => s.beat)), showing: Object.values(all).some(s => s.showing), claim: mine, sessions: all }
      if (!(await disk.write('claude.json', JSON.stringify(next), found?.version ?? 0))) continue
      seen.claude = next
      sessions = all
      first = false
      return true
    }
    return false
  }

  return {
    alive,
    newest,
    // Reads what the others say. A file caught half-written keeps its last good reading.
    async look(kini: number) {
      if (seat.beat && kini - seat.beat > STALE) graceUntil = kini + STALE
      now = kini
      await Promise.all(PLACES.map(async p => {
        const found = await disk.read(`${p}.json`)
        const note = found ? parse(found.text) : {}
        if (note) seen[p] = note
      }))
      sessions = (seen.claude as Own).sessions ?? {}
    },
    // Heartbeat of this session. `showing` goes on just before he appears and off once he is out of sight.
    async sit(kini: number, showing = seat.showing) {
      if (seat.beat && seat.showing === showing && kini - seat.beat < BEAT) return
      now = kini
      Object.assign(seat, { beat: kini, showing })
      await save()
    },
    async claim(at: Place, kini: number) {
      now = kini
      seat.beat = kini
      if (at === 'claude') seat.used = kini
      return save(at)
    },
    used: (kini: number) => void (seat.used = kini), // written with the next heartbeat
    leave: () => {
      Object.assign(seat, { beat: 0, showing: false })
      return save()
    },
    // Who else is showing him right now?
    elsewhere: (): Other | null => OTHERS.find(p => seen[p].showing && alive(p)) ?? null,
    // The session that takes him in when he is sent here: the one the owner typed in last.
    chosen: () => {
      const [best] = Object.entries({ ...sessions, [id]: seat }).filter(([k, s]) => k === id || fresh(s.beat)).sort(([a, x], [b, y]) => y.used - x.used || (a < b ? -1 : 1))
      return best?.[0] === id
    },
    shownHere: () => Object.values(sessions).some(s => s.showing && fresh(s.beat)),
    // Sent here from the terminal or the desktop, since this session started.
    invited: () => {
      const c = newest()
      return c?.at === 'claude' && c.t > started && c.t !== seen.claude.claim?.t
    },
  }
}

// ---------- what the owner says ----------
const TALK = String.raw`(?: (?:dong|gih|sana|dulu|aja|ya|yuk|lu|bentar|please|pls|now|then|buddy|dude))*`
const ID = String.raw`(?:(?:coba|ayo|yuk|udah|sana|gih|sono|lu) )*(?:(?:pindah|balik|pulang|pergi|main|jalan|lari|cabut|masuk|keluar|sini) )?ke `
const EN = String.raw`(?:(?:please|pls|now|ok|okay) )*(?:(?:go|come|move|run|head|hop|walk)(?: (?:back|over|on|out|play))*) (?:to|onto|on|into|in) (?:the |your |my )?`
const NAMES: Record<Place, string> = {
  home: String.raw`(?:terminal|rumah)(?:nya| lu)?`,
  out: String.raw`(?:desktop|dekstop|desktopnya|layar)`,
  claude: String.raw`claude(?: code)?`,
}
const FULL = (Object.keys(NAMES) as Place[]).map(p => [p, new RegExp(`^(?:${ID}|${EN})${NAMES[p]}${TALK}$`)] as const)
const HOMEWARD = new RegExp(`^(?:(?:ayo|udah|sana) )*(?:pulang|go home|go back home)${TALK}$`)
const plain = (s: string) => s.toLowerCase().replace(/[,.!~]+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim()
const NAME = '(?:alexander|alex|lex|wingman)'
// `bare` = without his name it counts as well: chat mode, or the whole message is "ke desktop" and Claude did not ask anything.
export function placeWish(text: string, bare = false): Place | null {
  if (/[\n?]/.test(text) || text.length > 80) return null
  const all = plain(text)
  const t = all.replace(new RegExp(`^(?:(?:oi|woi|hei|hey|eh) )?${NAME} | ${NAME}$`), '')
  const named = t !== all
  if (!named && !bare) return null
  if (HOMEWARD.test(t)) return named ? 'home' : null
  // Without his name only the shortest form: "go to the terminal and ..." is work.
  return FULL.find(([, r]) => r.test(t))?.[0] ?? null
}
