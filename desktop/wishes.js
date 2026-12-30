// Tricks he does when asked, in Indonesian and English: the only list of them, used for reading requests, the list page and the menu.
// The whole sentence has to be the request. Anything else stays chat, and the engine reads it.

// name: [how to ask, id], [en], what he does (id, en), and more ways to ask (a pattern).
const TRICKS = {
  drink: ['kasih minum', 'give him water', 'semangkok air, dijilat sampai puas', 'a bowl of water, lapped up', /(?:nih |ini |mau )?(?:gua |aku )?(?:kasih|kasi|beri|ambilin|tuangin) (?:dia |lu |kamu )?(?:minum(?:an)?|air)(?: (?:buat )?(?:dia|lu|kamu))?|(?:nih|ini) (?:minum|air)(?: buat (?:lu|kamu))?|minum (?:dulu|nih|gih)|(?:give|get|pour) (?:him |you |her )?(?:some |a bowl of )?water|here(?: s| is) (?:some |your )?water|have (?:some |a sip of )?water|drink (?:some |your )?water/],
  farRun: ['lari dari jauh', 'run from far away', 'ke ujung cakrawala, balik lagi', 'to the horizon and back', /(?:lari|dateng|datang|muncul|balik) dari (?:jauh|kejauhan)|lari (?:yang )?jauh|lari (?:ke|sampe|sampai) (?:jauh|cakrawala|ujung)|(?:run|come) (?:from|out of) (?:far away|the distance)|run (?:at|to|toward|towards) (?:me|the screen)|run far(?: away)?|run (?:off )?(?:into|to) the (?:distance|horizon)|tancap gas|(?:lari |run )?(?:kayak |like (?:the |a )?)?road ?runner|lari ke ujung dunia|dash off|floor it|run away|lari (?:ke )?sini|run (?:over )?here/],
  stayHere: ['di sini aja', 'stay here', 'ga pulang buat makan atau tidur; diingat', 'no more trips home for food or a nap; remembered', /(?:tetep|tetap|stay|udah) di ?sini(?: aja| terus| ya)?|di ?sini (?:aja|terus)(?: ya)?|(?:jangan|ga usah|gausah) pulang(?: pulang)?(?: ya)?|(?:just |please )?stay (?:right )?here(?: with me)?|do ?n.?t go home|no going home/],
  mayGo: ['boleh pulang kalau laper', 'you can go home when hungry', 'boleh lagi bolak-balik sendiri', 'he may come and go again', /(?:boleh |bebas )(?:pulang|bolak balik)(?: (?:sendiri|kalau|kalo) ?(?:laper|lapar|ngantuk|haus|mau)?)|boleh bolak balik|(?:please )?(?:you can |you may )?(?:go home when(?:ever)? (?:you are |you re |youre )?(?:hungry|thirsty|sleepy|you (?:want|like))|come and go(?: as you (?:like|please))?)/],
  farHome: ['pulang lari ke jauh', 'go home into the distance', 'makin kecil sampai jadi titik', 'smaller and smaller, down to a dot', /pulang(?:nya)? (?:lari )?(?:ke|lewat) (?:jauh|kejauhan|cakrawala)|(?:(?:go|run) )?home (?:into|through) the (?:distance|horizon)/],
  stretch: ['ngulet', 'stretch', 'ngulet depan belakang', 'front end, then back end', /ngulet|regangan|peregangan|stretch(?: yourself)?/],
  groom: ['jilat paw', 'groom yourself', 'dandan sampai lupa', 'gets distracted halfway', /jilat(?:in)? (?:paw|kaki|tangan)|bersih bersih badan|dandan|groom(?: yourself)?|wash your face/],
  loaf: ['jadi roti', 'be a loaf', 'semua kaki dilipat', 'all paws tucked in', /(?:jadi )?roti|(?:be a |become a )?(?:bread|loaf)|loaf mode/],
  think: ['mikir keras', 'think hard', 'rumus, lalu lampu', 'sums, then a light bulb', /mikir(?: keras| dalem)?|jenius|think(?: hard)?|be (?:a )?genius/],
  readBook: ['baca buku', 'read a book', 'lengkap dengan kacamata', 'glasses included', /baca (?:buku|koran)|read (?:a |the |your )?(?:book|newspaper|paper)/],
  vibe: ['dengerin musik', 'listen to music', 'headphone, dunia bodo amat', 'headphones on, world off', /(?:dengerin|denger|setel|puter) (?:musik|lagu)|pake headphone|listen to (?:some )?music|(?:put on|wear) (?:your )?headphones|vibe/],
  shades: ['pake kacamata item', 'be cool', 'kacamata turun dari langit', 'sunglasses from above', /pake kacamata(?: item| hitam)?|gaya dong|(?:be|look) cool|(?:put on|wear) (?:your )?(?:sunglasses|shades)|deal with it/],
  faint: ['pura-pura pingsan', 'play dead', 'drama, sambil ngintip', 'with one eye open', /(?:pura pura )?pingsan|drama(?: dong)?|play dead|(?:pretend to )?faint|be dramatic/],
  sneeze: ['bersin', 'sneeze', 'bukan dia pelakunya', 'was not him', /bersin|sneeze/],
  shake: ['kibasin bulu', 'shake it off', 'dari kepala sampai ekor', 'from head to tail', /kibas(?:in|kan)? (?:bulu|badan)|shake (?:it off|yourself|your fur)/],
  sulk: ['ngambek', 'sulk', 'buang muka, ngintip dikit', 'back turned, one peek', /ngambek|merajuk|sulk|be grumpy/],
  startle: ['kagetin', 'boo', 'ekornya jadi sikat botol', 'tail like a bottle brush', /kaget(?:in)?|dor+|ba+|boo+/],
  watch: ['liatin kursor', 'watch the cursor', 'makin lama makin nge-judge', 'and judges it', /(?:liat|lihat|tonton)(?:in)? (?:kursor|gua|mouse)|watch (?:the |my )?(?:cursor|mouse|pointer)|stare at me/],
  swat: ['tepok kursor', 'swat the cursor', 'disamperin, lalu ditabok', 'walks up and bats at it', /(?:tepok|tabok|pukul|gebuk|cakar) (?:kursor|mouse)|(?:swat|slap|bat|hit) (?:at )?(?:the |my )?(?:cursor|mouse|pointer)/],
  pounce: ['terkam', 'pounce', 'mengendap, lalu nerkam angin', 'stalks and catches nothing', /(?:te|ne)rkam|mengendap(?: endap)?|ngendap(?: ngendap)?|pounce|ambush|stalk/],
  tailChase: ['kejar ekor', 'chase your tail', 'sampai pusing', 'until he is dizzy', /(?:kejar|tangkep) ekor(?: lu| sendiri)*|(?:chase|catch) your (?:own )?tail/],
  yarn: ['main benang', 'play with yarn', 'bola wol merah', 'a red ball of wool', /main (?:benang|wol)|play with (?:the |some |your )?(?:yarn|wool)|(?:nih )?benang/],
  bubbles: ['main gelembung', 'blow bubbles', 'dia pecahin satu-satu', 'he pops them one by one', /(?:main |tiup )?(?:gelembung|balon sabun)|(?:blow |pop )?(?:the |some )?bubbles/],
  box: ['masuk kardus', 'get in the box', 'kalau muat, dia duduk', 'if it fits, he sits', /(?:masuk|main) (?:ke )?(?:kardus|kotak|dus)|(?:nih )?kardus|(?:get|go|sit) in(?:to)? (?:the |a )?box/],
  moonwalk: ['moonwalk', 'do the moonwalk', 'jalan maju, geraknya mundur', 'forwards, but backwards', /(?:do (?:the |a )?)?moonwalk|jalan mundur/],
  pushup: ['push up', 'do a push-up', 'satu setengah kali', 'one and a half', /push ?ups?|(?:do )?(?:a |some )?push ?ups?|work out/],
  doze: ['tidur ayam', 'power nap', 'kepalanya jatuh pelan-pelan', 'nods off bit by bit', /tidur (?:ayam|siang)|merem bentar|power nap|nod off/],
  dream: ['mimpi', 'dream', 'ngejar pika sambil merem', 'chases a pika in his sleep', /mimpi(?: indah| pika)?|dream|dream of a pika/],
}
const LAZY = ['loaf', 'doze', 'dream', 'readBook', 'sulk', 'faint']

