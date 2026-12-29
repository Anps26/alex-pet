// The terminal is Alex's home. Here he is out: same cat, but he plays and explores more and naps less.
// The engine keeps talking and thinking for him; this file has the few extra lines and requests for the desktop.
const LINES = {
  id: {
    arrive: ['*melambai* "main dulu, bos"', '*celingukan* "oh, ini toh dunia luar"', '*ngendus* "keluar bentar. rumah aman kan?"'],
    out: [
      '"main dulu, bos"',
      '*celingukan* "luar terang banget"',
      '*ngendus* "bau ikon baru"',
      '*siul* "pulangnya nanti aja"',
      '*nyengir* "terminal sepi ga ada gua"',
      '*pemanasan* "tiga langkah, udah olahraga"',
      '*ngos-ngosan* "keluar rumah tuh capek ya"',
      '*nunjuk* "folder lu berantakan. gua cuma lewat"',
    ],
    leave: ['*melambai* "pulang dulu, bos. kangen kasur"', '*nguap* "balik ke terminal ah"'],
    leaveAlone: ['*melambai* "pulang dulu. mau main lagi, klik muka gua di {bar}"'],
    still: ['*duduk manis* "oke, gua diem. emang itu keahlian gua"'],
    play: ['*pemanasan* "nah gitu dong, bos"'],
    asked: ['*pemanasan* "liat nih"', '*ngangkat bahu* "yaudah, sekali aja"', '"hitung gaji gua ya"'],
    loginOn: ['*manggut* "oke, komputer nyala, gua muncul"'],
    loginOff: ['*selonjoran* "sip, gua ga ikut bangun pagi"'],
    loginNo: ['*ngangkat bahu* "belum bisa, gua belum dipasang jadi aplikasi"'],
    bigger: ['*pose* "nah, keliatan kan sekarang"', '*nyengir* "gedean dikit. pajaknya sama"'],
    smaller: ['*ngintip* "kecil, tapi tetep bos"', '*nyengir* "hemat tempat, hemat tenaga"'],
    normal: ['*manggut* "ukuran pabrik"'],
    biggest: ['*ngangkat bahu* "udah mentok. layarnya kurang gede"'],
    smallest: ['*nyipit* "udah paling kecil. nanti gua ilang"'],
    hideReady: ['cari gua. klik kalo keliatan'],
    hideNo: ['*celingukan* "ga ada pinggir layar buat ngumpet"'],
    laserOn: ['*ngincer* "titiknya ngikut kursor lu. bilang udahan kalo capek"'],
    laserBored: ['*nguap* "titiknya ga bisa dimakan. udahan ah"'],
    ballOver: ['*nguap* "bolanya gua simpen ya"'],
    petted: ['*purr* "dikit ke kiri. nah"', '*merem* "terusin. gua ga bilang siapa2"', '*purr* "lima menit lagi"'],
    warn: ['*nyengir* "gua suka iseng geser ikon. ga suka? bilang jangan usil"'],
    pushed: ['*siul* "itu udah miring dari tadi"', '*nyengir* "feng shui"', '*buang muka* "ikon apa? ga liat"'],
    arranged: ['*manggut* "ikon lu rapi otomatis. ga bisa gua isengin"'],
    mischiefOn: ['*nyengir* "jangan nyesel ya, bos"'],
    mischiefOff: ['*manggut* "oke, ikon lu aman. yang tadi gua balikin"'],
    mischiefWhy: ['*manyun* "gagal geser: {x}"'],
    mischiefNo: ['*ngangkat bahu* "geser ikon belum bisa di sini"'],
    putback: ['*manggut* "udah gua balikin ke tempatnya"'],
    putbackNone: ['*angkat paw* "ga ada yang perlu dibalikin. sumpah"'],
  },
  en: {
    arrive: ['*waves* "out to play, boss"', '*looks around* "so this is outside"', '*sniffs* "just popping out. house is locked, right?"'],
    out: [
      '"out to play, boss"',
      '*looks around* "bright out here"',
      '*sniffs* "smells like fresh icons"',
      '*whistles* "i will go home later"',
      '*grins* "the terminal must miss me"',
      '*warms up* "three steps. that is cardio"',
      '*pants* "leaving the house is exhausting"',
      '*points* "messy folders. just passing by"',
    ],
    leave: ['*waves* "heading home, boss. i miss my bed"', '*yawns* "back to the terminal"'],
    leaveAlone: ['*waves* "heading home. to play again, click my face in the {bar}"'],
    still: ['*sits nicely* "okay, staying put. it is my best skill"'],
    play: ['*warms up* "now we are talking, boss"'],
    asked: ['*warms up* "watch this"', '*shrugs* "fine, just once"', '"this goes on my invoice"'],
    loginOn: ['*nods* "okay, computer starts, i show up"'],
    loginOff: ['*lounges* "good, no early mornings for me"'],
    loginNo: ['*shrugs* "not yet, i am not installed as an app"'],
    bigger: ['*poses* "there. can you see me now"', '*grins* "a bit bigger. same taxes"'],
    smaller: ['*peeks* "small, still in charge"', '*grins* "saves space, saves energy"'],
    normal: ['*nods* "factory size"'],
    biggest: ['*shrugs* "that is the limit. buy a bigger screen"'],
    smallest: ['*squints* "any smaller and i am gone"'],
    hideReady: ['find me. click when you see me'],
    hideNo: ['*looks around* "no screen edge to hide behind"'],
    laserOn: ['*crouches* "the dot follows your cursor. say stop when you are tired"'],
    laserBored: ['*yawns* "you can not eat a dot. done"'],
    ballOver: ['*yawns* "i am putting the ball away"'],
    petted: ['*purrs* "a bit to the left. yes"', '*closes eyes* "go on. i will tell nobody"', '*purrs* "five more minutes"'],
    warn: ['*grins* "i like to nudge icons. not a fan? say no mischief"'],
    pushed: ['*whistles* "it was crooked already"', '*grins* "feng shui"', '*looks away* "what icon? saw nothing"'],
    arranged: ['*nods* "your icons sort themselves. no fun for me"'],
    mischiefOn: ['*grins* "no regrets, boss"'],
    mischiefOff: ['*nods* "okay, your icons are safe. i put them back"'],
    mischiefWhy: ['*pouts* "could not push: {x}"'],
    mischiefNo: ['*shrugs* "i can not move icons on this system yet"'],
    putback: ['*nods* "all back where it was"'],
    putbackNone: ['*raises paw* "nothing to put back. i swear"'],
  },
}

