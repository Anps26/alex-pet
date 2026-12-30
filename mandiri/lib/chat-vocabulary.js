"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OWN_WORDS = exports.SPELLING = exports.TESTED_SPELLING = exports.WORDS = void 0;
const slang_list_1 = require("./slang-list");
const WORD_LIST = `
which is | wicis, whichis, wichis, wich is | filler | 0 | | yang mana | 2026-12 | 
literally | litterally, literaly, litrally | filler | 0 | | beneran, secara harfiah | 2026-12 | 
basically | basicly, basicaly | filler | 0 | | pada dasarnya | 2026-12 | 
honestly | jujurly, honesly | filler | 0 | | sejujurnya | 2026-12 | 
actually | acually, akshually | filler | 0 | | sebenernya | 2026-12 | 
like | laik | filler | 0 | | kayak, jeda bicara | 2026-12 | 
i mean | | filler | 0 | | maksud gua | 2026-12 | 
you know | yknow | filler | 0 | | tau kan | 2026-12 | 
anyway | anyways, anywayy | filler | 0 | | ngomong-ngomong | 2026-12 | 
btw | bytheway, by the way, btww | filler | 0 | | ngomong-ngomong | 2026-12 | 
jujur | jjur, jujurr | filler | 0 | | mengaku apa adanya | 2026-12 | 
asli | aslii, asliii | filler | 0 | | beneran | 2026-12 | 
sumpah | sumpahh, smph, sumpeh | filler | 0 | | bersumpah | 2026-12 | 
serius | srius, seriusan, seriously | filler | 0 | | beneran | 2026-12 | 
fyi | | filler | 0 | | sekadar info | 2026-12 | 
as in | | filler | 0 | | maksudnya | 2026-12 | 
at least | atleast | filler | 0 | | setidaknya | 2026-12 | 
somehow | | filler | 0 | | entah gimana | 2026-12 | 
at the end of the day | | filler | 0 | | pada akhirnya | 2026-12 | 
to be honest | | filler | 0 | | sejujurnya | 2026-12 | 
not going to lie | | filler | 0 | | ga bohong | 2026-12 | 
lowkey | loki, low key, lowkeyy | filler | 0 | | diam-diam, agak | 2026-12 | 
highkey | high key | filler | 0 | | terang-terangan | 2026-12 | 
gitu loh | gitulohh, gituloh, gitchu | filler | 0 | | penegas | 2026-12 | 
kayak | | filler | 0 | | seperti | 2026-12 | 
eh | | filler | 0 | | pembuka | 2026-12 | 
ya kan | yakan, yekan | filler | 0 | | minta persetujuan | 2026-12 | 
no offense | no offence | filler | 0 | | bukan mau nyinggung | 2026-12 | 
banget | bangett, beud, beut, bingit | emphasis | 0 | | sangat | 2026-12 | 
parah | parahh, prah | emphasis | 0 | | sangat | 2026-12 | 
abis | | emphasis | 0 | | sangat | 2026-12 | 
pol | | emphasis | 0 | | sangat | 2026-12 | 2024-01
mampus | mampuss | emphasis | 0 | | kena batunya, seru | 2026-12 | 
gila | gilaa, gilss, gils, gile, gokil | emphasis | 0 | | sangat, heboh | 2026-12 | 
goks | | reaction | + | | seru, heran kagum | 2026-12 | 
gowkiel | gowkil, gaukil | reaction | 0 | | gokil, tapi nyindir | 2026-12 | 
gelo | | emphasis | 0 | | gila, buat kaget atau kesel | 2026-12 | 
mpruy | empruy | evaluation | - | | parah banget, berantakan | 2026-12 | 
mangap | | content | 0 | | mulut kebuka; sendirian = maaf yang dipelesetin | 2026-12 | 
so fucking | | emphasis | 0 | | sangat | 2026-12 | 
mulu | melulu | emphasis | 0 | | terus-terusan | 2026-12 | 
super | | emphasis | 0 | | sangat | 2026-12 | 
anjing | anjg, ajg, anjingg, anjrit, anjrot | swear | 0 | | makian atau penekanan | 2026-12 | 
anjir | anjirr, anjay, anjirrr, njir, njirr, jir, jirr, anjer, anjrr, anjayy, njay, anyir | swear | 0 | | penekanan | 2026-12 | 
bangsat | bgst, bngst, bangst | swear | 0 | | makian | 2026-12 | 
kampret | kmpret | swear | 0 | | makian ringan | 2026-12 | 
buset | busett, busyet, buseh, bujug, bujubuset | swear | 0 | | kaget | 2026-12 | 
goblok | gblk, goblokk | swear | 0 | bodoh | bodoh, kasar | 2026-12 | 
tolol | tololl | swear | 0 | bodoh | bodoh, kasar | 2026-12 | 
tai | taii, taik | swear | 0 | | makian | 2026-12 | 
asu | | swear | 0 | | makian | 2026-12 | 
cok | cokk, jancok, jancuk | swear | 0 | | makian, panggilan akrab | 2026-12 | 
fuck | fck, fuk, fuckk | swear | 0 | | makian | 2026-12 | 
shit | sht, shitt | swear | 0 | | makian | 2026-12 | 
damn | dayum, damnn, dang | swear | 0 | | kaget | 2026-12 | 
wtf | wth, whatthefuck | swear | 0 | | kaget | 2026-12 | 
crap | | swear | 0 | | makian ringan | 2026-12 | 
bitch | btch | swear | 0 | | makian | 2026-12 | 
toxic | toksik, toksic | evaluation | - | | meracuni, merugikan | 2026-12 | 
red flag | redflag, redflags, red flags | evaluation | - | | tanda bahaya pada orang | 2026-12 | 
gaslighting | gaslight, gaslit, gaslighted | evaluation | - | | memutarbalikkan kenyataan | 2026-12 | 
manipulatif | manipulative | evaluation | - | | suka memanipulasi | 2026-12 | 
cringe | krinj, kringe, cringy, cringey | evaluation | - | | bikin malu | 2026-12 | 
annoying | annoyingg, anoying | evaluation | - | | nyebelin | 2026-12 | 
ick | the ick | evaluation | - | | mendadak ilfeel | 2026-12 | 
ilfeel | ilfil, illfeel | evaluation | - | | hilang rasa suka | 2026-12 | 
sus | sussy | evaluation | - | | mencurigakan | 2026-12 | 
mid | | evaluation | - | | biasa aja | 2026-12 | 
flop | flopped | evaluation | - | | gagal | 2026-12 | 
jijik | jijay | evaluation | - | | jijik | 2026-12 | 
julid | | evaluation | - | | suka nyinyir | 2026-12 | 
nyebelin | nyebelinn, ngeselin, ngeselinn | evaluation | - | | menjengkelkan | 2026-12 | 
rese | resek, reseh | evaluation | - | | menyebalkan | 2026-12 | 
lebay | alay | evaluation | - | | berlebihan | 2026-12 | 
pick me | pickme | evaluation | - | | cari perhatian | 2026-12 | 
delulu | delusional, deluluu | evaluation | - | | berkhayal ketinggian | 2026-12 | 
cegil | cewek gila | evaluation | - | | cewek nekat | 2026-12 | 
cogil | cowok gila | evaluation | - | | cowok nekat | 2026-12 | 
gaje | gajelas banget | evaluation | - | ga jelas | ga jelas | 2026-12 | 
kocar kacir | | evaluation | - | | berantakan | 2026-12 | 
chaotic | caotic, kaotik | evaluation | - | | kacau | 2026-12 | 
cooked | | evaluation | - | | habis, celaka | 2026-12 | 
unfair | not fair | evaluation | - | | ga adil | 2026-12 | 
disappointed | disapointed, kecewa berat | evaluation | - | | kecewa | 2026-12 | 
exhausting | exhausted | evaluation | - | | melelahkan | 2026-12 | 
frustrating | frustated, frustrated, frustasi | evaluation | - | | bikin frustrasi | 2026-12 | 
stuck | setak | evaluation | - | | mentok | 2026-12 | 
overwhelmed | overwhelming, overwelmed | evaluation | - | | kewalahan | 2026-12 | 
burnout | burn out, burnt out | evaluation | - | | kehabisan tenaga kerja | 2026-12 | 
insecure | insekyur, insekur | evaluation | - | | ga percaya diri | 2026-12 | 
awkward | awkwardd, akward | evaluation | - | | canggung | 2026-12 | 
embarrassing | embarassing, embarassed, embarrassed | evaluation | - | | memalukan | 2026-12 | 
nyesek | nyesekk, sesek hati | evaluation | - | | menyakitkan di hati | 2026-12 | 
zonk | jonk | evaluation | - | | tidak sesuai harapan | 2026-12 | 
kesel | kesell, kzl, sebel, sebell | evaluation | - | | jengkel | 2026-12 | 
bete | betee, bt | evaluation | - | | jengkel | 2026-12 | 
emosi | emosii, esmosi, emosian | evaluation | - | | marah | 2026-12 | 
muak | | evaluation | - | | sangat bosan dan jengkel | 2026-12 | 
salty | | evaluation | - | | sakit hati karena kalah | 2026-12 | 
ngaret | | evaluation | - | | terlambat | 2026-12 | 
drained | | evaluation | - | | kehabisan tenaga | 2026-12 | 
slay | slayy, slayyy | evaluation | + | | keren | 2026-12 | 
ate | ate and left no crumbs | evaluation | + | | keren banget | 2026-12 | 
gokil parah | | evaluation | + | | keren | 2026-12 | 
green flag | greenflag, greenflags, green flags | evaluation | + | | tanda baik pada orang | 2026-12 | 
gemoy | gemoyy | evaluation | + | gemes | menggemaskan | 2026-12 | 
rizz | rizzler | evaluation | + | | pesona | 2026-12 | 
goated | | evaluation | + | | terbaik | 2026-12 | 
fire | | evaluation | + | | keren | 2026-12 | 
valid | palid | evaluation | + | | bisa diterima | 2026-12 | 
wholesome | holsem | evaluation | + | | menghangatkan hati | 2026-12 | 
aesthetic | estetik, astetik, aestetik | evaluation | + | | indah | 2026-12 | 
worth it | worthit, wort it | evaluation | + | | sepadan | 2026-12 | 
proud | praud | evaluation | + | | bangga | 2026-12 | 
iconic | ikonik | evaluation | + | | berkesan | 2026-12 | 
mantep | mantap, mantul, mantab, mantapp, manteb | evaluation | + | | bagus | 2026-12 | 
cakep | cakepp, cakeps | evaluation | + | ganteng | bagus | 2026-12 | 
keren | kerenn | evaluation | + | | bagus | 2026-12 | 
gacor | gacorr | evaluation | + | gacor | lancar, hebat | 2026-12 | 
seru | seruu, seruuu | evaluation | + | | menyenangkan | 2026-12 | 
asik | asyik, asikk, asique | evaluation | + | | menyenangkan | 2026-12 | 
lancar | lncar, lancarr | evaluation | + | | tanpa hambatan | 2026-12 | 
lega | legaa | evaluation | + | | plong | 2026-12 | 
happy | hepi, hepii, happyy | evaluation | + | seneng | senang | 2026-12 | 
excited | eksaited, exited, excitedd | evaluation | + | | bersemangat | 2026-12 | 
nailed it | | evaluation | + | | berhasil | 2026-12 | 
sat set | satset, sat-set | evaluation | + | | cepat dan cekatan | 2026-12 | 2025-06
anjas | | reaction | 0 | | kagum | 2026-12 | 
gas | gass, gasss, gaskeun, gaskan, gasin, gaspol | reaction | 0 | | ayo | 2026-12 | 
bet | | reaction | 0 | | oke | 2026-12 | 
no cap | nocap | reaction | 0 | | ga bohong | 2026-12 | 
for real | | reaction | 0 | | beneran | 2026-12 | 
real | riil, realll, reall | reaction | 0 | | setuju | 2026-12 | 
same | sammee, samaa bgt | reaction | 0 | | sama | 2026-12 | 
relate | rilet, relatable, related bgt | reaction | 0 | | merasa sama | 2026-12 | 
i know right | | reaction | 0 | | iya kan | 2026-12 | 
its giving | it's giving, givingg | reaction | 0 | | kesannya | 2026-12 | 
say less | | reaction | 0 | | paham | 2026-12 | 
true | trueee, tru | reaction | 0 | | benar | 2026-12 | 
spill | spil, spill dong, spillin | reaction | 0 | ceritain | ceritain | 2026-12 | 
slebew | | reaction | 0 | | seru | 2026-12 | 2025-01
awikwok | awokwok, awikwikwok | reaction | 0 | wkwk | tertawa | 2026-12 | 
wkwk | wkwkwk, wkwkwkwk, wkwkk, wkakak, kwkw, akwkwk, awkwk, haha, hahaha, hihi, hehe | reaction | 0 | | tertawa | 2026-12 | 
yaudah | yaudh, ywd, yaudahlah, yaudalah, yowes, yawes, yauda, yauds | reaction | 0 | | pasrah | 2026-12 | 
literally me | | reaction | 0 | | gua banget | 2026-12 | 
bestie | besti, bestiee, bestai | reaction | 0 | sahabat | sahabat | 2026-12 | 
mood | | reaction | 0 | | setuju, gua banget | 2026-12 | 
pov | | reaction | 0 | | dari sudut pandang | 2026-12 | 
aamiin | amin, amiin, aminn | reaction | 0 | | semoga terkabul | 2026-12 | 
sabi | | reaction | 0 | bisa | bisa | 2026-12 | 
santuy | santuyy, sntuy | reaction | 0 | santai | santai | 2026-12 | 2024-06
kuy | kuyy, skuy, skuyy | reaction | 0 | yuk | ayo | 2026-12 | 2024-06
woles | | reaction | 0 | santai | santai | 2026-12 | 2023-01
ghosting | ghostingg, gosting, ghosted | content | - | | menghilang tanpa kabar | 2026-12 | 
phpin | diphpin, dihphpin | content | - | | memberi harapan palsu | 2026-12 | 
gamon | gagal move on, gamonn | content | - | | gagal move on | 2026-12 | 
sakit hati | sakithati | content | - | | terluka perasaannya | 2026-12 | 
overthinking | ovt, overthink, overthingking, overtinking, ovthinking | content | - | | kebanyakan mikir | 2026-12 | 
fomo | | content | - | | takut ketinggalan | 2026-12 | 
badmood | bad mood, badmut, bmood | content | - | | suasana hati jelek | 2026-12 | 
cancel | kensel, kencel, dicancel, cancelled | content | - | | batal | 2026-12 | 
skip | skipp | content | - | | lewati | 2026-12 | 
nyontek | nyontekk | content | - | | mencontek | 2026-12 | 
diomelin | diomelinn, dimarahin, dimarahi, diomeli, kena omel, kena marah | content | - | | kena marah | 2026-12 | 
diselingkuhin | diselingkuhinn | content | - | | pasangannya selingkuh | 2026-12 | 
dicuekin | dicuekinn, dianggurin | content | - | | tidak dihiraukan | 2026-12 | 
diblock | diblok, di blok, keblok | content | - | | diblokir | 2026-12 | 
drama | dramaa, drakor kehidupan | content | - | | masalah yang berlebihan | 2026-12 | 
backstab | backstabber, nusuk dari belakang | content | - | | mengkhianati | 2026-12 | 
red eye | | content | - | | begadang | 2026-12 | 
burn my money | | content | - | | boros | 2026-12 | 
kena mental | kenamental | content | - | | terpukul | 2026-12 | 
mentok | mentokk | content | - | | buntu | 2026-12 | 
mumet | mumett, mumed, puyeng | content | - | pusing | pusing | 2026-12 | 
lemot | lemott, ngelag, ngelagg, lagging | content | - | | lambat | 2026-12 | 
doi | doii, doski, si doi, sidoi | content | 0 | | gebetan atau pacar | 2026-12 | 
crush | krash, crushh, krass | content | 0 | gebetan | gebetan | 2026-12 | 
situationship | situasionship, hts, hubungan tanpa status | content | 0 | | dekat tanpa status | 2026-12 | 
confess | konfes, kenfes, confes | content | 0 | | menyatakan perasaan | 2026-12 | 
move on | moveon, mupon, move onn | content | 0 | | melupakan mantan | 2026-12 | 
pdkt | pedekate | content | 0 | | pendekatan | 2026-12 | 
nge date | ngedate, ngdate | content | 0 | | kencan | 2026-12 | 
ngab | bang jago, ngabb | content | 0 | | panggilan laki-laki | 2026-12 | 
healing | hiling, healingg | content | 0 | | liburan menenangkan diri | 2026-12 | 
me time | metime | content | 0 | | waktu sendiri | 2026-12 | 
nongkrong | nongki, nongkii, nongs, nongkrongg | content | 0 | | kumpul santai | 2026-12 | 
hangout | hang out, hengot | content | 0 | | jalan bareng | 2026-12 | 
sleep call | sleepcall, slipkol | content | 0 | | telepon sampai tidur | 2026-12 | 
deep talk | deeptalk, dittok | content | 0 | | obrolan mendalam | 2026-12 | 
meeting | mitting, miting, meetingg | content | 0 | | rapat | 2026-12 | 
revisi | revisian, revisii | content | 0 | | perbaikan | 2026-12 | 
submit | sabmit, submitt | content | 0 | | mengumpulkan | 2026-12 | 
apply | aplai | content | 0 | | melamar | 2026-12 | 
interview | interviu, intervieww, intrview | content | 0 | | wawancara | 2026-12 | 
client | klien, clien | content | 0 | | pelanggan | 2026-12 | 
otw | otewe, on the way | content | 0 | | sedang jalan | 2026-12 | 
wfh | | content | 0 | | kerja dari rumah | 2026-12 | 
wfo | | content | 0 | | kerja dari kantor | 2026-12 | 
wfc | | content | 0 | | kerja dari kafe | 2026-12 | 
mager |  | content | 0 | males | malas gerak | 2026-12 | 
rebahan | rebahann | content | 0 | | tiduran santai | 2026-12 | 
binge | binge watch, bingewatch, maraton nonton | content | 0 | | nonton maraton | 2026-12 | 
fyp | efwaipi | content | 0 | | halaman utama tiktok | 2026-12 | 
story | instastory, snapgram | content | 0 | | cerita di media sosial | 2026-12 | 
bucin | bucinn | content | 0 | | budak cinta | 2026-12 | 
glow up | glowup | content | 0 | | makin menarik | 2026-12 | 
checkout | cekot, co-in, check out | content | 0 | | membeli | 2026-12 | 
outfit | ootd, autfit | content | 0 | | pakaian | 2026-12 | 
skincare | skinker, skincer | content | 0 | | perawatan kulit | 2026-12 | 
mabar | | content | 0 | | main bareng | 2026-12 | 
push rank | pushrank | content | 0 | | menaikkan peringkat | 2026-12 | 
afk | | content | 0 | | tidak di tempat | 2026-12 | 
carry | | content | 0 | | menggendong tim | 2026-12 | 
noob | nub, nubb | content | 0 | | pemula | 2026-12 | 
gacha | gaca | content | 0 | | undian dalam game | 2026-12 | 
kos | kost, kosan, kostan, kosann | content | 0 | | kamar sewa | 2026-12 | 
bestfriend | bff, best friend, bestfren | content | 0 | sahabat | sahabat | 2026-12 | 
bokek | bokekk, boke | content | 0 | | tidak punya uang | 2026-12 | 
tanggal tua | tgl tua, tanggaltua | content | 0 | | akhir bulan | 2026-12 | 
healing tipis | hiling tipis | content | 0 | | liburan singkat | 2026-12 | 
nugas | nugass | content | 0 | | mengerjakan tugas | 2026-12 | 
ngampus | | content | 0 | | ke kampus | 2026-12 | 
matkul | matkull, mata kuliah | content | 0 | | mata kuliah | 2026-12 | 
dospem | dosbing, dosen pembimbing | content | 0 | | dosen pembimbing | 2026-12 | 
maba | | content | 0 | | mahasiswa baru | 2026-12 | 
semhas | | content | 0 | | seminar hasil | 2026-12 | 
sempro | | content | 0 | | seminar proposal | 2026-12 | 
magang | intern, internship | content | 0 | | praktik kerja | 2026-12 | 
hrd | | content | 0 | | bagian personalia | 2026-12 | 
spv | supervisor | content | 0 | | atasan langsung | 2026-12 | 
ootw | | content | 0 | otw | sedang di jalan | 2026-12 | 2024-01
cabs | cabss, cabsss, cabut yee | goodbye | 0 | | pergi | 2026-12 | 
cao | caoo, ciao | goodbye | 0 | | pergi | 2026-12 | 
dadah | dadahh, bubay, babay | goodbye | 0 | | sampai jumpa | 2026-12 | 
bye | byee, byeee, bubye, byebye, bye bye | goodbye | 0 | | sampai jumpa | 2026-12 | 
good night | gnight, gn, gudnait, nite nite, goodnight | goodbye | 0 | | selamat tidur | 2026-12 | 
got to go | | goodbye | 0 | | harus pergi | 2026-12 | 
talk to you later | | goodbye | 0 | | nanti ngobrol lagi | 2026-12 | 
be right back | | goodbye | 0 | | sebentar | 2026-12 | 
see you | see ya, seeya, cya, see u, si yu | goodbye | 0 | | sampai jumpa | 2026-12 | 
`;
const SPELLING_LIST = `
gua: gue gw gwe w aku ak saya sy ane gwa akoh aq
lu: lo loe elo elu kamu km kau anda kmu lw luh ente
maaf: maap maaap sowwy sowy sorii
oke: ungke
ga: unger gak nggak ngga enggak engga tidak tdk gk kagak kaga ndak gx tak nda kgk ngak g
apa: ap ape apaan apakah apkh
kenapa: knp knapa napa ngapa mengapa kenape knpa kenapah
gimana: gmn gmna bagaimana bgmn gimna gmana bagaimanakah gimane pegimana
siapa: sp spa sapa siapakah sape
berapa: brp brapa berapakah brpa
di mana: dimana dmn dmna dimanakah
ke mana: kemana kmn
kapan: kpn kapankah
yang: yg yng
udah: sudah dah udh sdh uda
belum: blm belom blom blum
banget: bgt bngt bngtt bgtt
aja: saja aj doang
kalo: kalau klo kl klau
pengen: pgn pingin ingin kepengen pengin pngn kepingin
mau: mo mw
bisa: bs bsa
tau: tahu
sama: ama sm
buat: bwt untuk utk
dengan: dgn dg
jangan: jgn jngn
makasih: mksh makasi mksih makaci maacih trims timakasih mkasih
terima kasih: terimakasih trimakasih trima
thanks: thx thanx ty tysm tq thnx tks
males: malas mls mager
laper: lapar lpr lapeer
capek: cape cpk lelah letih capee cpek
bosan: bosen bsn gabut
temen: teman tmn kawan tmen
orang: org orng
kayak: kyk seperti
besok: bsk besuk
kemarin: kmrn kemaren kmaren
malam: malem mlm mlem
pagi: pgi
sore: sre
makan: mkn maem mam
minum: mnm
tidur: tdr bobo bobok turu tdur
karena: krn krna soalnya
cuma: cm cuman cmn
emang: emg memang mmg
gitu: gt gtu begitu
gini: gni begini
sekarang: skrg skrng skg skrang
lagi: lg lgi sedang
kerjaan: pekerjaan krjaan
kerja: krja bekerja
cewek: cewe cwe
cowok: cowo cwo
sayang: syg sayank yank
cinta: cintaa cnta
semangat: smangat smngt semngat
selamat: slmt met slamat
hai: hay haii hy hei
halo: hallo helo alo haloo hlo
stres: stress stresss setres
sedih: sdih syedih
nangis: menangis
bagus: bgs
ganteng: gntng tampan cakep
bodoh: bego bloon oon goblok goblog tolol dongo idiot pea
lucu: lutju lcu
gemes: gemas gumush gemoy
hari: hri
hidup: idup
jawab: jwb jawabin
tolong: tlg tlong
kakak: kaka kk
baru: br
terus: trus trs truss
lama: lm
ibu: mama mamah emak nyokap bunda mamak umi
ayah: bapak bokap papa papah abi
sakit: skit atit
dokter: dkter
inget: ingat ingt
lupain: lupakan lupaen
cerita: crita critain ceritain
tanggal: tgl
bulan: bln
tahun: thn taun
minggu: mnggu mgg
menit: mnt
kota: kta
ibu kota: ibukota
apa kabar: apakabar
nama: nma nm
pake: pakai pakek
bikin: bkin bkn
selamat pagi: selamatpagi
bunuh diri: bundir bunuhdiri
percaya diri: pede
you: u yu
your: ur yer
you are: youre ur3
are: r
i am: im iam
i have: ive
do not: dont
can not: cant cannot
does not: doesnt
did not: didnt
is not: isnt aint
what is: whats wats
who is: whos
where is: wheres
how is: hows
that is: thats
it is: its
going to: gonna
want to: wanna wana
got to: gotta
what are you doing: wyd
how about you: hbu wbu
do not know: idk dunno
please: pls plz plis pliss
because: cuz bcs bc
really: rly srsly
tonight: tonite
tomorrow: tmr tmrw tomorow
love: luv lov
good: gud
night: nite
people: ppl
about: abt
something: smth
favorite: favourite fave
color: colour
mom: mum mommy mother momma
dad: daddy father
wkwk: lol lmao rofl lmfao xixixi ngakak
tadi: td tdi tadii
semalem: smlm semalam smalem
jadi: jd jdi
tapi: tp tpi tapii tapinya
juga: jg jga
kan: khan
harus: hrs hrus kudu mesti musti
dapet: dpt dpet
masih: msh msih
dalem: dlm
langsung: lgsg lgsung lsg
banyak: byk bnyk
pernah: prnh pernh
pulang: plg plng
ternyata: trnyata trnyta
sampe: smpe sampai smpai nyampe ampe
dulu: dl dlu
nanti: nnti nnt entar ntar
bentar: bntr sebentar bntar sbntr
habis: hbs
dari: dr dri
kayaknya: kyknya kykny kayanya keknya kyaknya sepertinya
sebenernya: sbnrnya sbenernya sebenarnya bnernya
gapapa: gpp gppp gpapa gapapaa ngapapa gakpapa
ga mau: gamau gakmau gmau ogah
ga tau: gatau gtau gataw gaktau gatauu entahlah
ga bisa: gabisa gbs gakbisa gbisa
ga ada: gaada gada gakada gaadaa
ga usah: gausah gakusah gosah
ga jelas: gajelas gaje gjls gajls
ga suka: gasuka gaksuka
ga punya: gapunya
ga kuat: gakuat
ga boleh: gaboleh gabole
ga enak: gaenak
ga pernah: gapernah
ga penting: gapenting
ga peduli: gapeduli
bener: benar bnr bner bnrr
orang orang: org2 orang2
beberapa: bbrp
kecil: kcil
lucu banget: lucubgt
selalu: sll slalu
setelah: stlh setelahnya
sebelum: sblm sblum
kerjain: krjain
minggu depan: mingdep
ketemu: ktemu
bilang: blg blng
chat: cht
belajar: bljr
bukan: bukannya
hampir: hmpir
right now: rn
to be honest: tbh
not going to lie: ngl
in my opinion: imo imho
oh my god: omg omgg
never mind: nvm nvmd
of course: ofc ofcourse
with: wit
without: wo
you all: yall
kind of: kinda
though: tho
let me: lemme
give me: gimme
could have: couldve
should have: shouldve shoulda
would have: wouldve woulda
be right back: brb
talk to you later: ttyl
i know right: ikr
for real: fr frr frfr
i do not care: idc idgaf
on my way: omw
birthday: bday
parents: rents
boyfriend: bf
girlfriend: gf
friends: frens
probably: prob prolly probs
again: agn
`;
exports.WORDS = WORD_LIST.trim().split('\n').map(line => {
    const [base, variants, role, tone, as, meaning, added, retired] = line.split('|').map(s => s.trim());
    return { base: base, variants: variants.split(',').map(s => s.trim()).filter(Boolean), role: role, tone: tone === '+' ? 1 : tone === '-' ? -1 : 0, as: as || base, meaning: meaning ?? '', added: added ?? '', retired: retired ?? '' };
});
// Only these reach the crisis rules (bahaya.ts): those were tested with them, and a new spelling must never hide a warning sign.
exports.TESTED_SPELLING = SPELLING_LIST.trim().split('\n').map(line => {
    const [standard, variants] = line.split(': ');
    return [standard, variants.split(' ')];
});
// slang-list.ts adds more forms of the same words, each with its role and where it is normally used.
exports.SPELLING = [...exports.TESTED_SPELLING, ...slang_list_1.SLANG.filter(g => !/^[=!]$/.test(g.standard)).map(g => [g.standard, g.forms])];
// Words of their own: never "corrected" into another word, and with a tone where they have one.
exports.OWN_WORDS = slang_list_1.SLANG.filter(g => g.standard === '=').flatMap(g => g.forms.map(word => ({ word, role: g.role, tone: g.tone })));
