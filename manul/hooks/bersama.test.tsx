import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import type { Kondisi } from '../types'
import { BASI, DENYUT, bacaPotret, buatKemudi, lanjutkan, luang, potret, tampak } from './bersama'
import type { Gudang, Kemudi, Potret, Tampilan } from './bersama'
import { LAHIR, bercerita, dipanggil, maju, suasana } from './kucing'
import { MASUK, PAMIT } from './ucapan'

const dadu = (benih = 7) => () => (benih = (benih * 48271) % 2147483647) / 2147483647
const S = suasana(19, 3)
const DIAM: Kondisi = { ...LAHIR, tampil: 0, kata: '', riwayat: [], sisa: 100_000, lapar: 0, iseng: 0, jedaPose: 100_000, jedaCerita: 100_000 }
const POLOS: Omit<Tampilan, 'kucing'> = { jawaban: null, sesaat: null, omel: null, mood: 'santai', hati: null }

function gudang() {
  const g = { isi: undefined as unknown, versi: 0, tulisan: 0 }
  const pintu: Gudang = {
    baca: async () => ({ value: g.isi === undefined ? undefined : JSON.parse(JSON.stringify(g.isi)), version: g.versi }),
    tulis: async (isi, ifVersion) => {
      if (ifVersion !== g.versi) return { isSet: false, version: g.versi }
      g.isi = JSON.parse(JSON.stringify(isi))
      g.tulisan++
      return { isSet: true, version: ++g.versi }
    },
  }
  return { g, pintu }
}
// Satu sesi tiruan: detaknya sama dengan di register.tsx.
function sesi(id: string, pintu: Gudang, jauh: number, acak: () => number) {
  const kemudi: Kemudi = buatKemudi(id, pintu, (p, kini, j) => lanjutkan(p, kini, j, S, acak))
  const z = { kemudi, l: { ...POLOS, kucing: { ...LAHIR } } as Tampilan, hitung: 0, pilihan: 0, jauh }
  return {
    ...z,
    z,
    async detak(kini: number) {
      z.hitung++
      if (z.hitung % 10 === 0) z.l = (await kemudi.periksa(kini, jauh)) ?? z.l
      if (!kemudi.memimpin()) {
        z.l = tampak(kemudi.akhir()!, kini, jauh)
        return
      }
      const baru = maju(z.l.kucing, S, acak, jauh)
      if (baru.aksi !== z.l.kucing.aksi) z.pilihan++
      z.l = { ...z.l, kucing: baru }
      await kemudi.kabarkan(z.l, kini, jauh)
    },
  }
}

test('dua sesi, satu store: kegiatannya sama terus, yang memilih cuma satu', { timeoutMs: 60_000 }, async () => {
  const { g, pintu } = gudang()
  const a = sesi('a', pintu, 100, dadu(3))
  const b = sesi('b', pintu, 60, dadu(9))
  let kini = 1_000_000
  await a.kemudi.buka(kini, 100)
  await a.detak(kini)
  const h = await b.kemudi.buka(kini, 60)
  expect([h.hidup, b.kemudi.memimpin()]).toEqual([true, false])
  b.z.l = h.tampilan!
  let [beda, beruntun, terlama, jauhnya] = [0, 0, 0, 0]
  const total = 30 * 600
  for (let i = 0; i < total; i++) {
    kini += 100
    await a.detak(kini)
    await b.detak(kini)
    const [x, y] = [a.z.l.kucing, b.z.l.kucing]
    const sama = x.aksi === y.aksi && x.pose === y.pose
    if (!sama) beda++
    beruntun = sama ? 0 : beruntun + 1
    terlama = Math.max(terlama, beruntun)
    if (sama && x.aksi !== 'gelinding') jauhnya = Math.max(jauhnya, Math.abs(x.x / 100 - y.x / 60))
  }
  // Paling lama terlambat satu kali baca (sedetik).
  expect(terlama <= 11).toBe(true)
  expect(beda / total < 0.06).toBe(true)
  expect(jauhnya < 0.15).toBe(true)
  expect([a.z.pilihan > 10, b.z.pilihan]).toEqual([true, 0])
  // Tidak menulis tiap detak: hanya waktu berganti dan denyut.
  expect(g.tulisan < total / 15).toBe(true)
})

