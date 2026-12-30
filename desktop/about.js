// What he knows about his human, for the second tab of the panel. There is no store of its own: the name and what to call you are
// `pemilik`, the birthday is one of the `tanggal`, the rest are notes in `ingatan`, exactly as if you had told him in a chat
// ("inget: hobi gua: ..."). So the terminal knows it too, and "what do you know about me?" and "forget everything" work on it.
const path = require('path')
const { LIB } = require('./lib-path')
const lib = name => require(path.join(LIB, name))
const { rapikanNama, rapikanPanggilan, BATAS_PANGGIL: CALL } = lib('kenal')
const { BLN: MONTHS, BATAS_TANGGAL: DATES, bacaTanggal, nomorBulan, rapikanLabel, sebutTanggal } = lib('tanggal')
const { BATAS_CATATAN: NOTES, adaRahasia, balik, bolehDicatat, buatCatatan } = lib('ingatan')
const { tingkatDekat } = lib('dekat')

const YEAR = 365 * 86_400_000
// Field: [label id, en, example id, en, longest]. A note also has: what it starts with in both languages, and how it is found again.
const FIELDS = {
  name: ['Nama', 'Name', 'Sam', 'Sam', 24],
  call: ['Panggilan', 'Call me', 'bos', 'boss', CALL],
  birthday: ['Ulang tahun', 'Birthday', '17 agustus', 'august 17', 20],
  work: ['Kerja / sekolah', 'Work / school', 'desainer', 'designer', 28, 'kerjaan atau sekolah gua', 'my work or school', /^(?:kerjaan atau sekolah gua|my work or school):? (.+)$/i],
  food: ['Makanan favorit', 'Favourite food', 'mi ayam', 'noodles', 28, 'makanan favorit gua', 'my favorite food', /^(?:makanan favorit gua|my favou?rite food(?: is)?):? (.+)$/i],
  hobby: ['Hobi', 'Hobbies', 'futsal, gitar', 'football, guitar', 28, 'hobi gua', 'my hobbies', /^(?:hobi gua|my hobb(?:y|ies)(?: is| are)?):? (.+)$/i],
  other: ['Lainnya', 'Anything else', 'anak bungsu', 'youngest child', 40, 'soal gua', 'about me', /^(?:soal gua|about me): (.+)$/i],
}
const OWN_DAY = /^(?:ulang ?tahun|ultah) (?:lu|gua|bos|saya|aku)$|^(?:your|my) (?:birthday|b-?day)$/i

const noteOf = (ingatan, name) => [...ingatan.isi].reverse().find(c => FIELDS[name][7].test(c.kata))
const isField = c => Object.values(FIELDS).some(f => f[7]?.test(c.kata))

// "17 agustus", "aug 17", "17-8", with or without a year -> "08-17", or null.
function readDay(text, language) {
  const s = text.toLowerCase().trim().replace(/[\s,/.-]+(?:19|20)\d\d$/, '')
  const word = new RegExp(`^(\\d{1,2})[\\s/.-]*(${MONTHS})$`).exec(s) ?? new RegExp(`^(${MONTHS})[\\s/.-]*(\\d{1,2})$`).exec(s)
  let day, month
  if (word) [day, month] = /^\d/.test(word[1]) ? [Number(word[1]), nomorBulan(word[2])] : [Number(word[2]), nomorBulan(word[1])]
  else {
    const m = /^(\d{1,2})[\s/.-]+(\d{1,2})$/.exec(s)
    if (!m) return null
    const [a, b] = [Number(m[1]), Number(m[2])]
    ;[day, month] = b > 12 || (language === 'en' && a <= 12) ? [b, a] : [a, b]
  }
  return month >= 1 && month <= 12 ? bacaTanggal(`${month}-${day}`) : null
}

function valuesOf({ pemilik, tanggal, ingatan }, language) {
  const day = tanggal.find(t => OWN_DAY.test(t.label))
  const note = name => noteOf(ingatan, name)?.kata.match(FIELDS[name][7])[1] ?? ''
  return { name: pemilik.nama, call: pemilik.panggil, birthday: day ? sebutTanggal(day.tgl, language) : '', work: note('work'), food: note('food'), hobby: note('hobby'), other: note('other') }
}

