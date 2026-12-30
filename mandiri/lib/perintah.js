"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tanyaNama = exports.bukanNama = void 0;
exports.bacaPerintah = bacaPerintah;
exports.bacaNama = bacaNama;
// Memahami suruhan dengan kata biasa, di awal, tengah, atau akhir kalimat. Garis miring boleh dipakai, tapi tidak pernah wajib.
// Prinsipnya: yang dijalankan hanya kalimat yang ISINYA memang suruhan itu. Sebelum dan sesudahnya cuma boleh ada basa-basi yang terdaftar,
// jadi "jangan guling", "apa itu guling", atau "gua lagi keluar kota" tetap dijawab sebagai obrolan. Modul murni.
const bahasa_1 = require("./bahasa");
const jawab_1 = require("./jawab");
const bahaya_1 = require("./bahaya");
const serius_1 = require("./serius");
const kata_1 = require("./kata");
const kenal_1 = require("./kenal");
const ingatan_1 = require("./ingatan");
const pengingat_1 = require("./pengingat");
const tanggal_1 = require("./tanggal");
// ---------- tabel suruhan: `frasa, frasa` memakai kata baku (lihat kata.ts) ----------
const LIES = 'selonjor, selonjoran, rebahan, tiduran, baringan, goleran, leha leha, mager, mageran, santai, bersantai, nyantai, lie down, lay down, lie back, lie around, lounge, lounge around, stretch out, relax, chill, chill out, kick back, take a rest, rest'.split(', ');
const TABEL = [
    [{ jenis: 'keluar' }, 'keluar, exit, quit, bye, dadah, tutup, tutup aplikasi, tutup program, tutup aplikasinya, matiin program, keluar aplikasi, keluar program, close, close app, close the app, exit app, quit app, goodbye, keluar dari aplikasi, keluar dari program, gua mau keluar dari aplikasi, gua mau tutup aplikasi, sampai jumpa, sampe jumpa, sampai jumpa lagi, sampai ketemu lagi, see you, see you later, see ya, bye bye, byebye, byee, byeee, tutup dulu, dadah dulu, gua pamit, pamit dulu, gua cabut dulu, i have to go, gotta go'],
    [{ jenis: 'daftar' }, 'list, help, daftar, bantuan, menu, daftar perintah, liat daftar, lihat daftar, tampilin daftar, buka daftar, buka menu, liat menu, daftar kemampuan, show list, show menu, show commands, commands, command list, open menu'],
    [{ jenis: 'mood' }, 'mood, mood lu, mood lu gimana, gimana mood lu, mood lu apa, lagi mood apa, mood lu lagi apa, mood lu hari ini, mood lu hari ini gimana, gimana mood lu hari ini, mood hari ini, cek mood, liat mood, what is your mood, your mood, how is your mood, how is your mood today, mood today, mood check'],
    [{ jenis: 'kenalan' }, 'kenalan, kenalan lagi, kenalan ulang, ayo kenalan, meet, introduce yourself again, introductions, let us meet'],
    [{ jenis: 'energi' }, 'energi, energy, energi lu, energi lu berapa, berapa energi lu, energi lu gimana, liat energi, liat energi lu, cek energi, cek energi lu, tenaga lu, tenaga lu berapa, berapa tenaga lu, sisa tenaga lu, sisa energi lu berapa, energy bar, your energy, how much energy, how much energy do you have, how much energy you got, show energy, show your energy, check energy, energy level, what is your energy'],
    [{ jenis: 'elus' }, 'elus, elus elus, elus lu, gua elus, gua elus lu, sini gua elus, sini elus, mau dielus, mau dielus ga, dielus, pet, pet you, pat, pat pat, pet pet, pet pat, pet the cat, let me pet you, can i pet you, i pet you, head pat, head pats, belai, gua belai, usap usap, puk puk, pukpuk'],
    [{ jenis: 'isi', apa: 'water' }, 'kasih minum, kasih lu minum, kasih air, kasih lu air, kasih air minum, gua kasih minum, gua kasih lu minum, ini minum, ini air, nih minum, nih air, nih minum buat lu, nih air buat lu, minum nih, ambilin air, ambilin minum, tuangin air, tuangin minum, isi air, isi airnya, isiin air, isi mangkuk minum, isi mangkuk air, isi air minum, minum gih, give water, give you water, give you some water, get you some water, pour you some water, here is some water, heres some water, have some water, water for you, drink some water, drink your water, fill the water bowl, fill your water bowl'],
    [{ jenis: 'isi', apa: 'food' }, 'isi mangkuk makan, isi mangkuk makanan, isi makanan, isi makanannya, isiin makanan, fill the food bowl, fill your food bowl'],
    [{ jenis: 'isi', apa: 'both' }, 'isi mangkuk, isi mangkok, isiin mangkuk, isiin mangkok, isi mangkuknya, isi mangkoknya, isi mangkuk lu, isi mangkok lu, fill the bowl, fill the bowls, fill your bowl, fill your bowls, refill the bowls, refill your bowl'],
    [{ jenis: 'bangun' }, 'bangun, bangun bangun, bangun udah siang, bangun udah pagi, wake up, wake, wakey wakey, rise and shine, get up, jangan tidur, jangan tidur mulu, jangan tidur terus, melek'],
    [{ jenis: 'cerita' }, 'cerita, cerita gua, lu cerita, bikin cerita, bikin adegan, mainin cerita, main cerita, kasih cerita, cerita sesuatu, story, a story, tell a story, tell me a story, tell me story, act a story, act out a story, do a story, show me a story, bikin satu adegan'],
    [{ jenis: 'bahasa', pilih: 'en' }, 'bahasa inggris, ganti bahasa inggris, ganti ke bahasa inggris, ganti bahasa ke inggris, ganti inggris, ke bahasa inggris, pake bahasa inggris, pake inggris, ngomong inggris, ngomong bahasa inggris, ngomong pake bahasa inggris, bahasa english, ganti bahasa english, ganti bahasa ke english, pake english, english, lang en, language english, speak english, talk in english, talk english, switch to english, change language to english, change to english, use english, in english, ganti ke english, pakai bahasa inggris, pakai inggris, balik ke inggris, balik ke english, english mode, english only, set language to english'],
    [{ jenis: 'bahasa', pilih: 'id' }, 'bahasa indonesia, ganti bahasa indonesia, ganti ke bahasa indonesia, ganti bahasa ke indonesia, ganti indonesia, ke bahasa indonesia, balik bahasa indonesia, balik ke bahasa indonesia, balik ke indo, balik indo, balik ke indonesia, pakai bahasa indonesia, pakai indo, pake indo, ganti ke indonesia, back to indonesian, pake bahasa indonesia, pake bahasa indo, bahasa indo, ganti bahasa indo, ganti ke indo, ngomong indonesia, ngomong bahasa indonesia, ngomong pake bahasa indonesia, lang id, speak indonesian, talk in indonesian, switch to indonesian, change language to indonesian, change to indonesian, use indonesian, in indonesian, set language to indonesian'],
    [{ jenis: 'bahasa', pilih: 'auto' }, 'lang auto, bahasa auto, bahasa otomatis, ganti bahasa otomatis, ganti bahasa auto, language auto, auto language'],
    [{ jenis: 'bahasa', pilih: null }, 'ganti bahasa, bahasa, lang, language, change language, switch language'],
    [{ jenis: 'pindah', ke: 'sini' }, 'sini, sini sini, kesini, ke sini, deketan, mendekat, deket sini, samperin gua, samperin, ke kiri, geser kiri, geser ke kiri, minggir ke kiri, pindah ke kiri, temenin gua, sini temenin gua, sini deket gua, come here, here kitty, here boy, come sit with me, sit with me, keep me company'],
    [{ jenis: 'pindah', ke: 'sono' }, 'sono, sana, sana sana, ke sana, ke sono, kesana, kesono, minggir, minggir lu, minggir dikit, minggir dulu, geser, geser dikit, geser dulu, geser sana, geser sono, geser kanan, geser ke kanan, ke kanan, minggir ke kanan, pindah ke kanan, keluar sana, sana keluar, hush, hush hush, awas, awas lu, pergi, pergi sana, pergi sono, pergi lu, pergi dulu, jauhan, jauhan dikit, jauh sana, jauh dikit, sana pergi, sana main, sana dulu, sono main, sono dulu, main sana, main sono, sana jauh, lu ngalangin, ngalangin, ngalangin lu, minggir ngalangin, minggir lu ngalangin, jangan ngalangin, jangan ngehalangin, nutupin layar, lu nutupin layar, jangan nutupin layar, jangan di situ'],
    [{ jenis: 'pindah', ke: 'sini', deep: true }, 'lari sini, lari ke sini, sini lari, lari kesini, lari dari jauh, run here, run over here, run from far away, come running, run to me'],
    [{ jenis: 'pindah', ke: 'sono', deep: true }, 'lari jauh, lari yang jauh, lari jauh sana, lari sana, kabur sana, kabur jauh, run away, run far away, run off'],
    [{ jenis: 'pindah', ke: 'sobat' }, 'main sama sobat, main bareng sobat, ke sobat, ke sobat sana, sana ke sobat, sana main sama sobat, sono main sama sobat, sana sama sobat, sono sama sobat, pergi ke sobat, samperin sobat, temenin sobat'],
    // Asleep, and awake: "tidur" is sleeping, "rebahan", "selonjoran" and "tiduran" are lying about with open eyes.
    [{ jenis: 'pindah', ke: 'rebah' }, 'tidur, tidur sana, tidur gih, sana tidur, sono tidur, tidur di kasur, tidur di sofa, go to sleep, go sleep, sleep, take a nap, go to bed, nap'],
    ...[[undefined, ['', 'santai']], ['couch', ['di sofa', 'di sofa lu', 'di kursi', 'on the sofa', 'on the couch', 'on your sofa', 'on your couch']], ['nest', ['di kasur', 'di kasur lu', 'di tempat tidur', 'di ranjang', 'di hammock', 'di ayunan', 'in bed', 'on the bed', 'in your bed', 'on your bed', 'in the hammock', 'on the mattress']], ['floor', ['di lantai', 'di karpet', 'di rumput', 'di sini', 'di situ', 'on the floor', 'on the grass', 'on the rug', 'right here', 'right there']]]
        .map(([di, tails]) => [{ jenis: 'santai', ...(di ? { di } : {}) }, LIES.flatMap(v => tails.map(t => `${v} ${t}`.trim())).join(',')]),
    [{ jenis: 'pindah', ke: 'gelinding' }, 'gelinding, gelindingan, gelinding gelinding, guling guling, guling gulingan, roll around, roll away, roll into the wall'],
    ...([
        ['mikir', 'mikir, mikir keras, pake otak lu, think hard, be a genius'], ['loncat', 'loncat, lompat, loncat loncat, lompat lompat, melompat'], ['ngulet', 'ngulet, regangin badan, stretching, peregangan'], ['bola', 'bola, tendang bola, tendang bola yuk, tendang bolanya, play soccer, play football, kick the ball, play with the ball'],
        ['ngetik', 'ngetik, main keyboard, sok sibuk'], ['joget', 'joget, joget joget, nari, menari, dansa, goyang, bergoyang, joged, show me your moves, bust a move'], ['kaget', 'kaget, pura pura kaget, kagetin'], ['ngintip', 'ngintip, ciluk ba, cilukba, peek a boo'], ['kupu', 'kupu, kupu kupu, kejar kupu kupu, tangkep kupu kupu, chase the butterfly, chase a butterfly'],
        ['kardus', 'kardus, masuk kardus, main kardus, get in the box, go in the box'], ['kopi', 'kopi, ngopi, minum kopi, drink coffee, have a coffee'], ['selimut', 'selimut, selimutan, pake selimut, use a blanket'], ['guling', 'guling, berguling, ngguling, roll over, roll, do a roll'], ['injak', 'injak, injek ekor, injak ekor, injek ekor lu, step on your tail'], ['kepentok', 'kepentok, kejedot, kejatuhan panci, bonk yourself'], ['flip', 'flip, salto, jungkir balik, backflip, do a flip, do a backflip, somersault'],
    ].map(([gerak, f]) => [{ jenis: 'gerak', gerak }, f])),
    ...([
        ['lambai', 'lambai, melambai, lambaikan tangan, wave, wave your paw'], ['kedip', 'kedip, kedipin mata, wink, blink'], ['senyum', 'senyum, smile'], ['garuk', 'garuk garuk, garuk kuping, scratch your ear'], ['siul', 'siul, bersiul, nyanyi, bernyanyi, whistle, sing, sing a song, sing something, nyanyiin lagu, nyanyi lagu, nyanyiin gua lagu, nyanyi satu lagu'], ['muter', 'muter, muter muter, putar badan, berputar, spin, spin around, twirl'],
        ['kejarEkor', 'kejar ekor, kejar ekor lu, chase your tail'], ['hiss', 'marah, pura pura marah, hiss'], ['ngakak', 'ketawa, laugh'], ['jaga', 'hormat, salute'], ['tos', 'tos, high five, give me five'], ['pose', 'pose, bergaya, strike a pose'], ['tutupMuka', 'tutup muka, hide your face'], ['tepukTangan', 'tepuk tangan, clap, clap your paws'], ['pemanasan', 'pemanasan, senam, warm up, exercise, push up, do a push up, work out'],
        ['kudaKuda', 'silat, karate, kuda kuda, jurus, do karate'], ['breakdance', 'breakdance'], ['lari', 'lari, lari lari, run, zoomies, do zoomies'], ['jilat', 'mandi, jilat jilat, groom, take a bath, jilat paw, groom yourself, wash your face'], ['makan', 'nyemil, makan pika, eat a pika'], ['ngomong', 'meong, ngeong, meow'], ['nguap', 'nguap, yawn'], ['telentang', 'telentang, show your belly, belly up'], ['angguk', 'angguk, ngangguk, nod'], ['geleng', 'geleng, geleng geleng, shake your head'], ['duduk', 'duduk, duduk manis, sit, sit down'],
        ['roti', 'jadi roti, be a loaf, become a loaf'], ['manyun', 'ngambek, merajuk, sulk'], ['kursor', 'liatin kursor, watch the cursor, tepok kursor, swat the cursor'], ['hap', 'terkam, nerkam, pounce'],
        ['meremMelek', 'tidur ayam, tidur siang, merem bentar, power nap, nod off'], ['ngelamun', 'mimpi, dream'], ['denger', 'dengerin musik, listen to music, listen to some music'],
        // acts.ts
        ['melt', 'meleleh, leleh, melt, melt down'], ['faint', 'pingsan, pura pura pingsan, pura pura mati, faint, play dead'], ['chess', 'main catur, main catur sendiri, play chess'], ['formula', 'tulis rumus, nulis rumus, write a formula, write an equation'], ['readBook', 'baca buku, read a book'],
        ['phone', 'main hp, scroll hp, scroll your phone, play with your phone'], ['fireflies', 'kejar kunang kunang, tangkep kunang kunang, catch fireflies, chase the fireflies'], ['sneeze', 'bersin, pura pura bersin, sneeze'], ['hiccup', 'cegukan, hiccup'], ['mirror', 'ngaca, bercermin, look in the mirror'],
        ['crown', 'pake mahkota, wear your crown, put on your crown, wear a crown'], ['umbrella', 'pake payung, buka payung, use an umbrella, open your umbrella'], ['brushTeeth', 'sikat gigi, gosok gigi, brush your teeth'], ['telescope', 'pake teropong, neropong, neropong bintang, liat pake teropong, use the telescope, look through the telescope'], ['meditate', 'meditasi, semedi, meditate'],
        ['iceCream', 'makan es krim, eat ice cream, eat an ice cream'], ['guitar', 'main gitar, gitaran, play guitar, play the guitar'], ['slowClap', 'tepuk tangan pelan, tepuk pelan, slow clap'], ['eyeRoll', 'putar mata, muter mata, roll your eyes'], ['cook', 'masak, masak ikan, goreng ikan, cook, cook something, cook a fish'],
        ['dash', 'tancap gas, road runner, lari kayak road runner, lari ke ujung dunia, dash off, floor it, run like the road runner'],
        // The things of one place, see playacts.ts.
        ['swing', 'main ayunan, ayunan, ayun ayunan, berayun, naik ayunan, swing, play on the swing, go on the swing, sit on the swing, use the swing'],
        ['slide', 'main perosotan, perosotan, prosotan, merosot, main prosotan, naik perosotan, slide, go down the slide, play on the slide, use the slide'],
        ['digSand', 'main pasir, gali pasir, main di kotak pasir, bikin istana pasir, dig, dig in the sand, play in the sand, play in the sandbox, build a sandcastle'],
        ['knockPot', 'jatuhin pot, dorong pot, jatuhin pot bunga, senggol pot, knock over the pot, knock the flower pot over, push the pot'],
        ['scratch', 'garuk tiang, cakar tiang, asah kuku, cakar cakar, garuk garukan, scratch the post, use the scratching post, sharpen your claws'],
        ['watchTv', 'nonton tv, nonton, nonton televisi, nyalain tv, watch tv, watch television, turn on the tv'],
        ['spinChair', 'muter di kursi, muter kursi, main kursi, puter kursi, spin the chair, spin on the chair, spin in the chair, chair spin'],
        ['pushMug', 'jatuhin gelas, dorong gelas, jatuhin cangkir, dorong cangkir, senggol gelas, push the mug, knock over the mug, push the mug off, push the cup'],
        ['paperBox', 'duduk di kardus kertas, main kertas, duduk di kertas, lempar kertas, sit on the papers, throw papers, play with the papers'],
        ['lampBask', 'berjemur di lampu, tiduran di bawah lampu, rebahan di bawah lampu, di bawah lampu, lie under the lamp, warm up under the lamp'],
        ['railSit', 'duduk di pagar, naik pagar, duduk di pembatas, nangkring, nangkring di pagar, sit on the railing, sit on the fence, climb the railing'],
        ['fixAntenna', 'benerin antena, pukul antena, betulin antena, fix the antenna, hit the antenna'],
        ['batSock', 'main jemuran, tarik jemuran, tepok kaos kaki, main kaos kaki, bat the sock, play with the laundry, play with the sock'],
    ].map(([lakon, f]) => [{ jenis: 'lakon', lakon }, f])),
    ...([
        ['kamar', 'kamar, kamar tidur, kamar lu, bedroom, the bedroom, your room, your bedroom, bed room'], ['taman', 'taman, kebun, halaman, garden, the garden, park, the park, the yard'], ['kerja', 'meja kerja, ruang kerja, tempat kerja, meja, workspace, the workspace, desk, the desk, office, the office, kantor'], ['atap', 'atap, atap rumah, rooftop, the rooftop, the roof, roof'],
    ].map(([ke, f]) => [{ jenis: 'latar', ke }, f.split(',').flatMap(s => ['ke', 'pindah ke', 'latar', 'latar di', 'ganti latar', 'ganti latar ke', 'ganti latar jadi', 'latarnya', 'ganti background', 'ganti background ke', 'ganti background jadi', 'pulang ke', 'balik ke', 'pindah', 'main ke', 'main di', 'jalan ke', 'pergi ke', 'background', 'scene', 'go to', 'move to', 'let us go to', 'change background to', 'change scene to', 'switch to', 'set background to'].map(a => `${a} ${s.trim()}`)).join(',')])),
    [{ jenis: 'latar', ke: 'auto' }, 'latar auto, latar otomatis, ganti latar auto, ganti latar otomatis, latarnya otomatis, background auto, auto background, scene auto'],
    [{ jenis: 'latar', ke: 'polos' }, 'latar polos, latar off, latar mati, latar kosong, tanpa latar, matiin latar, matiin latarnya, hapus latar, ganti latar polos, ga usah pake latar, background off, background none, no background, turn off background, turn off the background, remove background, plain background'],
    [{ jenis: 'cuaca', ke: 'hujan' }, 'hujan dong, bikin hujan, hujanin, hujanin dong, turunin hujan, mau hujan dong, latar hujan, ganti latar hujan, hujan buatan, make it rain, let it rain, start the rain, rain please, rain mode, background rain, rainy background'],
    [{ jenis: 'cuaca', ke: 'petir' }, 'petir dong, bikin petir, hujan petir, hujan petir dong, bikin hujan petir, bikin badai, badai dong, latar badai, latar petir, make it storm, make it thunder, start a storm, start a thunderstorm, thunderstorm, thunderstorm please, thunder please, storm mode'],
    [{ jenis: 'cuaca', ke: 'terang' }, 'stop hujan, stop hujannya, berhentiin hujan, berhentiin hujannya, matiin hujan, matiin hujannya, udahan hujannya, hujannya udahan, bikin terang, bikin cerah, cerah dong, terangin, stop petir, stop petirnya, matiin petir, matiin petirnya, stop badai, matiin badai, stop kembang api, matiin kembang api, stop the rain, stop rain, stop raining, stop the storm, stop the thunder, stop the fireworks, clear the sky, clear sky, make it sunny'],
    [{ jenis: 'cuaca', ke: 'kembangapi' }, 'kembang api dong, nyalain kembang api, bikin kembang api, pasang kembang api, liat kembang api, main kembang api, light the fireworks, fireworks please, show fireworks, start the fireworks, launch fireworks, light some fireworks, set off fireworks'],
    [{ jenis: 'dekat' }, 'kita deket ga, kita udah deket ga, kita udah deket belum, kita deket, seberapa deket kita, sedeket apa kita, kita sedeket apa, kita udah sedeket apa, seberapa akrab kita, kita akrab ga, kita udah akrab belum, kedekatan, kedekatan kita, level kedekatan, tingkat kedekatan, cek kedekatan, liat kedekatan, how close are we, are we close, are we close yet, how close we are, closeness, our bond, bond, bond level, friendship level, our friendship, check closeness'],
    [{ jenis: 'latar', ke: null }, 'latar, ganti latar, latar apa, pilihan latar, background, backgrounds, change background, change the background, scene'],
];
const kunci = (s) => (0, kata_1.katakan)(s).join(' ');
let peta;
function tabel() {
    if (peta)
        return peta;
    peta = new Map();
    for (const [p, frasa] of TABEL)
        for (const f of frasa.split(',')) {
            const k = kunci(f);
            if (k && !peta.has(k))
                peta.set(k, p);
        }
    for (const [gerak, nama] of Object.entries(bahasa_1.GERAK_EN))
        for (const n of [gerak, ...nama])
            if (!peta.has(kunci(n)))
                peta.set(kunci(n), { jenis: 'gerak', gerak: gerak });
    return peta;
}
// ---------- basa-basi yang boleh menempel ----------
const NAMA = 'lex alex alexander wingman manul';
const AWAL = new Set(`${NAMA} coba ayo yuk tolong please eh oi woi hey hai halo hi ok oke okay nah dong cepet buruan sekarang now just mending gih sana lah and then so terus lu bisa boleh can could would will you try do lets let us show me i want you to go bro cuy bos boss abis itu kali ini gua mau pengen lu minta suruh a some`.split(' '));
const AKHIR = new Set(`${NAMA} dong deh gih ya yah ga sekarang now dulu bentar sebentar cepet buruan lagi dikit sekali kali aja lah nih tuh sih yuk ayo coba please again for me buat gua bos boss buddy kitty dude bro cuy will you okay ok oke once a bit little then sana sono lu bisa boleh kan banget yang bagus bener cepetan thanks makasih today tonight`.split(' '));
// Yang membuatnya bukan suruhan ke dia.
const LARANG = /\b(?:jangan|ga usah|ga boleh|bukan|berhenti|stop|do not|not|never|no more|no|ngapain)\b/;
const TANYA = /\b(?:apa|kenapa|siapa|kapan|gimana|di mana|berapa|maksud|arti|artinya|what|why|when|who|where|how|which|meaning|mean)\b/;
const ORANG = /\b(?:gua|kita|dia|mereka|temen|kucing gua|i|my|he|she|they|we|his|her|orang)\b/;
// Kata kerja yang juga biasa dipakai orangnya soal dirinya sendiri: "tidur dulu ya" berarti dia yang pamit.
const PAMIT_SENDIRI = /^(?:tidur|makan|kerja|mandi|keluar|main|lari|jalan|ngopi|nap|sleep|rebahan|selonjoran|tiduran|santai|nyantai)(?: dulu| bentar| sebentar)+(?: ya| yah| lex| alex)*$/;
// Things people also do themselves: a bare "main gitar" is their answer to "what are you up to". It only becomes a command when it is asked of him.
const HOBBY = new Set(['nonton', 'nonton tv', 'nonton televisi', 'watch tv', 'watch television', 'asah kuku', 'swing', 'slide', 'dig', 'ayunan', 'perosotan', 'prosotan', 'nangkring', 'main catur', 'main catur sendiri', 'baca buku', 'main hp', 'scroll hp', 'sikat gigi', 'gosok gigi', 'meditasi', 'semedi', 'makan es krim', 'main gitar', 'gitaran', 'masak', 'masak ikan', 'goreng ikan', 'bersin', 'cegukan', 'pingsan', 'santai', 'santai santai', 'bersantai', 'nyantai', 'leha leha', 'mager', 'mageran', 'relax', 'chill', 'chill out', 'kick back', 'rest', 'take a rest', 'ngambek', 'merajuk', 'sulk', 'mimpi', 'dream', 'dengerin musik', 'listen to music', 'listen to some music', 'tidur ayam', 'tidur siang', 'merem bentar', 'power nap', 'nod off', 'push up', 'work out'].map(kunci));
const ASKED = /\b(?:dong|gih|coba|ayo|yuk|tolong|please|lu|cepet|buruan)\b/;
function satuKlausa(asli) {
    const lengkap = (0, kata_1.katakan)(asli);
    const tanpa = lengkap.filter(k => !/^(?:lex|alex|alexander|bos|boss|woi|woy|oi|eh)$/.test(k)); // "bangun lex udah siang"
    const kata = tanpa.length ? tanpa : lengkap;
    if (!kata.length || kata.length > 14)
        return null;
    const cocok = (k) => tabel().get(k.join(' ')) ?? null;
    const langsung = cocok(kata);
    const hobby = (k) => HOBBY.has(k.join(' ')) && tanpa.length === lengkap.length;
    if (langsung)
        return hobby(kata) ? null : langsung;
    if (PAMIT_SENDIRI.test(kata.join(' ')))
        return null;
    // Buang basa-basi dari depan dan belakang; yang tersisa harus tepat satu frasa di tabel.
    for (let a = 0; a <= kata.length; a++) {
        if (a > 0 && !AWAL.has(kata[a - 1]))
            break;
        for (let z = kata.length; z > a; z--) {
            if (z < kata.length && !AKHIR.has(kata[z]))
                break;
            const p = cocok(kata.slice(a, z));
            if (!p)
                continue;
            const depan = kata.slice(0, a).join(' ');
            const belakang = kata.slice(z).join(' ');
            const semua = `${depan} ${belakang}`;
            if (hobby(kata.slice(a, z)) && !ASKED.test(semua))
                continue;
            // "gua mau tidur" itu soal orangnya; "gua mau lu joget" suruhan.
            if (/\b(?:gua|i)\b/.test(depan) && !/\b(?:gua|i) (?:mau|pengen|minta|suruh|want)(?: \w+)? (?:lu|you)(?: to)?$/.test(depan))
                continue;
            if (/\b(?:mau|pengen)\b/.test(depan) && !/\blu\b/.test(depan) && !/\bga\b/.test(belakang))
                continue;
            if (/^(?:lu|you)$/.test(depan.replace(/\b(?:lex|alex|eh|oi)\b/g, '').trim()) && p.jenis !== 'pindah' && !/\b(?:dong|gih|coba|now|sekarang)\b/.test(belakang))
                continue; // "lu joget" doang: omongan
            if (/\bdo you\b/.test(depan))
                continue; // "do you sleep" itu pertanyaan
            if (/\bga\b/.test(depan) || (/\bga\b/.test(belakang) && !/\b(?:bisa|mau|boleh)\b/.test(semua)))
                continue;
            if ((p.jenis === 'lakon' || p.jenis === 'santai') && /\blu\b/.test(belakang) && !/\b(?:dong|gih|sana)\b/.test(belakang))
                continue; // "marah ya lu"
            if (p.jenis === 'keluar' && /\b(?:lagi|mau|lu|bisa|can|you|yuk|dulu)\b/.test(semua))
                continue; // menutup program butuh suruhan yang jelas
            return p;
        }
    }
    return null;
}
const ID_ARAH = /^(?:(?:coba|woi|eh|ah|udah|dah|ih) )*(?:sini|kesini|ke sini|deketan|mendekat|samperin|ke kiri|geser|sono|sana|minggir|hush|awas|pergi|jauh\w*|ke kanan|ke sobat)\b/;
function bacaPerintah(asli, kini = new Date()) {
    const mentah = asli.trim();
    if (!mentah || mentah.length > 120 || mentah.includes('\n'))
        return null;
    const miring = mentah.startsWith('/');
    const polos = mentah.replace(/^\/+\s*/, '');
    const kecil = (0, kata_1.dasar)(polos).replace(/\s+/g, ' ').trim();
    const ultah = bacaUltah(polos, kini);
    if (ultah)
        return ultah;
    // Pengingat yang isinya menyangkut nyawa bukan pengingat: dijawab sebagai obrolan serius.
    const pengingat = (0, pengingat_1.bacaPengingat)(polos, kini.getTime());
    if (pengingat)
        return (0, bahaya_1.rawanDiri)(polos) ? null : { jenis: 'pengingat', suruhan: pengingat };
    const tgl = bacaTanggalan(polos, kecil, miring);
    if (tgl)
        return tgl;
    // Bentuk lama dengan garis miring: `/cerita kopi`, `/nama Sam`, `/panggil kapten`.
    if (miring) {
        const c = /^(?:cerita|story) (\w+)$/.exec(kecil);
        if (c)
            return { jenis: 'cerita', nama: c[1] };
        const m = /^(nama|name|panggil|call)(?: +(.+))?$/i.exec(polos);
        if (m)
            return { jenis: /^nam/i.test(m[1]) ? 'nama' : 'panggil', isi: m[2] ?? '' };
        return tabel().get(kunci(kecil)) ?? null;
    }
    if (bacaNama(polos))
        return null; // perkenalan, ditangani pemanggilnya
    // "loncat 3 kali": hitungannya diabaikan, gerakannya tetap jalan.
    const t = kunci(kecil.replace(/\s+(?:\d{1,2}|dua|tiga|empat|lima|sepuluh|two|three|five|ten)\s*(?:kali|x|times)\b/, ''));
    if (/^(?:abis|habis|after|setelah|sebelum|before)\b/.test(t))
        return null;
    if (tabel().has(t))
        return HOBBY.has(t) ? null : tabel().get(t);
    if (TANYA.test(t) && !/^(?:(?:lex|alex|eh|oi) )*(?:(?:lu|you) )?(?:bisa|mau|can|could|will|would)\b/.test(t))
        return null;
    const klausa = polos.split(/[,.;!?]+|\b(?:terus|trus|abis itu|lalu|and then|then)\b/i).map(s => s.trim()).filter(Boolean);
    // Alasan di belakang ("guling dong biar seru") tidak mengubah suruhannya.
    const rapi = klausa.map(k => k.replace(/\s+(?:biar|supaya|soalnya|karena|krn|gara-gara|so that|because|cause|cuz)\s.+$/i, ''));
    for (const k of rapi) {
        if (rapi.length > 1 && t.split(' ').length > 4 && tabel().get(kunci(k))?.jenis === 'daftar')
            continue; // "arisan keluarga minggu ini, help"
        const lain = rapi.filter(x => x !== k).map(kunci).join(' ');
        if (LARANG.test(lain))
            return null; // "guling, eh jangan"
        const p = satuKlausa(k);
        if (p) {
            if (p.jenis === 'keluar' && lain && !/^(?:(?:lex|alex|oke|ok|udah|sip|makasih|thanks|bos)\s*)*$/.test(lain))
                return null;
            return p;
        }
        const kk = kunci(k);
        if (LARANG.test(kk) || TANYA.test(kk) || /\?/.test(asli))
            continue;
        // "gua bosen coba guling dong": mulai dari kata suruhannya.
        const mulai = /^(.+?)\b((?:coba|tolong|ayo|mending lu|please|can you|could you)\b.+)$/i.exec(k);
        if (mulai && !LARANG.test(kunci(mulai[1]))) {
            const q = satuKlausa(mulai[2]);
            if (q && q.jenis !== 'keluar')
                return q;
        }
    }
    if (LARANG.test(t) || /\?/.test(asli))
        return null;
    // Suruhan bahasa Inggris yang lebih bebas ("go away, i'm working") memakai aturan yang sudah ada. Yang Indonesia cukup dari tabel di atas.
    const isi = kecil.replace(/^(?:lex|alex|alexander)[\s,]+/, '').replace(/[\s,]+(?:lex|alex)$/, '');
    if (!ID_ARAH.test(isi)) {
        const ke = (0, jawab_1.suruhan)(`lex ${mentah.toLowerCase().replace(/^(?:lex|alex|alexander)[\s,]+/, '')}`) ?? (/\b(?:lex|alex)\b/.test(isi) ? (0, jawab_1.suruhan)(mentah) : null);
        if (ke && ke !== 'santai')
            return { jenis: 'pindah', ke }; // lying about: the table above has it all
    }
    else if (!ORANG.test(kunci(isi))) {
        // "minggir lu ngalangin kerjaan": usiran dengan keterangan, asal bukan soal pergi ke suatu tempat.
        const kk = kunci(isi);
        if (/^(?:(?:udah|eh|ah|woi|ih) )*(?:minggir|geser|awas|sono|sana)\b(?!.*\b(?:ke|di|macet|ada|banyak|enak)\b)/.test(kk) && /\b(?:ngalangin|nutupin|kerja|layar|sibuk|main|ganggu)\b/.test(kk) && kk.split(' ').length <= 7)
            return { jenis: 'pindah', ke: /\bsobat\b/.test(kk) ? 'sobat' : 'sono' };
    }
    const g = (0, bahasa_1.kenali)(bahasa_1.GERAK_EN, kecil);
    return g ? { jenis: 'gerak', gerak: g } : null;
}
// ---------- tanggal ----------
const bakuTanggal = (s) => s
    .replace(/^(\d{1,2})\s+([a-z]{3,9})\b/i, (semua, h, b) => ((0, tanggal_1.nomorBulan)(b) ? `${(0, tanggal_1.nomorBulan)(b)}-${h}` : semua))
    .replace(/^([a-z]{3,9})\s+(\d{1,2})\b/i, (semua, b, h) => ((0, tanggal_1.nomorBulan)(b) ? `${(0, tanggal_1.nomorBulan)(b)}-${h}` : semua));
