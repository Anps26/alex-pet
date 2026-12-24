import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Gaya, Kebiasaan, Kondisi, Mood, Ngoding } from '../types'
import { BELUM_KENAL, kedatangan, pelajari, rapikan } from './kebiasaan'
import { BELUM_NGODING, LAHIR, BABAK, LAMA_NGOMEL, babak, energiBar, catat, cek, maju, ucapanBabak, bangunkan, elus, munculkan, salam, sambut, dipanggil, disuruh, LAMA_CELETUK, SPESIAL, suasanaKini } from './kucing'
import { berbobot, lamaTampil, omongan, panggilan, perintah, rapikanJawaban, rapikanPanjang, UDAHAN, suruhan, tandaPindah, peragaan, undi } from './jawab'
import type { Arah } from './jawab'
import { hatiHari } from './hati'
import type { Hati } from './hati'
import { JEDA_AMBIL, TOPIK, celetukanBerita, judulRss, konteksBerita, masihHangat, perintahBerita, sumberTopik } from './berita'
import type { Berita, Topik } from './berita'
import { BELUM_ADA, adaDiDaftar, bacaBuddy, efektif, namai, samakan } from './buddy'
import type { Buddy } from './buddy'
import { ambilAksi, cocokkan } from './aksi'
import { DUDUK, LIRIK, TATAPAN, TERIAK, WARNA } from './gambar'
import { GERAK, bingkaiGelinding } from './gerak'
import type { Gerak } from './gerak'
import { GERAK_EN, HATI_EN, PILIHAN, TEKS, kenali, pilihBahasa, terjemah } from './bahasa'
import type { Bahasa, Pilihan } from './bahasa'
import { KENALAN } from './kenalan'
import { ALAMAT_VERSI, KABAR_UPDATE, VERSI, lebihBaru, versiDari } from './versi'
import { adaLakon } from './lakon'
import type { NamaLakon } from './lakon'
import { DASAR, pentas, pilihLakon } from './panggung'
import type { Peran } from './panggung'
import { GAGAL, LEBAR_TEKS, MIKIR, NYAUT, UCAPAN, bungkus } from './ucapan'

const mood = atom({ plugin: 'manul', key: 'mood' } as const, 'santai' as Mood)
const tick = atom({ plugin: 'manul', key: 'tick' } as const, 0)
const isHidden = atom({ plugin: 'manul', key: 'isHidden' } as const, false)


const kucing = atom({ plugin: 'manul', key: 'kucing' } as const, LAHIR as Kondisi)

const ngoding = atom({ plugin: 'manul', key: 'ngoding' } as const, BELUM_NGODING as Ngoding)
// null = tidak sedang ngomel.
const marah = atom({ plugin: 'manul', key: 'omelan' } as const, null as { babak: number; kata: string } | null)
const jawaban = atom({ plugin: 'manul', key: 'jawaban' } as const, null as { kata: string; sampai: number } | null)
// Animasi yang dipicu kejadian, sebentar saja.
const sesaat = atom({ plugin: 'manul', key: 'sesaat' } as const, null as { gerak: string; sampai: number } | null)
const ngobrolTerus = atom({ plugin: 'manul', key: 'ngobrolTerus' } as const, false) // mode ngobrol: semua ketikan buat Alex


const LEBAR = DUDUK[0]!.length

type Potongan = { isi: string; fg?: `#${string}`; bg?: `#${string}` }

// Dua baris piksel jadi satu baris terminal; sel bersebelahan yang sewarna digabung.
function potongan(atas: string, bawah: string): Potongan[] {
  const hasil: Potongan[] = []
  for (let x = 0; x < atas.length; x++) {
    const a = WARNA[atas[x]!]
    const b = WARNA[bawah[x]!]
    const sel: Potongan = !a && !b ? { isi: ' ' } : { isi: a ? '▀' : '▄', fg: a ?? b, bg: a ? b : undefined }
    const akhir = hasil[hasil.length - 1]
    if (akhir && akhir.fg === sel.fg && akhir.bg === sel.bg && akhir.isi[0] === sel.isi) akhir.isi += sel.isi
    else hasil.push(sel)
  }
  return hasil
}
// Bingkai yang sama tidak dipotong dua kali.
const terpotong = new WeakMap<readonly string[], Potongan[][]>()
function barisGambar(b: readonly string[]): Potongan[][] {
  const ada = terpotong.get(b)
  if (ada) return ada
  const baru = Array.from({ length: b.length / 2 }, (_, y) => potongan(b[y * 2]!, b[y * 2 + 1]!))
  terpotong.set(b, baru)
  return baru
}

