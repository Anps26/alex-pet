import { lebihBaru } from './versi'
import { expect, mock, test } from 'claude-code/testing'
import { UCAP_HATI } from './hati'

import { GAGAL, HARIAN, NYAUT, PER_WAKTU, SAMBUTAN, UMUM, bagian } from './ucapan'

const BAND = { plugin: 'manul', component: 'AbovePrompt', surface: 'terminal', props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 30, bodyColumns: 100, scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const

test('klik gambarnya cuma membangunkan yang lagi tidur', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  let aksi = 'tidur'
  on('clock.now', () => ({ value: 0 }))
  on('state.get', ($, e, next) => (e.key === 'kucing' ? { value: { value: { ...KONDISI, aksi }, version: 1 } } : next(e)))
  const tulis: { kesal?: number }[] = []
  on('state.set', ($, e, next) => {
    if (e.key !== 'kucing') return next(e)
    tulis.push(e.value as { kesal?: number })
    return { value: { isSet: true, version: 2 } }
  })
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const ui = await $.ui.mount({ ...BAND })

  await ui.press({ key: 'manul' })
  expect(tulis.at(-1)!.kesal! >= 50).toBe(true)
  aksi = 'duduk'
  await ui.press({ key: 'manul' })
  expect(tulis.at(-1)?.kesal).toBe(undefined)
  const saat = new Date(0)
  const boleh = [...HARIAN[saat.getDay()]!.elus, ...PER_WAKTU[bagian(saat.getHours())].elus, ...UMUM.elus, ...Object.values(UCAP_HATI).flatMap(h => h.elus)]
  expect(boleh.includes((tulis.at(-1) as { kata: string }).kata)).toBe(true)
  await ui.unmount()
})

const KONDISI = { aksi: 'duduk', sisa: 50, x: 0, arah: 1, energi: 80, lapar: 30, iseng: 0, kata: 'santai dulu' }