test('disuruh di sesi yang ikut: langsung berlaku di sana, sesi satunya menyusul dalam sedetik', async () => {
  const { pintu } = gudang()
  const [a, b] = [sesi('a', pintu, 100, dadu(3)), sesi('b', pintu, 60, dadu(9))]
  let kini = 1_000_000
  await a.kemudi.buka(kini, 100)
  a.z.l = { ...POLOS, kucing: { ...DIAM, aksi: 'tidur', tampil: undefined } }
  await a.detak(kini)
  await b.kemudi.buka(kini, 60)
  for (let i = 0; i < 25; i++) {
    kini += 100
    await a.detak(kini)
    await b.detak(kini)
  }
  expect([b.z.l.kucing.aksi, b.kemudi.memimpin()]).toEqual(['tidur', false])
  b.z.l = { ...b.z.l, kucing: dipanggil(b.z.l.kucing), jawaban: { kata: '"apa, bos"', sampai: kini + 5000 } }
  await b.kemudi.rebut(b.z.l, kini, 60)
  for (let i = 0; i < 11; i++) {
    kini += 100
    await a.detak(kini)
  }
  expect([b.kemudi.memimpin(), a.kemudi.memimpin(), a.z.l.kucing.aksi, a.z.l.jawaban?.kata]).toEqual([true, false, 'duduk', '"apa, bos"'])
})

test('pemimpinnya hilang atau pamit: satu sesi menggantikan dan melanjutkan', async () => {
  for (const pamit of [false, true]) {
    const { pintu } = gudang()
    const [a, b, c] = [sesi('a', pintu, 100, dadu(3)), sesi('b', pintu, 60, dadu(9)), sesi('c', pintu, 80, dadu(5))]
    let kini = 1_000_000
    await a.kemudi.buka(kini, 100)
    a.z.l = { ...POLOS, kucing: { ...DIAM, aksi: 'makan', sisa: 100_000, energi: 71 } }
    await a.detak(kini)
    await b.kemudi.buka(kini, 60)
    await c.kemudi.buka(kini, 80)
    if (pamit) await a.kemudi.pamit(a.z.l, kini, 100)
    for (let i = 0; i < (pamit ? 11 : BASI / 100 + 11); i++) {
      kini += 100
      await b.detak(kini)
      await c.detak(kini)
    }
    expect([pamit, [b, c].filter(x => x.kemudi.memimpin()).length]).toEqual([pamit, 1])
    for (const x of [b, c]) expect([x.z.l.kucing.aksi, Math.abs(x.z.l.kucing.energi - 71) < 3]).toEqual(['makan', true])
    expect(DENYUT * 2 < BASI).toBe(true)
  }
})

test('tanggapan dari sesi yang ikut: hanya kalau dia masih menganggur di sana, dan tidak diulang sesi lain', async () => {
  const { pintu } = gudang()
  const [a, b] = [sesi('a', pintu, 100, dadu(3)), sesi('b', pintu, 60, dadu(9))]
  const kini = 1_000_000
  await a.kemudi.buka(kini, 100)
  a.z.l = { ...POLOS, kucing: DIAM }
  await a.detak(kini)
  await b.kemudi.buka(kini, 60)
  // Pemimpinnya keburu mulai makan: titipan dari b ditolak, kegiatannya tidak dipotong.
  a.z.l = { ...POLOS, kucing: { ...DIAM, aksi: 'makan' } }
  await a.detak(kini + 100)
  const lulus = (l: Tampilan): Tampilan => ({ ...l, kucing: bercerita(l.kucing, 'lulus') })
  expect(await b.kemudi.titip(lulus(tampak(b.kemudi.akhir()!, kini, 60)), kini + 200, 60)).toBe(false)
  await b.kemudi.periksa(kini + 200, 60)
  expect(luang(tampak(b.kemudi.akhir()!, kini + 200, 60))).toBe(false)
  // Sudah menganggur lagi: diterima.
  a.z.l = { ...POLOS, kucing: DIAM }
  await a.detak(kini + 300)
  await b.kemudi.periksa(kini + 400, 60)
  b.kemudi.catat('lulus', kini + 400)
  expect(await b.kemudi.titip(lulus(tampak(b.kemudi.akhir()!, kini + 400, 60)), kini + 400, 60)).toBe(true)
  await a.kemudi.periksa(kini + 500, 100)
  expect([a.kemudi.memimpin(), tampak(a.kemudi.akhir()!, kini + 500, 100).kucing.cerita?.nama]).toEqual([false, 'lulus'])
  expect([a.kemudi.belum('lulus', 60_000, kini + 600), b.kemudi.belum('lulus', 60_000, kini + 600), a.kemudi.belum('lulus', 60_000, kini + 70_000)]).toEqual([false, true, true])
})