let peran: Peran | null = null // lakon yang sedang main, termasuk peralihannya
let intipEnergi = 0 // tik sampai kapan bar ditampilkan karena diminta
let berita: Berita | null = null // salinan dari $.store, dipakai bersama semua sesi
let nomorBerita = 0
let kebiasaan: Kebiasaan = BELUM_KENAL // salinan dari $.store, dibaca ulang tiap 10 detik karena dipakai semua sesi
let dibuka = 0
let hatiPaksa: Hati | undefined // dari `/manul mood <nama>`, untuk mencoba

let buddy: Buddy = BELUM_ADA // salinan dari $.store
const kinian = (kini: number) => ({ ...suasanaKini(kini, kebiasaan, dibuka, hatiPaksa), buddy: efektif(buddy).ada })

async function ubahBuddy($: EngineInterface, baru: Partial<Buddy>) {
  const lama = { ...BELUM_ADA, ...((await $.store.get('buddy')) as Buddy | undefined) }
  buddy = { ...lama, ...baru }
  if (buddy.ada !== lama.ada || buddy.nama !== lama.nama || buddy.paksa !== lama.paksa) await $.store.set('buddy', buddy)
}
async function kenaliBuddy($: EngineInterface, baris: readonly string[] | undefined) {
  const info = bacaBuddy(baris)
  if (info) await ubahBuddy($, { ada: true, ...(info.nama ? { nama: info.nama } : {}) })
}
let dilihat: boolean | null = null // dari daftar sel di samping prompt; disimpan lewat timer
let sudahDisapa = 0 // jeda yang sudah disambut, supaya tidak disapa dua kali

let bahasa: Bahasa = 'id' // ditentukan waktu sesi dibuka, dipakai saat menggambar dan membalas
let bahasaPerangkat: Promise<Bahasa> | undefined // cukup dideteksi sekali per sesi

// Bahasa perangkat: macOS dulu, lalu env, lalu Intl. Di luar macOS perintah `defaults` gagal, dan itu tidak apa-apa.
async function deteksi($: EngineInterface): Promise<Bahasa> {
  const mac = await $.process.run(['defaults', 'read', '-g', 'AppleLocale'], { timeoutMs: 2000 }).then(h => (h.exitCode === 0 ? h.stdout : undefined)).catch(() => undefined)
  const env = await Promise.all([$.env.get('LC_ALL'), $.env.get('LC_MESSAGES'), $.env.get('LANG')]).catch(() => [])
  let intl: string | undefined
  try {
    intl = Intl.DateTimeFormat().resolvedOptions().locale
  } catch {} // lingkungan tanpa Intl
  return pilihBahasa([mac, ...env, intl])
}

// Pilihan `/manul lang` menang; selain itu ikut perangkat. Dibaca ulang berkala supaya sesi lain ikut ganti. True kalau bahasanya berubah.
async function aturBahasa($: EngineInterface): Promise<boolean> {
  const pilihan = await $.store.get('bahasa').catch(() => bahasa)
  const lama = bahasa
  bahasa = pilihan === 'id' || pilihan === 'en' ? pilihan : await (bahasaPerangkat ??= deteksi($))
  return bahasa !== lama
}

async function daftarkan($: EngineInterface) {
  await $.command.register({ name: 'manul', description: TEKS[bahasa].perintah, argumentHint: TEKS[bahasa].petunjuk })
  await $.command.register({ name: 'lex', description: bahasa === 'en' ? 'Chat with Alex (no message: chat mode)' : 'Ngobrol sama Alex (tanpa pesan: mode ngobrol)', argumentHint: bahasa === 'en' ? 'message' : 'pesan' })
  await $.command.register({ name: 'alex', description: bahasa === 'en' ? 'Chat with Alex (no message: chat mode)' : 'Ngobrol sama Alex (tanpa pesan: mode ngobrol)', argumentHint: bahasa === 'en' ? 'message' : 'pesan' })
}

async function ingat($: EngineInterface, kini: number) {
  // Store sedang tidak bisa dibaca: pakai salinan terakhir.
  kebiasaan = rapikan(await $.store.get('kebiasaan').catch(() => kebiasaan), kini)
}

// Catat kehadiran yang punya, lalu sambut kalau dia baru balik. Ditulis bersyarat karena sesi lain bisa menulis bersamaan.
async function hadir($: EngineInterface, kini: number) {
  let lama = kebiasaan
  for (let coba = 0; coba < 3; coba++) {
    const { value, version } = await $.store.get('kebiasaan', { isVersioned: true })
    lama = rapikan(value, kini)
    kebiasaan = pelajari(lama, kini)
    if (kebiasaan === lama || (await $.store.set('kebiasaan', kebiasaan, { ifVersion: version })).isSet) break
  }
  const datang = lama.terakhir === sudahDisapa ? null : kedatangan(lama, kini)
  if (datang) await update($, kucing, k => sambut(k, kinian(kini), datang, Math.random))
}

