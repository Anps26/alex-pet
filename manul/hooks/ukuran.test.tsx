import { expect, test } from 'claude-code/testing'
import { DASAR, bingkai } from './panggung'
import { GERAK, bingkaiGelinding, gerak } from './gerak'
import { LAKON } from './lakon'
import type { NamaLakon } from './lakon'
import { BENTUK, gambarKepala, gambarMuka, kolomBentuk, pilihBentuk, ruangBaris, tataLetak, tinggiPohon, tinggiTata } from './ukuran'
import { potong } from './tirai'
import { UMUM } from './ucapan'
import { JARAK_BALON } from './balon'

const KOLOM = [1, 6, 7, 12, 20, 29, 30, 34, 39, 40, 41, 46, 52, 60, 75, 100, 155, 240]
const BARIS = [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 14, 20, 33]
const PANJANG = 'gua lagi mikir panjang banget soal ikan, lalat, dan kenapa lu belum tidur juga padahal besok harus bangun pagi, *geleng*'

test('batas ukuran: penuh, kepala, lalu satu baris; lebar dan tinggi sama-sama dihitung', async () => {
  expect([pilihBentuk(40, 10), pilihBentuk(39, 30), pilihBentuk(200, 9), pilihBentuk(30, 6), pilihBentuk(29, 30), pilihBentuk(200, 5), pilihBentuk(1, 1)]).toEqual(['penuh', 'kepala', 'kepala', 'kepala', 'muka', 'muka', 'muka'])
  // Fullscreen: `maxRows` sudah berarti sisanya. Di luar itu tinggi terminal, jadi disisakan untuk kotak ketik. Baris tetangga ikut dikurangkan.
  expect([ruangBaris(16, true), ruangBaris(45, false), ruangBaris(20, false), ruangBaris(9, true, 1), ruangBaris(5, false)]).toEqual([16, 33, 8, 8, 1])
  expect(tinggiPohon({ type: 'Box', props: { width: 75, paddingX: 1 }, children: [{ type: 'Client', props: {} }, { type: 'Text', props: {}, children: ['Mochi'] }] })).toBe(1)
  expect(tinggiPohon({ type: 'Box', props: { flexDirection: 'column', borderStyle: 'round' }, children: [{ type: 'engine', ref: 1 }, { type: 'Text', children: ['a\nb'] }, { type: 'Text', children: ['c'] }] })).toBe(5)
})

test('semua pose, semua posisi, semua ukuran: tidak ada baris yang lebih lebar dari kolomnya', { timeoutMs: 30_000 }, async () => {
  const gambar = [
    ...(Object.keys(LAKON) as NamaLakon[]).flatMap(n => [0, 9, 31].flatMap(i => [false, true].map(kiri => bingkai(n, i, 1, i, kiri)))),
    ...GERAK.map(n => gerak(n, 7, DASAR)),
    ...[0, 5, 30, 60].flatMap(x => ([1, -1] as const).map(arah => bingkaiGelinding(x, x, 60, arah, x === 60 || x === 0 ? 4 : undefined, DASAR))),
  ]
  const salah: unknown[] = []
  for (const g of gambar) if (g.length !== 20 || g.some(r => r.length !== BENTUK.penuh.kolom)) salah.push([g.length, g[0]?.length])
  for (const raut of ['tidur', 'marah', 'ngomong', 'biasa'] as const)
    for (let t = 0; t < 88; t++) {
      const k = gambarKepala(raut, t)
      if (k.length !== BENTUK.kepala.baris * 2 || k.some(r => r.length !== BENTUK.kepala.kolom) || gambarMuka(raut, t).length !== BENTUK.muka.kolom) salah.push([raut, t])
    }
  for (const lebar of [40, 30, 7])
    for (const kolom of KOLOM)
      for (let x = -40; x <= kolom; x++) {
        const p = potong(['g'.repeat(lebar), 'g'.repeat(lebar)], kolomBentuk(x, lebar, kolom), kolom)
        if (p.kiri < 0 || p.gambar.some(r => p.kiri + r.length > kolom)) salah.push([lebar, kolom, x])
      }
  expect(salah).toEqual([])
})

test('semua ukuran: badan, balon, dan energinya muat di baris dan kolom yang ada; jawaban tidak pernah hilang', { timeoutMs: 30_000 }, async () => {
  const salah: unknown[] = []
  for (const kolom of KOLOM)
    for (const baris of BARIS)
      for (const x of new Set([-20, 0, 1, (kolom - 40) >> 1, kolom - 41, kolom - 40, kolom - 20]))
        for (const teks of ['', 'z z Z', 'laper nih', PANJANG, 'x'.repeat(90)])
          for (const penting of [false, true])
            for (const bar of [false, true]) {
              const t = tataLetak({ x, kolom, baris, teks, penting, bar })
              const kanan = t.isi.length ? t.taruh.balon + t.taruh.lebar : 0
              const tumpuk = t.taruh.samping === 'kiri' && t.isi.length > 0 && kanan + JARAK_BALON > Math.max(0, Math.min(t.x, kolom - t.lebar))
              if (tinggiTata(t) > baris || kanan > kolom || t.taruh.balon < 0 || tumpuk || (penting && teks && kolom >= 16 && !t.isi.length)) salah.push([kolom, baris, x, teks.slice(0, 9), penting, bar, t])
            }
  expect(salah.slice(0, 3)).toEqual([])
  // Dilonggarkan lagi: kembali penuh, dengan balon dan energinya.
  expect(BARIS.map(baris => tataLetak({ x: 60, kolom: 100, baris, teks: 'z z Z', penting: false, bar: true })).map(t => `${t.bentuk}${t.bar ? '+bar' : ''}`)).toEqual([...Array<string>(4).fill('muka'), 'kepala', 'kepala+bar', 'kepala+bar', 'kepala+bar', 'penuh', ...Array<string>(5).fill('penuh+bar')])
})

