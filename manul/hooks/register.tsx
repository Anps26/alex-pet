import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Kedatangan } from './kebiasaan'
import type { Gaya, Kebiasaan, Kondisi, Mood, Ngoding } from '../types'
import { BELUM_KENAL, kedatangan, pelajari, rapikan } from './kebiasaan'
import { BELUM_NGODING, LAHIR, BABAK, LAMA_NGOMEL, babak, energiBar, catat, cek, maju, ucapanBabak, bangunkan, elus, munculkan, salam, sambut, dipanggil, disuruh, SPESIAL, suasanaKini, bercerita, bubar, menganggur, menyapa, teruskan, gabung, dimunculkan, menyambut } from './kucing'
import { berbobot, lamaTampil, omongan, panggilan, perintah, rapikanJawaban, rapikanPanjang, UDAHAN, suruhan, tandaPindah, peragaan, undi } from './jawab'
import type { Arah } from './jawab'
import { hatiHari } from './hati'
import type { Hati } from './hati'
import { BELUM_TAHU, LAMA_TUNGGU, bacaBalasan, bacaPemilik, rapikanNama, rapikanPanggilan, sapaDia } from './kenal'
import type { Balasan, Pemilik } from './kenal'
import { JEDA_AMBIL, TOPIK, celetukanBerita, judulRss, konteksBerita, masihHangat, perintahBerita, sumberTopik } from './berita'
import type { Berita, Topik } from './berita'
import { buatKemudi, lanjutkan, luang as sedangLuang, tampak } from './bersama'
import type { Kemudi, Tampilan } from './bersama'
import { comeFromAfar, keKiri, keluar, langkah, leaveIntoDistance, letak, masuk, paskan, pickWay, potong } from './tirai'
import type { Tirai, Way } from './tirai'
import { gambarKepala, gambarMuka, pilihBentuk, ruangBaris, tataLetak, tinggiPohon } from './ukuran'
import type { Raut } from './ukuran'
import { BELUM_ADA, adaDiDaftar, bacaBuddy, efektif, namai, samakan } from './buddy'
import type { Buddy } from './buddy'
import { ambilAksi, cocokkan, lakonUntuk } from './aksi'
import { minta } from './asked'
import type { Asked } from './asked'
import { PERALIHAN, lamaKegiatan, satuPutaran } from './durasi'
import { RUTIN } from './cerita'
import type { NamaCerita } from './cerita'
import { CATATAN_KOSONG, GAGAL_BERUNTUN, JEDA, TUNGGU, antrekan, bacaKejadian, tahapTunggu, tanggapi } from './kerja'
import type { Antrean, Catatan, Kejadian } from './kerja'
import { acaraHariIni, isiLabel, perintahTanggal, rapikanTanggal } from './tanggal'
import type { Tanggal } from './tanggal'
import { JARAK_BALON, dengkuran } from './balon'
import { DUDUK, WARNA } from './gambar'
import { DIZZY, GERAK, ballCentre, bingkaiGelinding } from './gerak'
import type { Gerak } from './gerak'
import { HATI_EN, PILIHAN, TEKS, kenali, kenaliGerak, pilihBahasa, terjemah } from './bahasa'
import type { Bahasa, Pilihan } from './bahasa'
import { BAWAAN, KENALAN } from './kenalan'
import { ALAMAT_VERSI, KABAR_UPDATE, VERSI, lebihBaru, versiDari } from './versi'
import { asksOrigin, originAnswer } from './origin'
import { copyCommand, flavour, isSerious, listen } from './mimic'
import { HELPS, feeds, filled, levels, lowest, remark } from './needs'
import type { Need, Needs } from './needs'
import { awayActs, createItems, fetchLine, needsFor, withItem, withoutAway } from './items'
import type { Item, Items } from './items'
import { createPlaces, placeWish } from './places'
import type { Other, Place, Places } from './places'
import { aboutLines, changeShared, closer, homePath, presenceDisk, readBond, readShared, saveNews } from './shared'
import type { SharedData } from './shared'
import { adaLakon } from './lakon'
import type { NamaLakon } from './lakon'
import { DASAR, pentas, pilihLakon, sesuaiTempat } from './panggung'
import type { Peran } from './panggung'
import { KENAL, MASUK, PAMIT, ACARA, GAGAL, MIKIR, NEED_LINES, NYAUT, PLACE_LINES, UCAPAN } from './ucapan'

const mood = atom({ plugin: 'manul', key: 'mood' } as const, 'santai' as Mood)
const tick = atom({ plugin: 'manul', key: 'tick' } as const, 0)
const isHidden = atom({ plugin: 'manul', key: 'isHidden' } as const, true) // tiap sesi mulai tersembunyi; hanya orangnya yang memunculkan


const kucing = atom({ plugin: 'manul', key: 'kucing' } as const, LAHIR as Kondisi)

const ngoding = atom({ plugin: 'manul', key: 'ngoding' } as const, BELUM_NGODING as Ngoding)
// null = tidak sedang ngomel.
const marah = atom({ plugin: 'manul', key: 'omelan' } as const, null as { babak: number; kata: string } | null)
const jawaban = atom({ plugin: 'manul', key: 'jawaban' } as const, null as { kata: string; sampai: number } | null)
// Animasi yang dipicu kejadian, sebentar saja.
const sesi = atom({ plugin: 'manul', key: 'sesi' } as const, '') // nama acak sesi ini, tetap sama kalau mod-nya dimuat ulang
const sesaat = atom({ plugin: 'manul', key: 'sesaat' } as const, null as { gerak: string; sampai: number } | null)
const ngobrolTerus = atom({ plugin: 'manul', key: 'ngobrolTerus' } as const, false) // mode ngobrol: semua ketikan buat Alex


const LEBAR = DUDUK[0]!.length
const DENGKUR = 'z z Z'
const SCOLDING = { tatap: 'omelTatap', lirik: 'omelLirik', teriak: 'omelTeriak' } as const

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
let tanggal: Tanggal[] = [] // hari yang didaftarkan yang punya; salinan dari $.store

// ---------- kenalan (lihat kenal.ts) ----------
let pemilik: Pemilik = BAWAAN ?? BELUM_TAHU // salinan dari $.store
// Selama ini ada, dia sedang menunggu jawaban di sesi ini. `ketat`: ketikannya bisa jadi buat Claude.
let kenalan: { tahap: 'halo' | 'halo2' | 'nama' | 'panggil'; tanya: number; sampai: number; ketat: boolean } | null = null
let claudeBertanya = false // jawaban Claude yang terakhir mengandung pertanyaan

async function kenaliPemilik($: EngineInterface): Promise<boolean> {
  const isi = bacaPemilik(shared?.pemilik) ?? (await $.store.get('pemilik').then(bacaPemilik, () => pemilik))
  pemilik = isi ?? BAWAAN ?? BELUM_TAHU
  return isi !== null || BAWAAN !== null
}
async function simpanPemilik($: EngineInterface, baru: Partial<Pemilik>) {
  await kenaliPemilik($)
  pemilik = { nama: rapikanNama(baru.nama ?? pemilik.nama), panggil: rapikanPanggilan(baru.panggil ?? pemilik.panggil) }
  await $.store.set('pemilik', pemilik)
  await keepShared($, () => ({ pemilik }))
}
// Ditanya sekali saja: begitu mulai sudah dicatat, jadi yang tidak dijawab tetap "bos" dan tidak ditagih.
async function mulaiKenalan($: EngineInterface) {
  await simpanPemilik($, {})
  const kini = await $.clock.now()
  kenalan = { tahap: 'halo', tanya: kini + 4000, sampai: kini + LAMA_TUNGGU, ketat: false }
  await ngomong($, sembarang(KENAL.halo), 4000)
}
async function lanjutKenalan($: EngineInterface, ini: NonNullable<typeof kenalan>, kini: number) {
  if (kini >= ini.sampai) kenalan = null
  else if (ini.tahap === 'halo' && kini >= ini.tanya) {
    // Namanya kepanjangan buat satu balon: disambung di balon kedua.
    kenalan = { ...ini, tahap: 'halo2', tanya: kini + 4000 }
    await ngomong($, sembarang(KENAL.halo2), 4000)
  } else if (ini.tahap === 'halo2' && kini >= ini.tanya) {
    ini.tahap = 'nama'
    await ngomong($, sembarang(KENAL.nama), 20_000)
  }
}
async function terimaBalasan($: EngineInterface, b: Balasan) {
  if (b.lewat || b.panggil !== undefined) {
    kenalan = null
    if (b.lewat) return ngomong($, sembarang(KENAL.lewat), 6000)
    await simpanPemilik($, { panggil: b.panggil === '=nama' ? pemilik.nama : b.panggil! })
    return ngomong($, sembarang(KENAL.beres), 7000)
  }
  await simpanPemilik($, { nama: b.nama! })
  if (kenalan) kenalan = { ...kenalan, tahap: 'panggil', sampai: (await $.clock.now()) + LAMA_TUNGGU }
  await ngomong($, sembarang(KENAL.panggil), 20_000)
}

// Kejadian otomatis tidak pernah memotong kegiatannya atau membangunkannya: paling banyak satu yang menunggu, sebentar saja.
let antrean: Antrean<{ nama: string; jeda: number; ubah: (k: Kondisi) => Kondisi }> | null = null
let kerjaan: Catatan = CATATAN_KOSONG // hitungan dan waktu saja, bukan isi perintah
let giliran: { mulai: number; tahap: number } | null = null // giliran Claude yang sedang jalan
let beritaSampai = 0 // celetukan berita yang jatuh tempo, menunggu sampai kapan
let adaUpdate = false // kabar versi baru, menunggu dia menganggur
const kinian = (kini: number) => ({ ...suasanaKini(kini, kebiasaan, dibuka, hatiPaksa), away: awayActs(atHand), buddy: efektif(buddy).ada, acara: acaraHariIni(tanggal, kini) !== null })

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
let sapaan: { datang: Kedatangan; saat: number } | null = null // orangnya balik selagi Alex tersembunyi; disambut waktu dimunculkan
let jauhTerminal = 40 // diisi saat menggambar, sesuai lebar terminal
let kolomTerminal = 80
let tetangga = 0 // baris yang dipakai plugin lain di tempat yang sama

