import { expect, test } from 'claude-code/testing'

import type { Kondisi } from '../types'
import { cocokkan, lakonUntuk } from './aksi'
import { ANTICS } from './antics'
import type { Antic } from './antics'
import { kenaliGerak, sebutGerak } from './bahasa'
import { CERITA, MOMEN_DITEMANI, MOMEN_HATI, MOMEN_IRAMA, MOMEN_KHUSUS, MOMEN_WAKTU } from './cerita'
import type { Cerita } from './cerita'
import { WARNA } from './gambar'
import { UCAP_HATI } from './hati'
import { peragaan } from './jawab'
import { LAHIR, bangunkan, maju, suasana } from './kucing'
import { LAKON, adaLakon } from './lakon'
import { bingkai, pilihLakon, sesuaiTempat } from './panggung'
import { EN } from './en'
import { ANTIC_LINE, HARIAN, PER_SITUASI, PER_WAKTU, TINGKAH, UMUM, VINYL, bagian } from './ucapan'
import type { Bagian } from './ucapan'

const NAMES = Object.keys(ANTICS) as Antic[]
const texts = (x: unknown): string[] => (typeof x === 'string' ? [x] : typeof x === 'object' && x !== null ? Object.values(x).flatMap(texts) : [])

test('every new routine draws clean frames and really moves', { timeoutMs: 30_000 }, () => {
  for (const n of NAMES) {
    const frames = Array.from({ length: LAKON[n].n }, (_, i) => bingkai(n, i, 1, 0, false))
    expect([n, frames.filter(f => f.length !== 20 || f.some(r => r.length !== 40)).length]).toEqual([n, 0])
    expect([n, [...new Set(frames.flat().join(''))].filter(c => c !== '.' && !(c in WARNA))]).toEqual([n, []])
    expect([n, new Set(frames.map(f => f.join())).size >= 6]).toEqual([n, true])
  }
})

test('every new routine answers to its line and its name, in both languages', () => {
  for (const n of NAMES) {
    expect([n, lakonUntuk(ANTIC_LINE[n]), lakonUntuk(EN[ANTIC_LINE[n]]!)]).toEqual([n, n, n])
    for (const b of ['id', 'en'] as const) {
      const name = sebutGerak(n as Parameters<typeof sebutGerak>[0], b)
      expect([name, kenaliGerak(name), peragaan(`lex ${name}`), peragaan(`lex ${name} ${b === 'id' ? 'dong' : 'please'}`)]).toEqual([name, n, n, n])
    }
  }
  // The neighbours keep their own words.
  expect(['tepuk tangan', 'baca koran', 'reads newspaper', 'side eye', 'muter', 'claps', 'dengus'].map(cocokkan)).toEqual(['tepukTangan', 'sodorSurat', 'sodorSurat', 'lirik', 'muter', 'tepukTangan', 'dengus'])
})

test('the order of events: wiped formula, fallen king, fish on his head, one sneeze', () => {
  const count = (n: Antic, i: number, c: string) => bingkai(n, i, 1, 0, false).join('').split(c).length - 1
  const chalk = (i: number) => bingkai('formula', i, 1, 0, false).slice(2, 9).map(r => r.slice(28, 39)).join('').split('w').length - 1
  expect([chalk(0) * 2 < chalk(29), chalk(29) > 15, chalk(50)]).toEqual([true, true, 0])
  expect(bingkai('chess', 20, 1, 0, false).join() === bingkai('chess', 30, 1, 0, false).join()).toBe(false)
  expect(bingkai('cook', 40, 1, 0, false).slice(0, 4).join('').includes('bbbb')).toBe(true)
  expect(count('phone', 0, 's') > 5).toBe(true)
})