const POLITE = /\b(?:lex|alex|dong|yuk|ayo|coba|tolong|sih|deh|ya|please|now|sekarang|dulu|again|lagi|can you|could you|bisa|lu|go|gih|sana)\b/g
const plain = text => text.toLowerCase().replace(/^\/+/, '').replace(/[^a-z]+/g, ' ').trim()
const ASK = Object.entries(TRICKS).map(([name, t]) => [name, new RegExp(`^(?:${t[4].source})$`)])
function readTrick(text) {
  if (text.length > 60 || text.includes('?')) return null
  const said = plain(text)
  for (const s of [said, said.replace(POLITE, ' ').replace(/ +/g, ' ').trim()]) {
    const found = s && ASK.find(([, r]) => r.test(s))
    if (found) return found[0]
  }
  return null
}
// The chat room: 'open', 'close' or null.
const ROOM = /^(buka(?:in)?|open|show|tutup|close)(?: (?:the|ruang|jendela))? (?:chat(?: ?room| window)?|obrolan|ngobrol)$/
function readRoom(text) {
  if (text.length > 60 || text.includes('?')) return null
  const verb = ROOM.exec(plain(text).replace(POLITE, ' ').replace(/ +/g, ' ').trim())?.[1]
  return verb ? (/^(?:tutup|close)$/.test(verb) ? 'close' : 'open') : null
}
const trickRows = language => Object.values(TRICKS).map(t => (language === 'en' ? [t[1], t[3]] : [t[0], t[2]]))

module.exports = { TRICKS, LAZY, readRoom, readTrick, trickRows }