// ---------- what the three places share (shared.ts) ----------
let shared: SharedData | null = null // the last reading; null = never read
// Not while he is somewhere else: whoever has him then keeps the file.
async function keepShared($: EngineInterface, change: (now: SharedData) => Partial<SharedData>): Promise<boolean> {
  if (places?.elsewhere()) return false
  const next = await changeShared($, change)
  if (next) shared = next
  return next !== null
}
async function loadDates($: EngineInterface) {
  const own = await $.store.get('tanggal').catch(() => tanggal)
  tanggal = rapikanTanggal(Array.isArray(shared?.tanggal) ? shared.tanggal : own)
}
// He is here: read the file, and once give it what only this mod knew so far.
async function joinShared($: EngineInterface) {
  shared = (await readShared($)) ?? shared
  if (shared && !places?.elsewhere()) {
    const adds: Partial<SharedData> = {}
    const mine = bacaPemilik(await $.store.get('pemilik').catch(() => null))
    if (mine && !bacaPemilik(shared.pemilik)) adds.pemilik = mine
    if (!shared.needs) adds.needs = levels(null, await $.clock.now())
    const joined = await $.store.get('sharedDates').catch(() => true)
    const own = joined ? [] : rapikanTanggal(await $.store.get('tanggal').catch(() => []))
    if (own.length) adds.tanggal = rapikanTanggal([...own, ...rapikanTanggal(shared.tanggal)])
    if ((!Object.keys(adds).length || (await keepShared($, () => adds))) && !joined) await $.store.set('sharedDates', true).catch(() => null)
  }
  await loadDates($)
}
const keepNeeds = ($: EngineInterface, change: (stored: unknown) => Needs) => keepShared($, now => ({ needs: change(now.needs) }))
const talked = async ($: EngineInterface) => {
  const kini = await $.clock.now()
  await keepShared($, now => ({ dekat: closer(readBond(now), kini) }))
}
// From the owner: full again.
async function given($: EngineInterface, need: Need) {
  const kini = await $.clock.now()
  await keepNeeds($, stored => filled(stored, need, false, kini))
  await update($, kucing, k => ({ ...k, lapar: Math.min(k.lapar, 40) }))
  const line = sembarang(need === 'food' ? NEED_LINES.thanksFood : NEED_LINES.thanksWater)
  await ngomong($, line)
  return line
}
// Low: he says so, once in a few hours. Nearly empty: he helps himself to a part.
async function lookAfterHimself($: EngineInterface, kini: number): Promise<boolean> {
  const wants = shared && remark(shared.needs, kini)
  if (!wants) return false
  const self = lowest(levels(shared!.needs, kini), HELPS)
  if (!(await keepNeeds($, stored => ({ ...(self ? filled(stored, self, true, kini) : levels(stored, kini)), told: kini })))) return false
  await ngomong($, sembarang(self ? (self === 'food' ? NEED_LINES.selfFood : NEED_LINES.selfWater) : wants === 'food' ? NEED_LINES.emptyFood : NEED_LINES.emptyWater))
  return true
}

// ---------- one Alex on the whole computer (places.ts) ----------
const LOOK = 2000 // how often a session looks where he is, also while he is hidden
const WAIT = 20_000 // time he gets to walk out of the terminal or the desktop
let places: Places | null = null // null = nobody at the prompt, or no home folder: then he is simply here
let cameFrom: Other | null = null // where he goes again when he is sent away
let wanted = false // called, but he could not come yet
let hurry = false // somebody is in trouble: he comes at once
let arriving = false
let onWait: (() => void) | null = null // a command is waiting for him: answer it now
let looking = false
class NotHere extends Error {}
let items: Items | null = null // null = no places either: then everything is at hand
const atHand = (item: Item) => !items || items.atHand(item)
// Asked for something that is elsewhere: he walks off, and comes back with it.
let fetching: { item: Item; then: () => Promise<void>; back?: boolean } | null = null
let calmUntil = 0 // after something serious he does not walk off for a toy
async function noteSerious($: EngineInterface, text: string): Promise<boolean> {
  const serious = isSerious(text)
  if (serious) calmUntil = (await $.clock.now()) + 10 * 60_000
  return serious
}
const placeName = (p: Place) => (p === 'claude' ? 'Claude Code' : p === 'home' ? 'terminal' : 'desktop')

async function openPlaces($: EngineInterface, kini: number) {
  if (!(await homePath($, '').catch(() => null))) return
  const id = (await read($, sesi)) || Math.random().toString(36).slice(2, 12)
  await update($, sesi, () => id)
  places = createPlaces(id, presenceDisk($), kini)
  items = createItems(presenceDisk($))
  await lookAround($)
  $.clock.every(LOOK, () => lookAround($))
}
async function lookAround($: EngineInterface) {
  if (!places || looking) return
  looking = true
  try {
    const kini = await $.clock.now()
    await places.look(kini)
    await items?.look()
    await places.sit(kini, detak !== null || arriving)
    const c = places.newest()
    if (c?.at !== 'claude') wanted = false
    if (detak) {
      // Called to another place, from there or in another session.
      if (tirai?.arah !== 'keluar' && c && c.at !== 'claude' && places.alive(c.at)) await sembunyikan($, c.at)
    } else if (!membuka && places.chosen()) {
      if (wanted || places.invited()) {
        if (!places.elsewhere()) void tampilkan($, true).catch(() => {})
      } else if (c?.at === 'claude' && !places.shownHere()) {
        // Sent away here, or the session that had him is gone: back to where he is welcome.
        const to = ([cameFrom, 'home', 'out'] as const).find(p => p && places!.alive(p))
        if (to) await places.claim(to, kini)
      }
    }
  } catch {
    // The files cannot be reached now; the next look tries again.
  } finally {
    looking = false
  }
}
// Called over here. He walks out of the other place first, so nobody sees him twice.
async function comeOver($: EngineInterface) {
  if (!places) return
  try {
    let kini = await $.clock.now()
    await places.look(kini)
    const from = places.elsewhere()
    if (from) cameFrom = from
    await places.claim('claude', kini)
    if (from && !hurry) onWait?.()
    for (const until = kini + WAIT; !hurry && places.elsewhere() && kini < until; ) {
      await $.clock.sleep(400)
      kini = await $.clock.now()
      await places.look(kini)
      await places.sit(kini, false)
      if (places.newest()?.at !== 'claude') throw new NotHere() // called back
    }
    if (!hurry && places.elsewhere()) {
      wanted = true
      $.ui.log(bahasa === 'en' ? `Alex is still busy (${placeName(from!)}). He comes when he is done.` : `Alex masih sibuk di ${placeName(from!)}. Nanti nyusul kalau udah kelar.`)
      throw new NotHere()
    }
    arriving = true
    await places.sit(kini, true)
    await items?.look()
  } catch (e) {
    if (e instanceof NotHere) throw e // anything else is trouble with the files: he comes anyway
  }
}
const inTime = (work: Promise<{ text: string }>): Promise<{ text: string }> =>
  Promise.race([work, new Promise<{ text: string }>(done => (onWait = () => done({ text: bahasa === 'en' ? 'Alex is on his way over.' : 'Alex lagi jalan ke sini.' })))])

// "ke terminal", "ke desktop", "ke claude". The answer is what the prompt shows.
async function goTo($: EngineInterface, to: Place): Promise<string> {
  const en = bahasa === 'en'
  const visible = detak !== null && tirai?.arah !== 'keluar'
  const says = async (line: string) => {
    if (visible && !nanti(() => ngomong($, line))) await ngomong($, line)
  }
  if (to === 'claude') {
    if (visible) await says(sembarang(PLACE_LINES.here))
    else return (await inTime(tampilkan($, true).then(() => ({ text: TEKS[bahasa].datang })))).text
    return en ? 'Alex is already here.' : 'Alex udah di sini.'
  }
  const kini = await $.clock.now()
  await places?.look(kini).catch(() => {})
  if (!places?.alive(to)) {
    await says(sembarang(to === 'home' ? PLACE_LINES.noHome : PLACE_LINES.noOut))
    return en ? `The ${placeName(to)} is closed. Open it first.` : `Alex di ${placeName(to)} lagi tutup. Buka dulu.`
  }
  nomorTanya++
  await places.claim(to, kini)
  if (visible) await sembunyikan($, to)
  return en ? `Alex is off to the ${placeName(to)}.` : `Alex pindah ke ${placeName(to)}.`
}

// ---------- satu Alex untuk semua sesi (lihat bersama.ts) ----------
let detak: { cancel: () => void } | null = null // timernya cuma hidup selagi dia tampil di sesi ini
let sibuk: Promise<void> | null = null // detak yang sedang dikerjakan
let kemudi: Kemudi | null = null
let direbut = false // orangnya baru saja menyuruh sesuatu di sini, jadi sesi ini yang memimpin
let hatiDiminta = false // `/manul mood males` selagi dia tersembunyi
const pegang = () => {
  if (detak) direbut = true
}
const memimpin = () => !kemudi || direbut || kemudi.memimpin()