// Tanya-jawab terakhir selama sesi ini, supaya bisa nyambung. Tidak disimpan ke disk.
let obrolan: string[] = []
let nomorTanya = 0 // jawaban yang datang belakangan dari pertanyaan lama dibuang

const sembarang = (isi: readonly string[]) => isi[Math.floor(Math.random() * isi.length)]!

// Prompt yang di-drop dikembalikan engine ke kotak ketik, jadi dikosongkan lagi.
// Hanya kalau isinya masih pesan tadi: ketikan baru tidak boleh ikut terhapus.
async function kosongkan($: EngineInterface, teks: string) {
  for (const jeda of [30, 100, 300, 1000]) {
    await $.clock.sleep(jeda)
    const kotak = await $.prompt.read()
    if (kotak.text.trim() === teks.trim()) return void (await $.prompt.fill({ text: '' }))
    if (kotak.text !== '') return
  }
}

async function ngomong($: EngineInterface, kata: string, lama = lamaTampil(kata)) {
  const sampai = (await $.clock.now()) + lama
  await update($, jawaban, () => ({ kata, sampai }))
}

async function peragakan($: EngineInterface, nama: NamaLakon, lama: number) {
  const sampai = (await $.clock.now()) + lama
  await update($, sesaat, () => ({ gerak: nama, sampai }))
}

// Disuruh pindah: jawaban yang masih tampil dibuang supaya dia bisa langsung jalan.
async function pindah($: EngineInterface, ke: Arah, jauh: number) {
  nomorTanya++
  await update($, isHidden, () => false)
  await update($, jawaban, () => null)
  await update($, sesaat, () => null)
  const s = kinian(await $.clock.now())
  await update($, kucing, k => disuruh(k, ke, s, Math.random, jauh))
}

// Ambil berita kalau yang tersimpan sudah lewat JEDA_AMBIL. Topik 'mati' = tidak ambil apa-apa.
async function ambilBerita($: EngineInterface): Promise<Berita | null> {
  const kini = await $.clock.now()
  const topik = ((await $.store.get('topikBerita')) ?? 'campur') as Topik | 'mati'
  if (topik === 'mati') return (berita = null)
  const simpanan = (await $.store.get('berita')) as (Berita & { dicoba?: number }) | undefined
  if (simpanan?.topik === topik && (simpanan.bahasa ?? 'id') === bahasa) {
    berita = simpanan
    // `dicoba` mencegah sesi lain (atau percobaan gagal) memanggil model berkali-kali.
    if (kini - Math.max(simpanan.waktu, simpanan.dicoba ?? 0) < (simpanan.kata.length ? JEDA_AMBIL : JEDA_AMBIL / 6)) return berita
  }
  const lama: Berita = simpanan?.topik === topik && (simpanan.bahasa ?? 'id') === bahasa ? simpanan : { topik, waktu: 0, judul: [], kata: [], bahasa }
  await $.store.set('berita', { ...lama, dicoba: kini })
  // Sumber yang gagal dilewati; yang lain tetap dipakai.
  const daftar = await Promise.all(sumberTopik(topik, bahasa).map(u => $.http.fetch(u).then(r => (r.ok ? judulRss(r.text) : [])).catch(() => [] as string[])))
  const judul = daftar.flat()
  if (!judul.length) return berita
  const hasil = await $.model.complete({ model: 'haiku', system: perintahBerita(topik, bahasa), prompt: judul.map(j => `- ${j}`).join('\n'), maxTokens: 300, timeoutMs: 20_000 })
  const kata = hasil.isAnswered ? celetukanBerita(hasil.text) : []
  if (!kata.length) return berita
  berita = { topik, waktu: kini, judul, kata, bahasa }
  await $.store.set('berita', berita)
  return berita
}

// Nyeletuk satu berita, gantian.
async function nyeletukBerita($: EngineInterface, b: Berita) {
  const kata = b.kata[nomorBerita++ % b.kata.length]!
  // Yang punya *aksi* diperagakan menurut aksinya.
  if (!ambilAksi(kata).some(cocokkan) && (b.topik === 'bola' || /\b(bola|gol|liga|kalah|menang)\b/i.test(kata))) await peragakan($, 'bola', 4000)
  await ngomong($, kata, 7000)
}

// Ada versi lebih baru di GitHub? Kasih tahu sekali tiap sesi dibuka.
async function cekUpdate($: EngineInterface) {
  const r = await $.http.fetch(ALAMAT_VERSI)
  const baru = r.ok ? versiDari(r.text) : null
  if (!baru || !lebihBaru(baru, VERSI)) return
  await ngomong($, KABAR_UPDATE, 12_000)
  $.ui.log(bahasa === 'en' ? `Alex ${baru} is out (you have ${VERSI}). Please update:` : `Alex ${baru} sudah ada (punyamu ${VERSI}). Silakan update:`)
  $.ui.log(bahasa === 'en' ? 'git pull in the alex-pet folder, copy manul to ~/.claude/skills again, then /reload-plugins' : 'git pull di folder alex-pet, salin ulang manul ke ~/.claude/skills, lalu /reload-plugins')
}