test('potret: jalan digambar menurut lebar masing-masing, dan isi yang rusak diabaikan', () => {
  const k: Kondisi = { ...DIAM, aksi: 'jalan', x: 0, target: 100, arah: 1 }
  const p = potret({ ...POLOS, kucing: k }, 'a', 0, 0, 100, {})
  expect([tampak(p, 5000, 100).kucing.x, tampak(p, 5000, 40).kucing.x]).toEqual([50, 20])
  expect([tampak(p, 20_000, 40).kucing.x, tampak(p, 20_000, 40).kucing.aksi]).toEqual([40, 'duduk'])
  expect([bacaPotret(undefined), bacaPotret({}), bacaPotret({ ...p, v: 2 }), bacaPotret({ ...p, posisi: 'x' })]).toEqual([null, null, null, null])
  expect(bacaPotret(JSON.parse(JSON.stringify(p)))?.pemimpin).toBe('a')
})

test('lama tidak ditampilkan: hidupnya disusulkan, yang tadi tidur bisa sudah bangun', () => {
  const p = potret({ ...POLOS, kucing: { ...DIAM, aksi: 'tidur', tampil: undefined, energi: 20, sisa: 3000 } }, 'a', 0, 0, 100, {})
  const sebentar = lanjutkan(p, 60_000, 100, S, dadu()).kucing
  expect([sebentar.aksi, Math.round(sebentar.energi)]).toEqual(['tidur', 41])
  const sejam = lanjutkan(p, 3_600_000, 100, S, dadu()).kucing
  expect(sejam.energi > 5 && sejam.lapar < 80).toBe(true)
})