async function tampilan($: EngineInterface, kini: number): Promise<Tampilan> {
  const n = await read($, ngoding)
  const [balon, peraga] = [await read($, jawaban), await read($, sesaat)]
  return {
    kucing: await read($, kucing),
    jawaban: balon && kini < balon.sampai ? balon : null,
    sesaat: peraga && kini < peraga.sampai ? peraga : null,
    omel: kini < n.sampai ? { mulai: n.mulai, sampai: n.sampai } : null,
    mood: await read($, mood),
    hati: hatiPaksa ?? null,
  }
}
// Pakai tampilan dari sesi lain. Kalau orangnya keburu menyuruh sesuatu di sini, suruhannya yang menang.
async function pasang($: EngineInterface, l: Tampilan, kini: number) {
  const beda = (a: unknown, b: unknown) => JSON.stringify(a) !== JSON.stringify(b)
  await update($, kucing, k => (direbut ? k : l.kucing))
  if (beda(await read($, jawaban), l.jawaban)) await update($, jawaban, v => (direbut ? v : l.jawaban))
  if (beda(await read($, sesaat), l.sesaat)) await update($, sesaat, v => (direbut ? v : l.sesaat))
  if ((await read($, mood)) !== l.mood) await update($, mood, v => (direbut ? v : l.mood))
  if (direbut) return
  hatiPaksa = l.hati ?? undefined
  await gambarOmelan($, l.omel ? { ...BELUM_NGODING, ...l.omel } : BELUM_NGODING, kini)
}
async function gambarOmelan($: EngineInterface, n: Ngoding, kini: number): Promise<boolean> {
  const i = babak(n, kini)
  if (i !== ((await read($, marah))?.babak ?? -1)) await update($, marah, () => (i < 0 ? null : { babak: i, kata: ucapanBabak(i, n, kini) }))
  return i >= 0
}
// Lama ngoding dihitung dari semua sesi, jadi diomelinnya sekali saja. Yang disimpan hanya waktu.
async function catatNgoding($: EngineInterface, kini: number) {
  const n = catat(gabung(await read($, ngoding), await $.store.get('ngoding').catch(() => null)), kini)
  await update($, ngoding, () => n)
  await $.store.set('ngoding', n).catch(() => null)
}

// ---------- masuk dan keluar layar (lihat tirai.ts) ----------
let tirai: Tirai | null = null
let roomForAll = false // the whole body fits, so he may also come from the distance
let wish: Way | undefined // asked for with `/manul far` or `/manul side`, for one trip
let sesudahMasuk: (() => Promise<void>) | null = null // suruhan yang menunggu dia sampai di tempatnya
let belumKenal = false // dipanggil pertama kali: dia memperkenalkan diri begitu sampai
let kataMasuk: string | null = null // sapaannya; kosong kalau dia dipanggil untuk disuruh sesuatu
const sedangMasuk = () => tirai?.arah === 'masuk'
// Dia masih berjalan masuk? Suruhannya dikerjakan begitu dia sampai.
const nanti = (f: () => Promise<void>): boolean => {
  if (!sedangMasuk()) return false
  sesudahMasuk = f
  return true
}

// Dimunculkan orangnya. Keadaan terbarunya dimuat dulu, baru dia masuk, jadi tidak pernah terlihat meloncat.
// `menyapa`: dia dipanggil saja. Selain itu, suruhannya yang jadi jawabannya.
let membuka: Promise<void> | null = null
// Rejects (NotHere) when he cannot leave the terminal or the desktop yet; the owner has been told then.
const tampilkan = ($: EngineInterface, menyapa = false, langsung = false, urgent = false): Promise<void> => {
  if (detak && tirai?.arah !== 'keluar') return Promise.resolve()
  hurry ||= urgent
  return (membuka ??= bukaTirai($, menyapa, langsung).finally(() => (membuka = null, hurry = arriving = false)))
}
async function bukaTirai($: EngineInterface, menyapa: boolean, langsung: boolean) {
  if (!langsung) await comeOver($)
  const kini = await $.clock.now()
  await sibuk?.catch(() => {})
  await ingat($, kini)
  await joinShared($)
  const id = (await read($, sesi)) || Math.random().toString(36).slice(2, 12)
  await update($, sesi, () => id)
  kemudi ??= buatKemudi(
    id,
    {
      baca: async () => {
        const { value, version } = await $.store.get('bersama', { isVersioned: true })
        return { value, version }
      },
      tulis: (isi, ifVersion) => $.store.set('bersama', isi, { ifVersion }),
    },
    (p, saat, jauh) => lanjutkan(p, saat, jauh, kinian(saat), Math.random),
  )
  antrean = null
  sesudahMasuk = null
  fetching = null // called back on his way out
  direbut = false
  beritaSampai = 0
  if (giliran) giliran.tahap = tahapTunggu(kini - giliran.mulai) // yang sudah lewat tidak disusulkan
  const diminta = hatiDiminta ? hatiPaksa : undefined
  hatiDiminta = false
  const kenal = await kenaliPemilik($)
  const { tampilan: l, hidup } = await kemudi.buka(kini, jauhTerminal)
  if (l) await pasang($, l, kini)
  if (diminta) hatiPaksa = diminta
  // Mod-nya cuma dimuat ulang: lanjut di tempat. Selain itu dia dibangunkan dan berjalan masuk.
  if (!langsung) {
    await update($, kucing, dimunculkan)
    const { x } = await read($, kucing)
    const dari = tirai ? letak(paskan(tirai, LEBAR, kolomTerminal), kini).x : undefined
    const ke = Math.min(x, jauhTerminal)
    // Called back half way out: he turns round where he is. Otherwise he starts from nowhere, so no old pose to let go of.
    if (dari === undefined) peran = null
    tirai = dari === undefined && pickWay(roomForAll, wish, Math.random) === 'far' ? comeFromAfar(ke, kini) : masuk(ke, LEBAR, kolomTerminal, kini, Math.random, dari)
    wish = undefined
    belumKenal = menyapa && !kenal
    kataMasuk = menyapa ? ((hidup ? null : await sapa($, kini).catch(() => null)) ?? sembarang(MASUK)) : null
  }
  await update($, tick, () => Math.floor(kini / 100))
  if (await read($, isHidden)) await update($, isHidden, () => false)
  mulaiDetak($)
  if (!langsung) pegang()
}
// Sapaan sekali sehari, atau kalau orangnya baru balik.
async function sapa($: EngineInterface, kini: number): Promise<string | null> {
  const terakhir = Number(await $.store.get('disapa')) || 0
  const datang = sapaan && sapaan.saat > terakhir ? sapaan.datang : null
  sapaan = null
  if (!datang && new Date(terakhir).toDateString() === new Date(kini).toDateString()) return null
  await $.store.set('disapa', kini)
  return salam(await read($, kucing), kinian(kini), datang, Math.random)
}
// Disembunyikan: sesi lain langsung boleh menggantikan, sementara di sini dia berjalan keluar. Tempatnya baru hilang sesudah itu.
// `to`: he goes to the terminal or the desktop, and says so.
async function sembunyikan($: EngineInterface, to?: Place) {
  kenalan = null
  nomorTanya++ // jawaban yang belum datang dibuang
  await update($, ngobrolTerus, () => false) // dia pergi: ketikan berikutnya kembali ke Claude
  const kini = await $.clock.now()
  const x = tirai ? letak(paskan(tirai, LEBAR, kolomTerminal), kini).x : null
  const bar = tirai ? !!tirai.bar : (await read($, tick)) < intipEnergi || ((await read($, kucing)).aksi === 'tidur' && !(await read($, kucing)).kesal)
  const dari = x ?? Math.min((await read($, kucing)).x, jauhTerminal)
  const kata = x !== null ? undefined : to ? sembarang(to === 'home' ? PLACE_LINES.toHome : PLACE_LINES.toOut) : Math.random() < 0.5 ? sembarang(PAMIT) : undefined
  // Half way through the edge there is no room to turn and run into the distance.
  const whole = dari >= 0 && dari <= jauhTerminal
  const semula: Tirai = { ...(pickWay(roomForAll && whole, wish, Math.random) === 'far' ? leaveIntoDistance(dari, kini, kata) : keluar(dari, LEBAR, kolomTerminal, kini, kata)), bar }
  wish = undefined
  fetching = null
  // What he is playing with goes along; going home, so does what he brought here.
  const busyWith = needsFor(peran?.nama)
  if (to && busyWith && atHand(busyWith)) await items?.pickUp(busyWith)
  else if (to === 'home') await items?.bringHome()
  tirai = semula
  antrean = null
  sesudahMasuk = null
  await sibuk?.catch(() => {})
  direbut = false
  if (tirai !== semula) return // keburu dimunculkan lagi
  await update($, jawaban, () => null) // sebelum dicatat, supaya balon lama tidak ikut muncul lagi
  await kemudi?.pamit(await tampilan($, kini), kini, jauhTerminal)
  await update($, sesaat, () => null)
  await update($, marah, () => null)
}
// Satu detak selagi masuk atau keluar. Jadwalnya berhenti; yang bergerak cuma gambarnya.
async function berjalan($: EngineInterface, ini: Tirai, kini: number) {
  if (!letak(ini, kini).selesai) {
    if (ini.arah === 'keluar') return
    if (direbut) {
      direbut = false
      await kemudi?.rebut(await tampilan($, kini), kini, jauhTerminal)
    } else if (kemudi?.memimpin()) await kemudi.kabarkan(await tampilan($, kini), kini, jauhTerminal)
    return
  }
  tirai = null
  if (ini.arah === 'keluar' && fetching) {
    // Out of sight he picks it up, and comes back.
    await items?.pickUp(fetching.item)
    fetching.back = true
    tirai = masuk(Math.min((await read($, kucing)).x, jauhTerminal), LEBAR, kolomTerminal, kini, Math.random)
    return
  }
  if (ini.arah === 'keluar') {
    detak?.cancel()
    detak = null
    await update($, isHidden, () => true)
    void lookAround($) // out of sight: now he may appear somewhere else
    return
  }
  await items?.putDown(kini)
  if (fetching?.back) {
    // What was asked on the way comes first. And if it could not be written down, he does not go round in circles.
    const { item, then } = fetching
    fetching = null
    if (!sesudahMasuk && atHand(item) && kini >= calmUntil && !(await read($, jawaban))) await then()
  }
  const [f, kata] = [sesudahMasuk, kataMasuk]
  sesudahMasuk = kataMasuk = null
  const pertama = belumKenal
  belumKenal = false
  if (f) await f()
  else if (pertama) await mulaiKenalan($)
  else if (kata && !(await read($, jawaban))) await update($, kucing, k => menyambut(k, kata))
  pegang()
}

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
  if (!datang) return
  if (!detak) sapaan = { datang, saat: kini }
  else {
    await $.store.set('disapa', kini).catch(() => null)
    tunggu(kini, 2, 20_000, 'sambut', 60_000, k => sambut(k, kinian(kini), datang, Math.random))
  }
}