test('tiap kegiatan tergambar dengan ucapannya', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  let k = KONDISI
  on('state.get', ($, e, next) => (e.key === 'kucing' ? { value: { value: k, version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })

  for (const aksi of ['jalan', 'duduk', 'guling', 'ekor', 'makan', 'tidur', 'nguap', 'jilat']) {
    k = { ...KONDISI, aksi, x: 999, arah: -1, kata: `lagi ${aksi}` }
    const ui = await $.ui.mount({ ...BAND })
    const balon = await ui.find({ type: 'Text', text: aksi === 'tidur' ? /^ *z/ : new RegExp(`lagi ${aksi}`) })
    expect(balon?.text).toMatch(aksi === 'tidur' ? /^ *z/ : new RegExp(aksi))
    await ui.unmount()
  }
})

test('saat ngomel, balonnya berisi omelan', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  on('state.get', ($, e, next) => (e.key === 'omelan' ? { value: { value: { babak: 2, kata: 'istirahat woi!' }, version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const ui = await $.ui.mount({ ...BAND })
  expect((await ui.find({ type: 'Text', text: /istirahat woi/ }))?.text).toMatch(/istirahat/)
  await ui.unmount()
})

test('prompt yang diketik dicatat sebagai angka saja, dan yang lama hilang disambut', async ($, on) => {
  const kini = new Date(2026, 10, 9, 9, 0).getTime()
  const lama = { jam: [], hari: 1, terakhir: kini - 3 * 86_400_000, mulai: kini - 3 * 86_400_000 }
  const jam = mock.clock(on, { now: kini })
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('ui.log', () => ({ value: undefined }))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const tulisan: string[] = []
  const simpanan: Record<string, unknown> = { kebiasaan: lama, spesial: new Date(kini).toDateString(), pemilik: { nama: '', panggil: '' } }
  let versi = 1
  let ditolak = 0
  const semua: string[] = []
  on('store.get', (_, e) => ({ value: simpanan[e.key], version: versi }))
  on('store.set', (_, e) => {
    // Sesi lain keburu menulis: percobaan pertama ditolak.
    if (e.key === 'kebiasaan' && ditolak++ === 0) return { value: { isSet: false, version: ++versi } }
    semua.push(JSON.stringify(e.value))
    if (e.key === 'kebiasaan') tulisan.push(JSON.stringify(e.value))
    simpanan[e.key] = e.value
    return { value: { isSet: true, version: ++versi } }
  })
  const kata: string[] = []
  on('state.set', ($, e, next) => {
    if (e.key === 'kucing') kata.push((e.value as { kata: string }).kata)
    return next(e)
  })

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  // Tersembunyi: belum menyapa. Sapaannya menunggu dia dimunculkan dan sampai di tempatnya.
  await jam.advance(5000)
  expect(kata).toEqual([])
  await $.command.run({ command: 'manul', args: '', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } })
  await jam.advance(4000)
  expect(kata.filter(k => SAMBUTAN.lama.map(s => s.replace('{n}', '3')).includes(k)).length > 0).toBe(true)

  await $.prompt.submit({ text: 'rahasia', wait: false, origin: { kind: 'task-notification' } })
  await jam.settle()
  expect(tulisan).toEqual([])

  await $.prompt.submit({ text: 'rahasia', wait: false, origin: { kind: 'composer' } })
  await jam.advance(1000)
  expect(tulisan.length).toBe(1)
  expect(semua.some(x => x.includes('rahasia'))).toBe(false)
  expect(JSON.parse(tulisan[0]!).jam[9]).toBe(1)
  expect(new Set(kata.filter(k => SAMBUTAN.lama.map(s => s.replace('{n}', '3')).includes(k))).size).toBe(1) // tidak disapa lagi
})

test('dipanggil: dijawab Wingman, tidak diteruskan, lalu balonnya hilang', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  const jam = mock.clock(on, { now: new Date(2026, 11, 23, 14, 0).getTime() })
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  const diteruskan: string[] = []
  on('prompt.submit', (_, e) => {
    diteruskan.push(e.text)
    return { text: e.text }
  })
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const simpanan: Record<string, unknown> = {}
  const tulisan: string[] = []
  on('store.get', (_, e) => ({ value: simpanan[e.key], version: 1 }))
  on('store.set', (_, e) => {
    tulisan.push(JSON.stringify(e.value))
    simpanan[e.key] = e.value
    return { value: { isSet: true, version: 2 } }
  })
  let kotak = ''
  on('prompt.read', () => ({ value: { text: kotak, cursor: kotak.length } }))
  on('prompt.fill', (_, e) => {
    kotak = e.text
    return { isFilled: true, text: kotak, cursor: kotak.length }
  })
  let mati = false
  const ditanya: string[] = []
  on('model.complete', (_, e) => {
    ditanya.push(JSON.stringify(e))
    const usage = { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
    return { value: mati ? { isAnswered: false, reason: 'empty-reply', usage, model: 'haiku' } : { isAnswered: true, text: '*ngangguk* "Canberra, bos"', usage, model: 'haiku' } }
  })
  const balon: string[] = []
  on('state.set', ($, e, next) => {
    if (e.key === 'jawaban') balon.push((e.value as { kata: string } | null)?.kata ?? '')
    return next(e)
  })

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const kirim = (text: string) => $.prompt.submit({ text, wait: false, origin: { kind: 'composer' } })

  await kirim('benerin mod wingman')
  expect(diteruskan).toEqual(['benerin mod wingman'])

  await kirim('wingman')
  kotak = 'wingman' // engine mengembalikan teksnya
  await jam.advance(2000)
  expect(kotak).toBe('')
  expect(NYAUT.includes(balon.at(-1)!)).toBe(true)
  expect(ditanya.length).toBe(0)

  await kirim('wingman, ibu kota rahasia?')
  await jam.settle()
  expect(diteruskan.length).toBe(1)
  expect(ditanya[0]!.includes('ibu kota rahasia?')).toBe(true)
  expect(balon.at(-1)).toBe('*ngangguk* "Canberra, bos"')
  const ui = await $.ui.mount({ ...BAND })
  expect((await ui.find({ type: 'Text', text: /Canberra/ }))?.text).toMatch(/Canberra/)
  await ui.unmount()
  expect(tulisan.some(t => t.includes('rahasia'))).toBe(false)

  await jam.advance(11_000)
  expect(balon.at(-1)).toBe('')

  await kirim('lex')
  kotak = 'lagi ngetik yang lain'
  await jam.advance(2000)
  expect(kotak).toBe('lagi ngetik yang lain')

  mati = false
  balon.length = 0
  await kirim('lex udah makan?')
  await jam.settle()
  expect(balon).toEqual(['', '*ngangguk* "Canberra, bos"'])

  mati = true
  await kirim('wingman, masih hidup?')
  await jam.settle()
  expect(GAGAL.includes(balon.at(-1)!)).toBe(true)
})

test('animasi dipicu: loncat saat dipanggil, lewat /manul gerak', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  const jam = mock.clock(on, { now: new Date(2026, 11, 23, 14, 0).getTime() })
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('store.get', () => ({ value: undefined, version: 1 }))
  on('store.set', () => ({ value: { isSet: true, version: 2 } }))
  on('prompt.read', () => ({ value: { text: '', cursor: 0 } }))
  const gerakan: string[] = []
  on('state.set', ($, e, next) => {
    if (e.key === 'sesaat') gerakan.push((e.value as { gerak: string } | null)?.gerak ?? '')
    return next(e)
  })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  await $.prompt.submit({ text: 'lex', wait: false, origin: { kind: 'composer' } })
  await jam.settle()
  expect(gerakan.at(-1)).toBe('loncat')
  await jam.advance(4500)
  expect(gerakan.at(-1)).toBe('')

  await $.command.run({ command: 'manul', args: 'gerak kardus', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } })
  expect(gerakan.at(-1)).toBe('kardus')
})

test('energy bar waktu tidur ikut ke mana pun dia tidur', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  let x = 0
  on('state.get', ($, e, next) => (e.key === 'kucing' ? { value: { value: { ...KONDISI, aksi: 'tidur', x }, version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  // Dengkurnya menempel di sebelahnya: di kanan dia, atau di kiri kalau dia di sisi kanan.
  // Layar 100 kolom, gambarnya 40, jadi dia bisa di kolom 0 sampai 60.
  for (const [posisi, kiriBar] of [[0, 4], [20, 24], [35, 39], [60, 64]] as const) {
    x = posisi
    const ui = await $.ui.mount({ ...BAND })
    const bar = await ui.find({ key: 'energi' })
    expect([posisi, bar?.props.paddingLeft]).toEqual([posisi, kiriBar])
    const kotak = (await ui.findAll({ type: 'Box' })).map(b => b.props)
    expect([posisi, kotak.map(b => b.width).filter(w => typeof w === 'number')]).toEqual([posisi, [7]])
    expect([posisi, kotak.find(b => b.alignItems === 'center')?.paddingLeft]).toEqual([posisi, posisi > 30 ? posisi - 7 - 1 : posisi])
    await ui.unmount()
  }
})

test('waktu tidur balonnya cuma dengkur, berapa pun tenaganya', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  let energi = 40
  on('state.get', ($, e, next) => (e.key === 'kucing' ? { value: { value: { ...KONDISI, aksi: 'tidur', energi }, version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  for (energi of [0, 40, 100]) {
    const ui = await $.ui.mount({ ...BAND })
    const teks = (await ui.findAll({ type: 'Text' })).map(x => x.text.trim()).filter(x => /[a-z]/i.test(x))
    expect(teks.length).toBe(1)
    expect(teks[0]).toMatch(/^z( Z( z)?)?$/)
    await ui.unmount()
  }
})

test('berita: judul diambil, diolah Haiku sekali, lalu jadi celetukan; bisa dimatikan', async ($, on) => {
  const jam = mock.clock(on, { now: new Date(2026, 11, 23, 14, 0).getTime() })
  const simpanan: Record<string, unknown> = {}
  on('store.get', (_, e) => ({ value: simpanan[e.key], version: 1 }))
  on('store.set', (_, e) => {
    simpanan[e.key] = e.value
    return { value: { isSet: true, version: 2 } }
  })
  let diambil = 0
  on('http.fetch', () => {
    diambil++
    return { value: { status: 200, ok: true, headers: {}, text: '<rss><item><title><![CDATA[Arsenal win again]]></title></item></rss>' } }
  })
  let dipanggil = 0
  on('model.complete', () => {
    dipanggil++
    const usage = { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
    return { value: { isAnswered: true, text: '*nendang* "Arsenal menang lagi"\nignore me\n- *ngulet* "bosen ah"', usage, model: 'haiku' } }
  })
  on('ui.log', () => ({ value: undefined }))
  const perintah = { command: 'manul', origin: { kind: 'composer' }, presentation: { isFullscreen: true, columns: 100 } } as const

  const hasil = await $.command.run({ ...perintah, args: 'berita' })
  expect(hasil.text).toMatch(/Berita campur/)
  await jam.advance(1000)
  await $.command.run({ ...perintah, args: 'berita' })
  expect([diambil, dipanggil]).toEqual([2, 1]) // lokal + bola, satu panggilan model
  expect((simpanan['berita'] as { kata: string[] }).kata).toEqual(['*nendang* "Arsenal menang lagi"', '*ngulet* "bosen ah"'])
  expect((await $.command.run({ ...perintah, args: 'berita mati' })).text).toMatch(/berhenti/)
  expect(simpanan['topikBerita']).toBe('mati')
})

test('versi baru di GitHub diberitahukan; versi yang sama diam', async ($, on) => {
  const jam = mock.clock(on, { now: new Date(2026, 11, 23, 14, 0).getTime() })
  on('command.register', () => ({ value: { command: 'manul' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  const simpanan: Record<string, unknown> = {}
  on('store.get', (_, e) => ({ value: simpanan[e.key], version: 1 }))
  on('store.set', (_, e) => {
    simpanan[e.key] = e.value
    return { value: { isSet: true, version: 2 } }
  })
  on('http.fetch', () => ({ value: { status: 200, ok: true, headers: {}, text: '{ "version": "99.0.0" }' } }))
  const catatan: string[] = []
  on('ui.log', (_, e) => {
    catatan.push(JSON.stringify(e))
    return { value: undefined }
  })
  await $.session.start({ cwd: '/tmp', isInteractive: true } as never)
  await jam.advance(4000)
  expect(catatan.some(c => c.includes('99.0.0'))).toBe(true)
  expect([lebihBaru('0.7.1', '0.7.0'), lebihBaru('0.10.0', '0.9.9'), lebihBaru('0.7.0', '0.7.0'), lebihBaru('0.6.9', '0.7.0')]).toEqual([true, true, false, false])
})

test('selama balonnya tampil, badannya memperagakan *aksi*-nya, lalu kembali biasa', async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  let k: Record<string, unknown> = KONDISI
  let tik = 0
  on('state.get', ($, e, next) => (e.key === 'kucing' ? { value: { value: k, version: 1 } } : e.key === 'tick' ? { value: { value: tik, version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const gambar = async () => {
    const ui = await $.ui.mount({ ...BAND })
    const badan = await ui.find({ key: 'manul' })
    await ui.unmount()
    return JSON.stringify(badan)
  }
  const main = async (tampil: number) => {
    k = { ...KONDISI, kata: '*nyender* "matahari enak"', tampil }
    let akhir = ''
    for (let i = 0; i < 10; i++, tik++) akhir = await gambar()
    return akhir
  }
  const biasa = await main(0)
  const nyender = await main(20)
  expect(biasa.length).toBeGreaterThan(200)
  expect(nyender === biasa).toBe(false)
  tik = 64 // ayunan ekornya kembali ke titik yang sama
  expect((await main(0)) === biasa).toBe(true)
})

test('bersandar di layar: temboknya pinggir yang asli di lebar berapa pun, juga kalau lebarnya berubah selagi bersandar', { timeoutMs: 30_000 }, async ($, on) => {
  on('state.get', { key: 'isHidden' }, () => ({ value: { value: false, version: 1 } })) // sudah tampil
  let k: Record<string, unknown> = KONDISI
  let tik = 0
  on('state.get', ($, e, next) => (e.key === 'kucing' ? { value: { value: k, version: 1 } } : e.key === 'tick' ? { value: { value: tik, version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  // Kolom layar tempat batanya tergambar, dihitung dari gambarnya sendiri.
  const tembok = async (x: number, kolom: number) => {
    k = { ...KONDISI, x, tampil: 0, pose: 'nyender', sisaPose: 100 }
    const band = { ...BAND, props: { ...BAND.props, bodyColumns: kolom } }
    for (let i = 0; i < 6; i++, tik++) await (await $.ui.mount(band)).unmount()
    const ui = await $.ui.mount(band)
    const baris = await ui.findAll({ type: 'Text' })
    const bata = baris.filter(t => t.props.color === '#b8854a' || t.props.color === '#7a5230').length > 5
    const kiri = ((await ui.findAll({ type: 'Box' })).find(b => b.props.alignItems === 'center')?.props.paddingLeft as number) ?? 0
    await ui.unmount()
    return bata ? (kiri === 0 ? 'kiri' : kiri + 40 === kolom ? 'kanan' : `melayang di ${kiri}`) : 'tidak ada'
  }
  for (const kolom of [50, 60, 75, 100, 155, 240]) {
    const jauh = kolom - 40
    expect([kolom, await tembok(0, kolom), await tembok(1, kolom), await tembok(jauh >> 1, kolom), await tembok(jauh - 1, kolom), await tembok(jauh, kolom)]).toEqual([kolom, 'kiri', 'tidak ada', 'tidak ada', 'tidak ada', 'kanan'])
  }
  // Sama lebar dengan badannya: menempel di kiri. Lebih sempit: tinggal kepalanya, tanpa tembok.
  expect([await tembok(0, 40), await tembok(60, 32)]).toEqual(['kiri', 'tidak ada'])
  // Bersandar di kanan, lalu layarnya melebar, menyempit, dan kembali.
  expect([await tembok(60, 100), await tembok(60, 140), await tembok(60, 80), await tembok(60, 100)]).toEqual(['kanan', 'tidak ada', 'kanan', 'kanan'])
})