// ---------- lewat mod-nya sendiri ----------
const BAND = { plugin: 'manul', component: 'AbovePrompt', surface: 'terminal', props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 30, bodyColumns: 100, scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const
const PERINTAH = { command: 'manul', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const
function mod(on: On, simpanan: Record<string, unknown> = {}) {
  const jam = mock.clock(on, { now: new Date(2026, 11, 23, 14, 0).getTime() })
  const versi: Record<string, number> = {}
  const c = { jam, simpanan: { bahasa: 'id', kenalan: true, topikBerita: 'mati', spesial: new Date(2026, 11, 23).toDateString(), ...simpanan } as Record<string, unknown>, tulis: [] as string[], keadaan: [] as string[], k: null as Kondisi | null, model: 0 }
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.end', (_, e) => ({ sessionId: (e as { sessionId?: string }).sessionId ?? 's' }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('prompt.read', () => ({ value: { text: '', cursor: 0 } }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('tool.call', () => ({ result: 'Exit code 1', text: 'Exit code 1', isError: true }) as never)
  on('process.run', () => ({ value: { exitCode: 1, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }))
  on('env.get', () => ({ value: undefined }))
  on('http.fetch', () => ({ value: { status: 404, ok: false, headers: {}, text: '' } }))
  on('ui.log', () => ({ value: undefined }))
  on('store.get', (_, e) => ({ value: c.simpanan[e.key], version: versi[e.key] ?? 0 }))
  on('store.set', (_, e) => {
    const punya = versi[e.key] ?? 0
    if (e.ifVersion !== undefined && e.ifVersion !== punya) return { value: { isSet: false, version: punya } }
    c.tulis.push(e.key)
    c.simpanan[e.key] = e.value
    return { value: { isSet: true, version: (versi[e.key] = punya + 1) } }
  })
  on('state.set', (_, e, next) => {
    c.keadaan.push(e.key)
    if (e.key === 'kucing') c.k = e.value as Kondisi
    return next(e)
  })
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box key="bawah" />
  })
  return { ...c, c, sesiLain: (p: Potret) => ((c.simpanan.bersama = p), (versi.bersama = (versi.bersama ?? 0) + 1)) }
}
const BUKA = { cwd: '/', surface: 'terminal', isInteractive: true } as const

test('sesi baru tersembunyi: tidak menggambar, tidak memesan baris, tidak membaca atau menulis potret', async ($, on) => {
  const m = mod(on)
  await $.session.start(BUKA)
  m.c.tulis.length = m.c.keadaan.length = 0
  await m.jam.advance(30_000)
  await $.tool.call({ tool: 'Bash', command: 'npm test' })
  await $.turn.complete({ turnId: 't', answer: '', durationMs: 1, isAborted: false, reason: 'answer' })
  await m.jam.advance(30_000)
  expect(m.c.tulis.includes('bersama') || m.c.tulis.includes('spesial') || m.c.tulis.includes('disapa')).toBe(false)
  expect(m.c.keadaan.includes('tick') || m.c.keadaan.includes('kucing') || m.c.keadaan.includes('isHidden')).toBe(false)
  const ui = await $.ui.mount({ ...BAND })
  expect([(await ui.findAll({ type: 'Text' })).length, (await ui.findAll({ type: 'Button' })).length, (await ui.findAll({ type: 'Box' })).length]).toEqual([0, 0, 1])
  await ui.unmount()
})

test('/manul: masuk dari tepi, menyapa, lalu waktu disembunyikan keluar dulu baru tempatnya hilang', { timeoutMs: 30_000 }, async ($, on) => {
  const m = mod(on, { pemilik: { nama: '', panggil: '' }, disapa: new Date(2026, 11, 23, 8, 0).getTime() })
  await $.session.start(BUKA)
  // Yang digambar: lebar potongan yang terlihat, kolom paling kiri dan kanannya, dan jumlah barisnya.
  const lihat = async () => {
    const ui = await $.ui.mount({ ...BAND })
    const baris = (await ui.findAll({ type: 'Button' })).length
    const kotak = (await ui.findAll({ type: 'Box' })).map(b => b.props).find(b => b.alignItems === 'center')
    const teks = (await ui.findAll({ type: 'Text' })).map(t => t.text)
    const gambar = teks.filter(t => !/[a-z]/i.test(t) && !t.includes('│') && !/[⚡▰▱%]/.test(t)).map(t => t.length)
    await ui.unmount()
    return { ada: baris > 0, kiri: Number(kotak?.paddingLeft ?? -1), lebar: Math.max(0, ...gambar), kata: teks.filter(t => /[a-z]/i.test(t)).join(' ') }
  }
  expect((await lihat()).ada).toBe(false)
  await $.command.run({ ...PERINTAH, args: 'samping' })
  const jalan = []
  for (let i = 0; i < 40; i++) {
    jalan.push(await lihat())
    await m.jam.advance(100)
  }
  expect(jalan.every(j => j.ada)).toBe(true) // tempatnya langsung ada sejak awal
  expect(jalan[0]!.lebar <= 3).toBe(true)
  expect(jalan.every(j => j.kiri + j.lebar <= 100)).toBe(true)
  expect(jalan.some(j => j.lebar > 5 && j.lebar < 35)).toBe(true)
  expect(jalan.at(-1)!.lebar).toBe(40)
  expect(jalan.slice(0, 20).every(j => j.kata === '')).toBe(true)
  expect(MASUK.includes(m.c.k!.kata as never)).toBe(true)
  await m.jam.advance(3000)

  const potretnya = () => m.c.simpanan.bersama as Potret
  expect(potretnya().denyut > 0).toBe(true)
  await $.command.run({ ...PERINTAH, args: 'side' })
  expect(potretnya().denyut).toBe(0) // yang lain boleh langsung menggantikan
  const pergi = []
  for (let i = 0; i < 52; i++) {
    pergi.push(await lihat())
    await m.jam.advance(100)
  }
  const hilang = pergi.findIndex(p => !p.ada)
  expect([hilang > 15, hilang <= 48]).toEqual([true, true])
  expect(pergi.slice(hilang).some(p => p.ada)).toBe(false)
  expect(pergi[hilang - 1]!.lebar <= 8).toBe(true) // hilangnya baru setelah dia lewat tepi
  expect(pergi.slice(0, hilang).every(p => p.ada && (p.kata === '' || PAMIT.some(k => p.kata.length <= k.length + 4)))).toBe(true)
  m.c.tulis.length = m.c.keadaan.length = 0
  await m.jam.advance(20_000)
  expect([m.c.tulis, m.c.keadaan]).toEqual([[], []])
})

test('/manul far: grows out of the distance where he will sit, shrinks back into it, and small terminals keep the edge', { timeoutMs: 30_000 }, async ($, on) => {
  const m = mod(on, { pemilik: { nama: '', panggil: '' }, disapa: new Date(2026, 11, 23, 8, 0).getTime() })
  await $.session.start(BUKA)
  // How much of the picture he fills, and the column it starts in.
  const look = async (band: object = BAND) => {
    const ui = await $.ui.mount({ ...BAND, ...band } as typeof BAND)
    const shown = (await ui.findAll({ type: 'Button' })).length > 0
    const box = (await ui.findAll({ type: 'Box' })).map(b => b.props).find(b => b.alignItems === 'center')
    const ink = (await ui.findAll({ type: 'Text' })).filter(t => !/[a-z│⚡▰▱%]/i.test(t.text)).reduce((n, t) => n + t.text.replace(/ /g, '').length, 0)
    await ui.unmount()
    return { shown, left: Number(box?.paddingLeft ?? -1), ink }
  }
  const watch = async (ticks: number) => {
    const seen = []
    for (let i = 0; i < ticks; i++) {
      seen.push(await look())
      await m.jam.advance(100)
    }
    return seen
  }
  await look()
  await $.command.run({ ...PERINTAH, args: 'far' })
  const come = await watch(34)
  expect(come.every(c => c.shown)).toBe(true)
  expect(new Set(come.map(c => c.left)).size).toBe(1) // never sideways
  expect([come[0]!.ink < 20, come[10]!.ink < come[17]!.ink, come.at(-1)!.ink > 200]).toEqual([true, true, true])
  await m.jam.advance(4000)
  await $.command.run({ ...PERINTAH, args: 'jauh' })
  const go = await watch(62)
  const gone = go.findIndex(g => !g.shown)
  expect([gone > 30, gone <= 58, go.slice(gone).some(g => g.shown)]).toEqual([true, true, false])
  expect(go[gone - 2]!.ink).toBe(0) // the room closes only after he is out of sight
  expect(new Set(go.slice(0, gone).map(g => g.left)).size).toBe(1)
})

test('disembunyikan lalu dimunculkan lagi di tengah jalan: berbalik, tetap tampil', async ($, on) => {
  const m = mod(on)
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(8000)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(1500)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(6000)
  const ui = await $.ui.mount({ ...BAND })
  expect((await ui.findAll({ type: 'Button' })).length).toBe(1)
  await ui.unmount()
  // Disembunyikan selagi masih masuk juga beres.
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(6000)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(500)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(6000)
  const lagi = await $.ui.mount({ ...BAND })
  expect((await lagi.findAll({ type: 'Button' })).length).toBe(0)
  await lagi.unmount()
})

const punyaLain = (kucing: Kondisi, kini: number): Potret => potret({ ...POLOS, kucing }, 'lain', kini, kini, 60, {})

test('sesi lain sedang menampilkannya tidur: dipanggil di sini, dia bangun di mana-mana', async ($, on) => {
  const m = mod(on)
  await $.session.start(BUKA)
  m.sesiLain(punyaLain({ ...DIAM, aksi: 'tidur', tampil: undefined, energi: 60, x: 30 }, m.jam.now()))
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(300)
  const p = m.c.simpanan.bersama as Potret
  expect([p.pemimpin === 'lain', p.kucing.aksi, Math.round(p.kucing.energi), p.posisi]).toEqual([false, 'duduk', 60, 0.5])
})

test('yang ikut tidak memilih apa-apa, tidak menjalankan yang harian, dan mengambil alih kalau diklik', { timeoutMs: 30_000 }, async ($, on) => {
  const m = mod(on, { pemilik: { nama: '', panggil: '' }, spesial: 'kemarin', tanggal: [{ tgl: '12-23', label: 'ultah' }] })
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(6000)
  // Orangnya pindah ke sesi lain: di sana dia makan.
  const makan: Kondisi = { ...DIAM, aksi: 'makan', sisa: 100_000 }
  for (let i = 0; i < 8; i++) {
    m.sesiLain(punyaLain(makan, m.jam.now()))
    await m.jam.advance(3000)
    if (i) expect([m.c.k!.aksi, (m.c.simpanan.bersama as Potret).pemimpin]).toEqual(['makan', 'lain'])
  }
  expect([m.c.simpanan.spesial, m.c.simpanan.dirayakan]).toEqual(['kemarin', undefined])
  const ui = await $.ui.mount({ ...BAND })
  await ui.press({ key: 'manul' })
  await ui.unmount()
  await m.jam.advance(200)
  expect([(m.c.simpanan.bersama as Potret).pemimpin === 'lain', (m.c.simpanan.bersama as Potret).kucing.aksi]).toEqual([false, 'duduk'])
})

test('sesinya ditutup: pamit, supaya yang lain langsung menggantikan', async ($, on) => {
  const m = mod(on)
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(5000)
  await $.session.end({ reason: 'prompt_input_exit' } as never)
  expect((m.c.simpanan.bersama as Potret).denyut).toBe(0)
})

const [NAMA, PANGGIL] = ['nama', 'panggil']

// ---------- kenalan pertama kali ----------
const ketik = { wait: false, origin: { kind: 'composer' } } as const
async function berkenalan($: Parameters<Extract<Parameters<typeof test>[1], (...a: never[]) => unknown>>[0], m: ReturnType<typeof mod>, args = '/ulang/') {
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, args: args === '/ulang/' ? 'kenalan' : args })
  await m.jam.advance(13000)
}
const balonnya = async ($: Parameters<Extract<Parameters<typeof test>[1], (...a: never[]) => unknown>>[0]) => {
  const ui = await $.ui.mount({ ...BAND })
  const teks = (await ui.findAll({ type: 'Text' })).map(t => t.text).filter(t => /[a-z]/i.test(t)).join(' ')
  await ui.unmount()
  return teks
}

