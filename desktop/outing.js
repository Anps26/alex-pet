// The terminal is Alex's home. Here he is out: same cat, same hours, but he plays and explores more.
// The engine keeps talking and thinking for him; this file has the few extra lines and requests for the desktop.
const { trickRows } = require('./wishes')

const LINES = {
  id: {
    tripFood: ['*ngendus* "laper. ke rumah bentar, dapurnya di sana"', '"jam makan. gua pulang dulu, jangan kangen"'],
    tripWater: ['"haus. air di rumah lebih dingin"', '*celingukan* "minum bentar di rumah. jagain ikonnya"'],
    tripNap: ['*nguap* "pulang dulu. kasur gua manggil"', '*nguap* "tidur bentar di rumah. ini namanya dedikasi"'],
    lunch: ['*celingukan* "rumah tutup. untung gua bawa bekal"', '"bekal. orang sukses selalu siap"'],
    stayHere: ['*ngangguk* "oke, gua ngekos di sini"', '"siap. makan tidur di sini"'],
    mayGo: ['*ngangguk* "oke, kalau laper gua pulang bentar"'],
    company: ['"gua temenin lembur... zzz"', '"tenang bos. gua jagain... zzz"', '"lanjut aja kerjanya. gua melek kok... zzz"'],
    nodOff: ['"jadi gini bos, rahasia hidup itu... zzz"', '"gua punya ide bisnis. pertama kita... zzz"'],
    nodOffEnd: ['"...nah, gitu. paham kan?"', '"...dan itu intinya. sama-sama"'],
    caught: ['"gua ga tidur. gua mikir"', '"gua cuma ngistirahatin mata"', '"siapa yang tidur? gua lagi rapat"'],
    lifted: ['*menghela napas* "yaudah. gendong aja"', '"eh, eh. turunin"', '*menghela napas* "lumayan, ga usah jalan"'],
    shaken: ['"woy. gua bukan kocokan arisan"', '"woy udah. bulu gua baru rapi"', '"woy pelan. barang pecah belah nih"'],
    spun: ['"bos, kok lu ada tiga"', '"ruangannya yang muter, bukan gua"'],
    thrown: ['"nilai sepuluh. jangan diulang"', '"itu emang sengaja kok"', '"titip salam buat kasur gua"'],
    poked: ['"iya, gua asli. ga usah dicek"', '"sekali klik lagi, gua kirim tagihan"'],
    enough: ['"cukup. ngomong sama punggung gua"', '"gua ngambek. cemilan mungkin membantu"'],
    forgiven: ['*ngangguk* "yaudah, gua maafin. kali ini"', '*dengkur* "oke, kita baikan"'],
    savedChats: ['*bisik* "btw obrolan kita gua simpen, di komputer ini doang. mau dihapus? bilang: lupain semua"'],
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
    toClaude: ['*melambai* "ke claude dulu, bos"', '*ngintip* "gua mandorin claude bentar"'],
    noClaude: ['*ngangkat bahu* "claude code lagi tutup. gua di sini aja"'],
    still: ['*duduk manis* "oke, gua diem. emang itu keahlian gua"'],
    play: ['*pemanasan* "nah gitu dong, bos"'],
    asked: ['*pemanasan* "liat nih"', '*ngangkat bahu* "yaudah, sekali aja"', '"hitung gaji gua ya"'],
    askedLazy: ['"nah, ini baru kerjaan"', '*manggut* "keahlian gua tuh"', '"jangan ditiru, udah pro"'],
    drink: ['*manggut* "dingin. pas"', '*nyengir* "pelayanan bintang lima"', '"nah, ini baru namanya hidrasi"'],
    wantFood: ['*ngendus* "mangkoknya kosong. cuma info"', '*celingukan* "kayaknya tadi ada ikan di sini"'],
    wantWater: ['*celingukan* "air gua nguap. sains"', '*ngendus* "kering. kayak humor gua"'],
    selfFood: ['*celingukan* "santai, gua ambil sendiri"', '*nyengir* "stok rahasia. jangan bilang2"'],
    selfWater: ['*ngangkat bahu* "tuang sendiri. mandiri nih"', '*celingukan* "haus dikit. gua urus"'],
    aboutFood: ['*ngendus* "bau {x}. oh, cuma halu"', '*ngelirik* "kalo ada {x}, gua ga nolak"'],
    aboutWork: ['*ngintip* "{x} aman? gua jagain layarnya"', '*manggut* "{x} hari ini udah cukup. menurut kucing"'],
    aboutHobby: ['*nyengir* "udah {x} belum? gua udah rebahan"', '*ngelirik* "{x} dulu sana. gua tunggu sambil merem"'],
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
    ballOver: ['*nguap* "bolanya gua tinggal di situ ya"'],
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
    tripFood: ['*sniffs* "hungry. popping home, the kitchen is there"', '"lunch break. do not miss me too much"'],
    tripWater: ['"thirsty. the water at home is colder"', '*looks around* "quick drink at home. watch the icons"'],
    tripNap: ['*yawns* "heading home. my bed is calling"', '*yawns* "quick nap at home. this is dedication"'],
    lunch: ['*looks around* "home is closed. good thing i packed lunch"', '"lunchbox. professionals plan ahead"'],
    stayHere: ['*nods* "okay, i live here now"', '"fine. meals and naps on site"'],
    mayGo: ['*nods* "okay, when i am hungry i pop home"'],
    company: ['"i will keep you company... zzz"', '"do not worry boss. i am on guard... zzz"', '"you work. i am wide awake... zzz"'],
    nodOff: ['"so boss, the secret of life is... zzz"', '"i have a business idea. first we... zzz"'],
    nodOffEnd: ['"...and that is how. any questions?"', '"...so that is the point. you are welcome"'],
    caught: ['"i was not asleep. i was thinking"', '"just resting my eyes"', '"who was asleep? i am in a meeting"'],
    lifted: ['*sighs* "fine. carry me"', '"hey. paws off the paws"', '*sighs* "at least i do not have to walk"'],
    shaken: ['"woy. i am not a snow globe"', '"stop. my fur took all morning"', '"hey hey. fragile, this side up"'],
    spun: ['"why are there three of you, boss"', '"the room is moving. i am not"'],
    thrown: ['"ten out of ten. never again"', '"i meant to do that"', '"tell my bed i loved it"'],
    poked: ['"yes. i am real. stop checking"', '"one more click and i send a bill"'],
    enough: ['"that is it. talk to my back"', '"i am not speaking to you. snacks may help"'],
    forgiven: ['*nods* "fine. forgiven. this time"', '*purrs* "okay, we are good"'],
    savedChats: ['*whispers* "btw i keep our chats, on this computer only. want them gone? say: forget everything"'],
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
    toClaude: ['*waves* "off to claude, boss"', '*peeks* "going to supervise claude"'],
    noClaude: ['*shrugs* "claude code is closed. i will stay here"'],
    still: ['*sits nicely* "okay, staying put. it is my best skill"'],
    play: ['*warms up* "now we are talking, boss"'],
    asked: ['*warms up* "watch this"', '*shrugs* "fine, just once"', '"this goes on my invoice"'],
    askedLazy: ['"now that is my kind of work"', '*nods* "my specialty"', '"do not try this. i am a pro"'],
    drink: ['*nods* "cold. perfect"', '*grins* "five star service"', '"now that is hydration"'],
    wantFood: ['*sniffs* "the bowl is empty. just an observation"', '*looks around* "i could swear there was a fish here"'],
    wantWater: ['*looks around* "my water evaporated. science"', '*sniffs* "dry. like my humor"'],
    selfFood: ['*looks around* "relax, i will get it myself"', '*grins* "secret stash. tell nobody"'],
    selfWater: ['*shrugs* "pouring my own. very independent"', '*looks around* "bit thirsty. i got this"'],
    aboutFood: ['*sniffs* "i smell {x}. never mind, wishful thinking"', '*peeks* "if there is {x}, i will not say no"'],
    aboutWork: ['*peeks* "{x} all good? i am guarding the screen"', '*nods* "enough {x} for today. says the cat"'],
    aboutHobby: ['*grins* "any {x} today? i did my lying down"', '*peeks* "go do some {x}. i will wait, eyes closed"'],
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
    ballOver: ['*yawns* "the ball can stay right there"'],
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
  id: ['DI DESKTOP', ['buka chat', 'ruang ngobrol, sama riwayatnya'], ['manjat', 'naik pinggir layar'], ['angkat, kocok, puter', 'dia protes; elus atau kasih makan biar baikan'], ['main bola', 'bolanya bisa lu tarik dan lempar'], ['petak umpet', 'klik dia kalau kelihatan'], ['main laser', 'titiknya ikut kursor; udahan'], ['kasih makan', 'camilan jatuh, dia tangkap'], ['kejar kursor', 'juga: kejar kupu-kupu'], ['lari / lompat-lompat', 'dia pecicilan sebentar'], ['gedein / kecilin', 'juga: ukuran normal'], ['jangan usil', 'dia tidak geser ikon; boleh usil'], ['balikin', 'ikon kembali ke tempatnya'], ['diem dulu', 'jangan ke mana-mana; main lagi'], ['pulang', 'balik ke terminal'], ['nyala otomatis', 'ikut komputer nyala; jangan nyala']],
  en: ['ON THE DESKTOP', ['open chat', 'a chat room, with the history'], ['climb', 'up the side of the screen'], ['lift, shake, spin him', 'he objects; pet or feed him to make up'], ['play ball', 'drag the ball and throw it'], ['hide and seek', 'click him when you see him'], ['play laser', 'the dot follows the cursor; stop'], ['here is a treat', 'it falls, he catches it'], ['chase the cursor', 'also: butterfly'], ['run / jump around', 'a short burst of energy'], ['bigger / smaller', 'also: normal size'], ['no mischief', 'no icon nudging; you can be naughty'], ['put it back', 'icons return to their place'], ['stay still', 'and: you can play'], ['go home', 'back to the terminal'], ['start at login', "and: don't start at login"]],
}
const listRows = language => [...LIST[language], language === 'en' ? 'TRICKS' : 'TINGKAH', ...trickRows(language)].map(r => (Array.isArray(r) ? `  ${r[0].padEnd(31)}${r[1]}` : r))

const DARK = ['malam', 'tengahMalam', 'subuh']
const TIRED = 35 // below this energy he keeps his normal, lazier rhythm
const STORIES = ['bola', 'ekor', 'silat'] // ball, chasing his tail, martial arts
const pick = (list, random = Math.random) => list[Math.floor(random() * list.length)]

// Wraps the engine's one-tick step. calm() = serious talk: no extra play, no jokes. busy() = his body is up to something.
function outing(cat, { language, calm, busy }) {
  return function step(before, mood, random, room) {
    if (busy() && cat.menganggur(before)) return cat.tumbuh(before, 1)
    // His hours are the same as at home: lounging by day, in his den at night. Only when he is lively does he go out of his way to play.
    const after = cat.maju(before, mood, random, room)
    if (calm() || before.energi < TIRED || mood.waktu !== 'aktif') return after
    // Just sat out his rest and chose to sit or groom again: half the time he does something else.
    const chose = before.aksi === 'duduk' && before.sisa <= 1 && !before.cerita && !before.kesal && !before.tujuan && before.spesial === undefined
    const homebody = (after.aksi === 'duduk' && !after.cerita) || after.aksi === 'jilat'
    if (!chose || !homebody || random() < 0.5) return after
    if (random() < 0.5) return cat.bercerita(before, pick(STORIES.filter(s => s !== 'bola' || !mood.away?.includes('tendangBola')), random))
    return cat.menyapa(before, pick(LINES[language()].out.filter(l => !before.riwayat?.includes(l) && !(DARK.includes(mood.bagian) && /terang|bright/.test(l))), random))
  }
}

module.exports = { LINES, listRows, outing, pick }
