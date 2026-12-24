import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { GERAK_EN, HATI_EN, TEKS, bahasaDari, kenali, pilihBahasa } from './bahasa'
import { GERAK } from './gerak'
import { KENALAN } from './kenalan'
import { KABAR_UPDATE } from './versi'

test('bahasa ditebak dari locale: bahasanya id atau wilayahnya ID', () => {
  for (const l of ['en_ID', 'id_ID', 'id', 'in', 'in_ID', 'id-ID', 'en-ID', 'id_ID.UTF-8', 'en_ID@currency=USD', 'jv_ID', 'su-Latn-ID', 'en_US@rg=idzzzz']) expect([l, bahasaDari(l)]).toEqual([l, 'id'])
  for (const l of ['en_US', 'ja_JP', 'en_IN', 'hi_IN', 'en_US.UTF-8', 'zh-Hans_CN', 'it_IT', 'en_ID@rg=uszzzz', 'C', '', undefined]) expect([l, bahasaDari(l)]).toEqual([l, 'en'])
})

test('sumber pertama yang berisi locale yang menentukan', () => {
  expect(pilihBahasa(['en_ID\n', 'en_US.UTF-8', 'en-US'])).toBe('id')
  expect(pilihBahasa(['en_US\n', 'id_ID.UTF-8'])).toBe('en')
  expect(pilihBahasa([undefined, 'C', 'POSIX', 'id_ID.UTF-8', 'en-US'])).toBe('id')
  expect(pilihBahasa([undefined, 'C.UTF-8', '', undefined, 'id-ID'])).toBe('id')
  expect(pilihBahasa([undefined, undefined])).toBe('en')
})

test('nama gerakan dan mood dikenali di dua bahasa', () => {
  for (const g of GERAK) for (const n of [g, ...GERAK_EN[g]]) expect(kenali(GERAK_EN, n)).toBe(g)
  expect(kenali(HATI_EN, 'Lazy')).toBe('males')
  expect(kenali(HATI_EN, 'jutek')).toBe('jutek')
  for (const n of [undefined, '', 'toString']) expect(kenali(GERAK_EN, n)).toBe(undefined)
  expect(TEKS.en.pilihGerak.includes('coffee') && TEKS.id.pilihGerak.includes('kopi')).toBe(true)
})

test('kartu perkenalan bilang dia bisa ditanya', () => {
  for (const kartu of Object.values(KENALAN)) {
    for (const isi of [/"lex .+\?"/]) expect(kartu.some(b => isi.test(b))).toBe(true)
    expect(kartu.filter(b => /40%|Haiku/.test(b))).toEqual([])
    expect(kartu.filter(b => b.length > 100 || b.includes('\n'))).toEqual([])
  }
  expect(KENALAN.id.length).toBe(KENALAN.en.length)
})