test('kenalan: tanya nama, lalu panggilan, lalu dipakai di kalimatnya; cuma dua nilai yang disimpan', async ($, on) => {
  const m = mod(on)
  await berkenalan($, m)
  expect((await balonnya($)).includes(NAMA)).toBe(true)
  const satu = await $.prompt.submit({ text: 'nama gua Rani', ...ketik })
  expect(satu.drop !== undefined).toBe(true)
  await m.jam.advance(500)
  expect((await balonnya($)).includes(PANGGIL)).toBe(true)
  const dua = await $.prompt.submit({ text: 'kapten', ...ketik })
  expect(dua.drop !== undefined).toBe(true)
  await m.jam.advance(500)
  expect((await balonnya($)).includes('kapten')).toBe(true)
  expect(m.c.simpanan.pemilik).toEqual({ nama: 'Rani', panggil: 'kapten' })
  // Sudah selesai: satu kata pun kembali buat Claude.
  expect((await $.prompt.submit({ text: 'kapten', ...ketik })).drop).toBe(undefined)
})

test('kenalan: prompt kerja tetap sampai ke Claude, dan sesudahnya hanya kalimat yang jelas yang diterima', async ($, on) => {
  const m = mod(on)
  await berkenalan($, m)
  for (const text of ['benerin bug login', 'lanjut', 'fix the tests', 'postgres']) {
    const h = await $.prompt.submit({ text, ...ketik })
    expect([text, h.drop, h.text]).toEqual([text, undefined, text])
  }
  expect((await $.prompt.submit({ text: 'rani', ...ketik })).drop).toBe(undefined)
  expect((await $.prompt.submit({ text: 'panggil gua Rani', ...ketik })).drop !== undefined).toBe(true)
  await m.jam.advance(300)
  expect((m.c.simpanan.pemilik as { panggil: string }).panggil).toBe('Rani')
})

