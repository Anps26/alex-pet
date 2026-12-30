import { expect, test } from 'claude-code/testing'

import { PELUANG_NGACO, berbobot, lamaTampil, omongan, panggilan, perintah, rapikanJawaban, suruhan, tandaPindah, peragaan, undi } from './jawab'
import { LEBAR_TEKS, bungkus } from './ucapan'

test('hanya pesan yang diawali namanya yang buat Wingman', () => {
  for (const t of ['wingman', 'Wingman!', 'oi wingman!', 'hey Wingman??']) expect(panggilan(t)).toBe('')
  expect(panggilan('wingman, besok hujan ga?')).toBe('besok hujan ga?')
  expect(panggilan('halo wingman 1+1 berapa')).toBe('1+1 berapa')
  for (const t of ['alexander', 'alex', 'Lex!', 'oi lex', 'Alexander Maximus von Schwartz the 3rd']) expect(panggilan(t)).toBe('')
  expect(panggilan('lex, besok hujan ga?')).toBe('besok hujan ga?')
  expect(panggilan('alexander maximus 1+1?')).toBe('1+1?')
  for (const t of ['lexer nya error', 'benerin alexander', 'alexander.ts rusak']) expect(panggilan(t)).toBe(null)
  for (const t of ['w', 'W!', 'w besok hujan ga?']) expect(panggilan(t)).toBe(null)
  for (const t of ['wkwk', 'wah error nih', 'w.ts rusak', 'benerin w dong']) expect(panggilan(t)).toBe(null)
  for (const t of ['benerin mod wingman', 'wingman-nya error', 'wingman.ts rusak', 'wingmanku', '/wingman marah', 'wingman, baris satu\nbaris dua', `wingman ${'a'.repeat(300)}`]) expect(panggilan(t)).toBe(null)
})

test('ngaconya sekitar 40 persen', () => {
  let benih = 7
  const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
  const ngaco = Array.from({ length: 10_000 }, () => undi(acak)).filter(Boolean).length
  expect(PELUANG_NGACO).toBe(0.4)
  expect(ngaco > 3700 && ngaco < 4300).toBe(true)
  expect(perintah(true, 0).includes('PLAY DUMB')).toBe(true)
  expect(perintah(false, 0).includes('PLAY DUMB')).toBe(false)
})

test('jawaban model dirapikan supaya muat di balon', () => {
  expect(rapikanJawaban('**Hmm**\n`ya` \u201cbos\u201d \u{1F63A}')).toBe('Hmm ya "bos"')
  const panjang = rapikanJawaban(`*mikir* "${'kata '.repeat(80)}${'x'.repeat(60)}"`)
  expect(panjang.length <= 140).toBe(true)
  const sambung = rapikanJawaban('y'.repeat(70))
  expect(bungkus(sambung, LEBAR_TEKS).every(b => b.length <= LEBAR_TEKS)).toBe(true)
  expect(lamaTampil('hai')).toBe(10_000)
  expect(lamaTampil('a'.repeat(140)) > 10_000).toBe(true)
})

test('balon mikir hanya untuk pengetahuan dan hitungan', () => {
  for (const t of ['17 x 6 berapa?', '1+1', 'ibu kota Australia apa?', 'apa itu API?', 'kenapa langit biru', 'gimana cara center div', 'why is the sky blue']) expect(berbobot(t)).toBe(true)
  for (const t of ['lu lagi apa?', 'udah makan?', 'besok hujan ga?', 'gua capek', 'siapa nama gua', 'apa kabar']) expect(berbobot(t)).toBe(false)
})

test('di balon aksinya tetap, tanda kutipnya hilang', () => {
  expect(omongan('*nyaut* "manggil gua, bos?"')).toBe('*nyaut* manggil gua, bos?')
  expect(omongan('"ganggu aja" *cakar*')).toBe('ganggu aja *cakar*')
  expect(omongan('"mager nasional"')).toBe('mager nasional')
  expect(omongan('ketik "git add" dulu, bos')).toBe('ketik "git add" dulu, bos')
  expect(omongan('z z Z')).toBe('z z Z')
})