// Extra rows for his list page.
const LIST = {
  id: ['DI DESKTOP', ['manjat', 'naik pinggir layar'], ['main bola', 'bolanya bisa lu tarik dan lempar'], ['petak umpet', 'klik dia kalau kelihatan'], ['main laser', 'titiknya ikut kursor; udahan'], ['kasih makan', 'camilan jatuh, dia tangkap'], ['kejar kursor', 'juga: kejar kupu-kupu'], ['lari / lompat-lompat', 'dia pecicilan sebentar'], ['gedein / kecilin', 'juga: ukuran normal'], ['jangan usil', 'dia tidak geser ikon; boleh usil'], ['balikin', 'ikon kembali ke tempatnya'], ['diem dulu', 'jangan ke mana-mana; main lagi'], ['pulang', 'balik ke terminal'], ['nyala otomatis', 'ikut komputer nyala; jangan nyala']],
  en: ['ON THE DESKTOP', ['climb', 'up the side of the screen'], ['play ball', 'drag the ball and throw it'], ['hide and seek', 'click him when you see him'], ['play laser', 'the dot follows the cursor; stop'], ['here is a treat', 'it falls, he catches it'], ['chase the cursor', 'also: butterfly'], ['run / jump around', 'a short burst of energy'], ['bigger / smaller', 'also: normal size'], ['no mischief', 'no icon nudging; you can be naughty'], ['put it back', 'icons return to their place'], ['stay still', 'and: you can play'], ['go home', 'back to the terminal'], ['start at login', "and: don't start at login"]],
}
const listRows = language => LIST[language].map(r => (Array.isArray(r) ? `  ${r[0].padEnd(31)}${r[1]}` : r))

const TIRED = 35 // below this energy he keeps his normal, lazier rhythm
const STORIES = ['bola', 'ekor', 'silat'] // ball, chasing his tail, martial arts
const pick = (list, random = Math.random) => list[Math.floor(random() * list.length)]

// Wraps the engine's one-tick step. calm() = serious talk: no extra play, no jokes. busy() = his body is up to something.
function outing(cat, { language, calm, busy }) {
  return function step(before, mood, random, room) {
    if (busy() && cat.menganggur(before)) return cat.tumbuh(before, 1)
    if (calm() || before.energi < TIRED) return cat.maju(before, mood, random, room)
    const after = cat.maju(before, { ...mood, waktu: 'aktif' }, random, room)
    // Just sat out his rest and chose to sit or groom again: half the time he does something else.
    const chose = before.aksi === 'duduk' && before.sisa <= 1 && !before.cerita && !before.kesal && !before.tujuan && before.spesial === undefined
    const homebody = (after.aksi === 'duduk' && !after.cerita) || after.aksi === 'jilat'
    if (!chose || !homebody || random() < 0.5) return after
    if (random() < 0.5) return cat.bercerita(before, pick(STORIES, random))
    return cat.menyapa(before, pick(LINES[language()].out.filter(l => !before.riwayat?.includes(l)), random))
  }
}

module.exports = { LINES, listRows, outing, pick }
