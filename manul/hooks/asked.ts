// What he does when asked by name, in the same words as the terminal (mandiri/src/perintah.ts, furniture left out).
// Keep the two lists in step. Pure.
import type { NamaLakon } from './lakon'

const ACTS: Partial<Record<NamaLakon, string>> = {
  mikir: 'mikir, mikir keras, pake otak lu, think hard, be a genius',
  loncat: 'loncat, lompat, loncat loncat, lompat lompat, melompat',
  ngulet: 'ngulet, regangin badan, stretching, peregangan',
  bola: 'bola, tendang bola, tendang bola yuk, tendang bolanya, play soccer, play football, kick the ball, play with the ball',
  ngetik: 'ngetik, main keyboard, sok sibuk',
  joget: 'joget, joget joget, nari, menari, dansa, goyang, bergoyang, joged, show me your moves, bust a move',
  kaget: 'kaget, pura pura kaget, kagetin',
  ngintip: 'ngintip, ciluk ba, cilukba, peek a boo',
  kupu: 'kupu, kupu kupu, kejar kupu kupu, tangkep kupu kupu, chase the butterfly, chase a butterfly',
  kardus: 'kardus, masuk kardus, main kardus, get in the box, go in the box',
  kopi: 'kopi, ngopi, minum kopi, drink coffee, have a coffee',
  selimut: 'selimut, selimutan, pake selimut, use a blanket',
  guling: 'guling, berguling, ngguling, roll over, roll, do a roll',
  injak: 'injak, injek ekor, injak ekor, injek ekor lu, step on your tail',
  kepentok: 'kepentok, kejedot, kejatuhan panci, bonk yourself',
  flip: 'flip, salto, jungkir balik, backflip, do a flip, do a backflip, somersault',
  lambai: 'lambai, melambai, lambaikan tangan, wave, wave your paw',
  kedip: 'kedip, kedipin mata, wink, blink',
  senyum: 'senyum, smile',
  garuk: 'garuk garuk, garuk kuping, scratch your ear',
  siul: 'siul, bersiul, nyanyi, bernyanyi, whistle, sing, sing a song, sing something, nyanyiin lagu, nyanyi lagu, nyanyiin gua lagu, nyanyi satu lagu',
  muter: 'muter, muter muter, putar badan, berputar, spin, spin around, twirl',
  kejarEkor: 'kejar ekor, kejar ekor lu, chase your tail',
  hiss: 'marah, pura pura marah, hiss',
  ngakak: 'ketawa, laugh',
  jaga: 'hormat, salute',
  tos: 'tos, high five, give me five',
  pose: 'pose, bergaya, strike a pose',
  tutupMuka: 'tutup muka, hide your face',
  tepukTangan: 'tepuk tangan, clap, clap your paws',
  pemanasan: 'pemanasan, senam, warm up, exercise, push up, do a push up, work out',
  kudaKuda: 'silat, karate, kuda kuda, jurus, do karate',
  breakdance: 'breakdance',
  lari: 'lari, lari lari, run, zoomies, do zoomies, tancap gas, road runner, lari kayak road runner, lari ke ujung dunia, dash off, floor it, run like the road runner',
  jilat: 'mandi, jilat jilat, groom, take a bath, jilat paw, groom yourself, wash your face',
  makan: 'nyemil, makan pika, eat a pika',
  ngomong: 'meong, ngeong, meow',
  nguap: 'nguap, yawn',
  telentang: 'telentang, show your belly, belly up',
  angguk: 'angguk, ngangguk, nod',
  geleng: 'geleng, geleng geleng, shake your head',
  duduk: 'duduk, duduk manis, sit, sit down',
  roti: 'jadi roti, be a loaf, become a loaf',
  manyun: 'ngambek, merajuk, sulk',
  kursor: 'liatin kursor, watch the cursor, tepok kursor, swat the cursor',
  hap: 'terkam, nerkam, pounce',
  meremMelek: 'tidur ayam, tidur siang, merem bentar, power nap, nod off',
  ngelamun: 'mimpi, dream',
  denger: 'dengerin musik, listen to music, listen to some music',
  melt: 'meleleh, leleh, melt, melt down',
  faint: 'pingsan, pura pura pingsan, pura pura mati, faint, play dead',
  chess: 'main catur, main catur sendiri, play chess',
  formula: 'tulis rumus, nulis rumus, write a formula, write an equation',
  readBook: 'baca buku, read a book',
  phone: 'main hp, scroll hp, scroll your phone, play with your phone',
  fireflies: 'kejar kunang kunang, tangkep kunang kunang, catch fireflies, chase the fireflies',
  sneeze: 'bersin, pura pura bersin, sneeze',
  hiccup: 'cegukan, hiccup',
  mirror: 'ngaca, bercermin, look in the mirror',
  crown: 'pake mahkota, wear your crown, put on your crown, wear a crown',
  umbrella: 'pake payung, buka payung, use an umbrella, open your umbrella',
  brushTeeth: 'sikat gigi, gosok gigi, brush your teeth',
  telescope: 'pake teropong, neropong, neropong bintang, liat pake teropong, use the telescope, look through the telescope',
  meditate: 'meditasi, semedi, meditate',
  iceCream: 'makan es krim, eat ice cream, eat an ice cream',
  guitar: 'main gitar, gitaran, play guitar, play the guitar',
  slowClap: 'tepuk tangan pelan, tepuk pelan, slow clap',
  eyeRoll: 'putar mata, muter mata, roll your eyes',
  cook: 'masak, masak ikan, goreng ikan, cook, cook something, cook a fish',
}
// Petting, waking, and his bowls: things the mod already does on a click or with /manul.
const CARE = {
  pet: 'elus, elus elus, elus lu, gua elus, gua elus lu, sini gua elus, sini elus, dielus, pet, pet you, pat, pat pat, head pat, head pats, belai, gua belai, usap usap, puk puk, pukpuk',
  wake: 'bangun, bangun bangun, bangun udah siang, bangun udah pagi, wake up, wake, wakey wakey, rise and shine, get up, jangan tidur, jangan tidur mulu, jangan tidur terus',
  water: 'kasih minum, kasih lu minum, kasih air, kasih lu air, gua kasih minum, ini minum, ini air, nih minum, nih air, minum nih, minum gih, isi air, isi mangkuk minum, give water, give you water, have some water, drink some water, fill the water bowl, fill your water bowl',
  food: 'isi mangkuk makan, isi mangkuk makanan, isi makanan, isiin makanan, fill the food bowl, fill your food bowl',
  both: 'isi mangkuk, isi mangkok, isi mangkuk lu, fill the bowl, fill the bowls, fill your bowl, fill your bowls, refill your bowl',
} as const
export type Asked = { act: NamaLakon } | { care: keyof typeof CARE }

