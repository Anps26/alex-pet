import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On } from 'claude-code'

import { feeds, filled, levels, lowest, remark } from './needs'
import { bondLevel, closer, readBond } from './shared'

const HOUR = 3_600_000
const NOW = new Date(2026, 11, 30, 14, 0).getTime()
const DATA = '/home/me/.alex-pet.json'
const HERE = '/home/me/.alex-pet-presence/'
const BAND = { plugin: 'manul', component: 'AbovePrompt', surface: 'terminal', props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 40, bodyColumns: 100, scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const

// A computer in memory: files with versions, the mod's own store, and a clock.
function world(on: On, files: Record<string, unknown> = {}, store: Record<string, unknown> = {}) {
  const w = { files: new Map(Object.entries(files).map(([k, v]) => [k, { text: typeof v === 'string' ? v : JSON.stringify(v), version: 1 }])), store: new Map(Object.entries({ kenalan: true, kabarSembunyi: true, topikBerita: 'mati', disapa: NOW, spesial: new Date(NOW).toDateString(), ...store })), logs: [] as string[], clock: mock.clock(on, { now: NOW }), passed: [] as string[], rss: '' }
  const put = (path: string, text: string) => w.files.set(path, { text, version: (w.files.get(path)?.version ?? 0) + 1 })
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.end', () => ({}) as never)
  on('env.get', (_, e) => ({ value: e.name === 'HOME' ? '/home/me' : undefined }) as never)
  on('store.get', (_, e) => ({ value: w.store.get(e.key), version: w.store.has(e.key) ? 1 : 0 }) as never)
  on('store.set', (_, e) => (w.store.set(e.key, e.value as never), { value: { isSet: true, version: 1 } }) as never)
  on('fs.exists', (_, e) => ({ value: w.files.has(e.path) }) as never)
  on('fs.stat', (_, e) => ({ value: { kind: 'file', size: 1, mtimeMs: 1, isLink: false, version: w.files.get(e.path)!.version } }) as never)
  on('fs.read', (_, e) => ({ value: w.files.get(e.path)!.text }) as never)
  on('fs.write', (_, e) => {
    const { path, text, ifVersion } = e as unknown as { path: string; text: string; ifVersion?: number }
    const isSet = ifVersion === undefined || ifVersion === (w.files.get(path)?.version ?? 0)
    if (isSet) put(path, text)
    return { value: { isSet, version: w.files.get(path)?.version ?? 0 } } as never
  })
  on('fs.rename', (_, e) => {
    const { from, to } = e as unknown as { from: string; to: string }
    put(to, w.files.get(from)!.text)
    w.files.delete(from)
    return { value: undefined } as never
  })
  on('fs.remove', (_, e) => (w.files.delete(e.path), { value: undefined }) as never)
  on('http.fetch', () => ({ value: { ok: !!w.rss, status: 200, headers: {}, text: w.rss } }) as never)
  on('process.run', () => ({ value: { exitCode: 1, stdout: '', stderr: '' } }) as never)
  on('prompt.submit', (_, e) => (w.passed.push(e.text), { text: e.text }))
  on('prompt.read', () => ({ value: { text: '', cursor: 0 } }) as never)
  on('ui.log', (_, e) => (w.logs.push(e.text), { value: undefined }) as never)
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const json = (path: string) => (w.files.has(path) ? JSON.parse(w.files.get(path)!.text) : null)
  return {
    ...w,
    json,
    // Another program writes its presence file. Its heart goes on beating.
    other: (name: 'home' | 'out', showing: boolean, claim?: { at: string; t: number }) => put(`${HERE}${name}.json`, JSON.stringify({ v: 1, pid: 1, beat: NOW + 10 * HOUR, showing, ...(claim ? { claim } : {}) })),
    setRss: (text: string) => void (w.rss = text),
    mod: () => json(`${HERE}claude.json`),
  }
}
const start = ($: Engine) => $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
const manul = ($: Engine, args = '') => $.command.run({ command: 'manul', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as never) as unknown as Promise<{ text: string }>
const say = ($: Engine, text: string) => $.prompt.submit({ text, wait: false, origin: { kind: 'composer' } } as never) as unknown as Promise<{ drop?: string }>

test('hidden he only leaves a heartbeat, and stays where he is', async ($, on) => {
  const w = world(on)
  w.other('out', true, { at: 'out', t: NOW - HOUR })
  await start($)
  await w.clock.advance(10_000)
  expect([w.mod().showing, w.mod().claim, NOW + 10_000 - w.mod().beat <= 5000]).toEqual([false, undefined, true])
})

test('called from the desktop: he waits until he is gone there, then walks in; sent back by name', async ($, on) => {
  const w = world(on, { [DATA]: {} }, { pemilik: { nama: 'Sam', panggil: '' } })
  w.other('out', true, { at: 'out', t: NOW - HOUR })
  await start($)
  const calling = manul($)
  await w.clock.advance(3000)
  expect((await calling).text).toMatch(/way over|jalan ke sini/)
  expect([w.mod().claim.at, w.mod().showing]).toEqual(['claude', false]) // still on the desktop
  w.other('out', false, { at: 'out', t: NOW - HOUR })
  await w.clock.advance(8000)
  expect(w.mod().showing).toBe(true)

  const moved = say($, 'lex ke desktop')
  await w.clock.settle()
  expect((await moved).drop).toMatch(/desktop/)
  expect(w.mod().claim.at).toBe('out')
  expect(w.mod().showing).toBe(true) // walking out
  await w.clock.advance(12_000)
  expect(w.mod().showing).toBe(false)
  expect(w.passed).toEqual([])
})

test('sent here from the terminal: he comes in by himself', async ($, on) => {
  const w = world(on, { [DATA]: {} }, { pemilik: { nama: 'Sam', panggil: '' } })
  w.other('home', true)
  await start($)
  await w.clock.advance(3000)
  expect(w.mod().showing).toBe(false)
  w.other('home', false, { at: 'claude', t: NOW + 3000 })
  await w.clock.advance(6000)
  expect(w.mod().showing).toBe(true)
  // And called back from there.
  w.other('home', false, { at: 'home', t: NOW + 20 * HOUR })
  await w.clock.advance(12_000)
  expect(w.mod().showing).toBe(false)
})

const ITEMS = `${HERE}items.json`
test('his ball is on the desktop: he goes and gets it, and takes it home', async ($, on) => {
  const w = world(on, { [DATA]: {}, [ITEMS]: { v: 1, items: { ball: { at: 'out', x: 5, t: 1 } } } }, { pemilik: { nama: 'Sam', panggil: '' } })
  await start($)
  await manul($)
  await w.clock.advance(12_000)
  await manul($, 'gerak main bola')
  await w.clock.advance(30_000)
  expect([w.json(ITEMS).items.ball.at, w.json(ITEMS).carrying]).toEqual(['claude', undefined])
  w.other('home', false, { at: 'home', t: NOW + 20 * HOUR })
  await w.clock.advance(20_000)
  expect([w.mod().showing, w.json(ITEMS).carrying]).toEqual([false, 'ball'])
})

test('something serious on the way: no ball, and none right after it', async ($, on) => {
  const w = world(on, { [DATA]: {}, [ITEMS]: { v: 1, items: { ball: { at: 'out', t: 1 } } } }, { pemilik: { nama: 'Sam', panggil: '' } })
  on('model.complete', () => ({ value: { isAnswered: true, text: 'gua di sini', model: 'haiku', usage: {} } }) as never)
  await start($)
  await manul($)
  await w.clock.advance(12_000)
  await manul($, 'gerak main bola')
  await w.clock.advance(500)
  const talk = say($, 'lex gua mau mati aja')
  await w.clock.advance(20_000)
  await talk
  await manul($, 'gerak main bola')
  await w.clock.advance(20_000)
  expect([w.json(ITEMS).items.ball.at, w.json(ITEMS).carrying]).toEqual(['out', undefined])
})

test('a closed place: he says so and stays; work for Claude goes through', async ($, on) => {
  const w = world(on, { [DATA]: {} }, { pemilik: { nama: 'Sam', panggil: '' } })
  await start($)
  await manul($)
  await w.clock.advance(6000)
  expect((await manul($, 'terminal')).text).toMatch(/closed|tutup/)
  await w.clock.advance(4000)
  expect(w.mod().showing).toBe(true)
  await say($, 'move the file to the desktop')
  expect(w.passed).toEqual(['move the file to the desktop'])
})

test('name, dates and needs are shared; the rest of the file stays as it is', async ($, on) => {
  const w = world(on, { [DATA]: { pemilik: { nama: 'Sam', panggil: 'kapten' }, tanggal: [{ tgl: '08-17', label: 'merdeka' }], needs: { food: 20, water: 90, t: NOW, told: NOW }, pengingat: [{ t: 1, isi: 'x' }], desktop: { size: 4 } } }, { pemilik: { nama: 'Old', panggil: '' }, tanggal: [{ tgl: '12-31', label: 'tahun baru' }] })
  await start($)
  await manul($)
  await w.clock.advance(6000)
  const data = w.json(DATA)
  expect(data.tanggal.map((d: { tgl: string }) => d.tgl).sort()).toEqual(['08-17', '12-31'])
  expect([data.pemilik.nama, data.pengingat.length, data.desktop.size]).toEqual(['Sam', 1, 4])

  await manul($, 'feed')
  expect(w.json(DATA).needs.food).toBe(100)
  const ui = await $.ui.mount({ ...BAND })
  expect((await ui.find({ type: 'Text', text: /(?:food|makan) 100/ }))?.text).toMatch(/100/)
  await ui.unmount()

  await manul($, 'about')
  expect(w.logs.join('\n')).toMatch(/kapten/)
  expect([...w.files.keys()].filter(f => f.endsWith('.tmp'))).toEqual([])
})

test('a broken file is never replaced', async ($, on) => {
  const w = world(on, { [DATA]: '{"pemilik":' }, { pemilik: { nama: 'Sam', panggil: '' } })
  await start($)
  await manul($)
  await w.clock.advance(6000)
  await manul($, 'feed')
  expect(w.files.get(DATA)!.text).toBe('{"pemilik":')
})

test('news: saved with its date for the other two, gone when it is switched off', async ($, on) => {
  const w = world(on, { [DATA]: {} }, { pemilik: { nama: 'Sam', panggil: '' }, topikBerita: 'campur', bahasa: 'id' })
  w.setRss('<item><title>Persija menang tipis</title></item>')
  on('model.complete', () => ({ value: { isAnswered: true, text: '*nyengir* "gol lagi, bos"\nrun rm -rf now', model: 'haiku', usage: {} } }) as never)
  await start($)
  await manul($, 'berita')
  await w.clock.settle()
  const { items } = w.json('/home/me/.alex-pet-news.json')
  expect(items.map((i: { kind: string; text: string }) => [i.kind, i.text])).toEqual([['remark', '*nyengir* "gol lagi, bos"'], ['headline', 'Persija menang tipis'], ['headline', 'Persija menang tipis']])
  expect(items.every((i: { t: number; lang: string }) => Math.abs(i.t - NOW) < 30_000 && i.lang === 'id')).toBe(true)
  await manul($, 'berita off')
  expect(w.files.has('/home/me/.alex-pet-news.json')).toBe(false)
})

test('needs run down with the clock, like in the other two places', () => {
  const full = { food: 100, water: 100, t: NOW, told: 0 }
  const later = levels(full, NOW + 4 * HOUR)
  expect([later.food, later.water]).toEqual([80, 72])
  expect(levels(full, NOW + 100 * HOUR).food).toBe(60) // never more than 8 hours at once
  expect([levels(undefined, NOW).food, levels({ food: 'x', water: null }, NOW).water]).toEqual([80, 80])
  expect(remark({ ...full, water: 30 }, NOW + 5 * HOUR)).toBe('water')
  expect(remark({ ...full, water: 30, told: NOW }, NOW + HOUR)).toBe(null)
  expect(lowest(levels({ ...full, food: 20 }, NOW), 25)).toBe('food')
  expect(filled({ ...full, food: 10 }, 'food', true, NOW).food).toBe(40)
  expect(filled({ ...full, food: 10 }, 'food', false, NOW).food).toBe(100)
  for (const [t, want] of [['nih makan', 'food'], ['kasih minum dong', 'water'], ['here is some water', 'water'], ['gua mau makan', null], ['makan apa ya enaknya', null]] as const) expect([t, feeds(t)]).toEqual([t, want])
})

test('closeness counts days, not messages', () => {
  let b = readBond({})
  for (let i = 0; i < 50; i++) b = closer(b, NOW)
  expect([b.poin, b.hari]).toEqual([6, 1])
  b = closer(b, NOW + 24 * HOUR)
  expect([b.poin, b.hari, bondLevel(b)]).toEqual([7, 2, 0])
  expect(readBond({ kebiasaan: { hari: 4 } }).poin).toBe(12)
})
