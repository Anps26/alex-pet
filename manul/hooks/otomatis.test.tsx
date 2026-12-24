import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import type { Kondisi, Ngoding } from '../types'
import { CERITA } from './cerita'
import { lamaKegiatan } from './durasi'
import { LAHIR } from './kucing'
import { BATAS_TANGGAL } from './tanggal'

// Kejadian otomatis: hanya masuk selagi dia menganggur, tidak pernah membangunkan atau memotong.
const DIAM: Kondisi = { ...LAHIR, tampil: 0, kata: '', riwayat: [], sisa: 100_000, lapar: 0, iseng: 0, jedaPose: 100_000, jedaCerita: 100_000 }
const BAND = { plugin: 'manul', component: 'AbovePrompt', surface: 'terminal', props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 30, bodyColumns: 100, scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const
const PERINTAH = { command: 'manul', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const

type Balasan = { result: unknown; text?: string; isError?: true }
const BAIK: Balasan = { result: { stdout: '', stderr: '', interrupted: false }, text: '' }
const BURUK: Balasan = { result: 'Exit code 1', text: 'Exit code 1\nrahasia-keluaran', isError: true }

function panggung(on: On, awal: Partial<Kondisi> = {}, waktu = new Date(2026, 11, 23, 14, 0), isi: Record<string, unknown> = {}) {
  const jam = mock.clock(on, { now: waktu.getTime() })
  const p = {
    jam,
    k: { ...DIAM, ...awal } as Kondisi,
    balasan: BAIK,
    simpanan: { spesial: waktu.toDateString(), bahasa: 'id', kenalan: true, topikBerita: 'mati', ...isi } as Record<string, unknown>,
    cerita: [] as string[], // tiap cerita yang mulai
    gerak: [] as string[],
    kata: [] as string[],
    omelan: 0,
    ngoding: null as Ngoding | null,
    tertulis: [] as string[],
    log: [] as string[],
  }
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('prompt.read', () => ({ value: { text: '', cursor: 0 } }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('tool.call', () => p.balasan as never)
  on('process.run', () => ({ value: { exitCode: 1, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }))
  on('env.get', () => ({ value: undefined }))
  on('http.fetch', () => ({ value: { status: 404, ok: false, headers: {}, text: '' } }))
  on('ui.log', (_, e) => {
    p.log.push(JSON.stringify(e))
    return { value: undefined }
  })
  on('store.get', (_, e) => ({ value: p.simpanan[e.key], version: 1 }))
  on('store.set', (_, e) => {
    p.tertulis.push(JSON.stringify(e.value))
    p.simpanan[e.key] = e.value
    return { value: { isSet: true, version: 2 } }
  })
  on('state.get', (_, e, next) => (e.key === 'kucing' ? { value: { value: p.k, version: 1 } } : e.key === 'ngoding' && p.ngoding ? { value: { value: p.ngoding, version: 1 } } : next(e)))
  on('state.set', (_, e, next) => {
    p.tertulis.push(JSON.stringify(e.value))
    if (e.key === 'sesaat' && e.value) p.gerak.push((e.value as { gerak: string }).gerak)
    if (e.key === 'jawaban' && e.value) p.kata.push((e.value as { kata: string }).kata)
    if (e.key === 'omelan' && e.value) p.omelan++
    if (e.key === 'ngoding' && p.ngoding) p.ngoding = e.value as Ngoding
    if (e.key !== 'kucing') return next(e)
    const baru = e.value as Kondisi
    if (baru.cerita && (baru.cerita.nama !== p.k.cerita?.nama || (baru.cerita.ke === 0 && p.k.cerita.ke > 0))) p.cerita.push(baru.cerita.nama)
    p.k = baru
    return { value: { isSet: true, version: 2 } }
  })
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  return p
}
const BUKA = { cwd: '/', surface: 'terminal', isInteractive: true } as const
const giliran = { turnId: 't', text: '' }
const selesai = { turnId: 't', answer: '', durationMs: 1, isAborted: false, reason: 'answer' } as const

test('kerjaan ditanggapi selagi menganggur: tes lulus, commit, push, error; giliran selesai joget', async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  const kali = async (command: string, balasan: Balasan) => {
    p.balasan = balasan
    const n = p.cerita.length
    const hasil = await $.tool.call({ tool: 'Bash', command })
    expect(hasil).toMatchObject(balasan) // hasilnya diteruskan apa adanya
    await p.jam.advance(300)
    const mulai = p.cerita.slice(n)
    p.k = DIAM
    return mulai
  }
  expect(await kali('npm test', BAIK)).toEqual(['lulus'])
  expect(await kali('npm test', BAIK)).toEqual([])
  expect(await kali('git commit -m rahasia-perintah', BAIK)).toEqual(['commit'])
  expect(await kali('git push', BAIK)).toEqual(['push'])
  expect(await kali('false', BURUK)).toEqual(['kaget'])
  expect(await kali('npm test', BURUK)).toEqual(['kaget'])
  expect(await kali('npm test', BURUK)).toEqual(['kaget'])
  expect(await kali('npm test', BURUK)).toEqual(['temani'])
  expect(await kali('npm test', BURUK)).toEqual([]) // tidak dikageti terus
  expect(await kali('npm test', BAIK)).toEqual(['lulus'])
  expect(await kali('ls', BAIK)).toEqual([])
  await $.turn.complete(selesai)
  await p.jam.advance(300)
  expect(p.cerita.at(-1)).toBe('joget')
  // Isi perintah dan keluarannya tidak tersimpan di mana pun.
  expect(p.tertulis.filter(t => /rahasia|npm|git/.test(t))).toEqual([])
})

test('kerjaan subagen dan yang di belakang layar didiamkan', async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  p.balasan = BURUK
  await $.tool.call({ tool: 'Bash', command: 'npm test', agentId: 'a1' } as never)
  p.balasan = { result: { stdout: '', stderr: '', interrupted: false, backgroundTaskId: 'b1' }, text: '' }
  await $.tool.call({ tool: 'Bash', command: 'npm test' })
  await $.tool.call({ tool: 'Bash', command: 'npm test', run_in_background: true })
  await $.turn.start({ ...giliran, agentId: 'a1' })
  await $.turn.complete({ ...selesai, agentId: 'a1' })
  await p.jam.advance(3000)
  expect(p.cerita).toEqual([])
})

// Semua kejadian otomatis sekaligus.
async function hujani($: Engine, p: ReturnType<typeof panggung>) {
  p.balasan = BURUK
  for (let i = 0; i < 4; i++) await $.tool.call({ tool: 'Bash', command: 'npm test' })
  p.balasan = BAIK
  for (const command of ['npm test', 'git commit -m x', 'git push']) await $.tool.call({ tool: 'Bash', command })
  await $.prompt.submit({ text: 'lanjut', wait: false, origin: { kind: 'composer' } })
  await $.turn.complete(selesai)
}

test('tidur itu mutlak: tidak ada kejadian otomatis yang membangunkan atau menggerakkannya', { timeoutMs: 60_000 }, async ($, on) => {
  const kini = new Date(2026, 11, 23, 14, 0)
  const lama = kini.getTime() - 3 * 86_400_000
  const berita = { topik: 'bola', waktu: kini.getTime(), judul: ['x'], kata: ['*nendang* "gol"'], bahasa: 'id' }
  const p = panggung(on, { aksi: 'tidur', tampil: undefined, kata: 'z z Z', energi: 0 }, kini, { spesial: 'kemarin', topikBerita: 'bola', berita, tanggal: [{ tgl: '12-23', label: 'ultah' }], kebiasaan: { jam: [], hari: 1, terakhir: lama, mulai: lama } })
  p.ngoding = { mulai: lama, terakhir: kini.getTime(), berikut: kini.getTime(), sampai: 0 }
  await $.session.start(BUKA)
  await $.turn.start(giliran)
  await hujani($, p)
  // Giliran lama (2 menit), omelan yang sudah jatuh tempo, berita (menit 2,5), dan kejadian harian semuanya lewat selagi dia tidur.
  await p.jam.advance(155_000)
  await hujani($, p)
  await p.jam.advance(20_000)
  expect([p.k.aksi, p.k.kesal]).toEqual(['tidur', undefined])
  expect([p.cerita, p.gerak, p.kata, p.omelan]).toEqual([[], [], [], 0])
  // Begitu dia bangun sendiri dan menganggur, omelannya baru keluar.
  p.k = DIAM
  await p.jam.advance(300)
  expect(p.omelan > 0).toBe(true)
})

test('dipanggil atau diklik selagi tidur tetap berlaku', async ($, on) => {
  const p = panggung(on, { aksi: 'tidur', tampil: undefined, kata: 'z z Z' })
  await $.session.start(BUKA)
  const ui = await $.ui.mount({ ...BAND })
  await ui.press({ key: 'manul' })
  expect(p.k.kesal! >= 50).toBe(true)
  await ui.unmount()
  await $.prompt.submit({ text: 'lex', wait: false, origin: { kind: 'composer' } })
  await p.jam.settle()
  expect([p.k.aksi, p.gerak.at(-1)]).toEqual(['duduk', 'loncat'])
})

test('giliran lama yang berakhir selagi dia ketiduran: dia tetap tidur', { timeoutMs: 60_000 }, async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  await $.turn.start(giliran)
  await p.jam.advance(119_000)
  expect(p.cerita).toEqual([])
  await p.jam.advance(2000)
  expect(p.cerita).toEqual(['tunggu'])
  await p.jam.advance(9_000)
  p.k = DIAM
  await p.jam.advance(111_000)
  expect(p.cerita).toEqual(['tunggu', 'tungguJam'])
  await p.jam.advance(12_000)
  p.k = DIAM
  await p.jam.advance(250_000)
  expect([p.cerita, p.k.aksi]).toEqual([['tunggu', 'tungguJam', 'tungguNgantuk'], 'tidur'])
  await $.turn.complete(selesai)
  await p.jam.advance(12_000)
  expect([p.cerita.length, p.k.aksi, p.gerak]).toEqual([3, 'tidur', []])
})

test('giliran lama yang berakhir selagi dia bangun: kupingnya naik dulu, baru joget', { timeoutMs: 60_000 }, async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  await $.turn.start(giliran)
  await p.jam.advance(121_000)
  p.k = DIAM
  await $.turn.complete(selesai)
  await p.jam.advance(200)
  expect([p.cerita, p.k.pose]).toEqual([['tunggu', 'kelar'], CERITA.kelar.babak[0].pose])
})

const SIBUK: Record<string, Partial<Kondisi>> = {
  makan: { aksi: 'makan' }, dandan: { aksi: 'jilat' }, ngulet: { aksi: 'ngulet' }, guling: { aksi: 'guling' }, jalan: { aksi: 'jalan', x: 0, arah: 1 }, lelucon: { aksi: 'kepentok' },
  spesial: { spesial: 0, tampil: undefined }, momen: { pose: 'ngelamun', sisaPose: 100_000 }, cerita: { pose: 'bola', cerita: { nama: 'bola', ke: 0 } }, bicara: { tampil: 100_000, kata: '*nyender* "adem"' }, ngambek: { kesal: 100_000 },
}
test('kegiatan yang sedang jalan tidak pernah dipotong, dan antreannya basi sendiri', { timeoutMs: 60_000 }, async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  for (const [nama, x] of Object.entries(SIBUK)) {
    p.k = { ...DIAM, ...x }
    await hujani($, p)
    await p.jam.advance(nama === 'jalan' ? 3000 : 21_000)
    expect([nama, p.k.aksi, p.k.pose, p.k.cerita, p.cerita, p.gerak, p.omelan]).toEqual([nama, x.aksi ?? 'duduk', x.pose, x.cerita, [], [], 0])
    if (nama === 'jalan') continue
    // Baru selesai setelah semuanya basi: tidak ada yang menyusul.
    p.k = DIAM
    await p.jam.advance(1000)
    expect([nama, p.cerita]).toEqual([nama, []])
  }
})