const NAME = String.raw`(?:alexander(?: maximus(?: von schwartz(?: (?:the 3rd|iii))?)?)?|alex|lex|wingman|manul)`
const NAMED = new RegExp(String.raw`^(?:(?:oi|woi|hei|hey) )?${NAME} | ${NAME}$`)
const BEFORE = /^(?:(?:coba|ayo|dong|gih|sana|please|pls|now|just|can you) )+/
const AFTER = /(?: (?:dong|gih|sana|dulu|aja|lu|lagi|ya|yuk|please|pls|now|again|for me))+$/

const table = new Map<string, Asked>()
const add = (words: string, what: Asked) => { for (const w of words.split(', ')) if (!table.has(w)) table.set(w, what) }
for (const [act, words] of Object.entries(ACTS) as [NamaLakon, string][]) add(words, { act })
for (const [care, words] of Object.entries(CARE) as [keyof typeof CARE, string][]) add(words, { care })

// The name is required, as for every order in here: "clean up the code" is for Claude.
export function minta(teks: string): Asked | null {
  if (teks.includes('\n') || teks.includes('?')) return null
  const t = teks.toLowerCase().replace(/[,.!~]+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim()
  if (!NAMED.test(t)) return null
  const said = t.replace(NAMED, '')
  return table.get(said) ?? table.get(said.replace(BEFORE, '').replace(AFTER, '')) ?? null
}
