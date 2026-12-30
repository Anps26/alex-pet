"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOKOMOSI = exports.ambilAksi = exports.nearest = void 0;
exports.cocokkan = cocokkan;
exports.lakonUntuk = lakonUntuk;
const KAMUS = {
    // acts.ts
    melt: { id: 'meleleh, mencair', en: 'melt, melts, melting, puddle' },
    faint: { id: 'pingsan, semaput', en: 'faint, faints, swoon, swoons, play dead, plays dead' },
    chess: { id: 'catur, main catur, sekak, skakmat', en: 'chess, play chess, plays chess, checkmate' },
    formula: { id: 'rumus, nulis rumus, nulis, tulis rumus', en: 'formula, write formula, writes formula, equation, write, writes' },
    readBook: { id: 'baca buku, baca, buku', en: 'read book, reads book, read, reads, book' },
    phone: { id: 'main hp, hp, mainin hp', en: 'scroll phone, scrolls phone, phone, scroll, scrolls, scrolling' },
    fireflies: { id: 'kunang, ngejar kunang, ngincer kunang', en: 'firefly, fireflies, stalks fireflies' },
    sneeze: { id: 'bersin, hatchi, hacim, hacih, haciw', en: 'sneeze, sneezes, achoo' },
    hiccup: { id: 'cegukan, hik', en: 'hiccup, hiccups, hic' },
    mirror: { id: 'ngaca, bercermin, cermin', en: 'mirror' },
    crown: { id: 'mahkota, pake mahkota', en: 'crown, wears crown, wear crown, royal wave' },
    umbrella: { id: 'payung, pake payung, payungan', en: 'umbrella' },
    brushTeeth: { id: 'sikat gigi, gosok gigi', en: 'brush teeth, brushes teeth' },
    telescope: { id: 'neropong, teropong, teleskop', en: 'telescope' },
    meditate: { id: 'meditasi, semedi, bertapa', en: 'meditate, meditates, meditating' },
    iceCream: { id: 'es krim, makan es krim, makan es', en: 'ice cream, brain freeze' },
    guitar: { id: 'gitar, main gitar', en: 'guitar, strums guitar, plays guitar, strum, strums' },
    slowClap: { id: 'tepuk pelan, tepuk tangan pelan, tepok pelan', en: 'slow clap, slow claps' },
    eyeRoll: { id: 'muter mata, putar mata', en: 'roll eyes, rolls eyes, eye roll, eyeroll' },
    cook: { id: 'masak, goreng ikan, memasak', en: 'cook, cooks, fry fish, cooking' },
    dash: { id: 'tancap gas', en: 'floor it, floors it' },
    // makan dan minum
    makan: { id: 'nyam, lahap, makan, nyaplok', en: 'nom, eat, eats, eating, munch, devour, gobble' },
    kunyah: { id: 'kunyah, ngunyah, mengunyah', en: 'chew, chews, nibble' },
    ngemil: { id: 'nyomot, kresek, ngemil, nyemil, comot, buka bungkus', en: 'snack, snacks, crinkle, rustle, snatch, snatches' },
    kulkas: { id: 'kulkas', en: 'fridge' },
    jilatBibir: { id: 'jilat bibir, ngiler, melet', en: 'lick lips, licks lips, drool' },
    minum: { id: 'glek, minum, teguk, nenggak', en: 'gulp, sip water, drink, drinks, glug' },
    kopi: { id: 'seruput, nyeruput, ngopi, minum kopi', en: 'sip, sips, coffee, drink coffee, drinks coffee' },
    niupKopi: { id: 'niup, tiup, meniup', en: 'blow, blows' },
    sodorPika: { id: 'nyodorin, sodorin, nyodorin pika, bawain, ~bawa, bawa pika, ~kasih, ~ngasih', en: 'offer, offers, hand over, ~give, ~gives, ~bring, ~brings' },
    sodorKopi: { id: 'nyodorin kopi, bawa kopi, bawain kopi', en: 'offer coffee, offers coffee, brings coffee, hand coffee, hands coffee' },
    sodorBantal: { id: 'nyodorin bantal, bawa bantal, bantal', en: 'pillow' },
    sodorSurat: { id: 'bawa surat, surat, koran, baca surat, baca koran', en: 'letter, newspaper, read letter, reads letter' },
    sodorGelas: { id: 'bawa gelas, nyodorin gelas, nyodorin minum', en: 'brings glass, brings water' },
    sodorBatu: { id: 'nunjukin, tunjukin, nunjuk, batu', en: 'show, shows, point, points' },
    simpan: { id: 'nahan sesuatu, umpetin, ngumpetin, sembunyiin, simpen', en: 'hide something, hides something, clutch, hoard' },
    // dandan
    jilat: { id: 'slurp, jilat, menjilat, ngejilat, dandan, mandi', en: 'lick, licks, groom, grooms, bathe' },
    usapMuka: { id: 'usap muka, cuci muka, usap, usap pipi', en: 'wash face, washes face, wipe face' },
    kucekMata: { id: 'kucek, ngucek, kucek mata', en: 'rub eye, rubs eye, rub eyes, rubs eyes' },
    lapJidat: { id: 'ngelap jidat, lap jidat, ngelap, keringetan', en: 'wipe, wipes, wipe brow, sweat' },
    usapBenjol: { id: 'elus jidat, ngusap, ngelus, benjol, elus kepala, pegang kepala, tepok jidat, tepuk jidat', en: 'rub head, rubs head, facepalm, bump, ~rub, ~rubs' },
    // dielus dan sayang
    purr: { id: 'purr, dengkur, mendengkur, dengkuran', en: 'purrs, content' },
    purrKeras: { id: 'purr kenceng, purr keras', en: 'purr loud, purrs loudly' },
    merem: { id: 'merem, tutup mata, pejam', en: 'close eyes, closes eyes, eyes closed' },
    nyundul: { id: 'nyundul, sundulin, seruduk', en: 'headbutt, head butt, headbutts, boop, nudge, nuzzle' },
    nempel: { id: 'nempel, peluk, meluk, ndusel, manja, gesek', en: 'snuggle, snuggles, hug, hugs, cuddle, rub against' },
    tepis: { id: 'tepis, nepis, kibas, ngibas tangan', en: 'swat, swats, wave off, brush off' },
    cakar: { id: 'cakar, nyakar, mencakar', en: 'scratch post, claw, claws, swipe' },
    tos: { id: 'tos, plak, high five', en: 'high five, highfive, hi5, smack' },
    angkatPaw: { id: 'angkat paw, ulurin, ngulurin paw, paw, angkat tangan, angkat kaki, angkat bahu, ngangkat bahu, acung', en: 'raise paw, raises paw, shrug, shrugs, lift paw, raise paws, raises paws' },
    lambai: { id: 'lambai, melambai, dadah, ngelambai', en: 'wave, waves, bye' },
    // bersandar dan rebahan
    nyender: { id: 'nyender, senderan, sandar, bersandar', en: 'lean, leans, leaning' },
    selonjor: { id: 'selonjor, selonjoran, rebahan, ~males, tiduran, leha, ~santai, baring, tengkurap, mager', en: 'lounge, lounges, lie down, lies down, lazy, relax, sprawl, lounging, slump' },
    gepeng: { id: 'gepeng, pasrah, nyari adem, lemes, lemas, ambruk', en: 'flat, flop, flops, melt, melts, collapse, limp, seek shade, seeks shade, give in, gives in, surrender' },
    meringkuk: { id: 'meringkuk, ringkuk, melingkar', en: 'curl, curls' },
    merinding: { id: 'merinding, gemeter, gemetar, menggigil, dingin', en: 'shiver, shivers, tremble, brr' },
    selimutan: { id: 'selimut, tarik selimut', en: 'blanket' },
    roti: { id: 'duduk bulet, roti, membulat', en: 'loaf, loafs' },
    jemur: { id: 'jemur, berjemur', en: 'sunbathe, sunbathes, bask, basks' },
    telentang: { id: 'telentang, terlentang, pamer perut', en: 'belly up, on back, belly' },
    duduk: { id: '~duduk', en: '~sit, ~sits' },
    dudukManis: { id: 'duduk manis, duduk rapi, nemenin, manis, sopan, memelas', en: 'sit nicely, sits politely, innocent, puppy eyes, sit pretty, sits pretty, sits neatly, sits by' },
    nunggu: { id: 'nunggu, menunggu, ketuk kaki, nungguin', en: 'wait, waits, tap foot, taps foot, impatient' },
    jaga: { id: 'jaga, jaga pos, hormat, siaga, siap', en: 'guard, guards, salute, salutes' },
    jagaKibor: { id: 'jaga keyboard, duduk keyboard, keyboard', en: 'guard keyboard, sits keyboard' },
    // mata dan kepala
    kedip: { id: 'kedip, ngedip, kedip mata', en: 'blink, blinks, wink, winks' },
    kedipPelan: { id: 'kedip pelan', en: 'slow blink, blinks slowly' },
    lirik: { id: 'lirik, ngelirik, melirik', en: 'side eye, glance, glances, sideeye, roll eyes, rolls eyes' },
    natap: { id: 'natap, menatap, natap lama, liatin, ngeliatin, ~liat, ~lihat, ~melihat, mandang', en: 'stare, stares, gaze, ~watch, ~watches' },
    melotot: { id: 'melotot, pelototin', en: 'glare, glares, wide eyes' },
    sinis: { id: 'natap sinis, lirik sinis, melirik sinis, sinis, natap tajam, natap curiga', en: 'judge, judges, smug, sneer, suspicious, cold stare' },
    nyipit: { id: 'nyipit, menyipit, picing, curiga, serius', en: 'squint, squints' },
    melek: { id: 'melek, bangun, kebangun', en: 'wake, wakes, opens eyes' },
    melekSebelah: { id: 'melek dikit, melek sebelah, melek 1 mata, melek satu mata, buka satu mata, ngintip satu mata', en: 'one eye, opens one eye' },
    meremMelek: { id: 'merem melek, ngantuk, terkantuk, ketiduran', en: 'doze, dozes, nod off, sleepy, drowsy, droopy eyes' },
    mataNyala: { id: 'mata nyala, mata menyala', en: 'glowing eyes, eyes glow' },
    mataBulet: { id: 'mata bulet, mata bulat, mata membesar, mata berbinar', en: 'big eyes, round eyes, eyes widen' },
    bengong: { id: 'bengong, melongo, cengo, blank, ~diem, ~diam', en: 'blank stare, zone out, zones out, gape, dumbfounded, gawk, gawks' },
    ngelamun: { id: 'ngelamun, melamun, ngayal, bayangin, mimpi, inget', en: 'daydream, daydreams, dream, imagine' },
    nengok: { id: 'nengok, noleh, menoleh', en: 'turn head, turns head, look over, looks over, ~look, ~looks' },
    liatJam: { id: 'liat jam, lihat jam, jam', en: 'check clock, clock, check watch, checks watch' },
    liatJendela: { id: 'nengok jendela, liat jendela, jendela', en: 'window, look outside, looks outside' },
    celingukan: { id: 'celingukan, celingak, tengok kanan kiri, clingak', en: 'look around, looks around' },
    liatLangit: { id: 'liat langit, dongak, mendongak, langit', en: 'look up, looks up, sky' },
    liatBulan: { id: 'liat bulan, bulan', en: 'moon' },
    liatBintang: { id: 'liat bintang, bintang', en: 'stargaze' },
    liatBurung: { id: 'ngitung burung, liat burung, burung', en: 'bird, birds' },
    kursor: { id: 'ngeliatin kursor, kursor', en: 'cursor' },
    heran: { id: 'heran, miring, bingung, miringin kepala, angkat alis, alis naik', en: 'tilt, tilts, tilts head, confused, puzzled, raise eyebrow, raises eyebrow' },
    lupa: { id: 'pura lupa, lupa, mikir keras', en: 'forget, forgets, amnesia' },
    mikir: { id: 'mikir, pura mikir, berpikir, mikir mikir', en: 'think, thinks, thinking, ponder, ponders' },
    ngincer: { id: 'ngincer, ngintai, ancang, ancang2, mengintai, incer', en: 'crouch, crouches, wiggle, wiggles, prepare to pounce, aim, aims, revs up, stalk' },
    ngintip: { id: 'ngintip, mengintip, intip', en: 'peek, peeks, peeking' },
    nongol: { id: 'nongol, muncul, ciluk', en: 'pop up, pops up, appear, peekaboo' },
    // suara dan napas
    ngomong: { id: 'nyaut, ngomong, jawab, teriak, cerita, gosip, nyeletuk, bilang, meong, ngeong, ceramah', en: 'say, says, talk, talks, answer, meow, meows, shout, yell' },
    denger: { id: 'denger, dengerin, pasang kuping, nguping', en: 'listen, listens, hear, eavesdrop' },
    kupingNaik: { id: 'kuping naik, kuping tegak, kuping gerak', en: 'ears up, ears perk, perk, perks, ear twitch' },
    bisik: { id: 'bisik, berbisik, bisikin, ~pelan, ssst', en: 'whisper, whispers, ~quietly, ~softly' },
    siul: { id: 'siul, bersiul, nyanyi, bernyanyi', en: 'whistle, whistles, sing, sings, hum, hums' },
    dumel: { id: 'dumel, ngedumel, gerutu, ngomel, menggerutu, protes, kesel, bete', en: 'grumble, grumbles, mutter, mutters, complain, grump' },
    dengus: { id: 'dengus, mendengus, hmph, huh, cih, batuk, bersin', en: 'cough, coughs, sneeze, sneezes, huff, huffs, snort, snorts, scoff, scoffs' },
    napas: { id: 'napas, nafas, hela napas, hela nafas, menghela', en: 'sigh, sighs, breathe, exhale, phew' },
    ngos: { id: 'ngos, ngosan, capek, kecapekan, engap', en: 'pant, pants, panting, exhausted' },
    grr: { id: 'grr, geram, menggeram', en: 'growl, growls' },
    hiss: { id: 'hiss, desis, mendesis, marah, ngamuk', en: 'hisses, angry' },
    ngakak: { id: 'ngakak, ketawa, tertawa, cekikikan, wkwk, haha, terkekeh', en: 'laugh, laughs, giggle, giggles, chuckle, chuckles, cackle, howl' },
    senyum: { id: 'senyum, senyum tipis, tersenyum, senyam', en: 'smile, smiles, faint smile' },
    nyengir: { id: 'nyengir, cengir, menyeringai', en: 'grin, grins, smirk, smirks' },
    manyun: { id: 'manyun, cemberut, ngambek, sedih, melas, murung, kuping turun', en: 'ears down, pout, pouts, sulk, sulks, sad, frown' },
    mewek: { id: 'mewek, nangis, menangis, berkaca, terharu', en: 'cry, cries, sob, sobs, tear, tears, weep, whimper' },
    buangMuka: { id: 'buang muka, ngambek dikit, melengos, cuek, jual mahal', en: 'turn away, turns away, look away, looks away, ignore, ignores, sulk bit, sulks bit' },
    geleng: { id: 'geleng, menggeleng, geleng geleng', en: 'shake head, shakes head' },
    angguk: { id: 'manggut, angguk, ngangguk, mengangguk', en: 'nod, nods' },
    nguap: { id: 'nguap, menguap, hoahm, hoam', en: 'yawn, yawns, yawning, yaawn' },
    kaget: { id: 'kaget, terkejut, syok, panik, terbelalak', en: 'gasp, gasps, shocked, surprised, startle, startled, panic' },
    // tangan
    colek: { id: 'nyolek, colek, toel, noel, sentuh, pencet', en: 'poke, pokes, tap, taps, touch' },
    garuk: { id: 'garuk, menggaruk, garuk kuping, garuk kepala, gatel', en: 'scratch, scratches' },
    kumis: { id: 'kumis, ngitung kumis, pilin kumis', en: 'whisker, whiskers' },
    hitung: { id: 'ngitung, hitung, menghitung, ngitung jari', en: 'count, counts, counting' },
    dagu: { id: 'dagu, nopang dagu, topang dagu', en: 'chin, rest chin' },
    tutupMuka: { id: 'tutup muka, malu, tutup wajah', en: 'cover face, covers face, hide face, hides face, shy, embarrassed' },
    tutupKuping: { id: 'tutup kuping, tutup telinga', en: 'cover ears, covers ears' },
    tepukTangan: { id: 'tepuk tangan, tepuk, tepok tangan', en: 'clap, claps, applaud' },
    ketokMeja: { id: 'ketok, ketuk, ketok meja, gebrak meja, gebrak', en: 'knock, knocks, slam, bang table, tap desk, taps desk' },
    ketokLayar: { id: 'ngetok layar, ketok layar, ketuk layar', en: 'tap screen, taps screen' },
    cap: { id: 'ngecap, stempel, absen', en: 'stamp, stamps' },
    geserGelas: { id: 'geser gelas, dorong gelas, jatuhin gelas, dorong', en: 'push, pushes, push glass, knocks glass, slide glass, slides glass' },
    geserDuduk: { id: 'geser, minggir, mundur', en: 'scoot, scoots, move over, shuffle' },
    beres: { id: 'beresin, beres beres, rapiin, nyapu, bersih', en: 'tidy, tidies, clean, cleans, sort' },
    lampu: { id: 'lampu, matiin lampu', en: 'lights off, light switch, lamp' },
    ngetik: { id: 'sok sibuk, ngetik, ngoding, mengetik, sibuk', en: 'type, types, typing, busy' },
    tendangBola: { id: 'nendang, tendang, nendang bola', en: 'kick, kicks, kick ball' },
    tendangBatu: { id: 'nendang kerikil, tendang kerikil, nendang batu, kerikil', en: 'kick pebble, kicks pebble, kicks rock' },
    bola: { id: 'tepok bola, bola, ngejar bola', en: 'ball, smack ball, smacks ball' },
    gigitEkor: { id: 'gigit, gigit ekor, menggigit', en: 'bite, bites, bites tail' },
    niupEkor: { id: 'niup ekor', en: 'blow tail' },
    pamerEkor: { id: 'pamer, pamer ekor, sombong', en: 'show off, shows off, flaunt' },
    ekor: { id: 'goyang ekor, kibas ekor, ekor', en: 'tail, wag, wags, flick tail, flicks tail, tail flick' },
    kipas: { id: 'kipas, ngipas, gerah, kepanasan', en: 'fan, fans' },
    pemanasan: { id: 'pemanasan, regang, senam, olahraga', en: 'warm up, warms up, exercise' },
    kudaKuda: { id: 'kuda kuda, silat, tinju, jurus', en: 'fighting stance, punch, karate, fight stance' },
    pose: { id: 'pose, berpose, gaya, kibas rambut', en: 'pose, poses, strike pose' },
    ngendus: { id: 'ngendus, endus, mengendus, cium', en: 'sniff, sniffs, smell' },
    menang: { id: 'menang, juara', en: 'victory' },
    kalah: { id: 'kalah, bendera putih', en: 'white flag, loses' },
    // pindah dan akrobat
    jalan: { id: '~jalan, jalan santai, jalan pulang, nyamperin, berjalan', en: '~walk, ~walks, stroll, approach' },
    lariKecil: { id: 'lari kecil', en: 'trot, trots, jog' },
    lari: { id: 'lari, wuss, ngebut, kabur, ngacir, melesat', en: 'run, runs, zoom, zooms, dash, sprint, flee, zoomies, whoosh' },
    lesu: { id: 'jalan lesu, nyeret kaki, nyeret, lesu, lunglai', en: 'drag feet, drags feet, trudge, trudges, slouch, slink, slinks' },
    ngendap: { id: 'ngendap, endap, jinjit, mengendap', en: 'sneak, sneaks, tiptoe, tiptoes, prowl' },
    ronda: { id: 'patroli, ngeronda, ronda', en: 'patrol, patrols' },
    balikBadan: { id: 'balik badan, berbalik, ~balik', en: 'turn around, turns around, turn back' },
    muter: { id: 'muter, berputar, putar, puter', en: 'spin, spins, twirl, twirls' },
    guling: { id: 'guling, gegoleran, gegulingan, berguling, ngguling', en: 'roll, rolls, roll over, rolls over' },
    gelinding: { id: 'gelinding, menggelinding', en: 'roll away, rolls away, tumble' },
    breakdance: { id: 'breakdance', en: 'breakdance, breakdances' },
    gedebuk: { id: 'gedebuk, jatuh, gubrak, nyungsep', en: 'thud, fall, falls, faceplant, plop' },
    lompat: { id: 'lompat, melompat, hup, loncat, melonjak', en: 'jump, jumps, hop, hops, leap, leaps, bounce' },
    hap: { id: 'hap, tangkap, nangkep, terkam, nerkam', en: 'pounce, pounces, catch, catches, chomp, snap' },
    kejarEkor: { id: 'kejar, ngejar, kejar ekor, mengejar', en: 'chase, chases, chase tail, chases tail' },
    joget: { id: 'joget, goyang, geol, nari, menari, dansa', en: 'dance, dances, dancing, groove, shimmy, shimmies' },
    selebrasi: { id: 'selebrasi, sorak, bersorak, yeay, siu', en: 'celebrate, celebrates, cheer, cheers, celebration' },
    ngeles: { id: 'ngeles, menghindar, ngelak, nunduk', en: 'dodge, dodges, duck, ducks' },
    sundulBola: { id: 'sundul, sundul bola', en: 'header' },
    ngulet: { id: 'ngulet, molor, menggeliat, ngolet', en: 'stretch, stretches, stretching' },
    kardus: { id: 'kardus, masuk kardus, nyempil', en: 'box, squeeze in, squeeze' },
    kupu: { id: 'kupu', en: 'butterfly' },
    injak: { id: 'nyit, nginjek, injek, keinjek, keinjak', en: 'step on tail, steps on tail, yelp, squish' },
    kepentok: { id: 'pletak, tuk, dug, brak, duak, jeduk, kepentok, kejedot', en: 'bonk, bonks, clonk, clang, crash, wham, tok' },
    flip: { id: 'salto, jungkir', en: 'flip, flips, backflip, somersault' },
    puyeng: { id: 'puyeng, pusing, oleng, mabok', en: 'dizzy, wobble, wobbles' },
    tidur: { id: 'tidur, bobo, ngorok, tepar', en: 'sleep, sleeps, snore, snores, nap, naps' },
};
const pecah = (teks) => teks.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
// Huruf yang dipanjangkan ditebak dua cara: "nguaaap" jadi "nguap", "HISSS" jadi "hiss".
const ragam = (kata) => (/([a-z])\1\1/.test(kata) ? [kata.replace(/([a-z])\1{2,}/g, '$1'), kata.replace(/([a-z])\1{2,}/g, '$1$1')] : [kata]);
let aturan;
function semuaAturan() {
    return (aturan ??= Object.entries(KAMUS)
        .flatMap(([nama, p]) => `${p.id},${p.en ?? ''}`.split(',').flatMap((pola) => {
        const kata = pecah(pola);
        return kata.length ? [{ kata, nama, bobot: (pola.includes('~') ? 0 : 1000) + kata.length * 100 + kata.join('').length }] : [];
    }))
        .sort((a, b) => b.bobot - a.bobot));
}
const kena = (kata, pola) => kata === pola || (pola.length >= 4 && kata.startsWith(pola));
// Lakon untuk satu petunjuk, atau null kalau katanya belum dikenal.
// Kalimatnya itu-itu saja, jadi hasilnya diingat.
const ingatan = new Map();
function cocokkan(aksi) {
    const ada = ingatan.get(aksi);
    if (ada !== undefined)
        return ada;
    if (ingatan.size >= 500)
        ingatan.clear();
    const hasil = cari(aksi);
    ingatan.set(aksi, hasil);
    return hasil;
}
function cari(aksi) {
    const kata = pecah(aksi).map(ragam);
    return semuaAturan().find(a => a.kata.every(p => kata.some(r => r.some(k => kena(k, p)))))?.nama ?? null;
}
// Actions with a prop or a role ("puts on lab coat") have no movement of their own: the closest one. Only for his own lines, never for a request.
const PROPS = [
    ['tutupKuping', /nutup kuping|earplugs/],
    ['gedebuk', /pingsan|faints|pura-pura mati|plays dead/],
    ['ngos', /wheezes/],
    ['gelinding', /gulung jadi donat|tangled|ketempelan|stuck to the glue/],
    ['kardus', /ngumpet|masuk |climbs|zips himself|crawls|nyelip|moves into|buries|kegencet|squashed|nangkring|pindahin kotak/],
    ['gepeng', /lies on|lies like|parks butt|plants butt|didudukin|nimpa|tiarap|gelimpangan|melar|halangin|blocks|does not move|fake floats|ngambang/],
    ['nempel', /sticks to|presses in|stays|keeps you|right here|pats your|tucks you|kneads/],
    ['simpan', /nyolong|steals|nyimpen|pockets?$|ngerogoh|digs in|tarik hp|drags phone|swipes/],
    ['makan', /cicip|serbet|wearing a napkin/],
    ['sodorGelas', /slides|shoves|hands you|holds an empty cup|keluarin|lempar/],
    ['kudaKuda', /jab |jabs|cracks knuckles|asah kuku|stance/],
    ['kaget', /bulu berdiri|puffs up|fluffs up to|mengkeret|backs away|kegencet/],
    ['jaga', /galak|on alert|ears alert|berdiri tegak|berdiri gagah|stands tall|jadi pengawas|ngawasin|drills|holds the door/],
    ['nyipit', /detective|detektif|kaca pembesar|magnifying|inspects|cek paket|tatapan|narrows|eyes the|measures|ukur|nilai|judging|checks under|nyari|search|ear to the/],
    ['bisik', /julid|gossip|plots|grudge|dosa/],
    ['mikir', /papan tulis|whiteboard|denah|floor plan|peta|map|business plan|napkin plan|jadwal|schedule|buku|scrolls|chat/],
    ['merem', /eyes shut|shuts eyes|hypnotised/],
    ['usapBenjol', /nepok jidat|facepaws|pegang pipi/],
    ['ngulet', /lifts|elus perut|flexes/],
    ['joget', /headbangs|bobs head|air guitar|angklung|bayangan|shadow/],
    ['siul', /mik|mic\b|voice|suara|clears throat|accent/],
    ['kepentok', /bored|indikator|ketok|tepok|bats the cube|slaps|nepok|drops|nyemplung|tumpah|steps in/],
    ['lariKecil', /inches forward|cuts the line|antre|speeds|calls shotgun|relocates|ngungsi|turun dari|gelantung/],
    ['buangMuka', /unbothered|lipet tangan/],
    ['pose', /(?:kacamata|glasses|coat|jas|kerah|collar|dasi|tie|syal|scarf|kalung|chain|topi|hat|toga|dada|dramati|imajiner|imaginary|atasan|manager|dean|twigs|chopstick|sumpit|penonton|salim|gerakan|copies|leg|capit|controller|kartu|mat\b|tikar|tas |keranjang|timer|taruhan|benang|telapak|paw|desk|meja)/],
];
const nearest = (action) => PROPS.find(([, r]) => r.test(action))?.[0] ?? null;
exports.nearest = nearest;
// Petunjuk di balon: yang di antara dua bintang, boleh di depan atau di belakang omongannya.
const ambilAksi = (teks) => [...teks.matchAll(/\*([^*"]{1,60})\*/g)].map(m => m[1]);
exports.ambilAksi = ambilAksi;
// Kata yang maknanya berubah menurut kegiatannya.
const KONTEKS = {
    bola: { nyundul: 'sundulBola', tos: 'bola', kejarEkor: 'bola' },
    kupu: { lirik: 'kupuLirik', ngincer: 'kupuIncar' },
};
// Yang tetap terlihat sebagai jalan, jadi boleh dipakai sambil berpindah tempat.
exports.LOKOMOSI = ['jalan', 'lari', 'lariKecil', 'lesu', 'ngendap', 'ronda'];
// Lakon untuk satu balon. Aksi yang tidak dikenal diperagakan sebagai ngomong; tanpa aksi = null.
function lakonUntuk(teks, gaya = 'duduk') {
    const aksi = (0, exports.ambilAksi)(teks);
    if (!aksi.length)
        return null;
    const nama = aksi.map(cocokkan).find(n => n !== null) ?? aksi.map(exports.nearest).find(n => n !== null) ?? 'ngomong';
    return KONTEKS[gaya]?.[nama] ?? nama;
}