// { change } = what to store, or { why } it can not be: 'day', 'taken', 'full', 'secret', 'empty'.
function setField({ pemilik, tanggal, ingatan }, name, text, language, now = Date.now()) {
  if (!Object.hasOwn(FIELDS, name) || typeof text !== 'string') return { why: 'empty' }
  const f = FIELDS[name]
  const typed = text.replace(/[\x00-\x1f\x7f]+/g, ' ').trim().slice(0, 200)
  if (name === 'name' || name === 'call') {
    const v = (name === 'name' ? rapikanNama : rapikanPanggilan)(typed)
    if (typed && !v && !/^boss?$/i.test(typed)) return { why: 'empty' }
    return { change: { pemilik: { ...pemilik, [name === 'name' ? 'nama' : 'panggil']: v } } }
  }
  if (name === 'birthday') {
    const others = tanggal.filter(t => !OWN_DAY.test(t.label))
    if (!typed) return { change: { tanggal: others } }
    const tgl = readDay(typed, language)
    if (!tgl) return { why: 'day' }
    if (others.some(t => t.tgl === tgl)) return { why: 'taken' } // one name per day: that one was there first
    if (others.length >= DATES) return { why: 'full' }
    return { change: { tanggal: [...others, { tgl, label: language === 'en' ? 'your birthday' : 'ulang tahun lu' }].sort((a, b) => a.tgl.localeCompare(b.tgl)) } }
  }
  const isi = ingatan.isi.filter(c => !f[7].test(c.kata))
  if (!typed) return { change: { ingatan: { ...ingatan, isi } } }
  const value = rapikanLabel(typed, f[4])
  if (!value) return { why: 'empty' }
  const line = `${language === 'en' ? f[6] : f[5]}: ${value}`
  if (adaRahasia(typed) || adaRahasia(line) || !bolehDicatat(typed) || !bolehDicatat(line)) return { why: 'secret' }
  const note = pin(buatCatatan(line, new Date(now), 'catatan'), isi, now)
  return f[7].test(note.kata) ? { change: { ingatan: { ...ingatan, isi: [...isi, note].slice(-NOTES) } } } : { why: 'empty' }
}
// Stories fade after two months. What you filled in yourself stays: its day is far away.
function pin(note, others, now) {
  let t = now
  while (others.some(c => c.t === t)) t++
  return { ...note, t, rasa: 'biasa', acara: now + 50 * YEAR }
}
// The oldest notes make room for new stories. Yours are moved up in time. null = nothing to do.
function keepFields({ ingatan }, now = Date.now()) {
  const old = ingatan.isi.slice(0, Math.max(0, ingatan.isi.length - NOTES / 2)).filter(isField)
  if (!old.length) return null
  const isi = ingatan.isi.filter(c => !old.includes(c))
  for (const c of old) isi.push(pin(c, isi, now))
  return { ingatan: { ...ingatan, isi } }
}
const forgetNote = ({ ingatan }, t) => ({ ingatan: { ...ingatan, isi: ingatan.isi.filter(c => c.t !== t) } })
// Name, birthday, everything told. How close you are, other dates and reminders stay.
const forgetAll = ({ tanggal, ingatan }) => ({ pemilik: { nama: '', panggil: '' }, tanggal: tanggal.filter(t => !OWN_DAY.test(t.label)), ingatan: { ...ingatan, isi: [] } })

// ---------- how close ----------
const STEPS = [1, 2, 3].map(level => { let poin = 0; while (tingkatDekat({ poin }) < level) poin++; return poin }) // the engine's own steps
const LEVELS = {
  id: [['Baru kenal', 'Berikutnya temen: lebih sering nempel dan senyum.'], ['Temen', 'Berikutnya akrab: makin manja, kalimatnya nambah.'], ['Akrab', 'Berikutnya keluarga: lu jadi manusianya.'], ['Keluarga', 'Udah mentok. Lu manusianya.']],
  en: [['Just met', 'Next, friends: he snuggles and smiles more.'], ['Friends', 'Next, close: clingier, with new lines.'], ['Close', 'Next, family: you become his human.'], ['Family', 'That is the top. You are his human.']],
}
function bondOf(dekat, language) {
  const level = tingkatDekat(dekat)
  const [from, to] = [STEPS[level - 1] ?? 0, STEPS[level]]
  const [title, next] = LEVELS[language === 'en' ? 'en' : 'id'][level]
  return { level, title, next, percent: to ? Math.floor((100 * (dekat.poin - from)) / (to - from)) : 100, days: language === 'en' ? `${dekat.hari} ${dekat.hari === 1 ? 'day' : 'days'} together` : `${dekat.hari} hari bareng` }
}

const WORDS = {
  id: { local: 'Cuma disimpen di komputer ini.', heard: 'Yang lu ceritain', nothing: 'Belum ada. Ngobrol dulu, nanti dia inget.', forget: 'Lupain', all: 'Lupain semua', sure: 'Yakin? Obrolan juga.', yes: 'Ya, lupain', no: 'Batal', saved: 'Dicatet.', cleared: 'Dihapus.', gone: 'Beres. Dia udah lupa.', why: { day: 'Tanggalnya ga kebaca. Contoh: 17 agustus', taken: 'Tanggal itu udah dipake buat yang lain.', full: 'Daftar tanggalnya udah penuh.', secret: 'Yang ini ga dia simpen. Terlalu pribadi.', empty: 'Pake huruf atau angka ya.' } },
  en: { local: 'Stored on this computer only.', heard: 'What you told him', nothing: 'Nothing yet. Chat a bit, he will remember.', forget: 'Forget', all: 'Forget all', sure: 'Sure? Chats too.', yes: 'Yes, forget', no: 'Cancel', saved: 'Noted.', cleared: 'Removed.', gone: 'Done. He forgot.', why: { day: 'Can not read that date. Try: august 17', taken: 'That day already has another name.', full: 'The list of dates is full.', secret: 'He will not keep this one. Too private.', empty: 'Letters or digits, please.' } },
}
// What panel.js draws.
function aboutFor(known, language) {
  const en = language === 'en' ? 1 : 0
  const values = valuesOf(known, language)
  const told = known.ingatan.isi.filter(c => !isField(c))
  return {
    bond: bondOf(known.dekat, language),
    fields: Object.entries(FIELDS).map(([name, f]) => ({ name, label: f[en], hint: f[2 + en], max: f[4], value: values[name] })),
    told: told.slice(-2).reverse().map(c => ({ t: c.t, text: balik(c.kata) })),
    more: Math.max(0, told.length - 2),
    words: WORDS[en ? 'en' : 'id'],
  }
}

module.exports = { FIELDS, STEPS, WORDS, aboutFor, bondOf, forgetAll, forgetNote, keepFields, readDay, setField, valuesOf }