// Tanya-jawab terakhir selama sesi ini, supaya bisa nyambung. Tidak disimpan ke disk.
let obrolan: string[] = []
let nomorTanya = 0 // jawaban yang datang belakangan dari pertanyaan lama dibuang

const sembarang = <T,>(isi: readonly T[]): T => isi[Math.floor(Math.random() * isi.length)]!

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

// `mutu`: yang lebih penting tidak digeser oleh yang biasa.
// `nama` dan `jeda`: kejadian yang sama dari sesi lain dalam waktu sedekat itu tidak diulang di sini.
function tunggu(kini: number, mutu: number, lama: number, nama: string, jeda: number, ubah: (k: Kondisi) => Kondisi) {
  if (!detak || tirai?.arah === 'keluar' || (kemudi && !kemudi.belum(nama, jeda, kini))) return
  antrean = antrekan(antrean, { isi: { nama, jeda, ubah }, mutu, sampai: kini + lama }, kini)
}

// `gerakan`: untuk kalimat tanpa *aksi*. Gerakannya paling tidak satu putaran, dan diteruskan kalau balonnya lebih singkat.
async function ngomong($: EngineInterface, kata: string, lama = lamaTampil(kata), gerakan: NamaLakon | null = null) {
  pegang()
  const nama = lakonUntuk(kata) ?? gerakan
  if (nama) lama = Math.max(lama, PERALIHAN * 100 + satuPutaran(nama) * 100)
  const sampai = (await $.clock.now()) + lama
  await update($, kucing, k => teruskan(k, nama, lama / 100))
  await update($, jawaban, () => ({ kata, sampai }))
}

// Diminta orangnya. Lamanya dari tabel di durasi.ts, dan kegiatan sebelumnya bubar.
async function peragakan($: EngineInterface, nama: NamaLakon) {
  if (nanti(() => peragakan($, nama))) return
  pegang()
  const item = needsFor(nama)
  if (item && !atHand(item)) return fetch($, item, () => peragakan($, nama))
  const sampai = (await $.clock.now()) + lamaKegiatan(nama) * 100
  await update($, kucing, bubar)
  await update($, sesaat, () => ({ gerak: nama, sampai }))
}

async function fetch($: EngineInterface, item: Item, then: () => Promise<void>) {
  if (!items || tirai || !detak) return
  const kini = await $.clock.now()
  if (kini < calmUntil) return
  nomorTanya++
  await update($, jawaban, () => null)
  await update($, sesaat, () => null)
  fetching = { item, then }
  tirai = keluar(Math.min((await read($, kucing)).x, jauhTerminal), LEBAR, kolomTerminal, kini, fetchLine(item, items.where(item), bahasa))
}

// Disuruh pindah: jawaban yang masih tampil dibuang supaya dia bisa langsung jalan.
async function pindah($: EngineInterface, ke: Arah, jauh: number) {
  nomorTanya++
  await tampilkan($)
  if (nanti(() => pindah($, ke, jauh))) return
  pegang()
  await update($, jawaban, () => null)
  await update($, sesaat, () => null)
  const s = kinian(await $.clock.now())
  await update($, kucing, k => disuruh(k, ke, s, Math.random, jauh))
}

// Asked in so many words (asked.ts). Petting and waking are what a click on him does; his bowls are what /manul feed does.
async function obey($: EngineInterface, asked: Asked) {
  if ('act' in asked) return peragakan($, asked.act)
  const { care } = asked
  if (care === 'pet' || care === 'wake') {
    if (nanti(() => obey($, asked))) return
    const s = kinian(await $.clock.now())
    pegang()
    return void (await update($, kucing, v => (v.aksi === 'tidur' ? bangunkan(v, s, Math.random) : care === 'pet' ? elus(v, s, Math.random) : v)))
  }
  for (const need of care === 'both' ? (['food', 'water'] as const) : [care]) {
    if (!nanti(async () => void (await given($, need)))) await given($, need)
  }
}

// The same words as in the other two places, carried out right away. `named` = the text must call him; /lex already does.
async function ordered($: EngineInterface, teks: string, named = false): Promise<boolean> {
  const t = named ? teks : `lex ${teks}`
  const ke = suruhan(t)
  if (ke) return void pindah($, ke, jauhTerminal).catch(() => {}), true
  const act = peragaan(t)
  const asked: Asked | null = act ? { act } : minta(t)
  if (!asked) return false
  nomorTanya++
  void tampilkan($).then(() => update($, jawaban, () => null)).then(() => obey($, asked)).catch(() => {})
  return true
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
  await saveNews($, berita).catch(() => {}) // for the terminal and the desktop, which stay offline
  return berita
}

// Nyeletuk satu berita, gantian.
async function nyeletukBerita($: EngineInterface, b: Berita) {
  const kata = b.kata[nomorBerita++ % b.kata.length]!
  // Yang punya *aksi* diperagakan menurut aksinya.
  const bola = !ambilAksi(kata).length && (b.topik === 'bola' || /\b(bola|gol|liga|kalah|menang)\b/i.test(kata))
  await ngomong($, kata, 7000, bola ? 'bola' : null)
}

// Ada versi lebih baru di GitHub? Kasih tahu sekali tiap sesi dibuka.
async function cekUpdate($: EngineInterface) {
  const r = await $.http.fetch(ALAMAT_VERSI)
  const baru = r.ok ? versiDari(r.text) : null
  if (!baru || !lebihBaru(baru, VERSI)) return
  adaUpdate = true
  $.ui.log(bahasa === 'en' ? `Alex ${baru} is out (you have ${VERSI}). Please update:` : `Alex ${baru} sudah ada (punyamu ${VERSI}). Silakan update:`)
  $.ui.log(bahasa === 'en' ? 'git pull in the alex-pet folder, copy manul to ~/.claude/skills again, then /reload-plugins' : 'git pull di folder alex-pet, salin ulang manul ke ~/.claude/skills, lalu /reload-plugins')
}

// Hasil satu perintah Bash. Teksnya cuma lewat di sini, tidak disimpan di mana pun.
async function tanggapiKerja($: EngineInterface, kejadian: readonly Kejadian[], galat: boolean) {
  if (!detak) return // tersembunyi: tidak ada yang ditanggapi
  const kini = await $.clock.now()
  const tidur = (await read($, kucing)).aksi === 'tidur'
  for (const apa of kejadian) {
    const { catatan, tanggapan } = tanggapi(kerjaan, apa, kini, tidur, Math.random)
    kerjaan = catatan
    if (tanggapan) tunggu(kini, tanggapan.penting ? 3 : 2, 20_000, tanggapan.cerita, tanggapan.penting ? 60_000 : JEDA[tanggapan.cerita as keyof typeof JEDA], k => bercerita(k, tanggapan.cerita, tanggapan.kata))
  }
  // Tes yang gagal terus tidak dikageti lagi tiap kali.
  if (galat && !tidur && !(kejadian.includes('gagal') && kerjaan.gagal >= GAGAL_BERUNTUN)) tunggu(kini, 1, 5_000, 'kaget', 20_000, k => bercerita(k, 'kaget'))
}

// Yang terjadi sendiri, dicoba tiap tik selagi dia menganggur. True = ada yang mulai, jadi yang lain menunggu.
async function kejadianOtomatis($: EngineInterface, kini: number, aktif: boolean, harian: boolean): Promise<boolean> {
  const mulai = async (nama: string, ubah: (k: Kondisi) => Kondisi) => {
    if (kemudi && !memimpin()) {
      // Sesi lain yang memimpin: diambil alih, tapi hanya kalau di sana dia juga masih menganggur.
      const l = await tampilan($, kini)
      const baru = { ...l, kucing: ubah(l.kucing) }
      if (!sedangLuang(l) || !(await kemudi.titip(baru, kini, jauhTerminal))) {
        const punyanya = await kemudi.periksa(kini, jauhTerminal)
        if (punyanya) await pasang($, punyanya, kini)
        return false
      }
      if (!direbut) await update($, kucing, () => baru.kucing)
      kemudi.catat(nama, kini)
      return true
    }
    kemudi?.catat(nama, kini)
    // Diperiksa lagi tepat waktu ditulis: bisa saja baru dipanggil orangnya.
    await update($, kucing, k => (menganggur(k) ? ubah(k) : k))
    return true
  }
  if (antrean && kemudi && !kemudi.belum(antrean.isi.nama, antrean.isi.jeda, kini)) antrean = null
  if (antrean) {
    const ini = antrean
    if (!(await mulai(ini.isi.nama, ini.isi.ubah))) return false
    if (antrean === ini) antrean = null
    return true
  }
  if (adaUpdate) {
    adaUpdate = false
    if (kemudi && !kemudi.belum('update', 6 * 60 * 60_000, kini)) return false // sudah dibilang di sesi lain
    kemudi?.catat('update', kini)
    await ngomong($, KABAR_UPDATE, 12_000)
    return true
  }
  if (giliran) {
    const tahap = tahapTunggu(kini - giliran.mulai)
    if (tahap > giliran.tahap) {
      const { cerita, kata } = TUNGGU[tahap - 1]!
      // Sesi lain baru saja menunggu juga: tahap ini dilewati.
      if (kemudi && !kemudi.belum(cerita, 5 * 60_000, kini)) giliran.tahap = tahap
      else {
        if (!(await mulai(cerita, k => bercerita(k, cerita, kata)))) return false
        if (giliran) giliran.tahap = tahap
        return true
      }
    }
  }
  if (!memimpin()) return false // sisanya sekali untuk semua sesi, jadi urusan pemimpinnya
  if (harian) {
    if (await lookAfterHimself($, kini)) return true
    const d = new Date(kini).toDateString()
    if (aktif && acaraHariIni(tanggal, kini) !== null && (await $.store.get('dirayakan')) !== d) {
      await $.store.set('dirayakan', d)
      return mulai('pesta', k => bercerita(k, 'pesta', sembarang(ACARA.rayakan)))
    }
    // Sudah ada kejadian spesial hari ini belum?
    if ((await $.store.get('spesial')) !== d) {
      await $.store.set('spesial', d)
      return mulai('spesial', k => munculkan(k, new Date(kini).getDate() % SPESIAL.length))
    }
  }
  if (kini < beritaSampai && masihHangat(berita, kini)) {
    beritaSampai = 0
    if (kemudi && !kemudi.belum('berita', 4 * 60_000, kini, true)) return false
    kemudi?.catat('berita', kini)
    await nyeletukBerita($, berita)
    return true
  }
  return false
}

