"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saysYes = exports.forSomeoneElse = exports.TARGETS = void 0;
exports.intentWords = intentWords;
exports.readIntent = readIntent;
// What does this sentence ask him to do? Word order and extra words are free; the meaning decides, not a fixed pattern.
// Used by the terminal and, through mandiri/lib, by the desktop app. Pure: no state of its own, no AI.
//
// Many of the words are also ordinary chat ("main", "makan", "pulang"), so a sentence has to pass every step or it stays chat:
//   1 normalise words   2 split into clauses   3 who does it   4 is it a request   5 verb + object fit   6 no word left over   7 does it fit right now
// Step 6 is what keeps this safe: one unknown word ("main bola bareng adek") and nothing happens.
const kata_1 = require("./kata");
const tetangga_1 = require("./tetangga");
const words = (s) => s.trim().split(/\s+/).filter(Boolean);
const set = (s) => new Set(words(s));
// ---------- step 1: words ----------
// On top of the shared slang list. Left is what the rules below use.
const SAME = `
main: maen bermain mainan maen2 mainin
pulang: plg plng
keluar: kluar klwr
desktop: dekstop dsktop destop deskop
yuk: yok yuks kuy hayu hayuk skuy yuu yukk gaskeun
ayo: ayok ayolah cus cuss hayo gas
dong: donk dongs dund dung
gih: gi gidah
sana: sono
ya: yaa yah yaaa
cepet: cepat cepetan buruan
mending: mendingan
silakan: silahkan
lempar: lemparin lemparkan lempr lmpr
tangkep: tangkap tangkepin nangkep
kejar: kejarin ngejar kejer uber
nongkrong: hang hangout
cari: nyari cariin find seek
hitung: itung ngitung ngitungin count
udahan: hentiin hentikan sudahi akhiri gameover
game: permainan
rumah: kandang
bentar: bentaran
pinggir: pinggiran
nanti: ntar entar tar
digeser: geserkan
boleh: bolehin izinin ijinin allow allowed
keluarin: kluarin
moving: wandering walking pacing jumping
move: walk wander
rapiin: rapihin beresin
mondarmandir: pecicilan keluyuran keliaran berkeliaran
end: finish
mess: messing
moved: nudged pushed shoved
ngumpet: sembunyi umpet bersembunyi ngumpetan
petakumpet: umpetan petakumpetan
camilan: cemilan snack snacks jajan jajanan makanan treat treats pika ikan biskuit
ikon: icon icons ikonnya
kursor: cursor pointer tetikus mouse
claude: claud klaude claudecode
usil: iseng jail jahil isengin mischief mischievous naughty usilin ngusilin
gedein: grow gedeinn besarin besarkan perbesar gedekan gedean besaran
kecilin: ciutin kecilkan perkecil kecilan
gede: besar
balikin: kembaliin kembalikan balikkan balekin
diem: diam diemm
tembok: dinding
manjat: panjat memanjat
bola: ball
nyalain: nyalakan hidupin aktifin aktifkan enable activate
matiin: matikan disable deactivate
berhenti: brenti berenti brhenti`;
const same = new Map();
for (const line of SAME.trim().split('\n')) {
    const [to, from] = line.split(': ');
    for (const w of words(from))
        same.set(w, to);
}
// Several words that are one idea.
const JOIN = [
    [/\bclaude (?:code|mod)\b/g, 'claude'],
    [/\bpetak umpet\b|\bpetak ngumpet\b|\bhide (?:and|n) (?:seek|cari)\b|\bngumpet (?:ngumpet|petakumpet)\b/g, 'petakumpet'],
    [/\btitik merah\b|\bred dot\b|\blaser kursor\b/g, 'laser'],
    [/\bjalan jalan\b/g, 'jalanjalan'],
    [/\bkupu kupu\b/g, 'kupu'],
    [/\blari lari(?:an)?\b/g, 'larilari'],
    [/\b(?:lompat|loncat) (?:lompat|loncat)(?:an)?\b/g, 'lompatlompat'],
    [/\bke mana(?: ke)? mana\b/g, 'kemanamana'],
    [/\blempar (?:lemparan|tangkep)\b/g, 'main lempar'],
    [/\bga (?:usah|boleh)\b/g, 'gausah'],
    [/\bga jadi\b/g, 'batal'],
    [/\bdo not\b/g, 'jangan'],
    [/\b(?:abis|habis|setelah|sesudah) itu\b/g, 'lalu'],
    [/\bjangan (?:sampe|sampai)\b|\bso that\b|\bgara gara\b/g, 'karena'],
    [/\blet us\b|\blets\b/g, 'ayo'],
    [/\bjadi (?:lu|you)\b/g, 'jadilu lu'],
    [/\b(?:sampe|sampai|to) (?:\d+|sepuluh|lima|tiga|ten|five)\b/g, ''],
    [/\bwhy (?:dont|do not) (?:you|lu)\b/g, 'please'],
    [/\bhang out\b|\bnongkrong out\b/g, 'nongkrong'],
    [/\bgo after\b/g, 'kejar'],
    [/\bmulai (?:sekarang|now)\b/g, 'sekarang'],
    [/\b(lagi|boleh|aja) kok\b/g, '$1'],
    [/\bdiri lu\b/g, ''],
    [/\bheres\b/g, 'here'],
    [/\bgame over\b/g, 'udahan'],
    [/\bplay catch\b/g, 'play fetch'],
    [/\b(?:hari ini|today)\b/g, 'hariini'],
    [/\bboleh kok\b/g, 'boleh'],
    [/\b(?:gua|i) boleh (?:lu|you)\b/g, 'lu boleh'],
    [/\bterus (?=dari|aja|banget|sampe|lu$)/g, 'mulu '],
    [/\bburu buru\b/g, 'cepet'],
    [/\b(?:mondar mandir|wara wiri|bolak balik)\b/g, 'mondarmandir'],
    [/\b(?:dari|from|out of)(?: the)? terminal\b/g, 'dariterminal'],
    [/\b(?:dari|from|off)(?: the)? desktop\b/g, 'daridesktop'],
    [/\bfor (?:a|one|an) (?:little )?(?:bit|while|minute|min|sec|second|moment|hour)\b|\ba bit\b/g, ''], // how long does not matter
    [/\bcome on\b/g, 'ayo'],
    [/\b(?:how about|gimana kalo)\b/g, 'gimanakalo'],
    [/\bkalo (?:gitu|bisa|boleh)\b/g, ''], // only politeness
    [/\bsekali lagi\b|\bone more time\b|\bonce more\b/g, 'lagi'],
    [/\bwould you like(?: to)?\b/g, 'you want'],
    [/\bminta tolong\b/g, 'tolong'],
];
const NYA = /^(bola|laser|icon|ikon|ukuran|main|jalan|kursor|cursor|pointer|mouse|usil|badan|petakumpet|umpet|camilan|cemilan|snack|ikan|makanan|jajan|game|semua|tempat|tembok|layar|kupu|permainan|asal|semula|posisi|awal|terminal|desktop)nya$/;
const RULES = [
    { intent: 'out', need: 'desktop', may: 'main pindah keluar pergi jalan jalanjalan cabut lari ke di play come move head run hop on onto over balik get out explore around into dariterminal nongkrong pindahin' },
    { intent: 'out', need: 'luar', may: 'main pindah keluar pergi jalan jalanjalan ke di', ask: f => !f.has('main') || (f.has('di') && !f.strong && !f.mild) },
    { intent: 'out', need: 'keluar|out|pergi dariterminal', may: 'main get play', ask: f => !f.has('main') && !f.has('play') },
    { intent: 'out', need: 'keluar main', may: 'ke jalanjalan' },
    { intent: 'out', need: 'keluar', may: 'jalanjalan', when: f => /\b(?:yuk|ayo|gih)\b/.test(f.text), ask: () => true },
    { intent: 'out', need: 'outside go|play|come|run' },
    { intent: 'out', need: 'out go|come', may: 'play', ask: f => !f.has('play') && !f.strong && !f.mild },
    { intent: 'claude', need: 'claude ke|go|come|head|run|move|hop|pindah|main|balik|masuk|pulang', may: 'to into over back jalan jalanjalan lari cabut keluar pergi di get dariterminal daridesktop' },
    { intent: 'home', need: 'pulang', may: 'ke rumah terminal balik masuk daridesktop', ask: f => f.has('mau') },
    { intent: 'home', need: 'balik|masuk|pindah|main|pergi rumah|terminal', may: 'ke dalam lari daridesktop', when: f => !/\bpindah (?!ke\b)/.test(f.text) },
    { intent: 'home', need: 'ke terminal', may: 'main lari jalan' },
    { intent: 'home', need: 'ke rumah', when: f => /\b(?:gih|sana)\b/.test(f.text) },
    { intent: 'home', need: 'balik', may: 'ke', when: f => f.strong || f.mild || f.has('sini'), ask: f => !f.has('sini') && !f.has('lex') },
    { intent: 'home', need: 'home go|come|head|run|get|back|move', may: 'over' },
    { intent: 'home', need: 'terminal go|come|head|run|get|back|move', may: 'into in home over' },
    { intent: 'home', need: 'come back', may: 'inside here', ask: f => !f.mild && !f.strong && !f.has('inside') },
    { intent: 'ball', need: 'bola main|lempar|tangkep|kejar|ambil|throw|catch|chase|play|fetch|toss|get|bring', may: 'for back itu ini with ke sini buat bareng mulai' },
    { intent: 'ball', need: 'bola yuk' },
    { intent: 'ball', need: 'main lempar' },
    { intent: 'ball', need: 'fetch', may: 'play go' },
    { intent: 'ball', need: 'lempar|lagi|throw|again', may: 'bola main play', when: f => f.at.game === 'ball' && !f.has('mau') },
    { intent: 'hide', need: 'petakumpet', may: 'main ngumpet play hide bareng mulai start game' },
    { intent: 'hide', need: 'ngumpet', may: 'main pergi cari hitung itung yang gua', when: f => !f.has('gua') || (f.has('lu') && /\bgua (?:cari|hitung|itung)\b/.test(f.text)) },
    { intent: 'hide', need: 'hide', may: 'go play' },
    { intent: 'hide', need: 'lagi|again', may: 'main play', when: f => f.at.game === 'hide' && !f.has('mau') },
    { intent: 'laser', need: 'laser', may: 'main nyalain kejar tangkep pake play chase catch with turn on itu bring out get bareng mulai start game keluarin buat for', ask: f => /^(?:the )?laser$/.test(f.text) },
    { intent: 'treat', need: 'kasih makan|camilan', may: 'gua buat nih ini', when: f => !/\bkasih gua\b/.test(f.text) && (!f.has('gua') || f.has('nih') || f.has('lu') || f.has('sini') || f.has('lex')) },
    { intent: 'treat', need: 'camilan', may: 'nih ini ada buat tangkep', when: f => /^(?:nih|ini)\b/.test(f.text) && (f.has('nih') || f.has('buat')) },
    { intent: 'treat', need: 'camilan', when: f => f.polite && f.has('mau') },
    { intent: 'treat', need: 'camilan tangkep', may: 'ini nih' },
    { intent: 'treat', need: 'makan', may: 'nih ini', when: f => /^(?:nih|ini) makan\b|\bmakan nih\b|\b(?:gih|sana)\b/.test(f.text) || (f.polite && f.has('mau')), ask: f => f.polite },
    { intent: 'treat', need: 'makan dulu', may: 'nih', when: f => f.has('nih') && f.has('lex') },
    { intent: 'treat', need: 'camilan|food have|here|get|catch|eat|want', may: 'is for get catch eat your', when: f => !f.has('want') || f.polite },
    { intent: 'treat', need: 'makan|eat', when: f => f.timeTo && f.mild },
    { intent: 'treat', need: 'give|feed|drop camilan', may: 'for' },
    { intent: 'treat', need: 'feed', when: f => /\bfeed (?:you|lex|alex)\b/.test(f.text) },
    { intent: 'treat', need: 'feeding time' },
    { intent: 'treat', need: 'lagi|again', may: 'camilan makan', when: f => f.at.game === 'treat' && !f.has('mau') },
    { intent: 'stop', need: 'udahan|selesai|cukup|berhenti|stop|enough|done|end', may: 'this main game bola laser petakumpet ngumpet play playing kejar lempar capek', when: f => !!f.at.game && !f.polite },
    { intent: 'stop', need: 'udah', may: 'main cukup capek stop', when: f => /^(?:(?:lex|oke|eh|ah) )*udah(?: (?:ah|dulu|lex|deh|ya|stop|cukup|capek|main|game))*$/.test(f.text) },
    { intent: 'stop', need: 'matiin|off laser', may: 'turn' },
    { intent: 'climb', need: 'manjat', may: 'tembok layar pinggir tepi ke di atas naik samping sisi lewat desktop kanan kiri yang' },
    { intent: 'climb', need: 'naik tembok|layar|pinggir|tepi', may: 'ke di atas samping sisi lewat kanan kiri yang' },
    { intent: 'climb', need: 'climb|climbing', may: 'try my up on wall screen side edge of' },
    { intent: 'hunt', need: 'kursor kejar|tangkep|buru|serang|chase|catch|hunt|get|terkam', may: 'itu' },
    { intent: 'butterfly', need: 'kupu|butterfly kejar|tangkep|chase|catch', may: 'itu' },
    { intent: 'zoomies', need: 'larilari|zoomies|lari', may: 'main do have', ask: f => f.has('yuk') || f.has('ayo') },
    { intent: 'zoomies', need: 'run around', may: 'go' },
    { intent: 'hops', need: 'lompatlompat', may: 'main' },
    { intent: 'hops', need: 'hop|jump around', may: 'go' },
    { intent: 'still', need: 'diem|anteng', may: 'di situ tempat jangan gerak kemanamana mondarmandir duduk menit detik', when: f => (!f.has('jangan') || f.has('gerak') || f.has('kemanamana') || f.has('mondarmandir')) && (!/\bdiem (?:diem|lu)\b/.test(f.text) || f.strong || f.has('dulu')), ask: f => /\bdiem aja\b/.test(f.text) && !f.strong && !f.has('lex') && !f.has('dong') },
    { intent: 'still', need: 'tenang', when: f => f.has('dulu') || (f.has('dong') && !f.has('aja')) },
    { intent: 'still', need: 'jangan|gausah|stop|berhenti gerak|kemanamana|larilari|lari|lompatlompat|move|moving|mondarmandir|jalanjalan|run|running|roam|roaming', may: 'pada di situ around' },
    { intent: 'still', need: 'stay|sit|be|hold|stand still|calm|put', may: 'there right' },
    { intent: 'still', need: 'calm down' },
    { intent: 'still', need: 'freeze|stay', may: 'there', when: f => !f.has('want') && !f.together && (!f.has('freeze') || f.mild || f.strong) },
    { intent: 'play', need: 'jangan|gausah|berhenti|stop diem lagi|aja|mulu|terus' },
    { intent: 'play', need: 'gerak aja' },
    { intent: 'play', need: 'no need still anymore', may: 'stay' },
    { intent: 'play', need: 'boleh|silakan|bebas main|gerak|jalan|jalanjalan|bebas|mondarmandir|lari|larilari' },
    { intent: 'play', need: 'main|gerak|jalanjalan|mondarmandir lagi', may: 'sesuka sepuasnya sepuas sesukanya bebas', when: f => !f.has('mau') && !f.at.game },
    { intent: 'play', need: 'can|may|free|go play|move|roam', may: 'around freely again are', when: f => (f.has('you') || f.has('again') || /^(?:(?:lex|alex|oke) )*go\b/.test(f.text)) && !f.polite && !f.at.game },
    { intent: 'play', need: 'play|move again', may: 'around', when: f => !f.at.game },
    { intent: 'bigger', need: 'gedein', may: 'badan ukuran diri dikit banget jadi lebih size sedikit' },
    { intent: 'bigger', need: 'ukuran|badan tambahin', may: 'dikit sedikit' },
    { intent: 'bigger', need: 'gede lebih|dikit|jadi|agak|tambah|sedikit', may: 'badan ukuran', when: f => f.strong || f.mild || f.has('jadi') || f.polite },
    { intent: 'bigger', need: 'bigger|larger', may: 'make yourself be get grow little bit much go size', when: f => !f.has('you') || f.polite || f.strong },
    { intent: 'bigger', need: 'zoom in', may: 'little bit' },
    { intent: 'smaller', need: 'kecilin', may: 'badan ukuran diri dikit banget jadi lebih size sedikit' },
    { intent: 'smaller', need: 'kecil lebih|dikit|jadi|agak|tambah|sedikit', may: 'badan ukuran', when: f => f.strong || f.mild || f.has('jadi') || f.polite },
    { intent: 'smaller', need: 'smaller|tinier', may: 'make yourself be get little bit much go size', when: f => !f.has('you') || f.polite || f.strong },
    { intent: 'smaller', need: 'mengecil', may: 'dikit sedikit', when: f => f.strong || f.mild },
    { intent: 'bigger', need: 'membesar', may: 'dikit sedikit', when: f => f.strong || f.mild },
    { intent: 'smaller', need: 'shrink', may: 'yourself little bit' },
    { intent: 'smaller', need: 'zoom out', may: 'little bit' },
    { intent: 'normal', need: 'ukuran|size normal|biasa|semula|awal|asli|standar|default|original|normalin|reset|balikin|regular|return', may: 'ke yang badan jadi back your balik pake seperti kayak set in return' },
    { intent: 'normal', need: 'badan balikin|normalin', may: 'normal ke semula ukuran awal' },
    { intent: 'normal', need: 'jadi|lagi|back|balik normal', may: 'go ke badan', when: f => f.strong || f.mild || f.has('go') },
    { intent: 'mischief off', need: 'jangan|gausah|stop|berhenti|udahan|matiin usil', may: 'mode main sama ikon gua being be hariini lagi', when: f => !f.has('gua') || f.has('ikon') },
    { intent: 'mischief off', need: 'jangan|gausah|stop|berhenti|no geser|geserin|pindahin|mindahin|dorong|dorongin|ngegeser|sentuh|seret|ngedorong|touch|move|moving|pushing|push|touching|digeser|ganggu|main|mess|pegang ikon', may: 'gua my more di desktop usil around with' },
    { intent: 'mischief off', need: 'usil off|mati|matiin|no', may: 'mode turn switch more lagi' },
    { intent: 'mischief off', need: 'leave ikon alone', may: 'my' },
    { intent: 'mischief on', need: 'boleh|silakan|nyalain|on|nyala usil', may: 'mode main sama ikon gua be turn switch my hariini desktop', when: f => !f.polite && (!f.has('gua') || f.has('ikon')) },
    { intent: 'mischief on', need: 'boleh|silakan|may|can geser|geserin|pindahin|dorong|move|push|main|mess|usil ikon', may: 'gua my again around with desktop di', when: f => !f.polite },
    { intent: 'mischief on', need: 'can|may usil', may: 'be again', when: f => !f.polite && f.has('you') },
    { intent: 'mischief on', need: 'usil', may: 'main', when: f => /\b(?:gih|ayo|yuk)\b/.test(f.text) || /\busil lagi (?:dong|lex|aja)\b/.test(f.text) },
    { intent: 'putback', need: 'balikin ikon', may: 'gua letak posisi yang lu udah tadi acak digeser geser beresin rapiin kayak semula awal ke' },
    { intent: 'putback', need: 'balikin|put|restore|return|undo|taro|taruh ikon', may: 'gua my semua tempat asal semula ke di posisi awal back where they were all place yang tadi digeser geser pindahin moved rapi itu' },
    { intent: 'putback', need: 'rapiin ikon lagi|lu', may: 'gua semua yang tadi geser pindahin digeser' },
    { intent: 'putback', need: 'put|move back', may: 'them everything all', when: f => !!f.at.moved },
    { intent: 'putback', need: 'balikin', may: 'semua ke tempat semula asal posisi awal', when: f => !!f.at.moved },
];
const LOGIN_OFF = /^(?:(?:jangan|gausah|stop) (?:nyala|jalan|buka|muncul|start)(?: otomatis)?(?: (?:pas|waktu|saat) (?:login|(?:komputer|laptop) nyala))?|matiin (?:nyala otomatis|autostart)|(?:jangan|stop) start(?:ing)? (?:at login|automatically)|autostart off)$/;
const LOGIN_ON = /^(?:(?:nyala|jalan|buka|muncul|start) (?:otomatis|(?:pas|waktu|saat) (?:login|(?:komputer|laptop) nyala))(?: (?:pas|waktu|saat) (?:login|(?:komputer|laptop) nyala))?|start (?:at login|automatically)|autostart(?: on)?)$/;
// ---------- small talk ----------
const TALK = set(`lex alex alexander bos boss cuy coy woi woy oi eh hey hai halo hi ok oke okay sip nah dong deh gih ya lah ah aja dulu sekarang cepet bentar sebentar lagi yuk ayo sana sini coba tolong please mending now just again buddy kitty boy girl lu you bisa mau boleh harus can could will would want to the a an it some so then and makasih thanks wkwk kek gimanakalo udah ga kita we shall quick quickly kid little should go your first nih`);
const TIRED = set('bosan capek sibuk pusing ngantuk suntuk males kerja fokus meeting rapat belajar bored busy tired working sleepy');
const TIME = set('malam sore siang pagi larut gelap late dark midnight');
const STRONG = /\b(?:ayo|yuk|gih|sana|coba|tolong|please|mending|cepet|gimanakalo)\b/;
// Words after which the rest is not a request now.
const IF = set('kalo if pas waktu saat when while whenever sebelum sesudah setelah abis habis after before sampe sampai until begitu misal misalnya andai seandainya asal unless once');
const WHY = set('ngalangin nutupin ngehalangin sepi berisik karena biar supaya sebab because cause since mumpung');
const NEXT = set('terus lalu jadilu tapi but dan trus makanya');
const QUOTE = /\b(?:bilang|bilangnya|kata|katanya|ngomong|teriak|nanya|tanya|disuruh|nyuruh|ngajak|ngajakin|diajak|said|says|say|saying|told|asked|yelled|judul|judulnya|lagu|film|song|movie|arti|artinya|maksud|maksudnya|mimpi|dream|dreamt|kalimat|called|dengerin|sebut|means|meaning)\b/;
const CANCEL = set('jangan batal nanti besok bohong canda bercanda becanda kidding nevermind never wait tunggu later bukan no nope');
const OTHERS = set('bro dude sis sob anak kawan teman ibu ayah bu pak pa ma mah pah kak kakak dek adek adik nak sayang beb babe baby honey bun om tante bang mas mbak guys gaes kids son mom dad nek kek pakde bude bapak');
const KEYS = new Set(RULES.flatMap(r => [...r.need.split(/[ |]/), ...words(r.may ?? '')]));
const VOCAB = new Set([...KEYS, ...TALK, ...TIRED, ...TIME, ...IF, ...WHY, ...NEXT, ...CANCEL, ...OTHERS]);
exports.TARGETS = [...KEYS, ...same.keys()].filter(w => w.length >= 5);
const NEIGHBOURS = set(tetangga_1.NEIGHBOUR_WORDS); // real words one letter away from a key word: never "corrected"
function word(raw) {
    const known = (w) => {
        if (NYA.test(w))
            w = w.slice(0, -3);
        if (same.has(w))
            return [same.get(w)];
        const slang = (0, kata_1.bakuSlang)(w);
        if (slang !== w)
            return words(slang).map(x => same.get(x) ?? x);
        return VOCAB.has(w) ? [w] : null;
    };
    const thin = raw.replace(/([a-z])\1{2,}/g, '$1');
    const twice = /^([a-z]{3,})2$/.exec(thin);
    if (twice)
        return [...word(twice[1]), ...word(twice[1])];
    const direct = known(raw) ?? known(thin) ?? known(thin.replace(/([a-z])\1/g, '$1')) ?? (/^[a-z]{3,}lah$/.test(thin) ? known(thin.slice(0, -3)) : null);
    if (direct)
        return direct;
    if (thin.length < 5 || (0, kata_1.dikenal)(thin) || NEIGHBOURS.has(thin))
        return [thin];
    const near = exports.TARGETS.filter(t => t[0] === thin[0] && (0, kata_1.jarak)(thin, t, 1) === 1);
    const meant = [...new Set(near.map(t => same.get(t) ?? t))];
    return meant.length === 1 ? [meant[0]] : [thin];
}
function intentWords(text) {
    let s = words((0, kata_1.dasar)(text).replace(/[^a-z0-9]+/g, ' ')).slice(0, 40).flatMap(word).join(' ');
    for (const [from, to] of JOIN)
        s = s.replace(from, to);
    return words(s);
}
// "diem dong lex gua lagi kerja", "bola yuk ntar gua lempar": after a complete request the owner goes on about himself, without a comma.
const END = set('dong gih yuk please ya lex alex nih dulu deh now sana aja');
const tail = (w, i) => i > 0 && i < w.length - 1 && END.has(w[i - 1]) && w.slice(0, i).some(x => KEYS.has(x) && !/^(?:gua|nih|ini|banget)$/.test(x) && !TALK.has(x)) && (/^(?:gua|i|im|he|hes|she|shes|its|nanti|pengen)$/.test(w[i]) || (w[i] === 'lagi' && !TALK.has(w[i + 1])));
function clauses(text) {
    const out = [];
    for (const m of text.matchAll(/([^,.;:!?\n]+)([,.;:!?\n]*)/g)) {
        let now = { w: [], question: false, kind: 'plain' };
        const push = () => { if (now.w.length)
            out.push(now); };
        const all = intentWords(m[1]);
        all.forEach((x, i) => {
            // "suntuk abis ngoding": the reason, not a condition.
            const after = x === 'abis' && now.w.length > 0 && !now.w.some(y => KEYS.has(y) && y !== 'banget' && !TALK.has(y));
            const next = after ? 'why' : tail(all, i) ? 'plain' : IF.has(x) ? 'if' : WHY.has(x) ? 'why' : NEXT.has(x) && !(x === 'terus' && i === all.length - 1) ? 'plain' : null;
            if (!next)
                return void now.w.push(x);
            push();
            now = { w: tail(all, i) ? [x] : [], question: false, kind: next };
        });
        now.question = m[2].includes('?');
        push();
    }
    return out;
}
const content = (w) => w.filter(x => !TALK.has(x));
// ---------- steps 3 to 6: one clause ----------
const HEY = '(?:(?:lex|alex|eh|oi|hey|duh|ah|oke) )*';
function readClause(c, alone, at) {
    let s = c.w.join(' ');
    let direct = false; // "gua mau lu ..."
    let story = false; // something was said first: a bare verb after it is probably still the story
    const strip = (r, to = '') => { const t = s.replace(r, to).replace(/\s+/g, ' ').trim(); const hit = t !== s; s = t; return hit; };
    // Step 3, who does it. Anyone but him, or him together with the owner, leaves a word over and ends as chat.
    if (strip(new RegExp(`^(${HEY})(?:gua|i) (?:mau|pengen|minta|suruh|want|need) (?:lu|you|alex)(?: to| buat)?\\b`), '$1'))
        direct = true;
    if (strip(new RegExp(`^(${HEY})(?:udah|it is)(?: (?:so|getting|terlalu|mau|too|very))? (?:${[...TIME].join('|')})(?: (?:nih|banget|ya|lex|alex|already))*\\b(?= )`), '$1'))
        story = true;
    if (strip(new RegExp(`^(${HEY})(?:gua|i am|i)(?: (?:lagi|udah|mau|so|a bit|banget|really))* (?:${[...TIRED].join('|')})(?: (?:nih|banget|ah|lex|alex))*\\b(?= )`), '$1')) {
        story = true;
        if (!/\b(?:yuk|ayo|gih|sana|coba|mending|tolong|please|lu)\b/.test(s))
            return null; // "gua capek main bola dong"
    }
    if (/\b(?:sama|bareng|dengan|with) (?:lu|you)\b/.test(s) && strip(/\b(?:(?:gua|i) )?(?:mau|pengen|want to|want) (?=main|play)/)) {
        direct = true;
        strip(/\b(?:sama|bareng|dengan|with) (?:lu|you)\b/);
    }
    const together = strip(/\b(?:sama|bareng|dengan|temenin|ajak|lawan|with|buat|for) (?:gua|me|kita|us)\b/);
    strip(/\b(ikon|kursor|layar|desktop) gua\b/, '$1');
    strip(/\bmy (?=ikon|kursor|desktop|screen)/);
    const timeTo = strip(/\b(?:time to|waktunya) (?=go|play|come|eat|pulang|main|makan|balik)/);
    strip(new RegExp(`\\b(?:udah|it is) (?:${[...TIME].join('|')})(?: (?:nih|banget|ya|lex|alex))*$`));
    strip(/\bgua yang (?=cari|hitung|itung)/, 'gua ');
    // "diem dong lex gua lagi meeting": the reason comes last, without a comma.
    if (/^.*\b(?:dong|dulu|lex|alex|gih|ya|please|now|sana)\b/.test(s))
        strip(new RegExp(`\\b(?<=(?:dong|dulu|lex|alex|gih|ya|please|now|sana) )(?:gua|i am)(?: (?:lagi|mau|udah|trying to))? (?:${[...TIRED].join('|')})$`));
    const w = words(s);
    if (!w.length || w.length > 14)
        return null;
    const has = (x) => w.includes(x);
    // Step 4, is it a request?
    const modal = w.findIndex(x => /^(?:bisa|mau|can|could|will|would|want|shall)$/.test(x));
    const no = w.indexOf('ga');
    if (no >= 0 && (modal < 0 || no < modal))
        return null; // "lu ga pulang", "pulang ga"
    if (has('boleh') && (no >= 0 || c.question))
        return null; // asks for permission
    const polite = modal >= 0 && (no > modal || c.question || (/^(?:can|could|will|would)$/.test(w[modal]) && /^(?:you|we|lex|alex)$/.test(w[modal + 1] ?? '')) || (w[modal] === 'bisa' && (has('dong') || has('tolong'))) || (w[modal] === 'want' && (has('you') || (modal === 0 && !has('lu')))));
    if (modal >= 0 && !polite && !direct && !(w[modal] === 'can' && w[modal - 1] === 'you'))
        return null; // "mau main bola", "lu bisa main bola"
    // An English sentence that opens with the verb is an order; an Indonesian one can still be the owner's own story.
    // "lagi makan", "lagi jalan-jalan": going on right now, someone's report.
    const start = w.findIndex(x => !TALK.has(x));
    if (start > 0 && w[start - 1] === 'lagi' && !STRONG.test(w.slice(0, start).join(' ')))
        return null;
    const strong = direct || STRONG.test(s) || (polite && !has('mau')) || /^(?:(?:lex|alex|oke|now|just|then) )*(?:go|come|get|put|bring|catch|chase|throw|climb|hide|give|feed|make|turn)\b/.test(s);
    const mild = /\b(?:dong|sekarang|now|deh|lex|alex|alexander|harus|buddy|kitty|boy)\b/.test(s) || polite;
    if (c.question && !polite && !/\b(?:ayo|yuk|gimanakalo)\b/.test(s))
        return null; // "pulang?"
    if (/\b(?:kita|we)\b/.test(s) && !/\b(?:ayo|yuk)\b/.test(s) && !polite)
        return null;
    if (has('nih') && !strong && /\b(?:pulang|main|keluar|balik|masuk|pindah|lari|ngumpet|naik)\b/.test(s))
        return null; // "pulang nih": the owner is leaving
    if (has('udah') && !/\b(?:gih|sana|yuk|ayo|boleh|cukup|stop)\b/.test(s) && content(w).length)
        return null; // "udah pulang dong"
    if (/^(?:(?:lex|alex|eh|oi) )*(?:lu|you)\b/.test(s) && !polite && !/\b(?:ayo|yuk|gih|sana|coba|tolong|please|mending|cepet|dong|sekarang|now|harus|should|dulu|boleh|yang|can|may|free|bebas)\b/.test(s) && !/\baja ya\b/.test(s))
        return null; // "lu main bola"
    let maybe = null;
    for (const r of RULES) {
        const groups = r.need.split(' ').map(g => g.split('|'));
        const may = new Set([...words(r.may ?? ''), ...groups.flat()]);
        // Every group needs a word of its own.
        const used = new Set();
        const ok = groups.every(g => { const i = w.findIndex((x, n) => !used.has(n) && g.includes(x)); if (i >= 0)
            used.add(i); return i >= 0; });
        if (!ok || w.some(x => !may.has(x) && !TALK.has(x) && !(r.intent === 'still' && /^\d+$/.test(x))))
            continue;
        const form = { has, text: s, strong, mild, polite, together, timeTo, at };
        if (r.when && !r.when(form))
            continue;
        const clear = r.intent === 'play' || (r.intent === 'treat' && has('nih')) || /^(?:still|bigger|smaller|normal|mischief o.*|putback|stop)$/.test(r.intent); // can only be about him
        if ((story || !alone) && !clear && !strong && !mild)
            continue;
        const unsure = { intent: r.intent, unsure: true };
        // "pulang dulu ya", "makan dulu ya": the owner says goodbye.
        if (!clear && !(r.intent === 'out' && has('desktop')) && has('dulu') && !/\b(?:gih|sana|yuk|ayo|coba|tolong|mending|dong)\b/.test(s)) {
            if (!has('ya') && has('lex'))
                maybe ??= unsure;
            continue;
        }
        if (has('boleh') && !/^(?:home|out|play|mischief on|climb|zoomies)$/.test(r.intent))
            continue;
        if (r.ask?.(form) || ((timeTo || has('should')) && !mild)) {
            maybe ??= unsure;
            continue;
        }
        return { intent: r.intent };
    }
    return maybe;
}
// ---------- the whole sentence ----------
// Both take part, one half each: "gua lempar bola, lu tangkep ya", "you hide, i count to ten".
const TURNS = [
    ['ball', [/\b(?:gua|i)(?: will| mau| yang)? (?:lempar|throw)\b/, /\b(?:tangkep|kejar|ambil|catch|fetch)\b/], set('gua i yang lempar throw bola tangkep kejar ambil catch fetch nih ini it')],
    ['hide', [/\b(?:(?:lu|you)(?: yang| can| go)? (?:ngumpet|hide)|go hide|ngumpet (?:dong|gih|lex|sana))\b/, /\b(?:gua|i|ill)(?: will| yang| mau| come| nanti)* (?:cari|hitung|tutup|close)\b/], set('gua i ill come nanti sampe yang ngumpet hide cari hitung tutup close mata eyes my sampe to ten sepuluh 10 20 five lima 5')],
];
function readIntent(raw, at) {
    const text = raw.trim().replace(/^\/+\s*/, '').replace(/^(?!(?:lu|lo|kok|kamu|elu)\b)(.+) (?:napa|nape|kek)\W*$/i, '$1 dong');
    if (!text || text.length > 140 || text.includes('\n') || /["\u201c\u201d]/.test(text))
        return null;
    const all = intentWords(text);
    const plain = all.filter(x => !/^(?:lex|alex|coba|ayo|dong|ya|yuk|gih|aja|dulu|please|now)$/.test(x)).join(' ');
    if (LOGIN_OFF.test(plain))
        return { intent: 'login off' };
    if (LOGIN_ON.test(plain))
        return { intent: 'login on' };
    if (QUOTE.test(all.join(' ')))
        return null;
    for (const [intent, need, may] of TURNS)
        if (need.every(r => r.test(all.join(' '))) && all.every(x => TALK.has(x) || may.has(x)))
            return { intent };
    const parts = clauses(text);
    for (const [i, c] of parts.entries()) {
        if (c.kind === 'if')
            return null; // nothing after an "if" is meant for now
        if (c.kind === 'why')
            continue;
        if (c.w.some(x => OTHERS.has(x)) && !content(c.w).some(x => !OTHERS.has(x)))
            return null; // "ma, pulang yuk"
        // Something else is being told too. A clause of only known words without "gua" ("udahan jalan-jalannya, ..") is not a story.
        const others = parts.some((o, n) => n !== i && o.kind === 'plain' && content(o.w).some(x => !KEYS.has(x) || x === 'gua'));
        const wish = readClause(c, !others, at);
        if (!wish)
            continue;
        const rest = parts.slice(i + 1);
        if (rest.some(o => { const x = content(o.w); return x.length > 0 && (/^(?:batal|jangan)$/.test(x[0]) || (x.length <= 2 && x.every(y => CANCEL.has(y)))); }))
            return null; // "main bola yuk, eh ga jadi"
        const cond = rest.find(o => o.kind === 'if');
        if (cond && !/^(?:(?:lu|you|udah) )*(?:mau|want|bosan|sempet|bisa|can|like|bored)(?: to| ya| lex| alex| aja)*$/.test(cond.w.join(' ')))
            return null;
        return fits(wish, at) ? wish : null;
    }
    return null;
}
// Step 7: does it mean anything where he is now?
function fits({ intent }, at) {
    if (intent === 'home')
        return at.at === 'out';
    if (intent === 'out')
        return at.at === 'home';
    return intent !== 'stop' || !!at.game;
}
// "pak, balik ke kantor dulu": it opens with somebody else's name for a person.
const forSomeoneElse = (text) => { const first = clauses(text)[0]?.w ?? []; return text.includes(',') && first.length > 0 && first.length <= 3 && first.some(x => OTHERS.has(x)) && first.every(x => OTHERS.has(x) || TALK.has(x)); };
exports.forSomeoneElse = forSomeoneElse;
// The answer to "maksud lu ...?": yes, or anything else (then it was ordinary chat).
const saysYes = (text) => /^(?:(?:lex|alex|oke?|sip|ya+|iya+|yes|yep|yup|yeah|yoi|iye|sure|betul|bener|benar|boleh|ayo|yuk|gas|dong|lah|gih|please|itu|do it|go ahead)(?: |$))+$/.test(words((0, kata_1.dasar)(text).replace(/[^a-z]+/g, ' ')).join(' '));
exports.saysYes = saysYes;
