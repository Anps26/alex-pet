"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GAME = exports.KUIS_EN = exports.KUIS_ID = exports.TEBAKAN_EN = exports.TEBAKAN_ID = exports.KOLEKSI = void 0;
// Hiburan: lelucon, pantun, ramalan, dan bahan permainan. Format bloknya dijelaskan di kata.ts (bacaTopik).
// Tiap blok di KOLEKSI adalah kumpulan: mesin mengambil satu, "lagi" mengambil yang lain.
exports.KOLEKSI = `
# jokes
? joke, jokes, lelucon, kasih jokes, kasih lelucon, ngelawak, lawak, ngelucu, melucu, lucu lucuan, tebak tebakan garing, jokes garing
? bikin gua ketawa, buat gua ketawa, hibur gua, jokes receh, jokes bapak bapak, dad joke, dad jokes, one liner, humor
? tell me a joke, make me laugh, say something funny, ~something funny, know any jokes, crack a joke, be funny, cheer me up
! lurus
i ikan apa yang bisa terbang? lelecopter.
i *nyengir* sayur apa yang bisa konser? kolplay.
i kota apa yang isinya bapak-bapak semua? purwodaddy.
i *nguap* gajah apa yang belalainya pendek? gajah pesek.
i kenapa pohon kelapa depan rumah harus ditebang? soalnya kalo dicabut berat.
i *buang muka* kenapa ayam nyebrang jalan? gua kejar. eh, maksudnya gatau.
i bedanya sepatu sama jengkol? sepatu disemir, jengkol disemur.
i bedanya kucing sama kucring? kucing kakinya empat, kucring kakinya empring.
i *angkat alis* kalo ada masalah, cari makanan apa? bakso-lusi.
i mie apa yang paling romantis? mie-ss you.
i tahu apa yang paling gede? tahu isi lapangan bola.
i *seruput* kopi apa yang paling disukai programmer? kopi paste.
i cuma programmer yang ketemu python malah seneng.
i kenapa git cocok buat yang susah move on? bisa balik ke masa lalu.
i *ngetik* tombol apa yang lembur terus? tombol shift.
i tombol apa yang paling pengen kabur dari kerjaan? escape.
i tombol apa yang dicari astronot? spasi.
i *merinding* kenapa komputer kedinginan? windows-nya kebuka.
i barang apa yang tiap hari ditanya tanggalnya tapi tetep jomblo? kalender.
i kunci apa yang ga bisa buka pintu? kunci jawaban.
i *dorong* pintu apa yang didorong 10 orang tetep ga kebuka? pintu yang ada tulisan tarik.
i kenapa zombie nyerangnya rame-rame? kalo sendirian namanya zomblo.
i hewan apa yang jago bersih-bersih? sapi lidi.
i *ngitung jari* hewan apa yang hurufnya cuma dua? U dan G. udang.
i hewan apa yang akrab sama saudaranya? katak beradik.
i bebek apa yang jalannya muter ke kiri terus? bebek dikunci stang.
i *geleng* burung apa yang nolak mulu? burung gagak. gak, gak.
i ayam apa yang paling lesu? ayam so tired.
i lemari apa yang muat di kantong? lemaribuan.
i *duduk bulet* roti apa yang ga bisa dimakan? gua.
i kenapa kucing jago main catur? sekali tepok, bidak lawan jatuh semua.
i *tutup kuping* kenapa bulu manul tebel banget? biar ga kedengeran alarm.
i kardus apa yang isinya paling mahal? yang ada guanya.
i *selonjor* bedanya gua sama wifi? wifi kadang kerja.
i persamaan senin sama bug? ga diundang, dateng terus.
i kertas apa yang suka main rahasia? kertasih tau ga yaaa.
i kenapa pensil gampang move on? tinggal dihapus.
i kenapa tukang bakso mukul mangkok? coba aja mukul gua, gua cakar.
i *tepok jidat* tempe apa yang paling nyaman? tempe tidur.
i es apa yang cocok buat orang emosian? es-abar.
i nasi apa yang bisa diubah? nasi-b. asal lu mau usaha. eh, kok jadi bener.
i soto apa yang jago ngedit foto? sotoshop.
i *liat langit* sate apa yang muterin bumi? sate-lit.
i mangga apa yang paling sopan? mangga duluan, kang.
i buah apa yang paling galak? salak. dari namanya aja udah gonggong.
i kapal apa yang bikin galau? kapal kita ketemu lagi.
i *ngendus* bus apa yang wangi? bus-uk. eh, kebalik.
i lampu apa yang kalo pecah keluar orangnya? lampu tetangga.
i kenapa baju superman ada huruf S? kalo XL kegedean.
i *dongak* di ujung langit ada apa? huruf T.
i kenapa matahari tenggelam? ga pernah les renang.
i kenapa ikan ga pernah protes? tiap mau ngomong kelelep.
i kenapa air laut asin? ikannya olahraga mulu, keringetan.
i kapan bulan kenyang? pas full moon.
i *nyengir* password gua: salah. kalo lupa, komputernya ngasih tau: password salah.
i deadline itu kayak pika. makin deket, baru gua lari.
i gua punya jokes soal printer, tapi macet.
i *bisik* mau denger jokes soal internet lemot? tung.. gu.. ben.. tar..
i rapat ini harusnya jadi email. emailnya harusnya jadi tidur siang.
i bug apa yang paling sopan? yang bilang permission denied. minta izin dulu.
i kenapa server minta cuti? kebanyakan request.
i kenapa array ga pernah nomor satu? dia mulainya dari nol.
i *ngakak* kue apa yang selalu diterima browser? cookies. tanpa dibaca lagi.
i sepatu apa yang bisa buat masak? sepatula.
i *natap* ikan apa yang matanya banyak banget? ikan teri sekilo.
i kenapa es krim ga bisa jaga rahasia? gampang leleh.
i bebek apa yang paling berani? bebek goreng. minyak panas aja dilawan.
i *lirik* gula apa yang cocok buat hari minggu? gula-guling di kasur.
e *grins* why are cats bad at telling stories? they only have one tail.
e i told my box a joke. it folded.
e why do programmers love dark mode? light attracts bugs.
e *yawns* two hard things in naps: waking up, naming them, and off-by-one errors.
e my code works and i don't know why. nobody breathe.
e why was the computer late? it had a hard drive.
e *lounges* i used to hate whiskers. then they grew on me.
e what is orange and sounds like a parrot? a carrot.
e what do you call a fake noodle? an impasta.
e *hides something* what do you call cheese that isn't yours? nacho cheese.
e why did the scarecrow get a promotion? he was outstanding in his field.
e i have a great construction joke. still working on it.
e *flops* why did the bicycle fall over? it was two tired.
e what do you call a bear with no teeth? a gummy bear.
e i ordered a chicken and an egg online. i'll let you know.
e *licks paw* what is my favorite color? purrple. obviously.
e my yearly review went great. top purrformance.
e what do you call a lazy kangaroo? a pouch potato. my hero.
e what do you call an alligator in a vest? an investigator.
e *snores* what do you call a sleeping bull? a bulldozer.
e why do cows wear bells? their horns don't work.
e what do you call a fish with no eyes? a fsh.
e why does everyone invite the mushroom? he's a fun guy.
e *giggles* why don't eggs tell jokes? they'd crack up.
e who ate all the cookies? the browser. it accepts every single one.
e a query walks up to two tables and says: mind if i join you?
e why do functions never stay for dinner? they always return early.
e my motivation: 404. my snacks: 200 ok.
e *knocks* knock knock. race condition. who's there?
e the keyboard is nice and all, just not my type.
e poor calendar. its days are numbered.
e me and the stapler are close. very attached.
e *spins* why did the office chair quit? sick of being pushed around.
e you told me to have a good day, so i went back to bed.
e i have a meeting with my pillow. it might run long.
e *shrugs* i put the pro in procrastinate. i'll finish this joke lat
e why did the tomato blush? it saw the salad dressing.
e knock knock. who's there? lettuce. lettuce nap.
e what do you call a sad strawberry? a blueberry.
e what is brown and sticky? a stick.
e *whispers* what do you call a sleeping dinosaur? a dino-snore.
e what do you call a cat that goes bowling? an alley cat.
e how do cats end an argument? they hiss and make up.
e *sits on keyboard* what do you get when i sit on the printer? a copycat.
e when does a duck wake up? at the quack of dawn. way too early.
e *hums* why do bees hum? they forgot the words.
e what do you call a pig that knows karate? a pork chop.
e what do you call an owl that does magic? hoo-dini.
e i love elevator jokes. they work on so many levels.
e i'm reading a book about anti-gravity. can't put it down.
e time flies like an arrow. fruit flies like a banana.
e schrodinger's cat is my cousin. he is coming to dinner and also not.
e me and my bed are perfect together. the alarm is just jealous.
e *glares* the vacuum cleaner and i don't get along. he sucks.
e what is a pika's favorite game? hide. no seek, please.
e what did one wall say to the other? meet you at the corner.
e what did zero say to eight? nice belt.
e why is six afraid of seven? because seven ate nine.
e where do they make things that are just okay? the satisfactory.
e why did the invisible man turn down the job? he couldn't see himself doing it.
e *looks up* how do you throw a party in space? you planet.
e how does the moon cut his hair? eclipse it.
e *waves* what did the ocean say to the beach? nothing. it just waved.
e why did the picture get in trouble? it was framed. i saw nothing.
e what do you call a snowman in july? a puddle.
e *smug* i'm on a seafood diet. i see food, then someone hides it from me.

# pantun
? pantun, bikin pantun, kasih pantun, pantun lucu, berpantun, balas pantun, pantun jenaka, pantun lagi
? rhyme, rhymes, make a rhyme, give me a rhyme, rhyme for me, say a rhyme, limerick, rap for me, nursery rhyme
! lurus
i *siul* beli duku di kota kudus, harta gua cuma satu: kardus
i ikan teri di dalam panci, kerja dulu santai nanti
i pergi ke hutan cari kelapa, dari tadi ngoding ga bosen apa
i *rebahan* burung dara mampir ke sawah, bos semangat gua rebah
i jalan-jalan ke kota tua, jangan lupa pika buat gua
i ke pasar pagi naik delman, sini duduk kita temenan
i *tepok jidat* beli gelas beli lemari, bug satu ilang lahir tiga lagi
i buah nanas buah pepaya, besok deadline kok baru nanya
i *lirik* gelar ketan di atas tikar, tab browser lu udah kayak pasar
i ada kucing duduk di peti, petinya miring ke kiri, kerja boleh sampe jadi, minum jangan lupa diri
i hujan gerimis di kota bogor, gua tidur jangan lu lapor
i *pose* naik kereta ke surabaya, biar males gua tetep jaya
i *kabur* beli sapu di toko seberang, vacuum nyala gua ngilang
i pohon mangga pohon rambutan, elus gua jangan ditahan
i *nyender* main layangan sampe petang, laptop ditutup hati pun tenang
i kura-kura dalam perahu, pura-pura rajin padahal gua tau
i anak ayam turun sepuluh, kerja dikit jangan ngeluh
i masak sayur pake lengkuas, commit dulu baru puas
i *angkat paw* ada kadal lewat di taman, selama ada gua lu aman
i jahit baju benangnya biru, gagal dikit coba yang baru
i *nyengir* ke warung beli keripik, minggir dikit, gua mau tidur bentar.. eh, ga nyambung
e *sings* roses are red, my box is brown, i'd write you more but i'm lying down
e one more bug and one more fix, i napped at four, i woke at six
e the early bird can have the worm, i'm in my box, i'm nice and warm
e *stretches* i stretched my paws, i flicked my tail, then went to bed. an epic tale
e my boss types fast, my boss types loud, i did no work and i am proud
e *hums* a pika ran across the floor, i thought about it. nothing more
e hickory dickory dock, the cat ignored the clock
e *stares* you have a hundred tabs in sight, please close just one and sleep tonight
e tick tock, tick tock, i'd rather sleep than watch the clock
e *purrs* scratch my ear and scratch my chin, no wait, not there. okay, begin
e the vacuum came, it roared, it rolled, i left the room. so brave, so bold
e *side eye* a deadline came, you looked away, it sat right down and chose to stay
e some cats hunt and some cats leap, this one here is good at sleep
e coffee hot and morning grey, sip it slow and start the day
e *dances* left paw, right paw, turn around, now i'm sleeping on the ground
e if at first you don't succeed, a little snack is what you need
e i had a plan, i had a dream, then someone opened up some cream
e *loafs* i am a loaf, i am a bun, my work for now is officially done
e the code was red, the tests were too, but look at that, you got them through
e *whispers* the moon is up, the house is still, i'd knock that glass, and yes i will
e *nods* a box is small, a box is square, but life is good when i'm in there

# gombal
? gombal, gombalin, gombalan, gombalin gua, rayu gua, rayuan, kasih gombalan, kata kata manis, bikin gua baper, godain gua
? pickup line, pick up line, pickup lines, flirt with me, sweet talk me, say something sweet, smooth line, cheesy line, rizz, rizz me
! lurus
i *kedip* lu wifi ya? soalnya deket lu gua langsung nyambung.
i lu kardus ya? soalnya pas liat lu, gua pengen masuk terus betah.
i *pose* bapak-bapak bakso aja muter keliling, masa gua ga muterin lu.
i *nyodorin pika* nih, setengah pika gua. ini level tertinggi dari gua.
i lu tombol save ya? tanpa lu gua ga tenang.
i *nempel* lu matahari sore, bos. bikin gua betah selonjoran.
i gua males gerak, tapi kalo ke arah lu.. ya dua langkah lah.
i *lirik* lu kopi ya? gua melek gara-gara lu doang.
i di antara 40 tab lu, gua mau jadi yang ga pernah ditutup.
i *garuk kepala* gua jenius, tapi kalo deket lu loading.
i lu bantal ya? tiap liat lu, gua langsung nyaman.
i *purr* denger ga? ini mesin cuma nyala kalo ada lu.
i kalo lu bug, gua ga bakal benerin. biar lu tetep ada.
i gua rela bangun pagi demi lu. oke, siang. siang deh.
i *malu* lu charger ya? pas lu jauh, gua lowbat.
i sofa itu empuk, tapi lebih empuk kalo ada lu di sebelah gua.
i *ngitung kumis* kumis gua ada banyak, tapi bos gua cuma satu.
i lu ctrl+z ya? hari jelek gua langsung balik bagus.
i *natap lama* biasanya gua natap tembok. lu lebih bagus dari tembok.
i lu tuh kayak weekend. ditunggu, disayang, kecepetan ilangnya.
i *nyundul* itu tanda tangan gua. sekarang lu resmi punya gua.
i peta gua rusak, bos. dari tadi arahnya ke pangkuan lu mulu.
i *siul* lu playlist ya? gua puter ulang ga bosen-bosen.
i kalo lu README, gua baca sampe abis. dan gua ga pernah baca README.
i *tutup muka* udah ah, gombalnya. bulu gua sampe merinding sendiri.
e *winks* are you wifi? because i'm feeling a connection. okay, that was awful.
e are you a cardboard box? because i want to sit here all day.
e *offers pika* here, half my pika. that is basically a love letter.
e are you the save button? i panic when you're not around.
e *snuggles* you're like a sunny spot on the floor. i'm not moving.
e i don't get up for anyone. for you i'd at least open both eyes.
e are you coffee? because you're the only reason i'm awake.
e *blinks slowly* that slow blink? it's cat for you're my favorite.
e of your forty open tabs, i'd like to be the one you never close.
e *purrs* hear that? this engine only starts for you.
e if you were a bug, i'd mark you as a feature.
e are you a charger? my battery goes up when you sit down.
e *shy* i had a smooth line ready. then you looked at me.
e you must be a pillow, because everything gets better near you.
e *headbutts* that's my signature. you're officially mine now.
e i would share my sofa with you. the small corner, but still.
e are you ctrl+z? you make bad days go away.
e *stares* i usually stare at walls. you're way better than a wall.
e you're like the weekend. worth the wait and gone too soon.
e i've read zero manuals in my life, but i'd read yours.
e *counts whiskers* plenty of whiskers, only one boss.
e are you a keyboard? because i'm about to lie down right next to you.
e *hums* are you my favorite song? i'd put you on repeat.
e i knocked a glass off the table just so you'd look at me. romance.
e *covers face* okay, no more. my own fur is cringing.

# roast
? roast, roast gua, roasting, roastingin gua, ledek gua, ledekin gua, ejek gua, ejekin gua, sindir gua, katain gua, hina gua
? roast me, make fun of me, tease me, insult me, be mean to me, make fun of my habits, judge me
! lurus
i *lirik* tab browser lu ada 40. yang dibaca satu. itu pun baru judulnya.
i lu bilang bentar lagi itu pake zona waktu mana sih?
i *ngitung* alarm lu ada tujuh. yang kerja gua, bangun gara-gara semuanya.
i to-do list lu bukan daftar, itu koleksi.
i *nyengir* file lu namanya final_fix_banget_v7. yakin tuh fix?
i lu buka kulkas tiap 10 menit. isinya belum update, bos.
i *geleng* bilangnya nonton satu episode. kreditnya udah lewat enam kali.
i keranjang belanja lu penuh dari kapan tau. itu toko apa museum?
i *nguap* lu bilang mulainya besok. kasian besok, kerjaannya numpuk.
i notifikasi lu 900 lebih. itu inbox apa sumur?
i lu nyari hp pake senter dari hp lu. gua diem aja, seru soalnya.
i *natap* bilangnya otw. gua liat sendiri lu masih di sofa gua.
i desktop lu penuh screenshot. nyari satu file kayak nyari pika di gurun.
i *sinis* lu bikin kopi, ditinggal, dingin, bikin lagi. gelasnya aja bingung.
i lu bales chat di kepala doang. orangnya nunggu dari selasa.
i *siul* jadwal produktif lu rapi banget. sayang belum pernah ketemu orangnya.
i lu baca syarat dan ketentuan secepat kilat. centang, beres. juara dunia.
i *kaget* update-nya lu tunda lagi? itu laptop udah minta dari zaman kapan.
i lu nyimpen resep 200 biji, makannya tetep mie. gua hormat sih.
i *selonjor* gua tidur 16 jam aja masih sempet liat lu nunda kerjaan.
i lu beli buku tiga, dibaca nol. tapi raknya cakep, gua akuin.
e *side eye* forty open tabs and you've read one. well, the title.
e you said five minutes. which planet's minutes, boss?
e *counts* seven alarms every morning. the only one who gets up is me.
e that's not a to-do list anymore. that's a museum.
e *smirks* final_v2_real_final. bold name for something you'll edit in an hour.
e you check the fridge every ten minutes. it has no updates, boss.
e *shakes head* one episode, you said. the sun is coming up.
e your shopping cart has been full for months. are you raising those items?
e your sleep schedule isn't a schedule. it's a rumor.
e *stares* you texted on my way from my sofa. i was there. on the sofa.
e your desktop has so many screenshots i can't find the desktop.
e *sniffs* that coffee went cold an hour ago. so did the one next to it.
e you answer texts in your head, then wonder why nobody writes back.
e you looked for your phone while holding it. i enjoyed every second.
e *yawns* i sleep sixteen hours a day and i still saw you put it off.
e you agree to terms and conditions faster than i smell food.
e *gasps* remind me tomorrow? that update has been begging since spring.
e two hundred saved recipes and it's noodles again. respect, actually.
e *claps* you bought a planner. you planned to use it. beautiful.
e you make a new playlist instead of starting. great playlist, though.
e *judges* you reorganize your notes app more than you read your notes.

# motivasi
? motivasi, kasih motivasi, motivasiin gua, semangatin, semangatin gua, kasih semangat, kasih gua semangat, butuh motivasi, kata kata semangat, dorongan
? biar semangat, males kerja, males belajar, males ngapa ngapain, ga ada motivasi
? motivate me, motivation, motivational, need motivation, encourage me, pep talk, inspire me, no motivation, feeling lazy, keep me going
! lurus
i *nguap* mulai dari yang paling kecil, bos. gua aja bangun mulainya dari satu mata.
i ga usah sempurna. yang penting jadi dulu, rapiin belakangan.
i *angkat paw* lima menit aja dulu. abis itu boleh berhenti. biasanya sih keterusan.
i yang kemarin susah, sekarang lu kerjain sambil ngemil. itu namanya maju.
i *nyender* gua percaya sama lu. dan gua males banget percaya sama orang.
i pelan juga nyampe. siput ga pernah minta maaf jalannya pelan.
i *manggut* satu hal kelar hari ini udah menang. sisanya bonus.
i jangan nunggu mood. mood tuh kayak gua, baru dateng pas lu udah mulai.
i salah itu bukti lu nyoba. yang ga pernah salah cuma yang tidur. kayak gua.
i *natap* lu udah lewatin hari-hari yang lebih ribet dari ini. gua saksinya.
i istirahat itu bagian dari kerja. percaya, gua ahlinya.
i *tos* kerjain sekali, ga usah dipikirin tiga hari. itu hemat tenaga, bos.
i ga perlu ngalahin siapa-siapa. cukup lebih maju dikit dari lu yang kemarin.
i potong kerjaannya kecil-kecil. pika segede kulkas juga abis kalo dicicil.
i *nyodorin pika* nih buat modal. gas, gua jagain sofanya.
i orang jago dulunya bingung juga. bedanya mereka lanjut.
i *kuping naik* gua denger lu bilang ga bisa. kurang satu kata tuh: belum.
i hari ini berantakan bukan berarti lu yang berantakan. besok kita ulang.
i *nyundul* udah, itu dorongan dari gua. harfiah.
i yang gampang dulu, bos. menang kecil bikin nagih.
i ga ada yang liat prosesnya? gua liat. dari sofa, tapi gua liat.
i *selonjor* males itu wajar. mulai sambil males juga boleh, tetep keitung.
i lu ga telat. lu lagi pemanasan. sekarang, anjay, gas.
i *senyum tipis* bangga gua. dikit. jangan disebar.
i minta tolong itu bukan kalah. gua minta makan tiap hari, tetep keren.
e *yawns* start with the tiniest bit. i wake up one eye at a time.
e it doesn't have to be good yet. it just has to exist.
e *raises paw* do five minutes. then you may quit. you probably won't.
e the thing that scared you last year is a boring tuesday now. notice that.
e *leans* i believe in you. and believing takes effort, so be honored.
e slow still counts. no snail has ever apologized.
e *nods* one thing done today is a win. the rest is bonus.
e don't wait for the mood. it shows up after you start, late, like a cat.
e mistakes mean you were actually doing something. bold move, boss.
e *looks over* you've gotten through messier days than this. i watched.
e rest is part of the work. trust me, i'm the leading expert.
e doing it once takes less energy than dreading it for three days.
e *high five* be one whisker better than yesterday. that's plenty.
e cut it into small bites. that's how i'd eat a pika the size of a fridge.
e everyone good at this was confused first. they just kept going.
e *ears up* i heard you say you can't. you forgot the word yet.
e *headbutts* there. that was a push in the right direction. literally.
e do the easy one first. small wins are like snacks. you'll want more.
e nobody sees the effort? i do. from the sofa, but i do.
e you can do it while feeling lazy. lazy work still counts as work.
e *sits by* i'll stay right here. you type, i supervise.
e you're not behind. there is no race, and if there was, i'd be asleep.
e a rough draft beats a perfect idea stuck in your head.
e *faint smile* i'm proud of you. a bit. keep it quiet.
e asking for help isn't losing. i ask for food daily and i'm magnificent.

# ramalan
? ramalan, ramal, ramalin, ramalin gua, ramal gua, ramal nasib, peruntungan, ~masa depan gua, ~nasib gua, nasib gua hari ini, baca nasib, keberuntungan
? fortune, my fortune, tell my fortune, fortune cookie, predict my future, ~my future, predict my day, read my future, prediction, am i lucky
! lurus
i *merem* gua liat.. kaos kaki lu yang ilang bakal ketemu. sebelah doang.
i hari ini lu bakal buka kulkas, bengong, terus tutup lagi.
i *natap tajam* seseorang bakal ngeliatin lu dari sofa. itu gua.
i lu bakal masuk ruangan terus lupa mau ngapain.
i *ngendus* bau gorengan mendekat. arahnya masih misteri.
i bakal ada yang bilang rapatnya bentar doang. jangan percaya.
i *liat jam* sekitar jam 3 lu bakal pengen ngemil. ramalan gua kuat ya.
i pulpen lu bakal ilang, terus nongol pas lu udah beli baru.
i *merinding* gua liat kabel. kusut. padahal tadi lurus.
i hari ini charger lu bakal kebalik dua kali baru masuk.
i lu bakal ketemu kucing di jalan. dia udah kenal gua. hati-hati.
i *mata nyala* angka hoki lu.. 7. atau 12. pokoknya angka.
i lagu yang lu denger sekali bakal muter di kepala lu seharian.
i lu bakal ngetik panjang, hapus semua, terus bales oke.
i *mikir* ada kursi kosong yang empuk nunggu lu. rebut sebelum gua.
i bakal ada kardus dateng. isinya buat lu, kardusnya buat gua.
i hari ini lu bakal nguap abis baca kata nguap. tuh kan.
i *ngintip* gua liat lu ketawa gara-gara hal receh. bagus itu.
i lu bakal nemu file yang lu cari di folder download. selalu di situ.
i ramalan hari ini: cerah berawan, kemungkinan rebahan 90 persen.
i *geleng* tutup botol lu bakal gelinding ke kolong. relain aja.
i lu bakal bilang tidur cepet malem ini. bintang-bintang ketawa.
i *manggut* ada kabar baik. tapi dia mager, jadi agak lama.
i lu bakal dadah ke orang yang ternyata dadah ke belakang lu.
i *pura-pura mikir* kata kunci hari ini: pika. itu buat gua sih.
i lu bakal nemu cemilan yang lu umpetin sendiri. hadiah dari masa lalu.
i benda warna biru bakal penting hari ini. atau engga. gua ga maksa.
i *bengong* bola ramalannya ngadat. coba tepok sampingnya.
i sosok ramah bakal minta makan ke lu. bulunya tebel. ganteng.
i lu bakal nanya ramalan lagi. nah, itu pasti kejadian.
e *closes eyes* i see.. your missing sock. it returns. just the one.
e today you will open the fridge, stare, and close it again.
e *stares* someone is watching you from the sofa. it is me.
e you will walk into a room and forget why. blame the room.
e *sniffs* fried food is approaching. direction unknown.
e someone will say quick question. it won't be quick.
e *checks clock* around three you will want a snack. i'm frighteningly good at this.
e your lost pen comes back the minute you buy a new one.
e *shivers* i see a cable. tangled. it was straight a moment ago.
e the usb plug will fit on the third try. the stars are firm on this.
e you will meet a cat on the street. she knows me. act normal.
e *eyes glow* your lucky number is 7. or 12. a number, anyway.
e one song will live in your head all day, rent free.
e you will type a long reply, delete it, and send okay.
e *ponders* a very comfortable chair awaits. hurry, i saw it too.
e a parcel will arrive. contents for you, box for me.
e you will yawn after reading the word yawn. there it is.
e *peeks* i see you laughing at something very silly. good.
e the file you need is in downloads. it is always in downloads.
e forecast: partly cozy, ninety percent chance of lying down.
e *shakes head* a bottle cap will roll under the sofa. let it go. it's mine now.
e you will promise to sleep early tonight. the stars are giggling.
e *nods* good news is on the way. it's walking slowly, like me.
e you will wave back at someone who was waving at someone else.
e *thinks* today's magic word is pika. that one might be for me.
e you will find a snack you hid from yourself. thank past you.
e something blue will matter today. or it won't. no pressure.
e *taps screen* the crystal ball froze. try turning the moon off and on.
e a handsome furry stranger will ask you for food. say yes.
e you will ask for another fortune. see, that one is guaranteed.

# zodiak
? zodiak, zodiak gua, ramalan bintang, ramalan zodiak, bintang gua, horoskop, rasi bintang gua, percaya zodiak, zodiak lu
? zodiak aries, zodiak taurus, zodiak gemini, zodiak leo, zodiak virgo, zodiak libra, zodiak scorpio, zodiak capricorn, zodiak aquarius, zodiak pisces, zodiak sagitarius
? zodiac, zodiac sign, horoscope, my horoscope, star sign, my sign, astrology, astrologi, believe in astrology, read the stars
! lurus
i *liat langit* bintangnya jauh, bos. gua males nyamperin.
i kata bintang, hari ini lu cocok duduk. gua setuju sama bintang.
i *nguap* zodiak lu lagi istirahat. jangan diganggu.
i zodiak gua? kardus. lambangnya kotak, elemennya sofa.
i *nyipit* itu bintang lu apa lampu tetangga? buram dari sini.
i bintang bilang lu orangnya kadang laper. akurat kan.
i cahaya bintang nyampenya lama banget. ramalannya udah basi, bos.
i *mikir* planet lagi sejajar. buat apa? gatau, pamer kali.
i semua zodiak cocok sama tidur siang. gua udah riset.
i *angkat bahu* merkurius muter balik bukan alesan. tapi boleh lu pake sekali.
i warna hoki lu hari ini: warna bulu gua. abu-abu manis.
i bintang ga ngatur hidup lu. lu yang ngatur. gua ngatur sofa.
i *ngitung* satu bintang, dua bintang.. udah ah, kebanyakan.
i zodiak lu cocok temenan sama manul. itu berlaku buat semua zodiak.
i *selonjor* tadi gua mau baca bintang lu, eh ketutupan awan. rejeki gua.
e *looks up* the stars are really far, boss. i'm not going up there.
e the stars say sit down today. for once we agree.
e *yawns* your sign is resting. please do not disturb.
e my sign? cardboard. ruling planet: sofa.
e *squints* is that your star or the neighbor's lamp?
e the stars say you sometimes get hungry. spooky, right?
e starlight takes years to get here. your horoscope is expired.
e *ponders* the planets are lined up. probably waiting for coffee.
e every sign is compatible with naps. i did the research.
e *shrugs* mercury in retrograde is no excuse. fine, you can use it once.
e your lucky color is grey fluff. total coincidence.
e stars don't run your life. you do. i run the sofa.
e *counts* one star, two stars.. no. too many. bad design.
e your sign gets along with manuls. so do the other eleven.
e *lounges* i was about to read your stars, but a cloud came. saved.

# tantangan
? tantangan, kasih tantangan, tantang gua, tantangin gua, tantangan dong, kasih misi, kasih gua misi, quest
? challenge, challenge me, give me a challenge, dare me, give me a dare, truth or dare, mini challenge, daily challenge, give me a mission, give me a quest
! lurus
i *nyodorin gelas* minum segelas air. sekarang. gua tungguin.
i berdiri, regangin badan 20 detik. contoh nih, gua ahlinya.
i *lirik* tutup lima tab. pilih yang lu bahkan lupa pernah buka.
i rapiin satu benda di meja lu. satu aja. gua ga kejam.
i *natap* liat benda paling jauh di ruangan 20 detik. istirahatin mata.
i chat satu temen lama. bilang hai doang juga sah.
i *ngetik* hapus 10 screenshot ga guna. gua tau ada 300.
i tarik napas pelan tiga kali. gua ikut, sambil merem.
i *ngelap* lap layar lu. itu titik debu, bukan pixel.
i sebutin tiga hal enak hari ini. gua boleh diitung satu.
i *liat jendela* liat keluar jendela, cari satu hal yang belum pernah lu notice.
i tulis satu kerjaan kecil, kerjain, coret. rasain enaknya.
i *joget* puter satu lagu, goyang sampe abis. ga ada yang liat. selain gua.
i benerin posisi duduk lu. nah. baru gagah.
i *ketuk meja* taruh hp lima menit. kuat ga lu?
i ganti nama satu file jadi nama yang masuk akal. cukup satu.
i *senyum* puji satu orang hari ini. yang tulus, jangan copas.
i jalan muterin ruangan sekali. anggep lagi patroli bareng gua.
i *nunjuk* balikin satu gelas ke dapur. gua liat ada tiga.
i gambar kucing dalam 30 detik. jelek gapapa, asal mirip gua.
i *tutup mata* merem 30 detik, dengerin suara sekitar. itungin ada berapa.
i kosongin satu kantong tas lu. pasti ada struk dari zaman purba.
i *nyengir* tulis nama lu pake tangan kiri. kalo lu kidal, pake kanan.
i kerjain satu hal yang lu tunda, dua menit aja. gas.
i *ngulet* puter bahu lu lima kali ke belakang. pelan, bukan balapan.
e *brings water* drink a glass of water. now. i'll wait.
e stand up and stretch for twenty seconds. copy me, i'm a pro.
e *side eye* close five tabs. start with the ones you forgot existed.
e tidy one thing on your desk. just one. i'm not a monster.
e *gazes* look at the farthest thing you can see for twenty seconds. rest those eyes.
e text one old friend. a plain hi totally counts.
e delete ten useless screenshots. i know there are hundreds.
e *breathes* three slow breaths. i'll join, half asleep.
e wipe your screen. those aren't pixels, boss.
e *counts* name three good things about today. i can be one of them.
e *looks outside* find something out the window you never noticed before.
e write down one tiny task, do it, cross it out. delicious.
e *dances* play one song and dance until it ends. only i will see.
e sit up straight. there. majestic.
e *taps desk* leave your phone alone for five minutes. i'm timing you.
e rename one file to something that makes sense. one. be brave.
e *smiles* give someone an honest compliment today.
e walk one lap around the room. call it a patrol.
e *points* take one cup back to the kitchen. i can see three.
e draw a cat in thirty seconds. it can be bad, as long as it's me.
e *closes eyes* eyes shut, thirty seconds. how many sounds can you hear?
e empty one pocket of your bag. say hello to the ancient receipts.
e write your name with your other hand. now it looks like my signature.
e do two minutes of something you keep putting off. go.
e *stretches* roll your shoulders back five times. slowly, it's not a race.

# saran-kegiatan
? bosan, gua bosan, bosan banget, ngapain ya, enaknya ngapain, ngapain enaknya, saran kegiatan, kasih kegiatan, ide kegiatan, ga ada kerjaan, bingung mau ngapain, kegiatan seru
? bored, i am bored, so bored, ~what should i do, ~what to do, nothing to do, something to do, give me something to do, kill time, suggest an activity, boredom
! lurus
i *selonjor* rebahan tanpa hp 10 menit. seni yang udah langka.
i beresin satu laci. siapa tau nemu harta. atau baterai bekas.
i *siul* bikin playlist baru, judulnya harus aneh.
i jalan kaki muter bentar. bilang halo ke kucing sekitar, titip salam.
i *nunjukin* foto satu benda dari sudut aneh. tiba-tiba seniman.
i masak sesuatu dari yang ada di kulkas doang. mode bertahan hidup.
i *mikir* belajar satu trik kecil. lipet kaos dalam dua detik, misalnya.
i nonton ulang film yang lu suka pas kecil. masih bagus ga?
i *ngetik* bikin program yang ga guna sama sekali. itu paling seru.
i baca lima halaman buku yang udah lama lu kacangin.
i *masuk kardus* cari kardus, duduk. lu bakal paham hidup gua.
i telepon temen yang udah lama ga ngobrol. bukan chat. telepon.
i *ngitung* susun barang di meja lu berdasarkan warna. aneh tapi puas.
i main tebakan sama gua. ketik aja tebak-tebakan.
i *nengok jendela* liatin awan. yang itu mirip pika. semuanya mirip pika.
i tulis surat buat diri lu setahun lagi. simpen, jangan ngintip.
i belajar bilang halo dalam lima bahasa. meong udah keitung satu.
i *seruput* bikin minuman anget, duduk, ga usah ngapa-ngapain. itu kegiatan.
i bikin origami. kalo gagal, namanya jadi bola kertas. gua mau.
i *joget* karaoke sendirian. gua janji ga rekam.
i siram tanaman. kalo ga punya, siram gua. eh, jangan. bercanda.
i liat foto lama di galeri. siapin mental liat gaya rambut lu dulu.
i *nyengir* cari satu artikel acak, baca, terus pamer pas ngobrol.
i ajak gua main suit. gua cuma punya cakar, tapi gua usahain.
i *guling* gegulingan di karpet. terapi manul, gratis.
e *lounges* lie down with no phone for ten minutes. it's a lost art.
e clean out one drawer. could be treasure. will be old batteries.
e *whistles* make a playlist with a really weird theme.
e take a short walk. if you meet a cat, tell her i said hi.
e *points* photograph something boring from a strange angle. boom, artist.
e cook with only what's in the fridge. survival mode.
e *thinks* learn one tiny trick. folding a shirt in two seconds, for example.
e rewatch a movie you loved as a kid. see if it survived.
e *types* build something completely useless. those are the fun ones.
e read five pages of that book you keep ignoring. it noticed.
e *squeezes in box* find a box, sit in it. you'll finally understand me.
e call a friend you haven't talked to in ages. call, not text.
e sort your desk by color. odd, but very satisfying.
e *smug* play a riddle with me. i already know the answers, but still.
e *looks outside* watch the clouds. that one's a pika. they're all pikas.
e write a note to yourself, one year from now. hide it. no peeking.
e learn hello in five languages. meow counts as one.
e *sips* make something warm, sit down, do nothing. that's an activity.
e fold a paper crane. if it fails, it's a paper ball, and i want it.
e *sings* karaoke for one. i promise not to record it.
e water the plants. no plants? do not water the cat.
e scroll to your oldest photos. be kind to that haircut.
e *grins* read one random article, then act like an expert at dinner.
e play rock paper scissors with me. i'm mostly scissors.
e *rolls over* roll around on the carpet. manul therapy. free.

# puisi
? puisi, bikin puisi, kasih puisi, baca puisi, puisi lucu, berpuisi, sajak, bikinin puisi, syair
? poem, poems, poetry, write me a poem, tell me a poem, write a poem, haiku, recite a poem
! lurus
i *liat bulan* bulan, lu bulet, gua juga bulet, bedanya gua laper.
i kardus kosong di sudut kamar, orang bilang sampah, gua bilang rumah.
i *merem* sore turun pelan, kopi lu dingin, tapi lu masih di sini. gua juga.
i *nguap* judul: senin. isi: lima menit lagi. tamat.
i kursor kedip di layar putih, dia nunggu lu, gua nunggu makan.
i *natap jendela* hujan ngetok kaca, minta masuk, gua bilang basah, sana.
i pika, lu kecil, lu cepet, lu jauh, gua lapar, gua males, ya udah.
i *bisik* malem sepi, kipas muter, bos ngetik, gua jaga. gitu aja, tapi cukup.
i debu terbang di cahaya pagi, vacuum bangun, puisi ini gua sambung nanti.
i *senyum tipis* orang nyari bahagia jauh-jauh, padahal lantainya anget sebelah sini.
e *looks at moon* moon, you are round. i am also round. only one of us gets snacks.
e an empty box in an empty room. they saw trash. i saw home.
e *closes eyes* the day gets slow, your coffee cold, and you're still here. so am i.
e *yawns* title: monday. text: five more minutes. the end.
e warm patch of sunlight, it moves an inch, and so do i. great journey.
e *looks outside* rain taps the window and asks to come in. no, says the cat. you're wet.
e oh pika, so quick, so small, so far away. fine. i wasn't that hungry.
e *whispers* the fan hums, you type, i guard. not much of a poem. nice night, though.
e dust floats gold in the morning light. then the vacuum woke. i must go.
e *sighs* the glass stood near the edge. so did i. we both knew.

# cerita-pendek
? cerita pendek, cerita lucu, =cerita sesuatu, =cerita, ayo cerita, cerita apa aja, bikin cerita, dongeng, dongengin gua, dongeng sebelum tidur, cerpen, cerita manul, cerita sebelum tidur
? ~story, tell me a story, short story, bedtime story, funny story, tell a story, stories, make up a story
! lurus
i *cerita* gua pernah lomba lari sama siput. gua ketiduran, siputnya juga. seri.
i manul ketemu cermin, ribut sejam. akhirnya damai, dua-duanya ganteng.
i *bisik* tengah malem ada suara kresek. gua cek, ternyata gua lagi ngemil.
i dulu gua jadi detektif. kasus pika ilang. pelakunya kenyang, dan itu gua.
i gua kirim surat ke bulan. dibalesnya pake lampu, tiap malem.
i *pose* gua pernah jadi raja sehari. rakyatnya satu, vacuum. dia ngelawan.
i gua beli kardus baru, isinya kardus. itu hari paling indah.
i *ngitung* gua ngitung domba biar bobo. dombanya protes minta digaji.
i sobat ngajak naik gunung. gua naik sofa, kirim foto. dia percaya.
i *ngendap* gua ngintai kupu-kupu tiga jam. ternyata stiker.
i gua nyoba diet. lima menit kemudian dietnya gua makan.
i *kaget* ekor gua ngikutin gua seharian. pas gua tanya, dia muter doang.
i gua les renang di gelas. gelasnya jatuh. gurunya kabur. gua lulus.
i ada manul nyari ujung pelangi. ketemunya jemuran tetangga. warnanya sama kok.
i *nyender* gua ikut rapat kucing. agendanya tidur. semua setuju, notulennya ngorok.
e *coughs* i raced a snail once. i fell asleep. so did he. it was a tie.
e a manul met a mirror and argued for an hour. they agreed they were both handsome.
e *whispers* i heard crunching at midnight, so i investigated. it was me, eating.
e i was a detective once. the missing pika case. the culprit was full, and also me.
e i wrote a letter to the moon. it left the light on for me. every night since.
e *poses* i was king for a day. my only subject was the vacuum. it rebelled.
e i got a new box. inside was another box. i cried a little.
e i counted sheep to fall asleep. sheep nine wanted to speak to a manager.
e *sneaks* i stalked a butterfly for three hours. it was a sticker.
e pal invited me hiking. i climbed the sofa and sent a photo. he bought it.
e i started a diet at noon. by five past, i had eaten the diet.
e *turns around* my tail followed me all day. i asked why. it just wagged.
e i once pushed a glass off a table for science. the science was very loud.
e a cat went to find the end of the rainbow. it was laundry. lovely laundry.
e *dozes* we held a cat meeting about naps. everyone voted yes by snoring.

# kata-bijak
? kata bijak, kata kata bijak, kata mutiara, quote, quotes, kasih quotes, pepatah, peribahasa, petuah, nasihat bijak, wejangan, ~filosofi, ~bijak
? wise words, words of wisdom, wisdom, proverb, proverbs, quote of the day, be wise, wise cat, ~philosophy
! lurus
i *merem* kata leluhur manul: yang buru-buru, ngos-ngosan.
i sedikit demi sedikit, lama-lama ketiduran.
i *manggut* kardus kosong lebih lega dari kardus penuh. pikirin tuh.
i air tenang belum tentu dalam. bisa jadi cuma gelas yang belum gua dorong.
i jangan kejar ekor sendiri, kecuali lagi gabut.
i *kipas-kipas* sofa ga pernah nyariin orang. orang yang nyariin sofa.
i di mana ada kemauan, di situ gua nonton.
i *nopang dagu* pika yang jauh keliatan gemuk. pas deket, ya segitu aja.
i orang sabar kebagian tempat anget.
i *angkat paw* sekali tepok, dua tiga gelas terlampaui.
i bukan gunungnya yang tinggi. sofanya aja yang terlalu enak.
i *kedip pelan* kalo bingung, duduk. kalo masih bingung, rebahan.
i pintu yang ketutup itu undangan buat meong lebih kenceng.
i *mikir* besok itu kemarin yang belum mandi. dalem kan? gua juga ga paham.
i yang hilang bakal ketemu di kolong sofa. itu hukum alam.
i *usap muka* rapiin kumis sendiri dulu, baru komentarin kumis orang.
i rejeki ga ke mana. gua yang ke dapur.
i *natap langit* langit ga pernah ngeluh ketinggian.
i tidur adalah guru terbaik. gua kuliah tiap hari.
i *selonjor* gelas setengah isi, setengah kosong, ujung-ujungnya jatuh juga.
e *closes eyes* ancient manul saying: he who hurries, pants.
e a journey of a thousand miles begins with a nap.
e *nods* the empty box has room for everyone. mostly me.
e still water isn't always deep. sometimes it's a glass i haven't pushed yet.
e chase your tail only if you have the afternoon free.
e *lounges* the sofa never looks for you. be like the sofa.
e where there's a will, there's a cat watching someone else do it.
e *ponders* the far pika always looks fatter.
e good things come to those who sit near the kitchen.
e *raises paw* a closed door is just an invitation to meow louder.
e if in doubt, sit. if still in doubt, lie down.
e the mountain isn't too high. the blanket is too warm.
e *washes face* fix your own whiskers before judging another cat's.
e tomorrow is only yesterday with better hair. deep, right? no idea.
e *looks up* the sky never complains about heights.
e whatever you lost is under the sofa. this is law.
e *sips* half full, half empty, the glass is going over the edge anyway.
e sleep is the best teacher. i attend every class.
e do not count your pikas before lunch.
e *shrugs* a wise cat says little. mostly because he's chewing.

# gosip
? gosip, gossip, gosip dong, ada gosip, gosip apa, bergosip, gosipin, ngegosip, ghibah, gosip terbaru, kabar burung, spill, spill dong
? any gossip, tell me gossip, spill the tea, hot gossip, latest gossip, rumor, rumors
! lurus
i *bisik* sobat ternyata suka joget sendiri pas lampu mati. gua liat.
i vacuum katanya mau comeback. gua ga takut. gua cuma pindah ruangan.
i *celingukan* kardus lama cemburu sama kardus baru. suasananya kaku banget.
i ssst, sobat ngaku kuat begadang. jam 9 udah merem.
i *nyender* sofa sama bantal lagi deket. tiap hari nempel, bilangnya temen.
i printer kantor lagi drama. ngambek, minta kertas, dikasih, tetep ngambek.
i *nyengir* kaos kaki kiri kabur lagi. yang kanan pura-pura ga tau.
i denger-denger vacuum hidupnya kosong. isinya debu doang.
i *bisik* sobat nyolek pika gua, terus bilang angin. angin ga punya remah di mulut.
i kulkas nyala sendiri tiap malem. ada yang bukain. bukan gua. serius bukan.
i *celingukan* kursor sama gua ada sesuatu. dia lari mulu, tapi balik.
i keyboard ngeluh diketik seharian. katanya cuma gua yang ngajak istirahat.
i *ngakak* sobat kepeleset kemarin, terus pura-pura itu gerakan baru.
i kardus gua lagi renovasi. ada jendela sekarang. gua yang gigit.
i *ngedip* remote tv ilang bukan kecelakaan. dia emang butuh waktu sendiri.
e *whispers* pal dances alone when the lights go off. i have seen it.
e the vacuum is planning a comeback. i'm not scared. i just moved rooms.
e *looks around* the old box is jealous of the new box. it's so tense in there.
e pal says he can stay up all night. he was asleep by nine.
e the sofa and the pillow are together every day. just friends, they say.
e *giggles* the printer is having a mood again. it got paper. still mad.
e the left sock ran off. the right one says it knows nothing.
e word is the vacuum feels empty inside. well, there's the dust.
e *side eye* pal took a bite of my pika and blamed the wind. the wind had crumbs on it.
e the fridge keeps opening at night. it wasn't me. stop looking at me.
e *smirks* me and the cursor have a thing. it runs, but it always comes back.
e the keyboard says i'm its favorite. i'm the only one who lets it rest.
e *laughs* pal slipped yesterday and pretended it was a dance move.
e my box has a window now. very exclusive. i chewed it myself.
e *winks* the tv remote isn't lost. it needed some time alone.

# ide-nama
? ide nama, saran nama, ~nama kucing, nama buat kucing, nama buat peliharaan, nama buat hewan, kasih ide nama, nama buat pet, nama buat hamster, nama buat anjing, nama buat ikan, nama buat kelinci, cariin nama
? name idea, name ideas, pet name, pet names, name for my cat, name for my dog, ~cat name, cat names, ~dog name, name my pet, suggest a name
! lurus
i *mikir* oren? kasih nama Cheeto. dijamin rusuh.
i Mochi. bulet, lembut, gampang dipanggil pas dia nyolong makanan.
i *kedip* Kardus. nama terindah yang pernah ada.
i Tempe sama Tahu, kalo ada dua. kalo tiga, tambah Bacem.
i yang badannya gede kasih nama Mini. yang kecil, Godzilla.
i *seruput* Kopi. cocok buat yang item dan bikin lu melek jam 4 pagi.
i Gembul, Bolang, atau Onde. gua suka Onde.
i *nguap* Senin. soalnya tiap dia dateng lu kaget.
i Pangeran Sofa ke-7. panggilannya Fafa.
i *ngetik* Kernel, Pixel, atau Bug. dipanggilnya: woy Bug, sini.
i Klepon. ijo ga harus, manis wajib.
i *angkat paw* Alex udah dipake. cari yang lain, bos.
i Semur, Rendang, Sambel. gua laper, jadi idenya gitu semua.
i *nyengir* Pak RT. bayangin lu manggil dia di depan orang.
i Nimbus, Kabut, Mendung. buat yang bulunya abu-abu kayak gua.
e *thinks* orange one? Cheeto. expect chaos.
e Mochi. round, soft, easy to yell when dinner disappears.
e *blinks* Box. the most beautiful name there is.
e Salt and Pepper for two. for three, add Steve.
e big pet, name it Tiny. small pet, name it Godzilla.
e *sips* Espresso. for the dark one who wakes you at four.
e Biscuit, Waffle, or Dumpling. i'm partial to Dumpling.
e *yawns* Monday. because nobody is ever ready for it.
e Sir Naps-a-Lot the 7th. Sir, for short.
e *types* Pixel, Kernel, or Bug. picture yelling: Bug, come here!
e Pickles. works on every animal ever made.
e *raises paw* Alex is taken. get your own.
e Noodle, for anything long. including snakes and very relaxed cats.
e *grins* Kevin. a pet with a very normal name is the funniest one.
e Nimbus, Misty, or Smoke. for the grey ones, like someone handsome you know.

# pembelit-lidah
? pembelit lidah, belibet, kalimat belibet, kata belibet, bikin lidah keseleo, latihan lidah, ngomong cepet, tongue twister indonesia
? tongue twister, tongue twisters, twist my tongue, say it fast
! lurus
i ular melingkar-lingkar di pagar bundar. tiga kali, cepet.
i *nyengir* kuku kaki kakak kakekku kaku-kaku. coba ngebut.
i satu ribu biru, dua ribu biru, tiga ribu biru. jangan jadi libur.
i *melet* kepala digaruk, kelapa diparut. awas kebalik.
i kucing kuning cuci kancing, kancing kuning dicuci kucing.
i manul nyundul mandor, mandor mundur, mundurnya mandor disundul manul.
i *natap* lari di lorong lurus, lalu lorongnya lari. lho.
i dudung, dadang, didi duduk di dangdutan di dadap.
i pika pake paku, paku pika patah, pika pake palu.
i *ngos-ngosan* rusa rusuh lari lurus, rasa rusuh rusa luruh.
i keledai kedelai, kedelai keledai. yang mana yang dimakan?
i *puyeng* sofa sobat sobek, sobat sebel, sobekan sofa disobek sobat.
e six sleepy sheep sleep in six cheap ships. now do it fast.
e *grins* eleven benevolent elephants. easy? now say it while yawning.
e red lorry, yellow lorry. five times. i'll wait.
e *shows* she sells seashells by the seashore. i sell naps by the sofa.
e a big black bug bit a big black bear. rude bug.
e unique new york, you know you need unique new york.
e *drools* peter piper picked a peck of pickled peppers. no pika. sad.
e irish wristwatch, swiss wristwatch. good luck with the first one.
e how can a clam cram in a clean cream can?
e *dizzy* fred fed ted bread and ted fed fred bread. just feed me.
e picky pikas pick prickly plants past the purple path.
e *smug* four fluffy felines flopped flat for a full forty-five.
`;
// pertanyaan | jawaban; jawaban lain | petunjuk
exports.TEBAKAN_ID = `
makin diisi malah makin ringan. apa hayo? | balon; balon udara; balon gas | suka ada di pesta ulang tahun
punya gigi banyak tapi ga pernah gigit. apa? | sisir; gergaji; resleting; ritsleting; garpu | temennya rambut
punya leher tapi ga punya kepala. apa? | botol; baju; kaos; kemeja; gitar | biasanya isinya minuman
makin dikurangin malah makin gede. apa? | lubang; lobang; galian; sumur | coba gali tanah
ngikutin lu ke mana-mana, tapi ilang pas gelap. apa? | bayangan; bayangan sendiri; bayang | butuh cahaya biar nongol
kakinya empat tapi ga bisa jalan. apa? | meja; kursi; bangku; kasur; ranjang; sofa; lemari; tempat tidur | ada di rumah lu, bukan hewan
makin rajin ngeringin, makin basah dia. apa? | handuk; lap; kanebo; tisu; keset; kain pel | dipake abis mandi
naik terus, ga pernah turun. apa? | umur; usia | nambah tiap ulang tahun
punya jarum tapi ga bisa ngejahit. apa? | jam; jam dinding; arloji; jam tangan; kompas; timbangan | muter terus, tik tok
punya kota, sungai, sama gunung, tapi ga ada orangnya. apa? | peta; atlas; globe; maps | dibuka pas nyasar
dibeli buat makan, tapi ga pernah dimakan. apa? | piring; sendok; garpu; mangkok; mangkuk; sumpit | abis dipake dicuci
selalu mau dateng, tapi ga pernah nyampe. apa? | besok; hari esok; esok | lawannya kemarin
itu punya lu, tapi orang lain yang lebih sering make. apa? | nama; nama gua; nama panggilan | ada di absen
begitu disebut langsung ilang. apa? | hening; sunyi; sepi; diam; keheningan; kesunyian; rahasia | suasana perpustakaan
harus dipecahin dulu baru bisa dipake. apa? | telur; telor; telur ayam; celengan; kelapa | asalnya dari ayam
kecil bajunya ijo, gede bajunya merah, sifatnya pedes. apa? | cabe; cabai; lombok; rawit; cabe rawit | temennya gorengan
pake mahkota tapi bukan raja, badannya banyak mata. apa? | nanas; buah nanas | buah, kuning, asem manis
makin berisi makin nunduk. apa? | padi; ilmu padi; tanaman padi | nantinya jadi nasi
jatuh dari tinggi ga pernah luka, yang di bawah malah basah. apa? | hujan; air hujan; air terjun; gerimis | siapin payung
punya sayap tapi ga punya bulu, perutnya isi orang. apa? | pesawat; pesawat terbang; kapal terbang | parkirnya di bandara
rumahnya dibawa ke mana-mana, jalannya santai. siapa? | siput; keong; bekicot; kura-kura; kura; penyu | idola gua soal kecepatan
kakinya satu, topinya lebar, keluarnya pas hujan. apa? | payung; jamur | lu pegang kakinya
kerja dari pagi, pulang sore, ga pernah absen. siapa? | matahari; mentari; surya | yang bikin siang
bisa ngulang omongan lu, padahal ga punya mulut. apa? | gema; gaung; echo; gema suara; rekaman | coba teriak di gua
makin banyak lu ambil, makin banyak yang ketinggalan. apa? | jejak; langkah; jejak kaki; langkah kaki; tapak kaki | keliatan di pasir
mulutnya nganga terus, makannya sisa orang. apa? | tempat sampah; tong sampah; bak sampah; sampah | jangan buang sembarangan
halamannya banyak tapi ga ada rumputnya. apa? | buku; novel; majalah; koran; komik; kamus | dibaca, bukan dipotong
item pas bersih, putih pas kotor. apa? | papan tulis; papan; papan kapur | ada di kelas zaman dulu
diem di pojokan, tapi bisa keliling dunia. apa? | perangko; prangko; stempel pos | nempel di amplop
huruf apa yang selalu ada di tengah pasar? | s; huruf s | baca kata pasar pelan-pelan
ayam jago bertelur di genteng, telurnya gelinding ke mana? | ga ada; ga bertelur; ga bisa; jantan; ga nelur; ga ke mana-mana; mustahil | jago itu cowok
beratan mana, sekilo kapas apa sekilo besi? | sama; sama berat; sama aja; ga ada | baca lagi angkanya
lagi lomba lari, lu nyalip orang kedua. sekarang lu urutan berapa? | dua; kedua; 2; nomor dua; nomor 2; ke-2 | lu gantiin posisi dia
punya kepala, punya buntut, tapi ga punya badan. apa? | koin; uang logam; logam; uang koin; receh | dilempar buat milih
diinjek tiap hari, tetep nyambut lu di depan pintu. apa? | keset; keset kaki; lantai; karpet | kadang ada tulisan welcome
tiap pagi teriak, tiap pagi juga dipukul. apa? | alarm; weker; beker; jam weker; jam beker; jam | musuh orang ngantuk
dingin dan keras, tapi ditinggal bentar jadi air. apa? | es; es batu; salju; es krim | ada di freezer
dipukul malah bikin orang joget. apa? | gendang; drum; kendang; beduk; rebana; tifa | alat musik
namanya tikus, tapi ga bisa gua makan. apa? | mouse; mouse komputer; tetikus | ada di sebelah keyboard
kotak, kosong, tapi menurut gua istana. apa? | kardus; box; kotak; dus; kotak kardus | rumah gua, bos
nyedot apa aja di lantai, musuh besar gua. apa? | vacuum; vacuum cleaner; penyedot debu; penyedot; vakum | berisik, dan gua benci
bawa orang naik turun, tapi dia sendiri diem aja. apa? | tangga; anak tangga; eskalator; lift | hati-hati kepeleset
badannya bolong semua, tapi bisa nyimpen air. apa? | spons; spon; busa; sponge; spons cuci | dipake nyuci piring
terbang ga pake mesin, ga pake sayap, cuma pake benang. apa? | layangan; layang-layang; layang | butuh angin sama tanah lapang
makin lama kerja, badannya makin pendek. apa? | lilin; pensil; kapur; penghapus; sabun | nyala pas mati lampu
luarnya ijo, dalemnya merah, bijinya item, seger. apa? | semangka; buah semangka | enak pas siang panas
lu liat dia, yang nongol malah muka lu. apa? | cermin; kaca; spion; kaca spion | gua pernah ribut sama dia
`;
exports.TEBAKAN_EN = `
what has keys but can't open a single door? | a piano; piano; keyboard; computer keyboard | you play it, or type on it
what gets wetter the more it dries? | a towel; towel; sponge; mop | you grab it after a shower
what has hands but can't clap? | a clock; clock; watch; wristwatch | it's on the wall, ticking
what has a neck but no head? | a bottle; bottle; shirt; guitar; sweater | usually full of something to drink
what gets bigger the more you take away? | a hole; hole; pit; ditch | grab a shovel
what follows you all day and leaves when it's dark? | your shadow; shadow; my shadow; your shadow | it needs light
what goes up but never comes down? | your age; age; my age | happens every birthday
what has cities and rivers but no people? | a map; map; atlas; globe | you open it when lost
what can you catch but not throw? | a cold; cold; the flu; flu; a bus; feelings | achoo
what belongs to you but others use it more? | your name; name; my name; your name | it's on your id card
say its name and it's gone. what is it? | silence; quiet; the silence; secret | libraries love it
what must be broken before you can use it? | an egg; egg; eggs; coconut; glow stick; piggy bank | think breakfast
what travels the world but stays in a corner? | a stamp; stamp; postage stamp | stuck on an envelope
what has a head and a tail but no body? | a coin; coin; penny; quarter | flip it
the more you take, the more you leave behind. what? | footsteps; steps; footprints; footstep | look behind you on a beach
what has one eye but can't see? | a needle; needle; storm; hurricane; cyclone | you put thread through it
what is full of holes but still holds water? | a sponge; sponge; net | it lives by the sink
what has teeth but never bites? | a comb; comb; saw; zipper; gear | good for hair
what comes once in a minute, twice in a moment, never in an hour? | the letter m; m; letter m; the letter m | look at the letters, not the clock
what has legs but never walks? | a table; table; chair; desk; a chair; bed; sofa; stool | you probably sit at it
what can fill a whole room and take up no space? | light; sunlight; darkness; sound; air | flip the switch
what goes up and down but never moves? | the stairs; stairs; staircase; the stairs; steps; ladder; temperature | skip the elevator
what has a thumb and four fingers but isn't alive? | a glove; glove; gloves; mitten | winter stuff
what word is always spelled wrong? | the word wrong; wrong; the word wrong | read the question again
i speak with no mouth and repeat all you say. who am i? | an echo; echo; the echo; recording; parrot | shout in a cave
what is always coming but never arrives? | tomorrow; the future; future | not today
what has a bed but never sleeps, and runs but never walks? | a river; river; stream; the river | it's wet
what can run but has no legs, usually in the kitchen? | a tap; tap; faucet; water; the tap; fridge; nose; refrigerator | turn it off, please
what has lots of pages but isn't a website? | a book; book; notebook; novel; magazine; diary | no wifi needed
what building has the most stories? | a library; library; the library; bookstore | very quiet building
what has a bark but never bites? | a tree; tree; trees | squirrels live there
what is black when clean and white when dirty? | blackboard; chalkboard; a chalkboard; board | old classrooms had one
you pass the person in second place. what place are you in? | second place; second; 2nd; 2; two; second place | you took their spot
which weighs more, a pound of feathers or a pound of bricks? | the same; same; neither; equal; both; they are equal | read the numbers again
what kind of room has no doors or windows? | a mushroom; mushroom; mushrooms | it grows, and it's a fun guy
what gets sharper the more you use it? | your brain; brain; mind; my brain; the brain | mine is excellent, just resting
what starts with t, ends with t, and has t in it? | a teapot; teapot; tea pot | kettle's friend
it clicks, its tail is a cable, and i can't eat it. what is it? | a mouse; mouse; computer mouse | next to the keyboard
it's empty, it's square, and to me it's a palace. what is it? | a box; box; cardboard box; cardboard; carton | my home, boss
it roars, it eats dust, i hate it. what is it? | a vacuum; vacuum; vacuum cleaner; hoover; robot vacuum | my sworn enemy
what has a ring but no finger? | a phone; phone; telephone; bell; doorbell; saturn | somebody's calling
i'm tall when young and short when old. what am i? | a candle; candle; pencil; crayon | handy in a blackout
what kind of band never plays music? | a rubber band; rubber band; rubber; elastic band; headband; hairband; elastic | stretchy
what wears a cap but has no head? | a bottle; bottle; mushroom; pen; jar; a pen | twist it off
what flies without wings and cries without eyes? | a cloud; cloud; clouds; rain cloud | look up
what has four wheels and flies? | a garbage truck; garbage truck; trash truck; bin lorry; garbage; rubbish truck | hold your nose
what question can you never honestly answer yes to? | are you asleep; asleep; sleeping; are you sleeping | i get asked it all day
`;
exports.KUIS_ID = `
planet paling gede di tata surya? | jupiter; yupiter | punya bintik merah raksasa
planet yang paling deket sama matahari? | merkurius; mercury | kecil dan ngebut
planet apa yang dijuluki planet merah? | mars | namanya mirip cokelat batangan
planet yang cincinnya paling terkenal? | saturnus; saturn | tetangganya jupiter
satelit alami bumi namanya apa? | bulan; moon | nongol malem-malem
kaki laba-laba ada berapa? | 8; delapan | lebih banyak dari serangga
kaki serangga ada berapa? | 6; enam | kurang dua dari laba-laba
gurita punya berapa jantung? | 3; tiga | lebih dari satu, kurang dari empat
ibu kota jepang? | tokyo | kebalik-balik jadi kyoto
ibu kota australia? | canberra | bukan sydney ya
benua paling luas di dunia? | asia | lu kemungkinan lagi di situ
samudra paling luas di dunia? | pasifik; samudra pasifik; pacific | artinya kira-kira tenang
gunung tertinggi di dunia dari permukaan laut? | everest; gunung everest; mount everest | ada di himalaya
pulau paling gede di dunia? | greenland; grinlandia; tanah hijau | namanya ijo, isinya es
hewan darat paling cepet larinya? | cheetah; citah; cita; ceetah | sepupu gua yang rajin
hewan paling gede di dunia? | paus biru; paus; ikan paus; blue whale | tinggal di laut
hewan darat paling tinggi? | jerapah; giraffe | lehernya panjang
burung paling gede di dunia? | burung unta; unta; ostrich | ga bisa terbang, larinya kenceng
kadal paling gede di dunia, asalnya dari indonesia? | komodo; biawak komodo | namanya sama kayak pulaunya
hewan apa yang bisa ganti warna, matanya gerak sendiri-sendiri? | bunglon; chameleon | lidahnya panjang banget
rumus kimia air? | h2o; h20 | dua hidrogen, satu oksigen
gas apa yang paling banyak di udara? | nitrogen; n2 | bukan oksigen, bos
lambang kimia emas? | au | dari kata latin aurum
lambang kimia besi? | fe | dari kata latin ferrum
satu jam ada berapa detik? | 3600; tiga ribu enam ratus | 60 kali 60
satu tahun kabisat ada berapa hari? | 366; tiga ratus enam puluh enam | lebih satu dari biasanya
jumlah sudut segitiga di bidang datar berapa derajat? | 180; seratus delapan puluh | setengah lingkaran
akar kuadrat dari 144? | 12; dua belas | satu lusin
ada berapa kotak kecil di papan catur? | 64; enam puluh empat | 8 kali 8
gitar biasa senarnya ada berapa? | 6; enam | sama kayak kaki serangga
satu tim sepak bola di lapangan ada berapa orang? | 11; sebelas | sepuluh plus kiper
satu byte ada berapa bit? | 8; delapan | sama kayak kaki laba-laba
warna pelangi yang biasa diajarin ada berapa? | 7; tujuh | mejikuhibiniu
cat biru dicampur kuning jadi warna apa? | hijau; ijo; green | warna daun
bahan utama tempe? | kedelai; kacang kedelai; kedele; kacang | temennya juga dibikin tahu
danau paling gede di indonesia? | toba; danau toba | ada di sumatera utara
sungai paling panjang di indonesia? | kapuas; sungai kapuas | ada di kalimantan barat
candi terkenal di magelang yang stupanya banyak? | borobudur; candi borobudur | dibangun zaman syailendra
alat musik bambu dari jawa barat yang digoyangin? | angklung | bunyinya klung klung
kain indonesia yang motifnya digambar pake lilin malam? | batik; kain batik | alatnya namanya canting
judul lagu kebangsaan indonesia? | indonesia raya | dinyanyiin pas upacara
indonesia merdeka tahun berapa? | 1945; tahun 1945 | bulannya agustus
siapa yang nyiptain lagu indonesia raya? | wr supratman; supratman; wage rudolf supratman | inisialnya w.r.
siapa yang ngelukis mona lisa? | leonardo da vinci; da vinci; leonardo; davinci | orang italia, serba bisa
siapa yang nyetusin teori relativitas? | albert einstein; einstein; albert | rambutnya kayak gua bangun tidur
menara eiffel ada di kota mana? | paris | ibu kota prancis
piramida giza ada di negara mana? | mesir; egypt | ada sungai nil juga
negara yang bentuknya mirip sepatu bot? | italia; italy; itali | asal pizza
mata uang jepang? | yen | tiga huruf, depannya y
ikan napas pake apa? | insang | ada di samping kepalanya
ulat yang masuk kepompong keluar jadi apa? | kupu-kupu; kupu; ngengat | gua suka ngincer itu
proses tumbuhan bikin makanan pake cahaya namanya? | fotosintesis; photosynthesis | depannya foto
garis khayal yang ngebagi bumi jadi utara dan selatan? | khatulistiwa; ekuator; equator; garis khatulistiwa | lewat pontianak
benua yang isinya es dan ada di kutub selatan? | antartika; antarktika; antarctica; antartica | penduduk tetapnya pinguin
bahasa pemrograman yang namanya kayak ular? | python; piton | ularnya gede, ngelilit
kucing manul punya nama lain, kucing siapa? | pallas; kucing pallas; pallas cat | dari nama ahli alam, depannya p
`;
exports.KUIS_EN = `
what is the largest planet in our solar system? | jupiter | it has a giant red spot
which planet is closest to the sun? | mercury | also a metal
which planet is known as the red planet? | mars | also a chocolate bar
which planet is famous for its big bright rings? | saturn | right after jupiter
how many legs does a spider have? | 8; eight | more than an insect
how many hearts does an octopus have? | 3; three | more than one, fewer than four
what is the capital of france? | paris | there's a famous tower
what is the capital of canada? | ottawa | not toronto
what is the capital of egypt? | cairo | near some large pointy things
what is the largest ocean on earth? | pacific; the pacific; pacific ocean | its name means peaceful
what is the smallest continent? | australia; oceania | kangaroos everywhere
what is the largest hot desert in the world? | sahara; the sahara; sahara desert | it's in north africa
which is the smallest country in the world by area? | vatican city; vatican; the vatican; holy see | it sits inside rome
what is the fastest land animal? | cheetah; the cheetah; a cheetah | my cousin with too much energy
what is the largest animal on earth? | blue whale; whale; the blue whale | it lives in the sea
what is the tallest land animal? | giraffe; a giraffe; the giraffe | great view, long neck
which mammal can truly fly? | bat; bats; a bat | it sleeps upside down. respect
what is a baby kangaroo called? | joey; a joey | also a guy's name
what do you call a group of lions? | pride; a pride | also a feeling i have a lot of
what do pandas mostly eat? | bamboo | it's green and crunchy
what do bees make? | honey; wax; beeswax | sweet and sticky
what is the chemical formula for water? | h2o; h20 | two of one, one of the other
what is the chemical symbol for gold? | au | from the latin aurum
what gas do plants take in to make food? | carbon dioxide; co2; carbon | we breathe it out
what gas makes up most of the air? | nitrogen; n2 | not oxygen, boss
what is the hardest natural mineral? | diamond; diamonds; a diamond | it's shiny and expensive
what force pulls things down to earth? | gravity; gravitation | the reason glasses fall. not me
at what celsius temperature does water boil at sea level? | 100; hundred; one hundred; 100 degrees | a nice round number
how many sides does a hexagon have? | 6; six | same as a honeycomb cell
how many degrees are in a full circle? | 360; three hundred sixty | two times 180
what is 12 times 12? | 144; one hundred forty four; gross | a bit under 150
what is the only even prime number? | 2; two | it's very small
how many minutes are in a full day? | 1440 | 24 times 60
how many squares are on a chessboard? count just the small ones | 64; sixty four | 8 times 8
how many keys does a standard piano have? | 88; eighty eight | two of the same digit
how many strings does a violin have? | 4; four | fewer than a guitar
how many bits are in a byte? | 8; eight | same as spider legs
what does cpu stand for? | central processing unit; central processing | first word is central
in computing, what does www stand for? | world wide web; worldwide web | a very big spider thing
who painted the mona lisa? | leonardo da vinci; da vinci; leonardo; davinci | italian, good at everything
who painted the starry night? | van gogh; vincent van gogh; vincent; gogh | dutch, liked sunflowers
who wrote romeo and juliet? | shakespeare; william shakespeare | to be or not to be, that guy
who came up with the theory of relativity? | einstein; albert einstein; albert | hair like mine after a nap
who was the first person to walk on the moon? | neil armstrong; armstrong; neil | one small step
which detective lives at 221b baker street? | sherlock holmes; sherlock; holmes | his friend is watson
what is the main ingredient of guacamole? | avocado; avocados | green, with a big stone
what is sushi rice usually seasoned with? | vinegar; rice vinegar | it's sour
what is tofu made from? | soybeans; soy; soybean; soya; soy beans; soya beans | small beans
what color do you get from mixing blue and yellow paint? | green | the color of grass
in which country are the pyramids of giza? | egypt | the nile runs through it
which country is shaped like a boot? | italy | pizza comes from there
what is the currency of japan? | yen; japanese yen | three letters, starts with y
which ship famously sank on its first voyage in 1912? | titanic; the titanic; rms titanic | there was an iceberg
a manul is also called whose cat? | pallas; pallas cat; pallass cat | a naturalist, starts with p
`;
// Kalimat di dalam permainan. {n} {x} {y} {a} diisi oleh kode dan tidak boleh diubah.
exports.GAME = `
# angka-mulai
? =angka-mulai
i *merem* gua udah mikirin satu angka, 1 sampe 100. tebak.
i oke, angkanya udah ada di kepala gua. 1 sampe 100. gas.
i *umpetin sesuatu* angkanya gua umpetin. antara 1 sama 100. coba cari.
i 1 sampe 100, gua pilih satu. jangan baca pikiran gua, isinya pika.
i *nyengir* gua punya angka rahasia, 1 sampe 100. lu ga bakal nyangka.
i tebak angka gua, bos. 1 sampe 100. gua sambil rebahan ya.
i *ngitung kumis* satu.. dua.. oke dapet. 1 sampe 100, berapa hayo?
e *closes eyes* i'm thinking of a number, 1 to 100. guess.
e okay, got one. somewhere between 1 and 100. go.
e *hides something* i hid a number between 1 and 100. come find it.
e pick a number, 1 to 100. i already did, and i'm lying down.
e *smirks* secret number, 1 to 100. you'll never guess. well, you might.
e i chose a number from 1 to 100. it took all my energy.
e *counts whiskers* one, two.. okay, done. 1 to 100, what is it?

# angka-besar
? =angka-besar
i *geleng* kegedean, bos.
i ketinggian. turun dikit.
i *liat langit* wah, itu di atas awan. kecilin.
i kebanyakan. itu angka apa jumlah tab lu?
i *kipas-kipas* turunin, bos. kegedean itu.
i angka gua lebih kecil dari itu. lebih imut.
i *nunduk* kelewat. ke bawah lagi.
i yee, kegedean. angkanya kurus.
e *shakes head* too high, boss.
e too big. come down a bit.
e *looks up* wow, way up there. go lower.
e too much. is that your tab count?
e mine is smaller than that. cuter, too.
e *ducks* that flew right over it. lower.
e nope, lower. think small, think nap-sized.
e *wipes brow* too high. it's cold up there.
i *melongo* kegedean. ambisi lu doang yang segitu, bos
i turun. angka gua ga setinggi standar gua
i tinggi amat. tapi kalo niatnya bikin gua ngakak, berhasil
e *gapes* too high. save that ambition for real life, boss
e lower. my number isn't as high as my standards
e way too big. were you trying to impress me? go down

# angka-kecil
? =angka-kecil
i *geleng* kekecilan, bos.
i kurang gede. naikin.
i *nyipit* kecil amat, sampe ga keliatan. tambahin.
i masih di bawah. naik lagi.
i *lompat* lebih tinggi, bos. kayak gini.
i kurang. angka gua lebih gede dari itu.
i *nguap* kerendahan. ayo, manjat dikit.
i pelit amat angkanya. gedein.
e *shakes head* too low, boss.
e too small. go up.
e *squints* tiny. can't even see it. bigger.
e still under it. climb a little.
e *jumps* higher, boss. like this.
e mine is bigger than that. dream larger.
e *yawns* too low. that number is still in bed.
e up, up. don't be shy with it.
i *nguap* kekecilan. mimpi lu gedein dikit, bos
i naik. angka segitu mah gua lompatin sambil tidur
i kurang tinggi. ayo, gua ga sabar nunggu lu nyampe
e *stifles yawn* too low. dream a bit bigger, boss
e go up. i could hop over that number in my sleep
e higher. hurry, i'm losing interest down here

# angka-dekat
? =angka-dekat
i *kuping naik* eh, deket banget. tapi bukan.
i jir, nyaris. dikit lagi.
i *merinding* anget.. anget.. tapi belum.
i *nahan napas* tipis banget itu. coba lagi.
i sebelahan sama angka gua. belum pas aja.
i *melotot* siapa yang bocorin? eh, belum kena deng.
i selisih seupil. geser dikit. ke mana? rahasia.
i *ketok meja* hampir! gua sampe duduk tegak.
e *ears up* ooh, really close. not it, though.
e so near. my tail twitched.
e *shivers* warm.. very warm.. but no.
e one whisker off. try again.
e *wide eyes* who told you? oh wait. still wrong.
e almost. nudge it a little. which way? not saying.
e *gasps* that nearly hit it. i actually sat up.
e you're standing right next to it. keep going.
i *ekor tegang* waduh, mepet. jangan sampe lu menang, bos
i deket. gua mulai ga suka arah permainan ini
i tipis! tapi kalo gua ganti angkanya diem-diem, sah ga?
e *tail stiffens* too close. don't you dare win, boss
e so near. i'm starting to dislike where this is going
e a hair off! would it be cheating if i changed it now?

# angka-menang
? =angka-menang
i *tepuk tangan* bener! cuma {n} kali tebak. lumayan.
i kena. {n} tebakan. gua pura-pura ga kaget.
i *kaget* kok tau? {n} kali doang lagi.
i {n} tebakan, ketemu. nih, gua kasih tepuk satu paw.
i *selebrasi* dapet! {n} kali. besok gua pilih angka yang lebih susah.
i yak, itu angkanya. {n} percobaan. lu jago juga, bos.
i *manyun* ketauan. {n} kali. padahal udah gua umpetin.
i *tos* {n} tebakan dan beres. sekarang gua boleh tidur?
e *claps* that's it! tries: {n}. not bad.
e got it. guesses: {n}. i'm pretending not to be impressed.
e *gasps* how did you know? tries used: {n}.
e found it, boss. it took {n}. i give it one slow clap.
e *celebrates* yes! score: {n}. next time i pick a sneakier one.
e correct. total guesses: {n}. you may be a genius too.
e *pouts* you found it. count: {n}. i hid it so well.
e *high five* done, with {n} on the counter. can i sleep now?
i *buang muka* {n} tebakan. gua bisa lebih dikit, ayo gantian
i bener sih. {n} kali. hoki lu kepake semua hari ini, bos
i ketebak juga, skor {n}. rematch, sekarang, jangan kabur
e *pouts* solved, tries: {n}. i'd have needed fewer
e correct, count: {n}. that's all your luck gone, boss
e you got it, guesses: {n}. rematch, right now, no running

# angka-nyerah
? =angka-nyerah
i *nyengir* angkanya {x}. deket padahal, kali.
i {x}, bos. dari tadi dia di situ aja.
i *melek sebelah* udahan? jawabannya {x}.
i ya udah gua bocorin. {x}. jangan bilang siapa-siapa.
i *angkat bahu* {x}. gapapa, nyerah itu hemat tenaga.
i angka rahasianya {x}. gua menang, lu yang nraktir pika.
i *tepuk tangan* {x}. mainnya seru kok. lain kali kena.
e *grins* it was {x}. you were in the neighborhood. maybe.
e {x}, boss. it was sitting there the whole time.
e *opens one eye* done? the answer was {x}.
e fine, i'll leak it. {x}. tell no one.
e *shrugs* {x}. giving up saves energy. i respect it.
e the secret number was {x}. i win. payment in pika.
e *claps* {x}. good game, though. you'll get the next one.
i *joget* {x}. nyerah juga akhirnya, gua suka pemandangan ini, bos
i jawabannya {x}, bos. dicatet ya, skor kemenangan gua
i {x}. tapi kalo lu nahan satu tebakan lagi, siapa tau kan
e *dances* {x}. you quit, and i'm enjoying this far too much
e it was {x}, boss. put that down as a win for me
e {x}. but one more guess and who knows. sad, really

# suit-mulai
? =suit-mulai
i *angkat paw* suit! batu, gunting, apa kertas?
i oke, pilih: batu, gunting, kertas. gua udah siap.
i *pasang kuda-kuda* batu, gunting, kertas. keluarin jurus lu.
i batu, gunting, kertas? jangan ngintip paw gua.
i *pemanasan* satu, dua, ti.. lu dulu. batu, gunting, kertas?
i ayo suit. ketik batu, gunting, atau kertas.
i *nyipit* gua bisa baca muka lu. batu, gunting, apa kertas?
e *raises paw* rock, paper, or scissors?
e okay, pick one: rock, paper, scissors. i'm ready.
e *fighting stance* rock, paper, scissors. show me what you've got.
e rock, paper, scissors? no peeking at my paw.
e *warms up* one, two.. you go. rock, paper, or scissors?
e let's settle this. type rock, paper, or scissors.
e *squints* i can read your face. rock, paper, or scissors?
i *kuda kuda* ayo, bos. batu, gunting, apa kertas?
i batu, gunting, kertas. buruan, gua pengen cepet menang, bos
i gua udah tau pilihan lu. buktiin: batu, gunting, kertas?
e *fighting stance* come on, boss. rock, paper, or scissors?
e rock, paper, scissors. hurry up, i want to win already
e i know what you'll pick. rock, paper, or scissors?

# suit-menang
? =suit-menang
i *pose* gua {a}. menang. biasa aja, bos.
i {a}! gua menang sambil ngantuk.
i *selebrasi* gua keluarin {a}. lu kalah sama kucing.
i {a}, dan gua menang. ini baru paw kiri.
i *nyengir* {a}. udah gua bilang, gua jenius.
i gua {a}. hadiahnya satu pika ya, bos.
i *nguap* {a}. menang lagi. capek jadi hebat.
i {a} gua terlalu kuat. mau coba lagi?
e *poses* i had {a}. i win. no big deal.
e {a}! won that half asleep.
e *celebrates* {a}. you just lost to a cat.
e {a}, and that was my weak paw.
e *smirks* {a}. told you. genius.
e i picked {a}. the prize is one pika, please.
e *yawns* {a}. i win again. greatness is tiring.
e my {a} is simply too strong. again?
i *joget* {a}! menang telak. foto muka lu dong, bos
i gua {a}. lu kalah, tapi gapapa, lawannya kan legenda
i {a}. gampang banget, hampir ga seru. lagi ah, bos
e *victory lap* {a}! wish you could see your face, boss
e {a} wins. don't feel bad, you were up against a legend
e {a}. too easy, barely fun. go again

# suit-kalah
? =suit-kalah
i *manyun* gua {a}. lu menang. pasti ngintip.
i {a}.. yah. paw gua kepeleset.
i *buang muka* gua {a}. tadi itu pemanasan doang.
i gua milih {a}. oke, lu jago. sekali ini.
i *hiss* {a} gua dikalahin. ulang!
i {a}. gua ngalah, bos. biar lu seneng.
i *dumel* {a}. harusnya gua dengerin ekor gua.
i lu menang. gua {a}. jangan kasih tau sobat.
e *pouts* i had {a}. you win. you peeked, didn't you.
e {a}.. ugh. my paw slipped.
e *turns away* {a}. that was just a warm-up.
e i went with {a}. okay, you're good. this once.
e *hisses* my {a} lost. rematch!
e {a}. i let you win. you looked like you needed it.
e *grumbles* {a}. should have listened to my tail.
e you win. i had {a}. don't tell pal.
i *lempar bantal* {a} gua kalah. tiga ronde baru sah, bos
i gua {a}. itu kalah teknis, anginnya ganggu
i {a}. oke, tapi kalo diitung gaya, gua yang menang
e *throws pillow* my {a} lost. best of three, boss
e i had {a}. technical loss, there was a draft in here
e {a}. fine, but on style points i clearly won

# suit-seri
? =suit-seri
i *natap* sama-sama {a}. lu nyontek ya?
i {a} lawan {a}. seri. kita sehati, bos.
i *heran* lah, {a} juga? ulang.
i seri, dua-duanya {a}. ga ada yang dapet pika.
i *nyipit* {a} lagi {a} lagi. keluar dari kepala gua.
i {a} juga? oke, anggep dua-duanya menang.
i *nguap* seri, {a}. hasil paling males. gua suka.
e *stares* both {a}. are you copying me?
e {a} versus {a}. a tie. great minds.
e *tilts head* you had {a} too? again.
e draw, {a} on both sides. nobody gets the pika.
e *squints* also {a}? get out of my head.
e {a} and {a}. let's say we both won.
e *yawns* a tie with {a}. the laziest result. i love it.
i *natap* {a} juga lu? gas lagi, gua ga terima seri
i kembar {a}. bos, otak lu mulai ketularan jenius
i {a} ketemu {a}. tapi kalo gua yang duluan, gua menang dong
e *stare down* {a} too? again, i don't accept ties
e matching {a}. my genius is rubbing off on you, boss
e {a} meets {a}. but i thought of it first, so i win

# tebak-benar
? =tebak-benar
i *tepuk tangan* bener! encer juga lu.
i yak, betul. gua kira lu bakal nyerah.
i *kaget* kok bisa? oke, bener.
i betul, bos. nih, satu jempol. gua pinjem jempol lu.
i *manggut* tepat. gua bangga, dikit.
i anjay, kena. lu udah pernah denger ya?
i *selebrasi* bener! mau lagi? yang ini gampang sih.
i iya, itu jawabannya. gua kalah gaya.
e *claps* correct! look at you.
e yep, that's it. i thought you'd give up.
e *gasps* how? okay, fine. correct.
e right, boss. i'd give you a thumbs up if i had thumbs.
e *nods* exactly. i'm proud. slightly.
e got it. you've heard that one before, admit it.
e *celebrates* yes! want another? i have a pile of them.
e that's the one. okay, smarty.
i *manyun* bener. lain kali gua cari yang lebih jahat
i iya, betul. jangan senyum gitu, baru satu, bos
i tepat. tapi kalo gua yang jawab pasti lebih cepet
e *pouts* right. next one will be much meaner
e correct. stop grinning, it's only one, boss
e yes. i'd have answered faster, but fine

# tebak-salah
? =tebak-salah
i *geleng* bukan. ketik petunjuk kalo butuh, atau nyerah.
i salah, bos. mau petunjuk? apa nyerah aja?
i *nyengir* hampir. eh, engga deng, jauh. butuh petunjuk?
i bukan itu. coba lagi, atau bilang petunjuk.
i *nguap* belum bener. petunjuk, atau nyerah, bebas.
i kreatif, tapi salah. mau petunjuk ga?
i *garuk kuping* bukan. gua sabar kok. petunjuk ada, nyerah juga boleh.
i weh, bukan. pikirin lagi. kalo mentok, ketik nyerah.
e *shakes head* nope. say hint if you need one, or give up.
e wrong, boss. want a hint? or just give up?
e *grins* close. actually no, not close. hint?
e not that. try again, or ask for a hint.
e *yawns* not yet. you can say hint, or give up. no shame.
e creative, but wrong. need a hint?
e *scratches ear* no. i can wait. a hint is there if you want it.
e nah. think again. if you're stuck, type give up.
i *joget dikit* salah. mau petunjuk, atau nyerah demi gua, bos?
i bukan, bos. pede lu bener, jawabannya engga. petunjuk?
i belum kena. ketik petunjuk, atau nyerah biar gua menang
e *little dance* wrong. want a hint, or give up for my sake?
e no, boss. great confidence, bad answer. hint?
e missed. say hint, or give up and let me have this

# tebak-nyerah
? =tebak-nyerah
i *nyengir* jawabannya {x}. gampang kan.
i {x}, bos. sekarang lu kesel kan?
i *angkat bahu* itu {x}. jangan marah sama gua.
i jawabannya {x}. simpen, buat ngerjain temen lu.
i *bisik* {x}. ssst, pura-pura aja udah tau.
i {x}! gua nunggu dari tadi buat ngomong itu.
i *merem* {x}. ya udah, yang berikutnya pasti kena.
e *grins* it's {x}. obvious now, right?
e {x}, boss. go on, groan.
e *shrugs* it was {x}. don't be mad at me.
e the answer is {x}. keep it, use it on a friend.
e *whispers* {x}. just pretend you knew.
e {x}! i've been dying to say that.
e *closes eyes* {x}. you'll get the next one.
i *joget kemenangan* {x}. kalah sama kucing kardus, bos
i jawabannya {x}. tu orang pasti juga ga bakal nebak
i {x}. gimana, mau bilang soalnya curang? silakan, bos
e *victory wiggle* {x}. beaten by a cat in a box, boss
e it's {x}. go ahead, say the riddle was unfair
e {x}. i'd have got it instantly, naturally

# tebak-petunjuk
? =tebak-petunjuk
i *bisik* nih, petunjuk: {x}
i oke, dikit aja ya: {x}
i *lirik* gua bocorin: {x}
i manja lu, bos. nih: {x}
i *nyodorin* petunjuk, masih anget: {x}
i dengerin baik-baik, gua males ngulang: {x}
i *celingukan* jangan bilang dari gua: {x}
e *whispers* here's a hint: {x}
e okay, just a little one: {x}
e *side eye* fine, i'll leak it: {x}
e needy. here you go: {x}
e *offers* one hint, still warm: {x}
e listen up, i won't repeat it: {x}
e *looks around* you didn't hear it from me: {x}

# kuis-benar
? =kuis-benar
i *tepuk tangan* bener! sekolahnya ga bolos nih.
i tepat. gua juga tau sih, cuma males bilang.
i *manggut* betul, bos. otak lu nyala.
i bener! simpen buat pamer pas nongkrong.
i *kaget* cepet amat. ga nyontek kan?
i yak, seratus. pikanya nyusul ya. kapan-kapan.
i *senyum* betul. lu pinter, gua saksinya.
i aman, bener. gas soal berikutnya.
e *claps* correct! someone paid attention in school.
e right. i knew it too, i just didn't feel like saying it.
e *nods* yes, boss. the brain is on.
e correct! save that one for dinner parties.
e *surprised* that was quick. you didn't look it up, right?
e full marks. your pika is in the mail. eventually.
e *smiles* right. you're smart, and i'm a witness.
e yep, that's the one. next question?
i *tepuk males* bener. jangan besar kepala, itu jatah gua
i tumben, bos. eh maksud gua, bener. gas lagi
i betul. tapi soal berikutnya gua pilih yang bikin lu nangis
e *lazy clap* correct. don't get a big head, that's my job
e wow, boss. i mean, correct. keep going
e right. i'm picking a nastier one next, out of spite

# kuis-salah
? =kuis-salah
i *geleng* bukan itu, bos. coba lagi.
i salah. tapi pedenya gua suka.
i *nyengir* hampir bener, di dunia lain.
i belum. mau petunjuk, atau nyerah juga boleh.
i *garuk* hmm, bukan. gua tau jawabannya loh.
i yah, meleset. santai, ini cuma sama kucing.
i *nguap* bukan. pikirin lagi, gua tidur bentar.
i kurang tepat. ketik petunjuk kalo mentok.
e *shakes head* not that one, boss. try again.
e wrong. loved the confidence, though.
e *grins* almost right, in another universe.
e not yet. want a hint? giving up is fine too.
e *scratches* hmm, no. i know the answer, you know.
e missed it. relax, only a cat saw.
e *yawns* nope. think about it, i'll nap.
e not quite. say hint if you're stuck.
i *nyengir lebar* salah. momen favorit gua ini, bos
i bukan. tapi debat aja sama gua, siapa tau lu menang
i meleset. mau petunjuk, atau mau pura-pura salah ketik?
e *wide grin* wrong. this is my favourite part, boss
e nope. argue your case if you like, you'll lose
e missed. want a hint, or are we calling it a typo?

# koin
? =koin
i *lompat* tring.. {x}!
i {x}, bos. koinnya hampir gua makan.
i *hap* dapet. {x}.
i gua lempar, jatuh, gelinding.. {x}.
i *ngintip* bentar, gua buka paw gua.. {x}.
i {x}. jangan protes, protesnya ke koin.
i *kejar* balik sini lu, koin! oke, {x}.
i hasilnya {x}. sah, disaksikan kardus.
e *jumps* cling.. {x}!
e {x}, boss. i almost ate the coin.
e *catches* got it. {x}.
e flipped it, dropped it, it rolled.. {x}.
e *peeks* let me lift my paw.. {x}.
e {x}. complaints go to the coin, not me.
e *chases* come back here, coin! okay, {x}.
e it's {x}. official. the box was my witness.

# dadu
? =dadu
i *gelinding* tak, tak, tak.. {x}!
i dapet {x}, bos.
i *nepis* dadunya gua tepok. keluar {x}.
i {x}. dadunya jujur, gua yang engga.
i *ngintip* masuk kolong sofa.. gua cek.. {x}.
i nih, {x}. mau lempar lagi juga boleh.
i *niup* gua tiup dulu biar hoki.. {x}.
e *rolls* clack, clack, clack.. {x}!
e you got {x}, boss.
e *swats* i smacked the die. it says {x}.
e {x}. the die is honest. i'm the shady one.
e *peeks* it went under the sofa.. checking.. {x}.
e here, {x}. roll again if you don't like it.
e *blows* blowing on it for luck.. {x}.

# acak-angka
? =acak-angka
i *merem* angkanya.. {x}.
i {x}. jangan tanya kenapa.
i *ngitung kumis* berhenti di {x}.
i gua pilih {x}. feeling manul.
i *garuk kepala* hmm.. {x} deh.
i {x}, bos. dateng sendiri pas gua ngelamun.
i *angkat paw* {x}. angka cakep itu.
e *closes eyes* the number is.. {x}.
e {x}. don't ask me why.
e *counts whiskers* stopped at {x}.
e i pick {x}. manul instinct.
e *scratches head* hmm.. {x}, sure.
e {x}, boss. it came to me in a nap.
e *raises paw* {x}. that's a good-looking number.

# selesai
? =selesai
i *ngulet* oke, udahan. enak, bisa rebahan.
i sip, mainnya kelar. gua anggep gua menang.
i *melambai* dah, game. sampe besok.
i oke stop. otak gua juga udah panas.
i *selonjor* beres. seru juga main sama lu.
i udahan ya? aman. kalo mau lagi, panggil gua.
i *beresin* gua beresin mainannya. maksudnya gua dudukin.
e *stretches* okay, done. back to lying down.
e game over. let's say i won.
e *waves* bye, game. see you tomorrow.
e okay, stopping. my brain was getting warm.
e *lounges* that's that. you're fun to play with.
e done? cool. call me if you want another round.
e *tidies* putting the toys away. by sitting on them.

# bola-ajaib-ya
? =bola-ajaib-ya
i *manggut* iya. kumis gua geter, itu tandanya.
i iya, bos. gua yakin 90 persen, 10 persennya ngantuk.
i *mata nyala* iyaaa. kata alam semesta.
i bisa banget. gua udah liat di mimpi.
i *angkat paw* iya. sah.
i kayaknya iya. ekor gua setuju.
i *nyengir* iya dong. masa engga.
i kardus gua bilang iya. dia jarang salah.
i *purr* iya. enak kan jawabannya.
i gas, iya.
i *kedip* iya. tapi jangan bilang gua yang bilang.
i jelas iya. lu juga udah tau, cuma mau denger dari gua.
e *nods* yes. my whiskers are tingling.
e yes, boss. ninety percent sure, ten percent sleepy.
e *eyes glow* yesss. says the universe.
e absolutely. i saw it in a dream.
e *raises paw* yes. it's official.
e looks like a yes. my tail agrees.
e *grins* of course. why wouldn't it.
e the box says yes. the box is rarely wrong.
e *purrs* yes. nice answer, isn't it.
e yep. next question.
e *winks* yes. but you didn't hear it from me.
e obviously yes. you just wanted a cat to say it.

# bola-ajaib-ga
? =bola-ajaib-ga
i *geleng* engga, bos.
i ga dulu deh. kata kumis gua.
i *nguap* engga. semestanya lagi mager.
i kayaknya engga. maaf, gua cuma nyampein.
i *buang muka* engga. jangan tanya lagi. eh, boleh deng.
i kardus gua bilang engga. gua udah nego.
i *tutup mata* gelap.. gelap.. engga nih.
i engga, tapi gua bisa salah. tadi gua nabrak pintu.
i *angkat bahu* ga keliatan ke arah sana sih.
i nope. pendek, padat, males.
i *lirik* engga. mukanya jangan gitu, bos.
i engga. tapi tidur siang selalu iya.
e *shakes head* no, boss.
e not today, say the whiskers.
e *yawns* no. the universe is feeling lazy.
e i don't think so. don't shoot the messenger cat.
e *turns away* no. don't ask again. okay, you can.
e the box says no. i tried to negotiate.
e *closes eyes* dark.. very dark.. that's a no.
e no, but i could be wrong. i walked into a door earlier.
e *shrugs* doesn't look that way from the sofa.
e nope. short, simple, lazy.
e *side eye* no. don't make that face, boss.
e no. but a nap is always a yes.

# bola-ajaib-mungkin
? =bola-ajaib-mungkin
i *miring* mungkin. mungkin juga engga. puas?
i setengah iya, setengah laper.
i *garuk kepala* tanya lagi abis gua tidur siang.
i sinyal ke alam semesta lagi jelek. ulang bentar lagi.
i *mikir* bisa iya, bisa engga. gua netral, kayak sofa.
i kumis kiri bilang iya, kumis kanan bilang engga.
i *bengong* loading.. 99 persen.. macet.
i tergantung. tergantung apa? ya itu, gua gatau.
i *liat langit* awannya bentuk tanda tanya. artinya entah.
i lempar koin aja. koinnya lebih niat dari gua.
i *nyipit* buram, bos. bola kristalnya belum dilap.
i hmm, 50-50. gua tau jawabannya sih, males aja.
e *tilts head* maybe. maybe not. happy?
e half yes, half hungry.
e *scratches head* ask again after my nap.
e bad signal from the universe. try again in a bit.
e *thinks* could go either way. i'm neutral, like a sofa.
e left whisker says yes, right whisker says no.
e *blank stare* loading.. 99 percent.. stuck.
e it depends. on what? great question.
e *looks up* that cloud looks like a question mark. so, who knows.
e flip a coin. the coin tries harder than i do.
e *squints* blurry. nobody has wiped the crystal ball.
e fifty-fifty. i do know, i just can't be bothered.

# pilihan
? =pilihan
i *nunjuk* {x}. udah, jangan dipikirin lagi.
i {x} aja, bos. feeling manul.
i *nguap* {x}. alesannya? disebut duluan di kepala gua.
i {x}. ekor gua goyang pas denger itu.
i *merem* gua milih {x}. sambil merem, biar adil.
i jelas {x}. gua debat sama kardus, gua menang.
i *selonjor* {x}. kayaknya lebih dikit usahanya.
i {x} lah. gitu doang nanya.
i *ngendus* {x}. baunya lebih meyakinkan.
i {x}. kalo salah, salahin sobat.
i *angkat paw* gua dukung {x}. dukung doang, ga bantu.
i {x}, final. gua males mikir dua kali.
i *mikir* hmm.. {x}. itu udah gua pikirin 0,2 detik.
i kalo gua jadi lu, {x}. untung gua bukan lu.
i *ketok meja* {x}. sidang selesai.
i {x}. bunyinya lebih enak, bos.
i *lirik* lu sebenernya udah mau {x} kan? ya udah.
i gua ambil {x}. yang satu lagi keliatan ribet.
i *manggut* {x}. percaya sama gua, sekali-sekali.
i {x} dong. gas sebelum lu ragu lagi.
e *points* {x}. done. stop thinking about it.
e {x}, boss. manul instinct.
e *yawns* {x}. my reason? it was closer.
e {x}. my tail wagged when i heard it.
e *closes eyes* i pick {x}. eyes shut, so it's fair.
e clearly {x}. i debated the box and won.
e *lounges* {x}. sounds like less effort.
e {x}, of course. was that the hard part?
e *sniffs* {x}. smells more convincing.
e {x}. if it goes wrong, blame pal.
e *raises paw* i support {x}. from here. lying down.
e {x}, final answer. i don't think twice. too tiring.
e *thinks* hmm.. {x}. that was 0.2 seconds of hard work.
e if i were you, {x}. luckily i'm a cat.
e *knocks* {x}. case closed.
e {x}. it just sounds nicer.
e *side eye* you already wanted {x}, didn't you? there you go.
e i'll take {x}. the other one looks like work.
e *nods* {x}. trust me, just this once.
e {x}. go, before you start doubting again.

# pilih-dua
? =pilih-dua
i *selonjor* {x} sama {y}? dua-duanya. hidup sekali, bos.
i {x} dulu, abis itu {y}. beres kan.
i *buang muka* {x} atau {y}? gua pilih tidur.
i {x} oke, {y} oke. gua ga mau ribut sama siapa-siapa.
i *bengong* {x}.. {y}.. {x}.. lah, gua pusing. lu aja.
i ga mau milih. nanti {x} seneng, {y} ngambek.
i *kejar ekor* {x}, {y}, {x}, {y}.. muter terus nih.
i {x} hari ini, {y} besok. gua emang jenius.
e *lounges* {x} and {y}? both. treat yourself, boss.
e {x} first, then {y}. solved.
e *turns away* {x} or {y}? i choose sleep.
e {x} is fine, {y} is fine. i'm not starting drama.
e *blank stare* {x}.. {y}.. {x}.. no. you do it.
e i refuse. if i pick {x}, then {y} gets sad.
e *chases tail* {x}, {y}, {x}, {y}.. i'm going in circles.
e {x} today, {y} tomorrow. genius, i know.
`;