test('disuruh: sini nyamperin, sono minggir, sisanya bukan suruhan', () => {
  for (const t of ['sini lex', 'lex sini', 'lex, sini coba', 'sini coba', 'Sini!', 'alex ke kiri']) expect(suruhan(t)).toBe('sini')
  for (const t of ['lex sono lu ah ngalangin gua aja', 'sono lu lex', 'lex minggir', 'lex ah sana', 'lex ngalangin aja', 'geser lex']) expect(suruhan(t)).toBe('sono')
  for (const t of ['sini gua jelasin error nya', 'coba benerin ini', 'minggir', 'lex ke sana naik apa?', 'lex udah makan', 'benerin yang ngalangin layout', 'lex, apa itu API']) expect(suruhan(t)).toBe(null)
})

test('namanya boleh di tengah atau belakang, asal ngobrol bukan minta kerjaan', () => {
  expect(panggilan('gapapa lex manggil doang')).toBe('gapapa manggil doang')
  expect(panggilan('lagi apa lu lex?')).toBe('lagi apa lu?')
  expect(panggilan('halo lex')).toBe('')
  for (const t of ['bikin lex tau nama gua', 'animasi si alex jelek', 'benerin alexander', 'cek alex.ts dong', 'src nya alex mana', 'tolong jelasin kenapa lex ga mau jalan pas gua panggil tadi', 'relax aja dulu']) expect(panggilan(t)).toBe(null)
})

test('tanda pindah dari model dikenali, jawaban biasa tidak', () => {
  expect(tandaPindah('[SINI]')).toBe('sini')
  expect(tandaPindah(' *[SONO]* ')).toBe('sono')
  expect(tandaPindah('gua di sini kok, bos')).toBe(null)
  expect(tandaPindah('ketik [SINI] ya')).toBe(null)
})

test('keluhan "jauh amat" bukan suruhan minggir', () => {
  expect(suruhan('lex jauh amat lu')).toBe(null)
  expect(suruhan('lex jauhan dikit')).toBe('sono')
})

test('diusir ke sobat harus pakai nama, boleh di tengah', () => {
  for (const t of ['udah sono lex main sama sobat', 'udah sono lex ke sobat gua mau kerja', 'sana alex main sama sobat', 'lex udah sono main sama sobat', 'main sama sobat sono lex', 'lex ke sobat dulu']) expect(suruhan(t)).toBe('sobat')
  for (const t of ['udah sono main sama sobat', 'udah sono ke sobat gua mau kerja', 'tambahin pas gua usir lex ke sobat', 'sobat nya ga muncul', 'udah sono', 'pergi ke halaman sobat itu gimana?', 'lex sono lu']) expect(suruhan(t)).toBe(t === 'lex sono lu' ? 'sono' : null)
})

test('lying about is awake, sleeping is sleeping; his name is needed', () => {
  for (const t of ['lex rebahan', 'lex coba rebahan', 'rebahan gih lex', 'lex selonjoran', 'selonjoran dong lex', 'lex tiduran', 'lex santai', 'lex santai dulu', 'lex rebahan santai', 'lex rebahan di sofa', 'lex lie down', 'lex lie down on the couch', 'lounge lex', 'alex relax', 'chill out lex', 'lex take a rest']) expect([t, suruhan(t)]).toEqual([t, 'santai'])
  for (const t of ['alex tidur dulu', 'lex tidur', 'lex bobo gih']) expect([t, suruhan(t)]).toEqual([t, 'rebah'])
  for (const t of ['coba rebahan', 'lex udah tidur belum', 'lex rebahan itu apa?']) expect(suruhan(t)).toBe(null)
})

test('disuruh memperagakan animasi pakai namanya', () => {
  expect(peragaan('lex coba ngulet')).toBe('ngulet')
  expect(peragaan('guling dong lex')).toBe('guling')
  for (const t of ['coba ngulet', 'lex ngulet itu apa?', 'lex kopi enak ga sih menurut lu']) expect(peragaan(t)).toBe(null)
})

