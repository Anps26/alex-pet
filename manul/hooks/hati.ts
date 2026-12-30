// Mood harian: ditentukan dari tanggal, jadi semua sesi sepakat tanpa menyimpan apa pun.
import { ANTIC_LINE } from './ucapan'

export const HATI = ['biasa', 'males', 'caper', 'ceria', 'jutek'] as const
export type Hati = (typeof HATI)[number]

export function hatiHari(kini: number): Hati {
  const d = new Date(kini)
  const nomor = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()
  return HATI[((Math.imul(nomor, 2654435761) >>> 0) >>> 16) % HATI.length]!
}

// tingkah = peluang iseng, diam = pengali lama diam, bete = detik ngambek kalau diusir.
export const WATAK: Record<Hati, { tingkah: number; diam: number; bete: number }> = {
  biasa: { tingkah: 0.2, diam: 1, bete: 10 },
  males: { tingkah: 0.07, diam: 1.6, bete: 10 },
  caper: { tingkah: 0.45, diam: 0.5, bete: 14 },
  ceria: { tingkah: 0.3, diam: 0.8, bete: 5 },
  jutek: { tingkah: 0.12, diam: 1.2, bete: 20 },
}

type Celetuk = Record<'sapa' | 'santai' | 'elus' | 'bengong', readonly string[]>

export const UCAP_HATI: Record<Exclude<Hati, 'biasa'>, Celetuk> = {
  males: {
    sapa: ['*nguap* "males gua hari ni"', '*melek 1 mata* "oh, lu"'],
    santai: ['"mager parah"', '*gepeng* "jangan ajak gua"', '"gerak dikit capek"', ANTIC_LINE.melt],
    elus: ['*pasrah* "serah lu"', '*merem* "lanjut aja"'],
    bengong: ['*melongo* "males mikir"', '*natap* "lu aja yg kerja"'],
  },
  caper: {
    sapa: ['*lompat* "liat gua dong!"', '*nyundul* "kangen gaa?"'],
    santai: ['"bos.. bos.. bos.."', '*pose* "gua lucu. itu fakta"', '"elus gua napa"', ANTIC_LINE.faint, ANTIC_LINE.crown, ANTIC_LINE.mirror],
    elus: ['*purr kenceng* "lagiii"', '*guling* "perut juga!"'],
    bengong: ['*natap* "notice gua"', '*kedip2* "halooo"'],
  },
  ceria: {
    sapa: ['*joget* "hari yang cerah!"', '*melambai* "haii bos!"'],
    santai: ['"lagi baik. manfaatin"', '*siul* "lalala~"', '"semangat! gua yg nilai"', ANTIC_LINE.guitar],
    elus: ['*purr* "enak bangett"', '*nyengir* "fans nomor satu"'],
    bengong: ['*senyum* "bos keren. ketularan gua"', '*natap* "gua bangga. sama gua"'],
  },
  jutek: {
    sapa: ['*lirik* "oh. lu."', '*buang muka* "hm."'],
    santai: ['"jangan ganggu"', '*dengus* "apaan"', '"lagi ga mood"', ANTIC_LINE.slowClap, ANTIC_LINE.eyeRoll],
    elus: ['*tepis* "ih, apaan"', '"ya udah, 1x aja"'],
    bengong: ['*natap sinis* "hmm"', '"gitu doang kerjaan?"'],
  },
}

// Untuk jawaban model.
export const SIFAT: Record<Hati, string> = {
  biasa: '',
  males: 'Today you feel extra lazy: sleepy, unbothered, short answers.',
  caper: 'Today you crave attention: clingy, dramatic, fishing for praise.',
  ceria: 'Today you are cheerful: upbeat and warmly encouraging.',
  jutek: 'Today you are grumpy and sassy, but never cruel or hurtful.',
}