// `/manul tanggal ...`: daftar hari yang dirayakan. Daftarnya dibaca ulang dulu karena sesi lain bisa mengubahnya.
async function aturTanggal($: EngineInterface, isi: string): Promise<string> {
  await joinShared($)
  const hasil = perintahTanggal(isi, tanggal, bahasa)
  if (hasil.baru) {
    if (places?.elsewhere()) await tampilkan($) // the list belongs to whoever has him
    tanggal = hasil.baru
    await $.store.set('tanggal', tanggal)
    await keepShared($, () => ({ tanggal }))
    // Yang didaftarkan ternyata hari ini: rayakan (lagi).
    if (acaraHariIni(tanggal, await $.clock.now()) !== null) await $.store.set('dirayakan', '')
  }
  for (const baris of hasil.baris ?? []) $.ui.log(baris)
  return hasil.teks
}

// Remembered as part of the chat, so a follow-up question still makes sense to the model.
let lastOrigin: string | null = null
function answerOrigin(language: Bahasa, question: string): string {
  lastOrigin = originAnswer(language, lastOrigin, Math.random)
  obrolan = [...obrolan, `${pemilik.nama || (language === 'en' ? 'Boss' : 'Bos')}: ${question}\nAlexander: ${lastOrigin}`].slice(-10)
  return lastOrigin
}

async function jawab($: EngineInterface, tanya: string, jauh: number) {
  const nomor = ++nomorTanya
  const baruMuncul = !detak || tirai !== null
  await tampilkan($, !tanya, false, await noteSerious($, tanya))
  if (!tanya && baruMuncul) return // sapaannya sambil datang
  pegang()
  await update($, kucing, dipanggil)
  if (!tanya) {
    await peragakan($, 'loncat')
    return ngomong($, sembarang(NYAUT))
  }
  await update($, sesaat, () => null) // gerakan sebelumnya berhenti supaya tidak menutupi *aksi* di balonnya
  void talked($).catch(() => {})
  const need = feeds(tanya)
  if (need) return void (await given($, need))
  const origin = asksOrigin(tanya)
  if (origin) return ngomong($, answerOrigin(origin, tanya))
  // Selagi mikir, gerakannya ikut *aksi* di balonnya. Obrolan biasa: balonnya kosong dulu, jawabannya langsung muncul.
  await ngomong($, berbobot(tanya) ? sembarang(MIKIR) : '', 20_000)
  const riwayat = obrolan.length ? `Earlier chat:\n${obrolan.join('\n')}\n\n` : ''
  const hasil = await $.model
    .complete({ model: 'haiku', system: perintah(undi(Math.random), await $.clock.now(), hatiPaksa, bahasa, false, pemilik, await flavour($, riwayat + tanya)), prompt: `${konteksBerita(berita, await $.clock.now())}${riwayat}${pemilik.nama || (bahasa === 'en' ? 'Boss' : 'Bos')}: ${tanya}`, maxTokens: 120, timeoutMs: 15_000 })
    .catch(() => null) // model diblokir atau ditolak
  if (nomor !== nomorTanya) return
  const ke = hasil?.isAnswered ? tandaPindah(hasil.text) : null
  if (ke) return pindah($, ke === 'sono' && /\b(?:sobat|pal)\b/i.test(samakan(tanya, efektif(buddy).nama)) ? 'sobat' : ke, jauh)
  const teks = hasil?.isAnswered ? rapikanJawaban(hasil.text) : ''
  if (teks) obrolan = [...obrolan, `${pemilik.nama || (bahasa === 'en' ? 'Boss' : 'Bos')}: ${tanya}\nAlexander: ${teks}`].slice(-3)
  await ngomong($, teks || sembarang(GAGAL))
}

// Obrolan panjang (`/lex`, `/alex`): jawaban lengkap untuk transkrip, balon dan badannya ikut versi pendeknya.
async function ngobrol($: EngineInterface, pesan: string, jauh: number): Promise<string> {
  const nomor = ++nomorTanya
  await tampilkan($, false, false, await noteSerious($, pesan)).catch(() => {}) // still busy elsewhere: the answer is in the transcript
  pegang()
  await update($, kucing, dipanggil)
  await update($, sesaat, () => null)
  void talked($).catch(() => {})
  const need = feeds(pesan)
  if (need) return `Alex: ${sapaDia(terjemah(await given($, need), bahasa), pemilik.panggil).replace(/"/g, '')}`
  const origin = asksOrigin(pesan)
  if (origin) {
    const answer = answerOrigin(origin, pesan)
    await ngomong($, answer)
    return `Alex: ${answer}`
  }
  await ngomong($, sembarang(MIKIR), 30_000)
  const riwayat = obrolan.length ? `Earlier chat:\n${obrolan.join('\n')}\n\n` : ''
  const kini = await $.clock.now()
  const hasil = await $.model
    .complete({ model: 'haiku', system: perintah(undi(Math.random), kini, hatiPaksa, bahasa, true, pemilik, await flavour($, riwayat + pesan)), prompt: `${konteksBerita(berita, kini)}${riwayat}${pemilik.nama || (bahasa === 'en' ? 'Boss' : 'Bos')}: ${pesan}`, maxTokens: 350, timeoutMs: 20_000 })
    .catch(() => null)
  const ke = hasil?.isAnswered ? tandaPindah(hasil.text) : null
  if (ke) {
    if (nomor === nomorTanya) await pindah($, ke === 'sono' && /\b(?:sobat|pal)\b/i.test(samakan(pesan, efektif(buddy).nama)) ? 'sobat' : ke, jauh)
    return bahasa === 'en' ? 'Alex is on the move.' : 'Alex jalan dulu.'
  }
  const teks = hasil?.isAnswered ? rapikanPanjang(hasil.text) : ''
  if (teks) obrolan = [...obrolan, `${pemilik.nama || (bahasa === 'en' ? 'Boss' : 'Bos')}: ${pesan}\nAlexander: ${teks}`].slice(-10)
  const balasan = teks || sembarang(GAGAL)
  if (nomor === nomorTanya) await ngomong($, hasil?.isAnswered && teks ? rapikanJawaban(hasil.text) : balasan)
  return `Alex: ${sapaDia(balasan, pemilik.panggil).replace(/"/g, '')}`
}

// `/lex` tanpa pesan: nyalakan atau matikan mode ngobrol.
async function modeNgobrol($: EngineInterface, nyala: boolean): Promise<string> {
  if (nyala) void tampilkan($, true).catch(() => {})
  await update($, ngobrolTerus, () => nyala)
  return nyala
    ? bahasa === 'en' ? 'Chat mode on: everything you type goes to Alex, not Claude. Type /lex or bye to stop.' : 'Mode ngobrol nyala: semua yang lu ketik ke Alex, bukan ke Claude. Ketik /lex atau udahan buat berhenti.'
    : bahasa === 'en' ? 'Chat mode off. Back to Claude.' : 'Mode ngobrol mati. Balik ke Claude.'
}

// Satu timer, cuma selagi dia tampil. Detak yang belum selesai tidak ditumpuk.
function mulaiDetak($: EngineInterface) {
  detak?.cancel()
  let hitung = 0
  detak = $.clock.every(100, async () => {
    if (sibuk || !detak) return
    hitung++
    sibuk = berdetak($, hitung).finally(() => (sibuk = null))
    await sibuk
  })
}
async function berdetak($: EngineInterface, hitung: number) {
  const kini = await $.clock.now()
  // Detaknya ikut jam supaya semua sesi sebaris; selisih kecil dibiarkan supaya gerakannya tetap mulus.
  const jamnya = Math.floor(kini / 100)
  await update($, tick, n => (Math.abs(jamnya - n - 1) < 3 ? n + 1 : jamnya))
  if (tirai) return berjalan($, tirai, kini)
  // Nilai sesinya dikosongkan dari luar (misalnya /clear): timernya ikut berhenti, supaya `/manul` bisa memunculkannya lagi.
  if (await read($, isHidden)) {
    detak?.cancel()
    detak = null
    return kemudi?.pamit({ ...(await tampilan($, kini)), jawaban: null }, kini, jauhTerminal)
  }
  if (dilihat !== null) {
    const ada = dilihat
    dilihat = null
    await ubahBuddy($, { ada }).catch(() => {})
  }
  // Tiap 10 detik: baca ulang yang dipakai bersama sesi lain.
  const harian = hitung % 100 === 0
  if (harian) {
    await ingat($, kini)
    await readShared($).then(s => (shared = s ?? shared))
    await loadDates($)
    await kenaliPemilik($)
    if (await aturBahasa($)) await daftarkan($)
  }
  if (kenalan) await lanjutKenalan($, kenalan, kini)
  // Tiap menit, selagi orangnya aktif: segarkan berita (di belakang layar, tidak menahan animasi).
  const aktif = kini - kebiasaan.terakhir < 20 * 60_000
  if (hitung % 600 === 50 && aktif && memimpin()) void ambilBerita($).catch(() => null)
  // Tiap ±5 menit satu celetukan berita, kalau dalam 30 detik ini dia sempat menganggur.
  if (hitung % 3000 === 1500 && aktif) beritaSampai = kini + 30_000
  // Siapa yang memimpin? Dibaca sekali sedetik, kecuali orangnya baru menyuruh sesuatu di sini.
  if (direbut) {
    direbut = false
    await kemudi?.rebut(await tampilan($, kini), kini, jauhTerminal)
  } else if (hitung % 10 === 0) {
    const l = await kemudi?.periksa(kini, jauhTerminal)
    if (l) await pasang($, l, kini)
  }
  const acuan = kemudi?.akhir()
  if (kemudi && acuan && !memimpin()) {
    // Ikut saja: tampilannya dihitung dari potret, tidak memilih apa-apa sendiri.
    const l = tampak(acuan, kini, jauhTerminal)
    await pasang($, l, kini)
    if (antrean && (kini >= antrean.sampai || l.kucing.aksi === 'tidur')) antrean = null
    if (sedangLuang(l)) await kejadianOtomatis($, kini, aktif, false)
    return
  }
  await pimpin($, kini, harian)
  if (!direbut && !tirai) await kemudi?.kabarkan(await tampilan($, kini), kini, jauhTerminal)
}