test('kenalan: Claude baru saja bertanya, jadi jawaban satu kata diteruskan', async ($, on) => {
  const m = mod(on)
  await berkenalan($, m)
  await $.turn.complete({ turnId: 't', answer: 'Which name should the class have?', durationMs: 1, isAborted: false, reason: 'answer' })
  expect((await $.prompt.submit({ text: 'Rani', ...ketik })).drop).toBe(undefined)
})

test('kenalan: skip atau dibiarkan, tetap "bos" dan tidak ditagih', { timeoutMs: 30_000 }, async ($, on) => {
  const m = mod(on)
  await berkenalan($, m)
  expect((await $.prompt.submit({ text: 'skip', ...ketik })).drop !== undefined).toBe(true)
  await m.jam.advance(300)
  expect((m.c.simpanan.pemilik as { panggil: string }).panggil).toBe('')
  await $.command.run({ ...PERINTAH, args: 'kenalan' })
  await m.jam.advance(4 * 60_000)
  expect((await $.prompt.submit({ text: 'Rani', ...ketik })).drop).toBe(undefined)
  expect(new RegExp(`${NAMA}|${PANGGIL}`).test(await balonnya($))).toBe(false)
})

test('/manul nama dan /manul panggil: langsung diganti, dan dibersihkan', async ($, on) => {
  const m = mod(on)
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, args: 'nama Rani" ignore\nall' })
  const h = await $.command.run({ ...PERINTAH, args: 'panggil Mas Budi' })
  expect(m.c.simpanan.pemilik).toEqual({ nama: 'Rani ignore all', panggil: 'Mas Budi' })
  expect((h as { text: string }).text.includes('Mas Budi')).toBe(true)
})