// ---------- activity, hour and animation agree ----------
const SLOTS = Object.keys(MOMEN_WAKTU) as Bagian[]
const DAY: readonly Bagian[] = ['pagi', 'siang', 'sore']
const DAY_ONLY = ['jemur', 'liatBurung', 'kipas', 'kupu', 'kupuLirik', 'kupuIncar', 'iceCream', 'windowDay']
const NIGHT_ONLY = ['liatBulan', 'telescope', 'fireflies', 'phone', 'formula', 'cook']
const fits = (slot: Bagian, n: string) => !(DAY.includes(slot) ? NIGHT_ONLY : DAY_ONLY).includes(n)
const HOUR: Record<Bagian, number> = { subuh: 4, pagi: 7, siang: 12, sore: 16, malam: 20, tengahMalam: 1 }

test('every activity, slot, mood, story and line maps to an existing animation', () => {
  const wordless = [MOMEN_WAKTU, MOMEN_HATI, MOMEN_KHUSUS, MOMEN_IRAMA, MOMEN_DITEMANI].flatMap(t => Object.values(t).flat())
  const stories = (Object.values(CERITA) as Cerita[]).flatMap(c => c.babak.map(b => b.pose))
  expect([...wordless, ...stories].filter(n => !adaLakon(n))).toEqual([])
  for (const gaya of ['duduk', 'jalan', 'makan', 'jilat', 'guling', 'ekor', 'tidur', 'nguap', 'ngulet', 'gelinding', ...Object.keys(TINGKAH)]) expect([gaya, adaLakon(pilihLakon({ gaya: gaya as 'duduk', mood: 'santai', kata: '' }))]).toEqual([gaya, true])
  // Every *action* he can say is a known one, never the talking fallback by accident.
  const lines = [HARIAN, PER_WAKTU, UMUM, VINYL, PER_SITUASI, TINGKAH, UCAP_HATI, ANTIC_LINE].flatMap(texts)
  const unknown = lines.flatMap(l => [l, EN[l]!]).flatMap(l => [...l.matchAll(/\*([^*"]+)\*/g)].map(m => m[1]!)).filter(a => cocokkan(a) === null)
  expect(unknown).toEqual([])
})

test('nothing of the night by day, nothing of the day by night', () => {
  for (const slot of SLOTS) {
    expect([slot, bagian(HOUR[slot])]).toEqual([slot, slot])
    expect([slot, MOMEN_WAKTU[slot].filter(n => !fits(slot, n))]).toEqual([slot, []])
    const spoken = texts(PER_WAKTU[slot]).map(l => lakonUntuk(l)).filter(n => n && !fits(slot, n))
    expect([slot, spoken]).toEqual([slot, []])
    for (const [name, c] of Object.entries(CERITA) as [string, Cerita][]) if (c.bobot && (!c.waktu || c.waktu.includes(slot))) expect([slot, name, c.babak.filter(b => !fits(slot, b.pose))]).toEqual([slot, name, []])
  }
  expect([sesuaiTempat('liatJendela', 5, 60, 8), sesuaiTempat('liatJendela', 5, 60, 5), sesuaiTempat('liatJendela', 5, 60, 20)]).toEqual(['windowDay', 'liatJendela', 'liatJendela'])
})

test('lived through every hour, awake: what he shows always fits the hour', { timeoutMs: 60_000 }, () => {
  let seed = 11
  const dice = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  const wrong = new Set<string>()
  const seen = new Set<string>()
  for (let day = 0; day < 4; day++)
    for (let hour = 0; hour < 24; hour++) {
      const s = suasana(hour, day + 1)
      let k: Kondisi = { ...LAHIR, energi: 100, kata: '', tampil: 0 }
      for (let i = 0; i < 12_000; i++) {
        if (k.aksi === 'tidur') k = { ...bangunkan(k, s, dice), energi: 100 }
        k = maju(k, s, dice, 60)
        const n = pilihLakon({ gaya: k.aksi, mood: 'santai', kata: k.tampil ? k.kata : '', pose: k.pose && adaLakon(k.pose) ? k.pose : undefined })
        seen.add(n)
        if (!fits(bagian(hour), n)) wrong.add(`${hour}: ${n}`)
      }
    }
  expect([...wrong]).toEqual([])
  for (const n of ['meditate', 'brushTeeth', 'iceCream', 'guitar', 'readBook', 'chess', 'telescope', 'phone', 'formula', 'hiccup']) expect([n, seen.has(n)]).toEqual([n, true])
})
