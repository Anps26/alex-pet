// Bahasa pet: Indonesia atau Inggris, mengikuti perangkat atau dipilih lewat `/manul lang`. Semua fungsi di sini murni.
import { EN } from './en'
import type { Gerak } from './gerak'
import type { Hati } from './hati'

export type Bahasa = 'id' | 'en'

// Pilihan `/manul lang`; "auto" = ikut perangkat.
export const PILIHAN = ['id', 'en', 'auto'] as const
export type Pilihan = (typeof PILIHAN)[number]

// Locale seperti en_ID, id-ID, zh-Hans_CN, en_US.UTF-8, atau en_US@rg=idzzzz.
const LOCALE = /^([a-z]{2,3})(?:[-_][a-z]{4})?(?:[-_]([a-z]{2}|\d{3}))?(?=$|[-_.@])/i

// Indonesia kalau bahasanya id (kode lamanya "in") atau wilayahnya ID. Wilayah IN itu India, bukan Indonesia.
export function bahasaDari(locale: string | undefined): Bahasa {
  const teks = locale?.trim() ?? ''
  const cocok = LOCALE.exec(teks)
  if (!cocok) return 'en'
  const wilayah = /[@;]rg=([a-z]{2})/i.exec(teks)?.[1] ?? cocok[2]
  return /^(?:id|in)$/i.test(cocok[1]!) || /^id$/i.test(wilayah ?? '') ? 'id' : 'en'
}

// Sumber pertama yang isinya benar-benar locale yang menentukan. C dan POSIX bukan bahasa siapa-siapa.
export function pilihBahasa(sumber: readonly (string | undefined)[]): Bahasa {
  return bahasaDari(sumber.find(s => LOCALE.test(s?.trim() ?? '')))
}

// Terjemahkan satu kalimat balon. Yang tidak ada di daftar (jawaban model, dengkuran) dibiarkan.
export function terjemah(kata: string, bahasa: Bahasa): string {
  if (bahasa === 'id') return kata
  if (Object.hasOwn(EN, kata)) return EN[kata]!
  // Kalimat berangka: angkanya sudah diisi, jadi dicari lewat polanya.
  const angka = /\d+/.exec(kata)?.[0]
  for (const tanda of angka ? ['{n}', '{m}'] : []) {
    const pola = kata.replace(angka!, tanda)
    if (Object.hasOwn(EN, pola)) return EN[pola]!.replace(tanda, angka!)
  }
  return kata
}

// Nama gerakan dan mood dalam bahasa Inggris. Yang pertama dipakai untuk ditampilkan, sisanya cuma dikenali.
export const GERAK_EN: Record<Gerak, readonly string[]> = {
  injak: ['tail'],
  kepentok: ['bonk'],
  flip: ['flip', 'backflip'],
  mikir: ['think', 'thinking'],
  loncat: ['jump', 'hop'],
  ngulet: ['stretch'],
  bola: ['ball'],
  ngetik: ['type', 'typing'],
  joget: ['dance'],
  kaget: ['surprised', 'surprise'],
  ngintip: ['peek', 'peekaboo'],
  kupu: ['butterfly'],
  kardus: ['box'],
  kopi: ['coffee'],
  selimut: ['blanket'],
  guling: ['roll'],
  melt: ['melt'],
  faint: ['play dead', 'faint'],
  chess: ['chess', 'play chess'],
  formula: ['write a formula', 'formula'],
  readBook: ['read a book', 'read your book'],
  phone: ['scroll your phone', 'scroll phone', 'phone'],
  fireflies: ['catch fireflies', 'chase fireflies', 'fireflies'],
  sneeze: ['sneeze'],
  hiccup: ['hiccup', 'hiccups'],
  mirror: ['look in the mirror', 'mirror'],
  crown: ['wear your crown', 'crown'],
  umbrella: ['use an umbrella', 'umbrella'],
  brushTeeth: ['brush your teeth', 'brush teeth'],
  telescope: ['use the telescope', 'telescope'],
  meditate: ['meditate'],
  iceCream: ['eat ice cream', 'ice cream'],
  guitar: ['play guitar', 'guitar'],
  slowClap: ['slow clap'],
  eyeRoll: ['roll your eyes', 'eye roll'],
  cook: ['cook something', 'cook'],
}
// The newer ones have English keys, so their Indonesian names are listed too. Same rule: the first one is shown.
export const GERAK_ID: Partial<Record<Gerak, readonly string[]>> = {
  melt: ['meleleh', 'mencair'],
  faint: ['pura-pura pingsan', 'pura pura pingsan', 'pingsan'],
  chess: ['main catur', 'catur'],
  formula: ['tulis rumus', 'nulis rumus', 'rumus'],
  readBook: ['baca buku'],
  phone: ['main hp', 'mainin hp'],
  fireflies: ['kejar kunang-kunang', 'ngejar kunang-kunang', 'kunang-kunang'],
  sneeze: ['bersin'],
  hiccup: ['cegukan'],
  mirror: ['ngaca'],
  crown: ['pake mahkota', 'pakai mahkota', 'mahkota'],
  umbrella: ['pake payung', 'pakai payung', 'payung'],
  brushTeeth: ['sikat gigi', 'gosok gigi'],
  telescope: ['pake teropong', 'pakai teropong', 'neropong'],
  meditate: ['meditasi', 'semedi'],
  iceCream: ['makan es krim', 'es krim'],
  guitar: ['main gitar', 'gitaran', 'gitar'],
  slowClap: ['tepuk tangan pelan', 'tepuk pelan'],
  eyeRoll: ['putar mata', 'muter mata'],
  cook: ['masak'],
}
export const HATI_EN: Record<Hati, readonly string[]> = {
  biasa: ['normal'],
  males: ['lazy'],
  caper: ['clingy'],
  ceria: ['cheerful'],
  jutek: ['grumpy'],
}

