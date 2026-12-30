// What the three places share, in the home folder:
//   ~/.alex-pet.json        name, dates, needs, closeness and notes; also written by the terminal and the desktop
//   ~/.alex-pet-news.json   the news he read here; the other two only read it
//   ~/.alex-pet-presence/   where he is (places.ts)
// He writes the first one only while he is here: the terminal keeps its own copy as long as he is at home.
import type { EngineInterface } from 'claude-code'
import type { Berita } from './berita'
import { hariKe } from './kebiasaan'
import type { Pemilik } from './kenal'
import type { Disk } from './places'
import { rapikanTanggal, sebutTanggal } from './tanggal'

export async function homePath($: EngineInterface, name: string): Promise<string> {
  const home = (await $.env.get('HOME')) ?? (await $.env.get('USERPROFILE'))
  if (!home) throw new Error('no home folder')
  return `${home}/${name}`
}

export function presenceDisk($: EngineInterface): Disk {
  async function read(name: string) {
    const path = await homePath($, `.alex-pet-presence/${name}`)
    if (!(await $.fs.exists(path))) return null
    // The version first: when the file changes in between, the write that names it misses.
    const { version } = await $.fs.stat(path)
    return { text: await $.fs.read(path), version: version ?? 0 }
  }
  async function write(name: string, text: string, ifVersion: number) {
    return (await $.fs.write(await homePath($, `.alex-pet-presence/${name}`), text, { ifVersion })).isSet
  }
  return { read, write }
}

export type SharedData = { pemilik?: unknown; tanggal?: unknown; needs?: unknown; dekat?: unknown; ingatan?: unknown; [other: string]: unknown }
// {} = not there yet; null = cannot be read right now, so it must not be written either.
export async function readShared($: EngineInterface): Promise<SharedData | null> {
  try {
    const path = await homePath($, '.alex-pet.json')
    if (!(await $.fs.exists(path))) return {}
    const data = JSON.parse(await $.fs.read(path))
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null
  } catch {
    return null
  }
}
// Replaced in one step, so the others never find half a file. Everything that is not changed here stays as it is.
let writing: Promise<unknown> = Promise.resolve()
export function changeShared($: EngineInterface, change: (now: SharedData) => Partial<SharedData>): Promise<SharedData | null> {
  const work = writing.then(async () => {
    const data = await readShared($)
    if (!data) return null
    const next = { ...data, ...change(data) }
    const path = await homePath($, '.alex-pet.json')
    const temp = `${path}.${Math.random().toString(36).slice(2, 8)}.tmp`
    await $.fs.write(temp, JSON.stringify(next))
    try {
      await $.fs.rename(temp, path)
    } catch (e) {
      await $.fs.remove(temp).catch(() => {})
      throw e
    }
    return next
  }).catch(() => null)
  writing = work
  return work
}

// ---------- news ----------
const NEWS = '.alex-pet-news.json'
export const newsItems = (b: Berita) => [
  ...b.kata.map(text => ({ t: b.waktu, lang: b.bahasa ?? 'id', topic: b.topik, kind: 'remark', text })),
  ...b.judul.map(text => ({ t: b.waktu, lang: b.bahasa ?? 'id', topic: b.topik, kind: 'headline', text })),
]
export async function saveNews($: EngineInterface, b: Berita | null) {
  const path = await homePath($, NEWS)
  if (b) await $.fs.write(path, JSON.stringify({ v: 1, items: newsItems(b) }))
  else if (await $.fs.exists(path)) await $.fs.remove(path) // the owner wants no news
}

// ---------- closeness (mandiri/src/dekat.ts) and what he knows ----------

type Bond = { poin: number; hari: number; ke: number; kini: number }
const A_DAY = 6 // at most: days count, not the number of messages
const STEPS = [12, 45, 110]
// Whoever kept him in the terminal before closeness was counted does not start from nothing there; neither here.
export function readBond({ dekat, kebiasaan }: SharedData): Bond {
  const o = dekat as Partial<Bond> | null | undefined
  const days = Math.max(0, Math.round(Number((kebiasaan as { hari?: unknown } | undefined)?.hari) || 0))
  return o && [o.poin, o.hari, o.ke, o.kini].every(n => typeof n === 'number' && n >= 0 && Number.isFinite(n)) ? { poin: o.poin!, hari: o.hari!, ke: o.ke!, kini: o.kini! } : { poin: days * 3, hari: days, ke: 0, kini: 0 }
}
export function closer(b: Bond, now: number): Bond {
  const ke = hariKe(now)
  if (b.ke !== ke) return { poin: b.poin + 1, hari: b.hari + 1, ke, kini: 1 }
  return b.kini >= A_DAY ? b : { ...b, poin: b.poin + 1, kini: b.kini + 1 }
}
export const bondLevel = (b: Bond) => STEPS.filter(n => b.poin >= n).length

const LEVELS = { id: ['baru kenal', 'temen', 'akrab', 'keluarga'], en: ['just met', 'friends', 'close', 'family'] } as const
// Only what the owner filled in or asked him to remember, never the stories. The lines go to the screen, not to Claude.
export function aboutLines(data: SharedData, owner: Pemilik, needs: { food: number; water: number }, language: 'id' | 'en'): string[] {
  const en = language === 'en'
  const bond = readBond(data)
  const notes = ((data.ingatan as { isi?: unknown } | undefined)?.isi ?? []) as { topik?: unknown; kata?: unknown }[]
  const kept = (Array.isArray(notes) ? notes : []).filter(n => n?.topik === 'catatan' && typeof n.kata === 'string').slice(-8).map(n => `- ${String(n.kata).replace(/[\p{C}]+/gu, ' ').slice(0, 80)}`)
  const dates = rapikanTanggal(data.tanggal).map(d => `- ${sebutTanggal(d.tgl, language)}: ${d.label}`)
  const known = [...kept, ...dates]
  return [
    en ? `Bond: ${LEVELS.en[bondLevel(bond)]}, ${bond.hari} days of talking` : `Dekat: ${LEVELS.id[bondLevel(bond)]}, ${bond.hari} hari ngobrol`,
    en ? `Food ${Math.round(needs.food)}%, water ${Math.round(needs.water)}%` : `Makan ${Math.round(needs.food)}%, minum ${Math.round(needs.water)}%`,
    en ? `Your name: ${owner.nama || 'not known yet'}. He calls you ${owner.panggil || 'boss'}.` : `Nama lu: ${owner.nama || 'belum tau'}. Dia manggil lu ${owner.panggil || 'bos'}.`,
    ...(known.length ? [en ? 'What he remembers about you:' : 'Yang dia inget soal lu:', ...known] : [en ? 'Nothing else yet.' : 'Selain itu belum tau apa-apa.']),
  ]
}