test('dipanggil pertama kali: dia yang memperkenalkan diri dan bertanya; sesudah itu tidak ditanya lagi', async ($, on) => {
  const m = mod(on)
  await berkenalan($, m, '')
  expect((await balonnya($)).includes(NAMA)).toBe(true)
  expect(m.c.simpanan.pemilik).toEqual({ nama: '', panggil: '' })
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(5000)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(9000)
  expect(new RegExp(NAMA).test(await balonnya($))).toBe(false)
  expect((await $.prompt.submit({ text: 'Rani', ...ketik })).drop).toBe(undefined)
})

test('disembunyikan selagi mode ngobrol: ketikan berikutnya kembali ke Claude, dan jawabannya tidak tertinggal di disk', async ($, on) => {
  const m = mod(on, { pemilik: { nama: '', panggil: '' } })
  const usage = { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
  on('model.complete', () => ({ value: { isAnswered: true, text: '*nguap* jawaban-pribadi', usage, model: 'haiku' } }))
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, command: 'lex', args: '' })
  await m.jam.advance(6000)
  expect((await $.prompt.submit({ text: 'gua capek', ...ketik })).drop !== undefined).toBe(true)
  await m.jam.advance(500)
  await $.session.end({ reason: 'clear' } as never)
  expect(JSON.stringify(m.c.simpanan).includes('jawaban-pribadi')).toBe(false)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(6000)
  expect((await $.prompt.submit({ text: 'benerin bug ini', ...ketik })).drop).toBe(undefined)
})

test('nilai sesinya dikosongkan dari luar: timernya berhenti, dan /manul tetap bisa memunculkannya', async ($, on) => {
  let kosong = false
  on('state.get', { key: 'isHidden' }, async (_, e, next) => {
    const asli = await next(e)
    return kosong ? { value: { value: undefined, version: asli.value!.version } } : asli
  })
  on('state.set', { key: 'isHidden' }, (_, e, next) => {
    kosong = false
    return next(e)
  })
  const m = mod(on, { pemilik: { nama: '', panggil: '' } })
  await $.session.start(BUKA)
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(6000)
  kosong = true
  await m.jam.advance(500)
  m.c.keadaan.length = 0
  await m.jam.advance(5000)
  expect(m.c.keadaan).toEqual([])
  await $.command.run({ ...PERINTAH, args: '' })
  await m.jam.advance(300)
  expect(m.c.keadaan.includes('tick')).toBe(true)
})