// Satu detak di sesi yang memimpin: di sini semua kegiatannya dipilih.
async function pimpin($: EngineInterface, kini: number, harian: boolean) {
  const dijawab = await read($, jawaban)
  if (dijawab && kini >= dijawab.sampai) await update($, jawaban, () => null)
  const aksiSesaat = await read($, sesaat)
  if (aksiSesaat && kini >= aksiSesaat.sampai) await update($, sesaat, () => null)
  const menjawab = !!dijawab && kini < dijawab.sampai
  const disuruhGerak = !!aksiSesaat && kini < aksiSesaat.sampai
  const keadaan = await read($, kucing)
  const luang = !menjawab && !disuruhGerak && !(await read($, marah)) && menganggur(keadaan)
  if (antrean && (kini >= antrean.sampai || keadaan.aksi === 'tidur')) antrean = null
  const lama = await read($, ngoding)
  let n = lama
  // Ngomelnya juga menunggu dia selesai berkegiatan, dan sekali untuk semua sesi.
  if (luang && cek(lama, kini) !== lama) {
    const semua = gabung(lama, await $.store.get('ngoding').catch(() => null))
    n = cek(semua, kini)
    await update($, ngoding, () => n)
    if (n !== semua) await $.store.set('ngoding', n).catch(() => null)
  }
  if ((await gambarOmelan($, n, kini)) || menjawab || disuruhGerak) return // selagi menjawab atau memperagakan, jadwalnya berhenti
  if (luang && (await kejadianOtomatis($, kini, kini - Math.max(kebiasaan.terakhir, dibuka) < 20 * 60_000, harian))) return
  // Otaknya berhenti selagi kamu yang pegang (tombol Tidur, Elus, Makan, Main).
  const s = kinian(kini)
  await update($, kucing, k => maju(k, s, Math.random, jauhTerminal))
}

function bacaBash(perintah: string, hasil: { isError?: boolean | undefined; text?: string | undefined; result?: unknown }): Kejadian[] {
  try {
    // Dipindah ke belakang layar atau dihentikan: belum ada hasilnya.
    const r = hasil.result as { backgroundTaskId?: string; interrupted?: boolean } | null | undefined
    if (typeof r === 'object' && (r?.backgroundTaskId || r?.interrupted)) return []
    return bacaKejadian(perintah, { gagal: hasil.isError === true, teks: hasil.text ?? '' })
  } catch {
    return [] // hasil tool tidak boleh ikut gagal gara-gara ini
  }
}

const GOES = new Map<string, Place>([['terminal', 'home'], ['rumah', 'home'], ['home', 'home'], ['pulang', 'home'], ['desktop', 'out'], ['claude', 'claude']])
const FEEDS = new Map<string, Need>([['makan', 'food'], ['feed', 'food'], ['food', 'food'], ['minum', 'water'], ['water', 'water'], ['drink', 'water']])