function bacaTanggalan(polos, kecil, miring) {
    if (/^(?:tanggal|date|dates|daftar tanggal|(?:liat|lihat|cek|show|list) (?:daftar )?(?:tanggal|tanggalnya|my dates|dates|the dates))$/.test(kecil))
        return { jenis: 'tanggal', isi: '' };
    // Menghapus: harus persis `hapus tanggal 12-31`.
    let m = /^(?:(?:tanggal|date) (?:hapus|buang|remove|delete)|(?:hapus|buang|remove|delete)(?: the)? (?:tanggal|date)) +(.+)$/i.exec(polos);
    if (m) {
        const isi = bakuTanggal(m[1].trim()).replace(/(?:\s+(?:ya|dong|deh|aja|please|lex|alex))+$/i, '');
        return /^\d{1,2}-\d{1,2}\W*$/.test(isi) || miring ? { jenis: 'tanggal', isi: `hapus ${isi.replace(/[^\d-]+$/, '')}` } : null;
    }
    m = /^(?:(?:tambah|tambahin|catet|catat|simpen|inget|ingat|add|save|remember)(?: the)? )?(?:tanggal|date) +(.+)$/i.exec(polos);
    if (!m)
        return null;
    const isi = bakuTanggal(m[1].trim()).replace(/^(\d{1,2}-\d{1,2})\s*[:=]?\s*(?:itu |is |as )?/, '$1 ');
    return miring || (/^\d{1,2}-\d{1,2}\s+\S/.test(isi) && !/\?|\b(?:apa|berapa|what|which)\b/i.test(isi)) ? { jenis: 'tanggal', isi: isi.trim() } : null;
}
// "ulang tahun gua 20 mei", "nyokap gua ultah tanggal 3 maret", "my mom's birthday is march 3", "hari ini gua ultah". Tahun lahirnya tidak disimpan.
const EKOR_ULTAH = String.raw `(?:[\s,]+(?:ya|yah|lho|loh|nih|dong|btw|lex|alex|bos|boss|inget ya|catet ya|jangan lupa(?: ya)?))*[\s!.]*$`;
const POLA_ULTAH = [
    new RegExp(`^(?:ulang tahun|ultah)(?:nya)? (.{2,24}?) (?:(?:itu|tuh|pas|jatuh|di|tiap|tanggal|tgl) )*(?=\\d|${tanggal_1.BLN} \\d)(.+)$`, 'i'),
    new RegExp(`^(?!tanggal\\b|tgl\\b)(.{2,24}?) (?:ulang tahun|ultah)(?:nya)? (?:(?:itu|tuh|pas|jatuh|di|tiap|tanggal|tgl) )*(?=\\d|${tanggal_1.BLN} \\d)(.+)$`, 'i'),
    /^(.{2,24}?)(?:'?s)? (?:birthday|bday)(?:'s| is| falls)?(?: on)?(?: the)? (.+)$/i,
    /^(gua|gue|gw|aku|saya) lahir (?:pada )?(?:tanggal |tgl )?(.+)$/i,
    /^(i) was born (?:on )?(?:the )?(.+)$/i,
];
function bacaUltah(asli, kini) {
    if (/\?/.test(asli))
        return null;
    const t = asli.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim().replace(/^(?:(?:btw|eh|oi|lex|alex|catet|catat|inget|ingat|remember)[\s,]+)+/i, '');
    const simpan = (siapa, tgl) => {
        const en = /birthday|bday|\bborn\b/i.test(t);
        const diri = /^(?:gua|gue|gw|aku|saya|my|i)$/i.test(siapa);
        return { jenis: 'tanggal', isi: `${tgl} ${en ? `${diri ? 'your' : `${(0, ingatan_1.balik)(siapa)}'s`} birthday` : `ulang tahun ${diri ? 'lu' : (0, ingatan_1.balik)(siapa)}`}` };
    };
    if (new RegExp(`^(?:hari ini (?:gua|gue|gw|aku|saya)(?: lagi)? (?:ulang tahun|ultah)|(?:gua|gue|gw|aku|saya) (?:ulang tahun|ultah) hari ini|hari ini (?:ulang tahun|ultah) (?:gua|gue|gw|aku|saya)|(?:today is|today's|it's|it is) my (?:birthday|bday)(?: today)?|my (?:birthday|bday) is today)${EKOR_ULTAH}`, 'i').test(t))
        return simpan('gua', `${kini.getMonth() + 1}-${kini.getDate()}`);
    for (const pola of POLA_ULTAH) {
        const m = pola.exec(t);
        const d = m && new RegExp(`^(\\d{1,2})[-/](\\d{1,2})(?:[\\s,/-]+\\d{4})?${EKOR_ULTAH}`, 'i').exec(bakuTanggal(m[2].replace(/^(\d{1,2})(?:st|nd|rd|th)?(?: of)? /i, '$1 ').replace(/(\d)(?:st|nd|rd|th)\b/i, '$1')));
        if (d && !/^(?:kapan|when|what|apa|siapa|jangan|hapus)\b/i.test(m[1]))
            return simpan(m[1].replace(/'s$/i, ''), `${d[1]}-${d[2]}`);
    }
    return null;
}
// ---------- perkenalan kapan saja ----------
const GUA = String.raw `(?:gua|gue|gw|saya|aku|ane)`;
const NAMAKU = new RegExp(String.raw `(?:^|[\s,.!])(?:nama\s*(?:lengkap |panggilan )?${GUA}|namaku|my name is|my name's|my names)(?:\s+(?:itu|adalah|tuh|is|sih|ya|:))*[\s:]+(.+)$`, 'i');
const PANGGIL = new RegExp(String.raw `(?:^|[\s,.!])(?:(?:panggil|sebut)\s+(?:(?:aja|saja|nama)\s+)?${GUA}(?:\s+(?:aja|saja|dengan|pake|pakai))*|panggil\s+(?:aja|saja)|(?:just |you can |please )?call me)\s+(.+)$`, 'i');
const AKULAH = new RegExp(String.raw `^(?:(?:halo|hai|hi|hey|hello|eh|oi)[\s,!]+(?:(?:lex|alex)[\s,!]+)?)?(kenalin|kenalkan|perkenalkan)?[\s,!]*(?:(?:ya|dulu|nih|dong|lex|alex)[\s,!]+)*(?:${GUA}|i am|i'm|im|this is)\s+(.+)$`, 'i');
const kasarkah = (s) => /\b(?:anjing|babi|bangsat|kontol|memek|tolol|goblok|bego|kampret|tai|fuck\w*|shit\w*|bitch|dick|ass|asshole|cunt|n[i1]gg\w*|jancok|sialan|monyet|setan)\b/i.test(s);
const BUKAN = /^(?:siapa|apa|sapa|what|who|kenapa|lupa|susah|sulit|panjang|aneh|jelek|bagus|keren|pasaran|unik|ada|bukan|itu|ini|kayak|sama|mirip|diambil|artinya|not|hard|long|weird|a|an|the|later|maybe|when|if|crazy|kalo|kalau|kl|pas|dong|ya|deh|gimana|nanti|udah|belum|ga|gak|nggak|terserah|bebas|back|stupid|anything|whatever|please|lu|kamu|so|just|really|very|too|here|there|fine|ok|okay|okey|oke|home|lost|done|busy|sure)$/i;
const POTONG = /\s*(?:[,.!;(]|\s-\s|\b(?:salam kenal|nice to meet|panggil|call me|but|tapi|terus|trus|and you|kalo lu|umur|dari|from|anak|lex|alex|bos)\b).*$/i;
const EKOR = /(?:\s+(?:aja|saja|deh|dong|ya|yah|sih|nih|loh|lho|btw|please|pls|thanks|makasih|bro|cuy|instead))+$/i;
// Bukan nama: pekerjaan yang dipanggil waktu darurat, waktu, perasaan, dan jati diri. Jati diri orang tidak pernah dijadikan nama.
const TOLAK = /^(?:ambulans\w*|ambulance|polisi|police|dokter|doctor|satpam|damkar|pemadam|security|taksi|taxi|gojek|grab|tonight|tomorrow|today|now|soon|besok|nanti|malam|pagi|siang|sore|kristen|katolik|islam|muslim|muslimah|hindu|buddha|budha|konghucu|ateis|atheist|christian|catholic|jewish|jew|hindu|buddhist|mormon|agnostic|batak|jawa|sunda|padang|minang|betawi|bugis|cina|china|chinese|tionghoa|arab|papua|dayak|melayu|asian|black|white|indian|indonesian|indonesia|american|javanese|trans|transgender|gay|lesbi|lesbian|bi|bisexual|queer|straight|homo|depresi|depressed|autistic|autis|adhd|bipolar|disabled|cacat|sick|sakit|fired|dipecat|hamil|pregnant|divorced|single|jomblo|janda|duda|gila|crazy|mad|insane|fat|gendut|gemuk|ugly|jelek|bodoh|stupid|idiot|dumb|bullshit|loser|rahasia|secret|private|mati|dead|sendirian|alone|lonely|kesepian|lelah|capek|tired|takut|scared|afraid|kosong|empty|sedih|sad|laper|hungry|ngantuk|sleepy|bosen|bored|bingung|confused|stres|stressed|angry|marah|happy|senang|awesome|great|nobody|noone|human|manusia|orang|cewek|cowok|laki\S*|perempuan|male|female|girl|boy|man|woman|student|mahasiswa|programmer|developer|guru|teacher|engineer|introvert|extrovert|ekstrovert|ambivert|diabetic|diabetes|bangkrut|broke|yatim|piatu|dicoret|dihapus|tukang)$/i;
const NAMA_UMUM = new Set('budi siti agus dewi sri bagus joko wati putri putra fajar bayu indah bunga melati cahaya surya bulan bintang rizki rizky dian eka dwi tri adi ayu intan mutiara permata cinta kasih setia jaya mega hari lestari citra gita gilang galih raka rama arif arief ahmad muhammad yusuf fitri nur nurul aisyah rina rini tono toni dimas reza ilham iman satria perdana wahyu yoga yudi yuda angga aldi aldo ari ria rio andi ani ana sari tika wulan mawar kartika mentari guntur langit samudra laut sinta santi rosa rose lily daisy grace hope faith joy mark will bill jack john sam max may june april august summer autumn dawn eve art drew frank grant chase hunter mason carter ruby pearl jade amber iris ivy olive violet jasmine robin ray rich pat bob ben tom tim dan jim joe kim lee sky star angel miles cliff heath glen dean earl duke guy jean sandy penny holly ginger basil'.split(' '));
const bukanNama = (teks) => { const k = teks.trim().replace(/^(?:nama\s*(?:gua|gue|gw|aku|saya)|namaku|gua|aku|saya|i am|i'm|im|my name is|call me|panggil(?: aja| gua)?)\s+/i, '').split(/[\s,.!]+/).filter(Boolean); return !!k.length && k.length <= 3 && TOLAK.test(k[0]); };
exports.bukanNama = bukanNama;
const GELAR = /^(?:si|sang|mas|mbak|mba|bang|abang|kak|kakak|pak|bapak|bu|ibu|om|tante|koh|ko|ci|cici|mang|teh|teteh|aa|neng|cak|gus|bro|sis|mr|mrs|ms|miss|sir|dr|captain|kapten|king|queen|lord|lady|big|little|the|tuan|nyonya|raja|ratu)$/i;
function bersihNama(s, longgar) {
    const isi = s.replace(/["']/g, '').replace(/\s+(?:and|dan|yang|yg|soalnya|karena|because|i|gua|gue|gw|aku)\s.*$/i, '').replace(POTONG, '').replace(EKOR, '').trim();
    const kata = isi.split(/\s+/).filter(Boolean);
    if (!kata.length || kata.length > 3 || kata.some(k => !/^\p{L}[\p{L}\p{M}.-]*$/u.test(k) || k.length > 16) || (BUKAN.test(kata[0]) && !(/^\p{Lu}/u.test(kata[0]) && NAMA_UMUM.has(kata[0].toLowerCase())) && !(kata.length > 1 && GELAR.test(kata[0]))))
        return null;
    if (kata.some(k => TOLAK.test(k)) || (0, bahaya_1.rawan)(isi) || kasarkah(isi) || (0, serius_1.cariSerius)(isi))
        return null;
    const besar = kata.every(k => /^\p{Lu}/u.test(k));
    if (kata.length > 1 && !besar && !GELAR.test(kata[0]) && kata.some(k => (0, kata_1.dikenal)(k.toLowerCase()) || !(0, kenal_1.mirip)(k)))
        return null;
    if (!longgar && !besar && !kata.every(k => (0, kenal_1.mirip)(k) || NAMA_UMUM.has(k.toLowerCase())))
        return null;
    return isi;
}
function bacaNama(asli) {
    const t = asli.trim();
    if (!t || t.length > 90 || /[\n?/\\{}<>=@#$%&*;|~]/.test(t))
        return null;
    // "mereka panggil gua gila", "they call me fat", "my mom call me": cerita, bukan permintaan.
    if (/\b(?:mereka|orang\w*|temen\w*|dia|ibu|nyokap|bokap|ayah|bos|guru|kakak|adik|adek|semua\w*|suka|sering|selalu|they|people|everyone|he|she|kids|mom|dad|friends?|always|sometimes|used to|did|didnt|didn't|never|will|tolong)\s+(?:\S+\s+)?(?:panggil|sebut|manggil|call|calls|called)\b/i.test(t))
        return null;
    const sama = /^(?:nama\s*(?:gua|gue|gw|aku|saya)|my name is|my name's)(?:\s+(?:juga|also|too))?\s+(alex|alexander|lex)$/i.exec(t);
    if (sama)
        return { nama: sama[1][0].toUpperCase() + sama[1].slice(1).toLowerCase() };
    const n = NAMAKU.exec(t);
    const p = PANGGIL.exec(t);
    const hasil = {};
    if (n) {
        const isi = bersihNama(n[1], false);
        if (isi)
            hasil.nama = isi;
    }
    if (p && !/\b(?:jangan|don'?t|do not|never|ga usah)\b[^,.]*$/i.test(t.slice(0, p.index + 1))) {
        const isi = bersihNama(p[1], true);
        if (isi)
            hasil.panggil = isi;
    }
    if (!hasil.nama && !hasil.panggil && !n) {
        const a = AKULAH.exec(t);
        const isi = a && bersihNama(a[2], false);
        // Tanpa "kenalin" atau "salam kenal": hanya `gua Budi` dengan huruf besar. Kata yang dikenal ("gua Laper") bukan nama.
        if (a && isi && isi.split(/\s+/).every(k => NAMA_UMUM.has(k.toLowerCase()) ? /^\p{Lu}/u.test(k) || !!a[1] || /^(?:halo|hai|hi|hello)\b/i.test(t) || /salam kenal|nice to meet/i.test(t) : (0, kenal_1.mirip)(k) && !(0, kata_1.dikenal)(k.toLowerCase())) && (!!a[1] || (/^(?:halo|hai|hi|hello)\b/i.test(t) && NAMA_UMUM.has(isi.toLowerCase())) || /salam kenal|nice to meet/i.test(t) || /^\p{Lu}\p{Ll}+(?: \p{Lu}\p{Ll}+)?$/u.test(isi)))
            hasil.nama = isi;
    }
    return hasil.nama || hasil.panggil ? hasil : null;
}
// "siapa nama gua": pertanyaan soal namanya sendiri.
const tanyaNama = (asli) => {
    const t = (0, kata_1.katakan)(asli).filter(k => !['lex', 'alex', 'bos', 'eh', 'ya', 'sih', 'dong', 'coba', 'masih'].includes(k)).join(' ');
    return /^(?:lu )?(?:(?:inget|tau|tebak) )?(?:ga )?(?:siapa nama gua|nama gua siapa|nama gua apa|gua siapa|siapa gua|what is my name|who am i|do you (?:know|remember) my name|say my name|nama gua)(?: ga| kan| emang)?$/.test(t) && !/\bnama\s*(?:gua|gue|gw|aku|saya)\s+(?:alex|alexander|lex)\b/i.test(asli);
};
exports.tanyaNama = tanyaNama;