test('suruhan bahasa Inggris, namanya wajib', () => {
  for (const t of ['come here lex', 'lex, come here!', 'lex over here', 'over here alex', 'come over here please lex', 'lex get closer']) expect(suruhan(t)).toBe('sini')
  for (const t of ['go away lex', 'lex move', 'shoo alex', "lex you're in the way", 'lex you\u2019re in my way', 'move over lex', "go away lex you're in the way", "go away lex, i'm working", 'lex leave me alone']) expect(suruhan(t)).toBe('sono')
  for (const t of ['go play with pal lex', 'lex go play with pal', 'go lex, play with your pal', 'go play with pal lex, i need to work', 'lex go to pal']) expect(suruhan(t)).toBe('sobat')
  for (const t of ['take a nap lex', 'alex go to bed', 'alex go to sleep', 'lex, take a nap please']) expect(suruhan(t)).toBe('rebah')
  for (const t of ['come here', 'over here', 'go away', 'move', "you're in the way", 'go play with pal', 'take a nap']) expect(suruhan(t)).toBe(null)
})

test('gerakan bahasa Inggris', () => {
  const contoh = { 'lex stretch': 'ngulet', 'lex, jump!': 'loncat', 'dance for me lex': 'joget', 'lex play ball': 'bola', 'lex roll over': 'guling', 'lex act surprised': 'kaget', 'lex think': 'mikir', 'lex type': 'ngetik', 'lex peek': 'ngintip', 'lex butterfly': 'kupu', 'lex get in the box': 'kardus', 'lex have some coffee': 'kopi', 'lex blanket please': 'selimut' }
  for (const [t, g] of Object.entries(contoh)) expect(peragaan(t)).toBe(g)
  for (const t of ['stretch', 'add a dance animation', 'lex type the function name', 'lex do you like coffee', 'stretch the box alex']) expect(peragaan(t)).toBe(null)
})

test('permintaan kerja berbahasa Inggris tetap buat Claude', () => {
  const buatClaude = [
    'move the button to the right, alex', 'move alex to the left', 'make alex blue', 'change the name to alex', 'remove alex from the list', 'delete alex.ts', 'add lex to the config', 'fix the lex bug',
    'the code by alex is broken', 'what did alex say', 'message from alex', "alex's PR is failing", "check alex\u2019s branch", 'send it to alex@example.com', 'git log --author=alex', 'go to the next file', 'move it here',
    'how does the lex tool work', 'rename pal to alex', 'come here and fix this', 'over here i get an error alex', 'stretch the image', 'build the alex feature', 'relax the lexer rules',
  ]
  for (const t of buatClaude) expect([t, suruhan(t), peragaan(t), panggilan(t)]).toEqual([t, null, null, null])
})

test('ngobrol bahasa Inggris tetap sampai ke dia', () => {
  expect(panggilan('hello lex')).toBe('')
  expect(panggilan('what are you doing lex?')).toBe('what are you doing?')
  expect(panggilan('tell me a joke lex')).toBe('tell me a joke')
  expect(panggilan('lex, what is an API?')).toBe('what is an API?')
  for (const t of ['how are you?', "what's up", 'what are you doing?']) expect(berbobot(t)).toBe(false)
  for (const t of ['what is an API?', 'how do you center a div']) expect(berbobot(t)).toBe(true)
})

test('perintah model ikut bahasa', () => {
  const en = perintah(false, 0, 'biasa', 'en')
  expect(en.includes('default language is English') && en.includes('"boss"')).toBe(true)
  expect(en.includes('always address the owner as "bos"')).toBe(false)
  expect(perintah(false, 0, 'biasa').includes('always address the owner as "bos"')).toBe(true)
})

test('the character prompt has the bite and its limits, in every mode', () => {
  for (const dumb of [true, false]) for (const long of [true, false]) for (const lang of ['id', 'en'] as const) {
    const p = perintah(dumb, 0, 'biasa', lang, long)
    for (const part of ["devil's advocate", 'hugely vain', 'gossip', 'ENTP', 'Aries', 'never cruel', 'take their side first', 'never badmouth a real named person']) expect([part, p.includes(part)]).toEqual([part, true])
    // The serious-talk rule has the last word.
    expect(p.lastIndexOf('drop the act') > p.lastIndexOf('Aries')).toBe(true)
  }
})