test('yang menunggu cuma satu, main begitu kegiatannya selesai', async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = { ...DIAM, aksi: 'makan', sisa: 30 }
  p.balasan = BAIK
  await $.tool.call({ tool: 'Bash', command: 'git commit -m x' })
  await $.tool.call({ tool: 'Bash', command: 'git push' })
  await $.turn.complete(selesai)
  await p.jam.advance(2000)
  expect([p.k.aksi, p.cerita]).toEqual(['makan', []])
  p.k = DIAM
  await p.jam.advance(12_000)
  expect(p.cerita).toEqual(['push'])
})

test('disuruh orangnya tetap langsung, dan ceritanya bubar', async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  await $.command.run({ ...PERINTAH, args: 'cerita bola' })
  await p.jam.advance(500)
  expect(p.k.cerita?.nama).toBe('bola')
  await $.command.run({ ...PERINTAH, args: 'kardus' })
  await p.jam.advance(300)
  expect([p.gerak.at(-1), p.k.cerita, p.k.pose]).toEqual(['kardus', undefined, undefined])
  expect((await $.command.run({ ...PERINTAH, args: 'cerita ngawur' })).text).toMatch(/bola, kupu/)
})

test('/manul kepentok: peragaannya sekali saja dan singkat', async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  const kini = p.jam.now()
  await $.command.run({ ...PERINTAH, args: 'kepentok' })
  const sampai = p.tertulis.map(t => JSON.parse(t)).findLast(x => x?.gerak === 'kepentok').sampai
  expect(sampai - kini).toBe(lamaKegiatan('kepentok') * 100)
  expect(sampai - kini < 4000).toBe(true)
})