async function jawab($: EngineInterface, tanya: string, jauh: number) {
  const nomor = ++nomorTanya
  await update($, isHidden, () => false)
  await update($, kucing, dipanggil)
  if (!tanya) {
    await peragakan($, 'loncat', 1800)
    return ngomong($, sembarang(NYAUT))
  }
  await update($, sesaat, () => null) // gerakan sebelumnya berhenti supaya tidak menutupi *aksi* di balonnya
  // Selagi mikir, gerakannya ikut *aksi* di balonnya. Obrolan biasa: balonnya kosong dulu, jawabannya langsung muncul.
  await ngomong($, berbobot(tanya) ? sembarang(MIKIR) : '', 20_000)
  const riwayat = obrolan.length ? `Earlier chat:\n${obrolan.join('\n')}\n\n` : ''
  const hasil = await $.model
    .complete({ model: 'haiku', system: perintah(undi(Math.random), await $.clock.now(), hatiPaksa, bahasa), prompt: `${konteksBerita(berita, await $.clock.now())}${riwayat}${bahasa === 'en' ? 'Boss' : 'Bos'}: ${tanya}`, maxTokens: 120, timeoutMs: 15_000 })
    .catch(() => null) // model diblokir atau ditolak
  if (nomor !== nomorTanya) return
  const ke = hasil?.isAnswered ? tandaPindah(hasil.text) : null
  if (ke) return pindah($, ke === 'sono' && /\b(?:sobat|pal)\b/i.test(samakan(tanya, efektif(buddy).nama)) ? 'sobat' : ke, jauh)
  const teks = hasil?.isAnswered ? rapikanJawaban(hasil.text) : ''
  if (teks) obrolan = [...obrolan, `${bahasa === 'en' ? 'Boss' : 'Bos'}: ${tanya}\nAlexander: ${teks}`].slice(-3)
  await ngomong($, teks || sembarang(GAGAL))
}

// Obrolan panjang (`/lex`, `/alex`): jawaban lengkap untuk transkrip, balon dan badannya ikut versi pendeknya.
async function ngobrol($: EngineInterface, pesan: string, jauh: number): Promise<string> {
  const nomor = ++nomorTanya
  await update($, isHidden, () => false)
  await update($, kucing, dipanggil)
  await update($, sesaat, () => null)
  await ngomong($, sembarang(MIKIR), 30_000)
  const riwayat = obrolan.length ? `Earlier chat:\n${obrolan.join('\n')}\n\n` : ''
  const kini = await $.clock.now()
  const hasil = await $.model
    .complete({ model: 'haiku', system: perintah(undi(Math.random), kini, hatiPaksa, bahasa, true), prompt: `${konteksBerita(berita, kini)}${riwayat}${bahasa === 'en' ? 'Boss' : 'Bos'}: ${pesan}`, maxTokens: 350, timeoutMs: 20_000 })
    .catch(() => null)
  const ke = hasil?.isAnswered ? tandaPindah(hasil.text) : null
  if (ke) {
    await pindah($, ke === 'sono' && /\b(?:sobat|pal)\b/i.test(samakan(pesan, efektif(buddy).nama)) ? 'sobat' : ke, jauh)
    return bahasa === 'en' ? 'Alex is on the move.' : 'Alex jalan dulu.'
  }
  const teks = hasil?.isAnswered ? rapikanPanjang(hasil.text) : ''
  if (teks) obrolan = [...obrolan, `${bahasa === 'en' ? 'Boss' : 'Bos'}: ${pesan}\nAlexander: ${teks}`].slice(-10)
  const balasan = teks || sembarang(GAGAL)
  if (nomor === nomorTanya) await ngomong($, hasil?.isAnswered && teks ? rapikanJawaban(hasil.text) : balasan)
  return `Alex: ${balasan.replace(/"/g, '')}`
}

// `/lex` tanpa pesan: nyalakan atau matikan mode ngobrol.
async function modeNgobrol($: EngineInterface, nyala: boolean): Promise<string> {
  await update($, ngobrolTerus, () => nyala)
  return nyala
    ? bahasa === 'en' ? 'Chat mode on: everything you type goes to Alex, not Claude. Type /lex or bye to stop.' : 'Mode ngobrol nyala: semua yang lu ketik ke Alex, bukan ke Claude. Ketik /lex atau udahan buat berhenti.'
    : bahasa === 'en' ? 'Chat mode off. Back to Claude.' : 'Mode ngobrol mati. Balik ke Claude.'
}