export const register: Register = on => {

  on('session.start', async ($, e, next) => {
    await aturBahasa($)
    await daftarkan($)
    dibuka = await $.clock.now()
    if (!(await $.store.get('kenalan'))) {
      await $.store.set('kenalan', true)
      await $.store.set('kabarSembunyi', true)
      for (const baris of KENALAN[bahasa]) $.ui.log(baris) // satu baris per log: baris baru tidak digambar
    } else if (!(await $.store.get('kabarSembunyi'))) {
      // Sekali saja buat yang sudah lama pasang: sekarang dia mulai tersembunyi.
      await $.store.set('kabarSembunyi', true)
      $.ui.log(bahasa === 'en' ? 'Alex now starts hidden. Type /manul to bring him out.' : 'Alex sekarang mulai sembunyi. Ketik /manul buat manggil dia.')
    }
    await ingat($, dibuka)
    await loadDates($)
    await ubahBuddy($, {}).catch(() => {})
    const datang = kedatangan(kebiasaan, dibuka)
    sudahDisapa = kebiasaan.terakhir
    if (datang) sapaan = { datang, saat: dibuka }
    $.clock.after(3000, () => void cekUpdate($).catch(() => null)) // sekali saja, supaya tidak menahan pembukaan sesinya
    if (e.isInteractive) await openPlaces($, dibuka)
    // Mod-nya dimuat ulang di tengah sesi selagi dia tampil: lanjutkan di tempat.
    if (!(await read($, isHidden))) await tampilkan($, false, true)
    return next(e)
  })

  on('session.end', async ($, e, next) => {
    if (detak) {
      const kini = await $.clock.now()
      await kemudi?.pamit({ ...(await tampilan($, kini)), jawaban: null }, kini, jauhTerminal) // jawabannya tidak ditinggal di disk
    }
    await places?.leave().catch(() => {}) // the terminal or the desktop takes him back
    return next(e)
  })

  on('command.run', { command: 'lex' }, async ($, e) => {
    const pesan = e.args.trim()
    if (!pesan) return { text: await modeNgobrol($, !(await read($, ngobrolTerus))) }
    if (UDAHAN.test(pesan)) return { text: await modeNgobrol($, false) }
    const to = placeWish(pesan, true)
    if (to) return { text: await goTo($, to) }
    if (await ordered($, pesan)) return { text: TEKS[bahasa].nurut }
    void listen($, pesan).catch(() => {})
    return { text: await ngobrol($, pesan, jauhTerminal) }
  })

  on('command.run', { command: 'alex' }, async ($, e) => {
    const pesan = e.args.trim()
    if (!pesan) return { text: await modeNgobrol($, !(await read($, ngobrolTerus))) }
    if (UDAHAN.test(pesan)) return { text: await modeNgobrol($, false) }
    const to = placeWish(pesan, true)
    if (to) return { text: await goTo($, to) }
    if (await ordered($, pesan)) return { text: TEKS[bahasa].nurut }
    void listen($, pesan).catch(() => {})
    return { text: await ngobrol($, pesan, jauhTerminal) }
  })

  on('command.run', { command: 'manul' }, ($, e) => inTime((async () => {
    places?.used(await $.clock.now())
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
      await tampilkan($)
      const ngomel = async () => {
        const saat = await $.clock.now()
        pegang()
        await update($, kucing, bubar)
        await update($, ngoding, n => ({ ...n, mulai: n.mulai || kini, sampai: saat + LAMA_NGOMEL }))
      }
      if (!nanti(ngomel)) await ngomel()
      return { text: teks.marah }
    }
    // `/manul mood`: mood hari ini. `/manul mood males` untuk mencoba yang lain di sesi ini.
    if (perintahnya === 'mood') {
      const pilihan = kenali(HATI_EN, nama)
      if (nama && !pilihan) return { text: teks.pilihMood }
      if (pilihan) {
        hatiPaksa = pilihan
        if (detak) pegang()
        else hatiDiminta = true
      }
      return { text: teks.mood(hatiPaksa ?? hatiHari(await $.clock.now())) }
    }
    // `/manul copy [on|off|clear]`: niru gaya yang punya, lihat mimic.ts.
    if (perintahnya === 'copy') return { text: await copyCommand($, nama, bahasa === 'en') }
    // `/manul energi`: intip energy bar, buat terminal yang tidak bisa hover.
    if (perintahnya === 'energi' || perintahnya === 'energy') {
      await tampilkan($, true)
      intipEnergi = (await read($, tick)) + 60 + (tirai ? tirai.tik : 0)
      const penuh = e.presentation.isFullscreen
      if (bahasa === 'en') return { text: penuh ? 'There. You can also hover over him.' : 'There. Hover only works in fullscreen mode (/tui fullscreen).' }
      return { text: penuh ? 'Nih. Bisa juga arahin kursor ke dia.' : 'Nih. Hover kursor cuma jalan di mode fullscreen (/tui fullscreen).' }
    }
    // `/manul berita [campur|lokal|bola|teknologi|sains|mati]`: pilih topik, atau minta celetukan berita sekarang.
    if (perintahnya === 'berita' || perintahnya === 'news') {
      const en = bahasa === 'en'
      if (nama === 'mati' || nama === 'off') {
        await $.store.set('topikBerita', 'mati')
        await saveNews($, null).catch(() => {})
        berita = null
        return { text: en ? 'Fine, no more news.' : 'Oke, gua berhenti baca berita.' }
      }
      if (nama && !TOPIK.includes(nama as Topik)) return { text: en ? `Pick: /manul news ${TOPIK.join(' | ')} | off` : `Pilih: /manul berita ${TOPIK.join(' | ')} | mati` }
      if (nama) await $.store.set('topikBerita', nama)
      else if ((await $.store.get('topikBerita')) === 'mati') await $.store.set('topikBerita', 'campur')
      await tampilkan($)
      const b = await ambilBerita($).catch(() => null)
      if (!masihHangat(b, await $.clock.now()) || !b.kata.length) return { text: en ? 'No news yet. Try again in a bit.' : 'Belum dapet berita. Coba lagi bentar.' }
      if (!nanti(() => nyeletukBerita($, b))) await nyeletukBerita($, b)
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
    // `/manul terminal`, `/manul desktop`: he goes there. `/manul feed`, `/manul water`. `/manul about`: closeness and what he knows.
    const to = GOES.get(perintahnya)
    if (to) return { text: await goTo($, to) }
    const need = FEEDS.get(perintahnya)
    if (need) {
      await tampilkan($)
      if (!nanti(async () => void (await given($, need)))) await given($, need)
      return { text: bahasa === 'en' ? 'Bowl filled.' : 'Mangkuknya udah diisi.' }
    }
    if (['about', 'tentang', 'dekat', 'bond'].includes(perintahnya)) {
      shared = (await readShared($)) ?? shared
      await kenaliPemilik($)
      for (const line of aboutLines({ ...shared, tanggal: shared?.tanggal ?? tanggal }, pemilik, levels(shared?.needs, await $.clock.now()), bahasa)) $.ui.log(line) // not sent to Claude
      return { text: bahasa === 'en' ? 'That is what he knows.' : 'Segitu yang dia tau.' }
    }
    // `/manul gelinding`: gelinding sampai kejedot.
    if (perintahnya === 'gelinding') {
      await pindah($, 'gelinding', jauhTerminal)
      return { text: bahasa === 'en' ? 'Watch out!' : 'Awas, lewat!' }
    }
    // `/manul gerak kardus`: lihat satu animasi sekarang. Boleh juga aksi bebas seperti di balon: `/manul gerak kucek mata`, `/manul gesture tilt head`.
    // `/manul ngulet` sama dengan `/manul gerak ngulet`, supaya tidak malah menyembunyikan dia.
    const lewatGerak = perintahnya === 'gerak' || perintahnya === 'gesture'
    const aksi = lewatGerak ? e.args.trim().replace(/^\S+\s*/, '') : perintahnya
    const gerakan = kenaliGerak(aksi) ?? kenaliGerak(e.args.trim()) // some names are two words: `/manul sikat gigi`
    const lakon = gerakan ?? (lewatGerak ? cocokkan(aksi) : null)
    if (lakon) {
      await tampilkan($)
      await peragakan($, lakon)
      return { text: gerakan ? teks.gerak(gerakan) : bahasa === 'en' ? `Here you go: ${aksi}.` : `Nih, ${aksi}.` }
    }
    if (lewatGerak) return { text: teks.pilihGerak }
    // `/manul tanggal 12-31 tahun baru`, `/manul tanggal`, `/manul tanggal hapus 12-31`.
    if (perintahnya === 'tanggal' || perintahnya === 'date') return { text: await aturTanggal($, e.args.trim().replace(/^\S+\s*/, '')) }
    // `/manul cerita bola`: lihat satu rangkaian sekarang.
    if (perintahnya === 'cerita' || perintahnya === 'story') {
      if (nama && !RUTIN.includes(nama as NamaCerita)) return { text: `${bahasa === 'en' ? 'Pick one: /manul story' : 'Pilih salah satu: /manul cerita'} ${RUTIN.join(', ')}` }
      const cerita = (nama as NamaCerita | undefined) ?? sembarang(RUTIN)
      await tampilkan($)
      const main = async () => {
        pegang()
        await update($, jawaban, () => null)
        await update($, sesaat, () => null)
        await update($, kucing, k => bercerita(k, cerita))
      }
      if (!nanti(main)) await main()
      return { text: bahasa === 'en' ? `Here you go: ${cerita}.` : `Nih, ${cerita}.` }
    }
    // `/manul spesial`: lihat kejadian spesialnya sekarang.
    if (perintahnya === 'spesial' || perintahnya === 'special') {
      const tanggal = new Date(await $.clock.now()).getDate()
      await tampilkan($)
      await update($, sesaat, () => null) // gerakan yang masih main menyembunyikan balonnya
      pegang()
      await update($, kucing, k => munculkan(k, tanggal % SPESIAL.length))
      return { text: teks.spesial }
    }
    // `/manul kenalan`: kenalan ulang. `/manul nama X` dan `/manul panggil X`: isi atau ganti langsung.
    if (perintahnya === 'kenalan' || perintahnya === 'meet') {
      await tampilkan($)
      if (!nanti(() => mulaiKenalan($))) await mulaiKenalan($)
      return { text: bahasa === 'en' ? 'Alexander wants to meet you. Reply briefly, or type skip.' : 'Alexander mau kenalan. Jawab singkat, atau ketik skip.' }
    }
    if (['nama', 'name', 'panggil', 'call'].includes(perintahnya)) {
      const isi = e.args.trim().replace(/^\S+\s*/, '')
      const namanya = perintahnya === 'nama' || perintahnya === 'name'
      if (isi) {
        if (places?.elsewhere()) await tampilkan($)
        await simpanPemilik($, namanya ? { nama: isi } : { panggil: isi })
        kenalan = null
      } else await kenaliPemilik($)
      if (bahasa === 'en') return { text: `Your name: ${pemilik.nama || 'not known yet'}. He calls you ${pemilik.panggil || 'boss'}.` }
      return { text: `Nama lu: ${pemilik.nama || 'belum tau'}. Gua panggil lu ${pemilik.panggil || 'bos'}.` }
    }
    // `/manul far`, `/manul side`: the same coming and going, but he does not choose the way himself.
    wish = ['far', 'jauh'].includes(perintahnya) ? 'far' : ['side', 'samping'].includes(perintahnya) ? 'side' : undefined
    const sembunyi = !(await read($, isHidden)) && tirai?.arah !== 'keluar'
    await (sembunyi ? sembunyikan($) : tampilkan($, true))
    return { text: sembunyi ? teks.pergi : teks.datang }
  })()))

  on('ui.render', { component: 'BesidePromptList' }, async ($, e, next) => {
    if (adaDiDaftar(e.props.plugins)) dilihat = true // tidak terdaftar belum tentu tidak ada
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await kenaliBuddy($, e.context).catch(() => {})
    const kini = await $.clock.now()
    void catatNgoding($, kini).catch(() => {})
    // Hanya yang benar-benar diketik orangnya, bukan notifikasi atau tugas terjadwal. Tidak ditunggu supaya prompt tidak tertahan.
    const diketik = !e.isMeta && (e.origin.kind === 'composer' || e.origin.kind === 'bridge')
    if (diketik) places?.used(kini)
    if (diketik) void hadir($, kini).catch(() => {})
    const polos = diketik && !e.command && !e.attachments
    const to = polos ? placeWish(samakan(e.text, efektif(buddy).nama), (await read($, ngobrolTerus)) || (detak !== null && !claudeBertanya)) : null
    if (to) {
      void kosongkan($, e.text).catch(() => {})
      return { drop: await goTo($, to) }
    }
    if (polos && (await ordered($, samakan(e.text, efektif(buddy).nama), true))) {
      void kosongkan($, e.text).catch(() => {})
      return { drop: TEKS[bahasa].nurut }
    }
    // Baru kenalan: hanya balasan pendek yang jelas yang dianggap jawaban. Selain itu diteruskan apa adanya.
    if (polos && kenalan && kenalan.tahap !== 'halo' && kenalan.tahap !== 'halo2' && kini < kenalan.sampai && !tirai) {
      const balasan = bacaBalasan(e.text, kenalan.tahap, kenalan.ketat || giliran !== null || claudeBertanya)
      if (balasan) {
        void terimaBalasan($, balasan).catch(() => {})
        void kosongkan($, e.text).catch(() => {})
        return { drop: bahasa === 'en' ? 'Alexander will remember.' : 'Alexander inget.' }
      }
    }
    if (polos) void listen($, e.text).catch(() => {}) // mini-me: tidak ditunggu, promptnya tidak berubah
    // Mode ngobrol: ketikan biasa buat Alex, tidak sampai ke Claude.
    if (polos && (await read($, ngobrolTerus))) {
      const pesan = e.text
      if (UDAHAN.test(pesan)) $.ui.log(await modeNgobrol($, false))
      else {
        $.ui.log(`${pemilik.panggil || (bahasa === 'en' ? 'you' : 'bos')}: ${pesan.replace(/\s+/g, ' ')}`)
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
    // Sesi tempat orangnya bekerja yang memimpin; kegiatannya diteruskan, tidak berubah.
    if (diketik && !tirai) pegang()
    if (kenalan && diketik) kenalan.ketat = true
    await update($, mood, () => 'kerja' as Mood)
    const hasil = await next(e)
    if (hasil.drop === undefined) await kenaliBuddy($, hasil.context).catch(() => {})
    return hasil
  })

  on('turn.complete', async ($, e, next) => {
    const kini = await $.clock.now()
    await catatNgoding($, kini)
    await update($, mood, () => 'senang' as Mood)
    if (!e.agentId) {
      claudeBertanya = (e.answer ?? '').includes('?')
      // Habis menunggu lama, kupingnya naik dulu. Kalau ketiduran, biarkan tidur.
      const lama = giliran !== null && giliran.tahap > 0
      giliran = null
      tunggu(kini, 1, 10_000, 'joget', 20_000, k => bercerita(k, lama ? 'kelar' : 'joget'))
    }
    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) giliran = { mulai: await $.clock.now(), tahap: 0 }
    return next(e)
  })

  // Kerjaan utama saja, bukan subagen. Hasilnya diteruskan apa adanya, dan tanggapannya tidak ditunggu.
  on('tool.call', async ($, e, next) => {
    const hasil = await next(e)
    if (!detak || e.agentId !== undefined || hasil.deny !== undefined) return hasil // tersembunyi: perintahnya tidak dibaca sama sekali
    const galat = hasil.isError === true
    const kejadian = e.tool === 'Bash' && !e.run_in_background ? bacaBash(e.command, hasil) : []
    if (galat || kejadian.length) void tanggapiKerja($, kejadian, galat).catch(() => {})
    return hasil
  })

  on('ui.render', { component: 'AbovePromptList' }, async ($, e, next) => {
    tetangga = e.props.rows.filter(r => !r.plugin.startsWith('manul')).reduce((n, r) => n + tinggiPohon(r.tree), 0)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    // Mondar-mandir sampai ujung kanan. Lebarnya dicatat juga selagi tersembunyi, supaya masuknya langsung ke tempat yang benar.
    const kolom = e.props.bodyColumns
    const jauh = Math.max(0, kolom - LEBAR)
    jauhTerminal = jauh
    kolomTerminal = kolom
    roomForAll = pilihBentuk(kolom, ruangBaris(e.props.maxRows, e.viewport?.isFullscreen, tetangga)) === 'penuh'
    if (e.props.hasSurvey || (await read($, isHidden))) return next(e)

    const m = await read($, mood)
    const t = await read($, tick)
    const ucapan = UCAPAN[m]
    const { Box, Button, Text } = $.ui.resolve(e)

    const k = await read($, kucing)
    const layar = tirai && paskan(tirai, LEBAR, kolom) // sedang masuk atau keluar
    const langkahnya = layar ? letak(layar, await $.clock.now()) : null
    const adegan = { x: langkahnya?.x ?? Math.min(k.x, jauh), gaya: k.aksi, kiri: layar ? keKiri(layar) : k.arah === -1, ucapan: k.kata }
    const gaya: Gaya = adegan.gaya
    const posisi = adegan.x
    const galak = await read($, marah)
    const drama = galak ? BABAK[galak.babak]!.gambar : null
    const kilat = await read($, sesaat)
    const kata = adegan.ucapan ?? ucapan
    // Gayanya sama dengan balon sobat: garis tegak di kiri, teks miring.
    const bar = energiBar(k.energi, gaya === 'tidur' && !k.kesal, t)
    const balasan = await read($, jawaban)
    // Selagi memperagakan sesuatu, celetukan biasa disembunyikan supaya gerak dan kalimatnya tidak bertabrakan.
    const bicaranya = balasan ? balasan.kata : galak ? galak.kata : k.tampil === 0 || kilat ? '' : gaya === 'tidur' && !k.kesal ? DENGKUR : kata
    const mentah = layar ? (langkahnya!.pamit ? layar.kata! : '') : bicaranya
    const ucap = omongan(isiLabel(sapaDia(namai(withoutAway(terjemah(mentah, bahasa), atHand, bahasa), efektif(buddy).nama), pemilik.panggil), mentah.includes('{l}') ? acaraHariIni(tanggal, await $.clock.now()) : null))
    // Bar-nya cuma tampil waktu tidur (atau diminta); selain itu muncul kalau pointer di atas dia.
    const lelap = !layar && gaya === 'tidur' && !k.kesal
    const tampilBar = !layar && (lelap || t < intipEnergi)
    // Badan, balon, dan bar-nya dimuatkan dulu di kolom dan baris yang ada.
    const tata = tataLetak({ x: posisi, kolom, baris: ruangBaris(e.props.maxRows, e.viewport?.isFullscreen, tetangga), teks: ucap, penting: !!balasan, bar: tampilBar || !!layar?.bar })
    const raut: Raut = lelap ? 'tidur' : !layar && (galak || k.kesal) ? 'marah' : tata.isi.length ? 'ngomong' : 'biasa'
    let bingkai: readonly string[]
    if (tata.bentuk !== 'penuh') {
      peran = null
      bingkai = tata.bentuk === 'kepala' ? gambarKepala(raut, t) : [gambarMuka(raut, t)]
    } else if (layar) {
      ;({ peran, gambar: bingkai } = pentas(peran, langkahnya!.pamit ? sesuaiTempat(pilihLakon({ gaya: 'duduk', mood: 'santai', kata: mentah }), posisi, jauh) : langkah(layar), adegan.kiri, t))
      const carried = items?.carrying()
      if (carried) bingkai = withItem(bingkai, carried, keKiri(layar))
    } else {
      // Everything goes through the stage, scolding and rolling included, so there is always an in-between.
      const jedot = k.jedot && (k.arah === 1 ? posisi < jauh : posisi > 0) ? Math.min(DIZZY, k.jedot) : k.jedot
      const roll = !drama && !kilat && gaya === 'gelinding' && !(jedot && jedot <= DIZZY)
      const lakon = drama ? SCOLDING[drama] : gaya === 'gelinding' && !kilat && !roll ? 'puyeng' : pilihLakon({ gaya, mood: m, kata: mentah, kesal: !!k.kesal, selimut: !!k.selimut, bengong: !!k.bengong, menjawab: !!balasan, kilat: kilat && adaLakon(kilat.gerak) ? kilat.gerak : undefined, pose: k.pose && adaLakon(k.pose) ? k.pose : undefined })
      const live = roll ? { gambar: bingkaiGelinding(t, posisi, jauh, k.arah, jedot, DASAR), at: ballCentre(posisi, jauh) } : undefined
      const kini = kemudi ? await $.clock.now() : null
      const jam = kini === null ? undefined : new Date(kini).getHours()
      const wants = needsFor(lakon)
      ;({ peran, gambar: bingkai } = pentas(peran, sesuaiTempat(wants && !atHand(wants) ? 'siul' : lakon, posisi, jauh, jam), adegan.kiri, t, kini === null ? 0 : (kemudi?.lewat(kini) ?? 0), live))
    }
    // Bagian yang di luar tepi layar dipotong.
    const terlihat = potong(bingkai, tata.x, kolom)
    // Balon chat di samping manul, di sisi yang lapang.
    const dengkur = !layar && mentah === DENGKUR
    const { isi, taruh } = tata
    const samping = isi.length ? taruh.samping : null
    const balon = (
      <Box flexDirection="column" width={taruh.lebar}>
        {isi.map((baris, i) => (
          <Box key={String(i)}>
            <Text color="#7aa2f7">│ </Text>
            <Text italic color="#a9b1d6">{dengkur ? dengkuran(t, samping === 'kiri') : baris}</Text>
          </Box>
        ))}
      </Box>
    )

    const full = shared && tata.bentuk === 'penuh' ? levels(shared.needs, t * 100) : null
    const need = (name: string, level: number) => <Text key={name} color={level < 35 ? '#f7768e' : '#565f89'}> {name} {Math.round(level)}</Text>
    const barisEnergi = (
      <Box flexDirection="row">
        <Text color={bar.warna}>⚡{bar.isi}</Text>
        <Text color="#565f89">{bar.kosong}</Text>
        <Text color={bar.warna}> {bar.persen}</Text>
        {full && need(bahasa === 'en' ? 'food' : 'makan', full.food)}
        {full && need(bahasa === 'en' ? 'water' : 'minum', full.water)}
      </Box>
    )

    // Lagi tidur: kebangun dan ngambek. Lagi bangun: dielus.
    const bangunin = async () => {
      if (tirai) return // masih berjalan masuk atau keluar
      const s = kinian(await $.clock.now())
      pegang()
      await update($, kucing, v => (v.aksi === 'tidur' ? bangunkan(v, s, Math.random) : elus(v, s, Math.random)))
    }

    if (tata.bentuk === 'muka')
      return (
        <Box flexDirection="column">
          {await next(e)}
          <Box flexDirection="row" paddingLeft={terlihat.kiri}>
            <Button key="manul" label="Alexander" plain onPress={bangunin}>
              <Text color={WARNA.g}>{terlihat.gambar[0] || ' '}</Text>
            </Button>
            {isi.length > 0 && (
              <Box flexDirection="column" marginLeft={JARAK_BALON} width={taruh.lebar} flexShrink={0}>
                {isi.map((baris, i) => (
                  <Text key={String(i)} italic color="#a9b1d6">
                    {baris}
                  </Text>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      )

    return (
      <Box flexDirection="column">
        {await next(e)}
        {tata.bar && !tampilBar && <Text key="energi"> </Text>}
        {tata.bar && tampilBar && (
          <Box key="energi" paddingLeft={tata.x + 4}>
            {barisEnergi}
          </Box>
        )}
        <Box flexDirection="row" alignItems="center" paddingLeft={samping === 'kiri' ? taruh.balon : terlihat.kiri}>
          {samping === 'kiri' && <Box marginRight={JARAK_BALON} flexShrink={0}>{balon}</Box>}
          {/* Terminal menambah satu kolom di kiri Button yang berisi Box; digeser balik supaya gambarnya tepat di kolomnya dan tidak kelebihan lebar. */}
          <Box key="badan" marginLeft={-1} flexShrink={0}>
            {/* Gambarnya sendiri yang jadi tombol: klik untuk membangunkan. */}
            <Button key="manul" label="Alexander" plain onPress={bangunin}>
              <Box flexDirection="column">
                {barisGambar(terlihat.gambar).map((baris, y) => (
                  <Text key={String(y)} wrap="truncate">
                    {baris.length === 0 && ' '}
                    {baris.map((c, x) => (
                      <Text key={String(x)} color={c.fg} backgroundColor={c.bg}>
                        {c.isi}
                      </Text>
                    ))}
                  </Text>
                ))}
              </Box>
            </Button>
            {!tampilBar && !layar && (
              <Box position="absolute" top={0} left={5} display="none" hover={{ display: 'flex' }}>
                {barisEnergi}
              </Box>
            )}
          </Box>
          {samping === 'kanan' && <Box marginLeft={JARAK_BALON} flexShrink={0}>{balon}</Box>}
        </Box>
        {samping === 'bawah' && <Box paddingLeft={taruh.balon}>{balon}</Box>}
      </Box>
    )
  })
}