test('/manul tanggal: hanya tanggal dan nama yang disimpan, dirayakan sekali sehari, bisa dihapus', { timeoutMs: 60_000 }, async ($, on) => {
  const p = panggung(on, {}, new Date(2026, 11, 31, 10, 0))
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = DIAM
  const jalankan = async (args: string) => (await $.command.run({ ...PERINTAH, args })).text
  expect(await jalankan('tanggal 12-31 tahun baru')).toBe('Dicatat: 31 Desember, tahun baru.')
  expect(p.simpanan.tanggal).toEqual([{ tgl: '12-31', label: 'tahun baru' }])
  await p.jam.advance(6_300)
  expect(p.cerita).toEqual(['pesta'])
  const ui = await $.ui.mount({ ...BAND })
  expect((await ui.findAll({ type: 'Text' })).map(x => x.text).join(' ')).toMatch(/tahun[\s│]+baru/)
  await ui.unmount()
  await p.jam.advance(20_000)
  p.k = DIAM
  await p.jam.advance(40_000)
  expect(p.cerita).toEqual(['pesta'])
  expect(await jalankan('tanggal')).toMatch(/1 tanggal/)
  expect(p.log.at(-1)).toMatch(/31 Desember: tahun baru/)
  expect(await jalankan('tanggal hapus 12-31')).toBe('Dihapus: 31 Desember.')
  expect(p.simpanan.tanggal).toEqual([])
  expect(BATAS_TANGGAL > 10).toBe(true)
})

test('peragaan: jadwalnya berhenti, yang tadi dikerjakan tidak tersisa sepotong, dan lamanya dari tabel', async ($, on) => {
  const p = panggung(on)
  await $.session.start(BUKA)
  await p.jam.advance(4000)
  p.k = { ...DIAM, aksi: 'makan', sisa: 15 }
  const kini = p.jam.now()
  await $.command.run({ ...PERINTAH, args: 'gerak selonjor' })
  const sampai = p.tertulis.map(t => JSON.parse(t)).findLast(x => x?.gerak === 'selonjor').sampai
  expect(sampai - kini >= 30_000).toBe(true)
  await p.jam.advance(10_000)
  expect([p.k.aksi, p.k.sisa]).toEqual(['duduk', 150])
  // Yang tidur kembali tidur sesudahnya.
  p.k = { ...DIAM, aksi: 'tidur', tampil: undefined }
  await $.command.run({ ...PERINTAH, args: 'gerak lambai' })
  await p.jam.advance(1000)
  expect(p.k.aksi).toBe('tidur')
})