export const register: Register = on => {
  let jauhTerminal = 40 // diisi saat menggambar, sesuai lebar terminal

  on('session.start', async ($, e, next) => {
    await aturBahasa($)
    await daftarkan($)
    dibuka = await $.clock.now()
    if (!(await $.store.get('kenalan'))) {
      await $.store.set('kenalan', true)
      for (const baris of KENALAN[bahasa]) $.ui.log(baris) // satu baris per log: baris baru tidak digambar
    }
    await ingat($, dibuka)
    await ubahBuddy($, {}).catch(() => {})
    const datang = kedatangan(kebiasaan, dibuka)
    sudahDisapa = kebiasaan.terakhir
    await update($, kucing, k => ({ ...k, kata: salam(k, kinian(dibuka), datang, Math.random), tampil: LAMA_CELETUK }))
    let hitung = 0
    $.clock.every(100, async () => {
      // Tiap 10 detik: sudah ada kejadian spesial hari ini belum?
      if (++hitung % 100 === 0 && !(await read($, isHidden))) {
        const d = new Date(await $.clock.now())
        await ingat($, d.getTime())
        if (await aturBahasa($)) await daftarkan($)
        const hariTanggal = d.toDateString()
        if ((await $.store.get('spesial')) !== hariTanggal) {
          await $.store.set('spesial', hariTanggal)
          await update($, kucing, k => munculkan(k, d.getDate() % SPESIAL.length))
        }
      }
      await update($, tick, n => n + 1)
      if (dilihat !== null) {
        const ada = dilihat
        dilihat = null
        await ubahBuddy($, { ada }).catch(() => {})
      }
      if (hitung === 30) void cekUpdate($).catch(() => null) // tiga detik setelah dibuka
      const kini = await $.clock.now()
      // Tiap menit, selagi orangnya aktif: segarkan berita (di belakang layar, tidak menahan animasi).
      const aktif = kini - kebiasaan.terakhir < 20 * 60_000
      if (hitung % 600 === 50 && aktif && !(await read($, isHidden))) void ambilBerita($).catch(() => null)
      // Tiap ±5 menit, kalau dia lagi duduk diam: satu celetukan berita.
      if (hitung % 3000 === 1500 && aktif && masihHangat(berita, kini) && !(await read($, isHidden)) && !(await read($, jawaban))) {
        if ((await read($, kucing)).aksi === 'duduk') await nyeletukBerita($, berita)
      }
      const dijawab = await read($, jawaban)
      if (dijawab && kini >= dijawab.sampai) await update($, jawaban, () => null)
      const aksiSesaat = await read($, sesaat)
      if (aksiSesaat && kini >= aksiSesaat.sampai) await update($, sesaat, () => null)
      const lama = await read($, ngoding)
      const n = cek(lama, kini)
      if (n !== lama) await update($, ngoding, () => n)
      const i = babak(n, kini)
      const sekarang = i < 0 ? null : { babak: i, kata: ucapanBabak(i, n, kini) }
      if (sekarang?.babak !== (await read($, marah))?.babak) await update($, marah, () => sekarang)
      if (sekarang || (dijawab && kini < dijawab.sampai)) return // selagi menjawab, dia diam di tempat
      // Otaknya berhenti selagi kamu yang pegang (tombol Tidur, Elus, Makan, Main).
      const s = kinian(kini)
      await update($, kucing, k => maju(k, s, Math.random, jauhTerminal))
    })
    return next(e)
  })

  on('command.run', { command: 'lex' }, async ($, e) => {
    const pesan = e.args.trim()
    if (!pesan) return { text: await modeNgobrol($, !(await read($, ngobrolTerus))) }
    if (UDAHAN.test(pesan)) return { text: await modeNgobrol($, false) }
    return { text: await ngobrol($, pesan, jauhTerminal) }
  })

  on('command.run', { command: 'alex' }, async ($, e) => {
    const pesan = e.args.trim()
    if (!pesan) return { text: await modeNgobrol($, !(await read($, ngobrolTerus))) }
    if (UDAHAN.test(pesan)) return { text: await modeNgobrol($, false) }
    return { text: await ngobrol($, pesan, jauhTerminal) }
  })

  on('command.run', { command: 'manul' }, async ($, e) => {
    const [perintahnya = '', nama] = e.args.trim().toLowerCase().split(/\s+/)
    // `/manul lang en`: ganti bahasa dan ingat pilihannya. `auto` kembali ikut perangkat.
    if (perintahnya === 'lang' || perintahnya === 'bahasa') {
      if (nama && !PILIHAN.includes(nama as Pilihan)) return { text: TEKS[bahasa].pilihBahasa }
      if (nama) await $.store.set('bahasa', nama)
      if (await aturBahasa($)) await daftarkan($)
      const pilihan = nama ?? (await $.store.get('bahasa'))
      return { text: TEKS[bahasa].bahasa(pilihan !== 'id' && pilihan !== 'en') }
    }
    const teks = TEKS[bahasa]
    // `/manul marah` atau `ngomel`: lihat contoh omelannya sekarang.
    if (['ngomel', 'marah', 'angry', 'scold'].includes(perintahnya)) {
      const kini = await $.clock.now()
      await update($, isHidden, () => false)
      await update($, ngoding, n => ({ ...n, mulai: n.mulai || kini, sampai: kini + LAMA_NGOMEL }))
      return { text: teks.marah }
    }
    // `/manul mood`: mood hari ini. `/manul mood males` untuk mencoba yang lain di sesi ini.
    if (perintahnya === 'mood') {
      const pilihan = kenali(HATI_EN, nama)
      if (nama && !pilihan) return { text: teks.pilihMood }
      if (pilihan) hatiPaksa = pilihan
      return { text: teks.mood(hatiPaksa ?? hatiHari(await $.clock.now())) }
    }
    // `/manul energi`: intip energy bar, buat terminal yang tidak bisa hover.
    if (perintahnya === 'energi' || perintahnya === 'energy') {
      await update($, isHidden, () => false)
      intipEnergi = (await read($, tick)) + 60
      const penuh = e.presentation.isFullscreen
      if (bahasa === 'en') return { text: penuh ? 'There. You can also hover over him.' : 'There. Hover only works in fullscreen mode (/tui fullscreen).' }
      return { text: penuh ? 'Nih. Bisa juga arahin kursor ke dia.' : 'Nih. Hover kursor cuma jalan di mode fullscreen (/tui fullscreen).' }
    }
    // `/manul berita [campur|lokal|bola|teknologi|sains|mati]`: pilih topik, atau minta celetukan berita sekarang.
    if (perintahnya === 'berita' || perintahnya === 'news') {
      const en = bahasa === 'en'
      if (nama === 'mati' || nama === 'off') {
        await $.store.set('topikBerita', 'mati')
        berita = null
        return { text: en ? 'Fine, no more news.' : 'Oke, gua berhenti baca berita.' }
      }
      if (nama && !TOPIK.includes(nama as Topik)) return { text: en ? `Pick: /manul news ${TOPIK.join(' | ')} | off` : `Pilih: /manul berita ${TOPIK.join(' | ')} | mati` }
      if (nama) await $.store.set('topikBerita', nama)
      else if ((await $.store.get('topikBerita')) === 'mati') await $.store.set('topikBerita', 'campur')
      await update($, isHidden, () => false)
      const b = await ambilBerita($).catch(() => null)
      if (!masihHangat(b, await $.clock.now()) || !b.kata.length) return { text: en ? 'No news yet. Try again in a bit.' : 'Belum dapet berita. Coba lagi bentar.' }
      await nyeletukBerita($, b)
      for (const j of b.judul.slice(0, 3)) $.ui.log(j)
      return { text: en ? `News (${b.topik}) from Antara/BBC.` : `Berita ${b.topik}, sumber Antara/BBC.` }
    }
    // `/manul buddy <nama>|mati|auto`: kalau deteksi otomatisnya meleset.
    if (perintahnya === 'buddy') {
      const isi = e.args.trim().split(/\s+/)[1]
      if (isi) await ubahBuddy($, { paksa: /^(mati|off)$/i.test(isi) ? '' : /^auto$/i.test(isi) ? null : isi.replace(/[^\p{L}\p{N}_-]/gu, '').slice(0, 10) || null })
      else await ubahBuddy($, {})
      const b = efektif(buddy)
      if (!b.ada) return { text: bahasa === 'en' ? 'No buddy: Alex keeps to himself.' : 'Ga ada buddy: Alex main sendiri.' }
      return { text: bahasa === 'en' ? `Buddy: ${b.nama ?? 'name not known yet'}` : `Buddy: ${b.nama ?? 'namanya belum ketahuan'}` }
    }
    // `/manul gelinding`: gelinding sampai kejedot.
    if (perintahnya === 'gelinding') {
      await pindah($, 'gelinding', jauhTerminal)
      return { text: 'Awas, lewat! / Watch out!' }
    }
    // `/manul gerak kardus`: lihat satu animasi sekarang. Boleh juga aksi bebas seperti di balon: `/manul gerak kucek mata`, `/manul gesture tilt head`.
    // `/manul ngulet` sama dengan `/manul gerak ngulet`, supaya tidak malah menyembunyikan dia.
    const lewatGerak = perintahnya === 'gerak' || perintahnya === 'gesture'
    const aksi = lewatGerak ? e.args.trim().replace(/^\S+\s*/, '') : perintahnya
    const gerakan = kenali(GERAK_EN, aksi)
    const lakon = gerakan ?? (lewatGerak ? cocokkan(aksi) : null)
    if (lakon) {
      await update($, isHidden, () => false)
      await peragakan($, lakon, 8000)
      return { text: gerakan ? teks.gerak(gerakan) : bahasa === 'en' ? `Here you go: ${aksi}.` : `Nih, ${aksi}.` }
    }
    if (lewatGerak) return { text: teks.pilihGerak }
    // `/manul spesial`: lihat kejadian spesialnya sekarang.
    if (perintahnya === 'spesial' || perintahnya === 'special') {
      const tanggal = new Date(await $.clock.now()).getDate()
      await update($, isHidden, () => false)
      await update($, sesaat, () => null) // gerakan yang masih main menyembunyikan balonnya
      await update($, kucing, k => munculkan(k, tanggal % SPESIAL.length))
      return { text: teks.spesial }
    }
    const sembunyi = !(await read($, isHidden))
    await update($, isHidden, () => sembunyi)
    return { text: sembunyi ? teks.pergi : teks.datang }
  })

  on('ui.render', { component: 'BesidePromptList' }, async ($, e, next) => {
    if (adaDiDaftar(e.props.plugins)) dilihat = true // tidak terdaftar belum tentu tidak ada
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await kenaliBuddy($, e.context).catch(() => {})
    const kini = await $.clock.now()
    await update($, ngoding, n => catat(n, kini))
    // Hanya yang benar-benar diketik orangnya, bukan notifikasi atau tugas terjadwal. Tidak ditunggu supaya prompt tidak tertahan.
    const diketik = !e.isMeta && (e.origin.kind === 'composer' || e.origin.kind === 'bridge')
    if (diketik) void hadir($, kini).catch(() => {})
    const polos = diketik && !e.command && !e.attachments
    const ke = polos ? suruhan(samakan(e.text, efektif(buddy).nama)) : null
    if (ke) {
      void pindah($, ke, jauhTerminal).catch(() => {})
      void kosongkan($, e.text).catch(() => {})
      return { drop: TEKS[bahasa].nurut }
    }
    const tingkahnya = polos ? peragaan(samakan(e.text, efektif(buddy).nama)) : null
    if (tingkahnya) {
      nomorTanya++
      await update($, isHidden, () => false)
      await update($, jawaban, () => null)
      void peragakan($, tingkahnya, 8000).catch(() => {})
      void kosongkan($, e.text).catch(() => {})
      return { drop: TEKS[bahasa].nurut }
    }
    // Mode ngobrol: ketikan biasa buat Alex, tidak sampai ke Claude.
    if (polos && (await read($, ngobrolTerus))) {
      const pesan = e.text
      if (UDAHAN.test(pesan)) $.ui.log(await modeNgobrol($, false))
      else {
        $.ui.log(`${bahasa === 'en' ? 'you' : 'bos'}: ${pesan.replace(/\s+/g, ' ')}`)
        void ngobrol($, pesan, jauhTerminal).then(balasan => $.ui.log(balasan)).catch(() => {})
      }
      void kosongkan($, pesan).catch(() => {})
      return { drop: bahasa === 'en' ? 'Chatting with Alex (/lex to stop).' : 'Ngobrol sama Alex (/lex buat berhenti).' }
    }
    const tanya = polos ? panggilan(samakan(e.text, efektif(buddy).nama)) : null
    if (tanya !== null) {
      // Dijawab Wingman saja, tidak diteruskan ke Claude.
      void jawab($, tanya, jauhTerminal).catch(() => {})
      void kosongkan($, e.text).catch(() => {})
      return { drop: TEKS[bahasa].dijawab }
    }
    await update($, mood, () => 'kerja' as Mood)
    const hasil = await next(e)
    if (hasil.drop === undefined) await kenaliBuddy($, hasil.context).catch(() => {})
    return hasil
  })

  on('turn.complete', async ($, e, next) => {
    const kini = await $.clock.now()
    await update($, ngoding, n => catat(n, kini))
    await update($, mood, () => 'senang' as Mood)
    if (!e.agentId) await peragakan($, 'joget', 3000)
    return next(e)
  })

  // Ada tool yang error: dia kaget.
  on('tool.call', async ($, e, next) => {
    const hasil = await next(e)
    if (hasil.isError) await peragakan($, 'kaget', 2500).catch(() => {})
    return hasil
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isHidden))) return next(e)

    const m = await read($, mood)
    const t = await read($, tick)
    const ucapan = UCAPAN[m]
    const { Box, Button, Text } = $.ui.resolve(e)

    // Mondar-mandir sampai ujung kanan, tempat sobat.
    const jauh = Math.max(0, e.props.bodyColumns - LEBAR)
    jauhTerminal = jauh
    const k = await read($, kucing)
    const adegan = { x: Math.min(k.x, jauh), gaya: k.aksi, kiri: k.arah === -1, ucapan: k.kata }
    const gaya: Gaya = adegan.gaya
    const posisi = adegan.x
    const galak = await read($, marah)
    const drama = galak ? BABAK[galak.babak]!.gambar : null
    // [frame, berapa tik per frame]
    const [frames, tempo] = drama === 'tatap' ? [TATAPAN, 1] : drama === 'lirik' ? [LIRIK, 2] : [TERIAK, 1]
    const kilat = await read($, sesaat)
    const dengkur = ['z', 'z Z', 'z Z z'][Math.floor(t / 8) % 3]!
    const kata = adegan.ucapan ?? ucapan
    // Balon chat di samping manul, di sisi yang lapang. Terminal sempit: di bawahnya.
    const LEBAR_BALON = LEBAR_TEKS + 2 // garis kiri + spasi
    const PAKAI = LEBAR_BALON + 1 // balon + jarak
    const samping: 'kiri' | 'kanan' | 'bawah' =
      posisi >= PAKAI && posisi > jauh / 2 ? 'kiri' : posisi + LEBAR + PAKAI <= e.props.bodyColumns ? 'kanan' : 'bawah'
    const geser = samping === 'kiri' ? posisi - PAKAI : posisi
    // Gayanya sama dengan balon sobat: garis tegak di kiri, teks miring.
    const bar = energiBar(k.energi, gaya === 'tidur' && !k.kesal, t)
    const balasan = await read($, jawaban)
    // Selagi memperagakan sesuatu, celetukan biasa disembunyikan supaya gerak dan kalimatnya tidak bertabrakan.
    const mentah = balasan ? balasan.kata : galak ? galak.kata : k.tampil === 0 || kilat ? '' : gaya === 'tidur' && !k.kesal ? (k.energi < 100 ? `z Z ${bar.catatan}` : dengkur) : kata
    const ucap = omongan(namai(terjemah(mentah, bahasa), efektif(buddy).nama))
    let bingkai: readonly string[]
    if (drama || (gaya === 'gelinding' && !kilat)) {
      peran = null
      bingkai = drama ? frames[Math.floor(t / tempo) % frames.length]! : bingkaiGelinding(t, k.x, jauh, k.arah, k.jedot, DASAR)
    } else {
      const lakon = pilihLakon({ gaya, mood: m, kata: mentah, kesal: !!k.kesal, selimut: !!k.selimut, bengong: !!k.bengong, menjawab: !!balasan, kilat: kilat && adaLakon(kilat.gerak) ? kilat.gerak : undefined })
      ;({ peran, gambar: bingkai } = pentas(peran, lakon, adegan.kiri, t))
    }
    const balon = (
      <Box flexDirection="column" width={LEBAR_BALON}>
        {(ucap ? bungkus(ucap, LEBAR_TEKS) : []).map((baris, i) => (
          <Box key={String(i)}>
            <Text color="#7aa2f7">│ </Text>
            <Text italic color="#a9b1d6">{baris}</Text>
          </Box>
        ))}
      </Box>
    )

    // Bar-nya cuma tampil waktu tidur (atau diminta); selain itu muncul kalau pointer di atas dia.
    const tampilBar = (gaya === 'tidur' && !k.kesal) || t < intipEnergi
    const barisEnergi = (
      <Box flexDirection="row">
        <Text color={bar.warna}>⚡{bar.isi}</Text>
        <Text color="#565f89">{bar.kosong}</Text>
        <Text color={bar.warna}> {bar.persen}</Text>
      </Box>
    )

    // Lagi tidur: kebangun dan ngambek. Lagi bangun: dielus.
    const bangunin = async () => {
      const s = kinian(await $.clock.now())
      await update($, kucing, v => (v.aksi === 'tidur' ? bangunkan(v, s, Math.random) : elus(v, s, Math.random)))
    }

    return (
      <Box flexDirection="column">
        {await next(e)}
        {tampilBar && (
          <Box key="energi" paddingLeft={posisi + 4}>
            {barisEnergi}
          </Box>
        )}
        <Box flexDirection="row" alignItems="center" paddingLeft={geser}>
          {samping === 'kiri' && balon}
          <Box key="badan">
            {/* Gambarnya sendiri yang jadi tombol: klik untuk membangunkan. */}
            <Button key="manul" label="Alexander" plain onPress={bangunin}>
              <Box flexDirection="column">
                {barisGambar(bingkai).map((baris, y) => (
                  <Text key={String(y)}>
                    {baris.map((c, x) => (
                      <Text key={String(x)} color={c.fg} backgroundColor={c.bg}>
                        {c.isi}
                      </Text>
                    ))}
                  </Text>
                ))}
              </Box>
            </Button>
            {!tampilBar && (
              <Box position="absolute" top={0} left={4} display="none" hover={{ display: 'flex' }}>
                {barisEnergi}
              </Box>
            )}
          </Box>
          {samping === 'kanan' && balon}
        </Box>
        {samping === 'bawah' && balon}
      </Box>
    )
  })
}