// Nama Indonesia atau Inggris, dua-duanya diterima di bahasa mana pun.
export function kenali<K extends string>(daftar: Record<K, readonly string[]>, nama: string | undefined): K | undefined {
  const n = nama?.toLowerCase()
  return (Object.keys(daftar) as K[]).find(k => k.toLowerCase() === n || daftar[k].includes(n ?? ''))
}
const GERAK_SEMUA = Object.fromEntries((Object.keys(GERAK_EN) as Gerak[]).map(g => [g, [...GERAK_EN[g], ...(GERAK_ID[g] ?? [])]])) as unknown as Record<Gerak, readonly string[]>
export const kenaliGerak = (nama: string | undefined) => kenali(GERAK_SEMUA, nama)
export const sebutGerak = (g: Gerak, bahasa: Bahasa) => (bahasa === 'en' ? GERAK_EN : GERAK_ID)[g]?.[0] ?? g
const semuaGerak = (bahasa: Bahasa) => (Object.keys(GERAK_EN) as Gerak[]).map(g => sebutGerak(g, bahasa)).join(', ')
export const sebut = <K extends string>(daftar: Record<K, readonly string[]>, nama: K, bahasa: Bahasa) => (bahasa === 'en' ? daftar[nama][0]! : nama)
const semua = <K extends string>(daftar: Record<K, readonly string[]>, bahasa: Bahasa) => (Object.keys(daftar) as K[]).map(k => sebut(daftar, k, bahasa)).join(', ')

type Teks = {
  perintah: string
  petunjuk: string
  marah: string
  pilihMood: string
  mood: (h: Hati) => string
  gerak: (g: Gerak) => string
  pilihGerak: string
  spesial: string
  pergi: string
  datang: string
  nurut: string
  dijawab: string
  bahasa: (otomatis: boolean) => string
  pilihBahasa: string
}

// Tulisan di luar balon.
export const TEKS: Record<Bahasa, Teks> = {
  id: {
    perintah: 'Tampilkan atau sembunyikan Alexander',
    petunjuk: '[jauh | samping | mood | lang id|en|auto | gerak <nama> | cerita | tanggal 12-31 <nama> | copy on|off|clear]',
    marah: 'Siap-siap diomelin.',
    pilihMood: `Pilih salah satu: /manul mood ${semua(HATI_EN, 'id')}`,
    mood: h => `Mood Alex: ${h}.`,
    gerak: g => `Nih, ${sebutGerak(g, 'id')}.`,
    pilihGerak: `Pilih salah satu: /manul gerak ${semuaGerak('id')}`,
    spesial: 'Alexander punya sesuatu buat lu.',
    pergi: 'Alexander Maximus von Schwartz the 3rd undur diri.',
    datang: 'Alexander Maximus von Schwartz the 3rd telah tiba.',
    nurut: 'Alexander nurut.',
    dijawab: 'Dijawab Alexander.',
    bahasa: otomatis => `Alexander ngomong bahasa Indonesia${otomatis ? ' (otomatis, ikut perangkat)' : ''}. Ganti: /manul lang id, en, auto`,
    pilihBahasa: 'Pilih salah satu: /manul lang id, en, auto',
  },
  en: {
    perintah: 'Show or hide Alexander',
    petunjuk: '[far | side | mood | lang id|en|auto | gesture <name> | story | date 12-31 <name> | copy on|off|clear]',
    marah: 'Brace yourself, a scolding is coming.',
    pilihMood: `Pick one: /manul mood ${semua(HATI_EN, 'en')}`,
    mood: h => `Alex's mood: ${sebut(HATI_EN, h, 'en')}.`,
    gerak: g => `Here you go: ${sebutGerak(g, 'en')}.`,
    pilihGerak: `Pick one: /manul gesture ${semuaGerak('en')}`,
    spesial: 'Alexander has something for you.',
    pergi: 'Alexander Maximus von Schwartz the 3rd has taken his leave.',
    datang: 'Alexander Maximus von Schwartz the 3rd has arrived.',
    nurut: 'Alexander obeys.',
    dijawab: 'Answered by Alexander.',
    bahasa: otomatis => `Alexander speaks English${otomatis ? ' (auto, follows your device)' : ''}. Change it: /manul lang id, en, auto`,
    pilihBahasa: 'Pick one: /manul lang id, en, auto',
  },
}