const BAND = { plugin: 'manul', component: 'AbovePrompt', surface: 'terminal', props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 30, bodyColumns: 100, scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const
const PERINTAH = { command: 'manul', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const

// Perangkat tiruan: AppleLocale (undefined = bukan macOS) dan LANG.
function perangkat(on: On, apple: string | undefined, lang: string | undefined, simpanan: Record<string, unknown> = {}) {
  const jam = mock.clock(on, { now: new Date(2026, 11, 23, 14, 0).getTime() })
  const catatan = { jam, simpanan, menu: [] as string[], log: [] as string[] }
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('command.register', (_, e) => {
    if (e.name === 'manul') catatan.menu.push(e.description)
    return { value: { command: 'manul' } }
  })
  on('ui.log', (_, e) => {
    catatan.log.push(String((e as { text?: unknown }).text ?? JSON.stringify(e)))
    return { value: undefined }
  })
  on('process.run', () => {
    if (apple === undefined) throw new Error('defaults: tidak ada')
    return { value: { exitCode: 0, stdout: `${apple}\n`, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('env.get', (_, e) => ({ value: e.name === 'LANG' ? lang : undefined }))
  on('store.get', (_, e) => ({ value: simpanan[e.key], version: 1 }))
  on('store.set', (_, e) => {
    simpanan[e.key] = e.value
    return { value: { isSet: true, version: 2 } }
  })
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  return catatan
}

test('perangkat Inggris: kartu, menu, balon, dan balasan berbahasa Inggris; /manul lang mengganti dan diingat', { timeoutMs: 30_000 }, async ($, on) => {
  const p = perangkat(on, 'en_US', 'id_ID.UTF-8')
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  expect(p.menu).toEqual([TEKS.en.perintah])
  expect(p.log.length).toBe(KENALAN.en.length)
  expect(p.log[0]!.includes(KENALAN.en[0]!)).toBe(true)

  const jalankan = async (args: string) => (await $.command.run({ ...PERINTAH, args })).text
  expect(await jalankan('box')).toBe('Here you go: box.')
  expect(await jalankan('gesture tilt head')).toBe('Here you go: tilt head.')
  expect(await jalankan('gesture qwerty')).toBe(TEKS.en.pilihGerak)
  expect(await jalankan('mood lazy')).toBe("Alex's mood: lazy.")
  expect(await jalankan('lang')).toBe(TEKS.en.bahasa(true))
  expect(await jalankan('lang fr')).toBe(TEKS.en.pilihBahasa)

  // Kalimat di state tetap Indonesia, yang digambar sudah diterjemahkan.
  await p.jam.advance(60_000) // masuk dulu, lalu peragaannya selesai
  await jalankan('special')
  const balon = async () => {
    const ui = await $.ui.mount({ ...BAND })
    const isi = (await ui.findAll({ type: 'Text' })).map(x => x.text).join(' ')
    await ui.unmount()
    return isi
  }
  expect(await balon()).toMatch(/click/)
  expect(await jalankan('lang id')).toBe(TEKS.id.bahasa(false))
  expect(await balon()).toMatch(/klik/)
  expect(p.simpanan.bahasa).toBe('id')
  expect(p.menu.at(-1)).toBe(TEKS.id.perintah)

  // Sesi lain mengganti bahasa: ikut dalam 10 detik.
  p.simpanan.bahasa = 'en'
  await p.jam.advance(10_100)
  expect(p.menu.at(-1)).toBe(TEKS.en.perintah)
  await jalankan('lang id')
  expect(await jalankan('lang auto')).toBe(TEKS.en.bahasa(true))
  expect((await $.prompt.submit({ text: 'lex stretch', wait: false, origin: { kind: 'composer' } })) as unknown).toMatchObject({ drop: TEKS.en.nurut })
})

test('perangkat Indonesia (en_ID): semuanya Indonesia', async ($, on) => {
  const p = perangkat(on, 'en_ID', 'en_US.UTF-8')
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  expect(p.menu).toEqual([TEKS.id.perintah])
  expect(p.log[0]!.includes(KENALAN.id[0]!)).toBe(true)
  expect((await $.command.run({ ...PERINTAH, args: 'kardus' })).text).toBe('Nih, kardus.')
})

test('bukan macOS: ikut LANG', async ($, on) => {
  const p = perangkat(on, undefined, 'id_ID.UTF-8')
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  expect(p.menu).toEqual([TEKS.id.perintah])
})

test('pilihan tersimpan menang atas perangkat', async ($, on) => {
  const p = perangkat(on, 'id_ID', undefined, { bahasa: 'en' })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  expect(p.menu).toEqual([TEKS.en.perintah])
})

test('tanggal dan cerita dalam bahasa Inggris; kabar update menunggu dia bangun', async ($, on) => {
  let k: Record<string, unknown> = { aksi: 'tidur', sisa: 100_000, x: 0, arah: 1, energi: 10, lapar: 0, iseng: 0, kata: 'z z Z', riwayat: [] }
  const kata: string[] = []
  on('state.get', (_, e, next) => (e.key === 'kucing' ? { value: { value: k, version: 1 } } : next(e)))
  on('state.set', (_, e, next) => {
    if (e.key === 'jawaban' && e.value) kata.push((e.value as { kata: string }).kata)
    if (e.key !== 'kucing') return next(e)
    k = e.value as Record<string, unknown>
    return { value: { isSet: true, version: 2 } }
  })
  on('http.fetch', () => ({ value: { status: 200, ok: true, headers: {}, text: '{ "version": "99.0.0" }' } }))
  const p = perangkat(on, 'en_US', undefined, { topikBerita: 'mati', pemilik: { nama: '', panggil: '' }, spesial: new Date(2026, 11, 23).toDateString() })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const jalankan = async (args: string) => (await $.command.run({ ...PERINTAH, args })).text
  expect(await jalankan('date 12-31 New Year')).toBe('Noted: December 31, New Year.')
  expect(p.simpanan.tanggal).toEqual([{ tgl: '12-31', label: 'New Year' }])
  expect(await jalankan('date remove 12-31')).toBe('Removed: December 31.')
  expect(await jalankan('story nope')).toMatch(/^Pick one: \/manul story/)
  await jalankan('')
  await p.jam.advance(200)
  k = { ...k, aksi: 'tidur', kata: 'z z Z', tampil: undefined }
  await p.jam.advance(6000)
  expect([k.aksi, kata]).toEqual(['tidur', []])
  k = { ...k, aksi: 'duduk', tampil: 0, kata: '' }
  await p.jam.advance(300)
  expect(kata).toEqual([KABAR_UPDATE])
})