// Tata letak terminal, dihitung sendiri dari pohonnya: teks yang kelebaran dilipat, dan Button berisi Box makan satu kolom di kirinya.
type Pohon = { type: string; props: Record<string, unknown>; children: unknown[] }
function ukur(p: unknown, muat: number, lewat: string[]): [lebar: number, tinggi: number] {
  if (!p || typeof p !== 'object') return [0, 0]
  const { type, props = {}, children = [] } = p as Pohon
  const n = (k: string) => (props[k] as number) ?? 0
  if (type === 'Text') {
    const isi = (a: unknown): string => (typeof a === 'string' ? a : ((a as Pohon)?.children ?? []).map(isi).join(''))
    const baris = isi(p).split('\n').map(b => b.length)
    if (Math.max(...baris) > muat) lewat.push(`${Math.max(...baris)} > ${muat}: ${isi(p).slice(0, 20)}`)
    return [Math.max(...baris), baris.reduce((a, b) => a + Math.max(1, Math.ceil(b / Math.max(1, muat))), 0)]
  }
  if (type === 'Button') {
    const kartu = children.some(c => (c as Pohon)?.type === 'Box') ? 1 : 0
    const [w, h] = ukur({ type: 'Box', props: { flexDirection: 'column' }, children }, muat - kartu, lewat)
    return [w + kartu, h]
  }
  if (type !== 'Box') return [0, 0]
  const tepi = n('paddingLeft') + n('marginLeft') + n('marginRight')
  let sisa = (n('width') || muat - tepi) as number
  if (n('width') + tepi > muat) lewat.push(`kotak ${n('width')} + ${tepi} > ${muat}`)
  const kolom = props.flexDirection === 'column'
  let [w, h] = [0, 0]
  for (const c of children.flat() as Pohon[]) {
    if (c?.props?.position === 'absolute') {
      ukur(c, ((n('width') || muat - tepi) as number) - ((c.props.left as number) ?? 0), lewat)
      continue
    }
    const [cw, ch] = ukur(c, sisa, lewat)
    if (kolom) [w, h] = [Math.max(w, cw), h + ch]
    else [w, h, sisa] = [w + cw, Math.max(h, ch), sisa - cw]
  }
  return [(n('width') || w) + tepi, h]
}

test('yang tergambar di layar: tidak melebihi kolom atau baris yang ada, di ukuran apa pun', { timeoutMs: 60_000 }, async ($, on) => {
  const KONDISI = { aksi: 'duduk', sisa: 50, x: 0, arah: 1, energi: 80, lapar: 30, iseng: 0, kata: 'santai dulu' }
  let isi: Record<string, unknown> = {}
  on('state.get', ($, e, next) => (e.key in isi ? { value: { value: isi[e.key], version: 1 } } : next(e)))
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  const keadaan: Record<string, unknown>[] = [
    { kucing: { ...KONDISI, aksi: 'tidur' } },
    { kucing: { ...KONDISI, tampil: 100, kata: UMUM.makan[0] } },
    { kucing: { ...KONDISI, tampil: 0, pose: 'nyender' } },
    { kucing: { ...KONDISI, tampil: 0 }, jawaban: { kata: PANJANG, sampai: 9e9 } },
    { kucing: KONDISI, omelan: { babak: 2, kata: 'istirahat woi!' } },
    { kucing: { ...KONDISI, aksi: 'gelinding' } },
  ]
  const salah: unknown[] = []
  let ke = 0
  for (const [kolom, baris] of [[105, 16], [75, 12], [75, 9], [75, 6], [75, 3], [75, 1], [46, 20], [40, 10], [40, 11], [39, 20], [29, 20], [12, 4], [235, 40], [155, 10]] as const)
    for (const s of keadaan) {
      const jauh = Math.max(0, kolom - 40)
      const x = [0, jauh, jauh >> 1, Math.max(0, jauh - 1)][ke++ % 4]!
      isi = { isHidden: false, tick: ke * 7, ...s, kucing: { ...(s.kucing as object), x } }
      const ui = await $.ui.mount({ plugin: 'manul', component: 'AbovePrompt', surface: 'terminal', props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: baris, bodyColumns: kolom, scroll: { offset: 0, bodyRows: baris }, view: {} } } as never)
      const lewat: string[] = []
      const [lebar, tinggi] = ukur((await ui.findAll({ type: 'Box' }))[0], kolom, lewat)
      if (lewat.length || lebar > kolom || tinggi > baris || tinggi < 1) salah.push({ kolom, baris, x, s: Object.keys(s).join(), aksi: isi.kucing, lebar, tinggi, lewat: lewat.slice(0, 2) })
      await ui.unmount()
    }
  expect(salah.slice(0, 4)).toEqual([])
})
