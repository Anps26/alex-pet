"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLANG = void 0;
// More slang, shortenings and typos, Indonesian and English. For understanding only: nothing here is a line he says.
// One group per line:  standard | role | tone | contexts | forms
//   standard  what the forms are read as. "=" : each form is a word of its own and stays as typed.
//             "!" : noted but NOT applied, because it is also an ordinary word, a command or a name. The reason stands in the contexts column.
//   role      see chat-vocabulary.ts; plus "function" (small words), "question", "request" and "rude" (understood, he never says it)
//   tone      + good, - bad, 0 neither
//   contexts  where it is normally used: chat, vent, news, question, request, tease, reaction, love, greet, bye, plan, story, any
// All of it was written for Alex. Forms that chat-vocabulary.ts already has are left out here.
const INDONESIAN = `
maaf | content | 0 | chat request | maaaf maapin maapkeun soriii sowry soriy
= | content | 0 | chat request | sori sory sorry liat liatin nyari
iya | function | 0 | chat reaction | iyh iyaaaa iyak iyah iyha iyoi yoii yoa yaaaa yups
= | function | 0 | chat reaction | iyaa iyaaa yoi yaa yaaa
iya | function | + | chat reaction | iyess
= | function | 0 | chat plan reaction | ok okee oke okey okay sip
oke | function | 0 | chat plan reaction | okk okeee okeey okeh okei okeoke okedeh oks okss sipp sippp siip siippp
oke | function | + | chat plan reaction | okedehh okii okiii okieee
= | function | 0 | chat | ga gaa udah gitu gini
ga | function | 0 | chat | gaaa gakk gakkk nggakk enggaa kagk
ga ada | function | 0 | chat | gaad gadak
ga bisa | function | - | chat vent | gabs
ga tau | function | 0 | chat question | gtw gatawu kgktau ntah
ga jadi | function | 0 | chat plan | gajadi gjd
= | filler | 0 | chat reaction | gapapa
gapapa | filler | 0 | chat reaction | gppa gwenchana
ga usah | function | 0 | chat request | gsh gausa
gua | function | 0 | chat | akuu akyu akuh saia sayah aing guwe guah
lu | function | 0 | chat | kamuu kamyu kmuh luu
dia | function | 0 | chat | diaa
kita | function | 0 | chat plan | qt kitaa
kalian | function | 0 | chat | klean kalean klian kaliann
mereka | function | 0 | chat | mrk
dengan | function | 0 | any | dngn
buat | function | 0 | any | untk buwat buad
udah | function | 0 | chat | udahh udhh udha
belum | function | 0 | chat question | belon
lagi | function | 0 | chat | lagii
= | filler | 0 | any | aja cuma
aja | filler | 0 | any | ajaa ajaaa doangg doank
juga | function | 0 | any | jugaa juha
jadi | function | 0 | any | jdinya
karena | function | 0 | any | karna soale
= | function | 0 | any | kalo samaa kek nih tuh dikit
kalo | function | 0 | any | klw kalu
bisa | function | 0 | chat question | bisaa
kayak | function | 0 | any | kyak kayk
= | filler | 0 | chat | kayaknya emang bray ngomong2 sebenernya aslinya hmmm emm
banget | emphasis | 0 | chat vent reaction | bingits bangettt bgttt bangettttt
sekali | emphasis | 0 | any | skli skali
sangat | emphasis | 0 | any | sgt
= | evaluation | 0 | chat reaction | bener beneran
bener | evaluation | 0 | chat reaction | beneer
sumpah | emphasis | 0 | chat question | sumph suer
serius | emphasis | 0 | chat question | sriusan
= | emphasis | 0 | chat question | ciyus
emang | filler | 0 | chat | emng emangg
gitu | function | 0 | chat | bgitu gituu gitoh
gini | function | 0 | chat | bgini ginii
= | question | 0 | question | gimana
gimana | question | 0 | question | gimanaa
kenapa | question | 0 | question | kenapaa
apa | question | 0 | question | apaa paan
siapa | question | 0 | question | siapaa syp
kapan | question | 0 | question plan | kapann
di mana | question | 0 | question | dimanaa
berapa | question | 0 | question | brapaa
lagi apa | question | 0 | chat question greet | lgpa
= | question | 0 | chat question greet | ngapain
ngapain | question | 0 | chat question greet | ngpain ngapainn
masa | reaction | 0 | reaction question | masaa
ke mana | question | 0 | question | kemanaa
ini | function | 0 | any | inii iniii
itu | function | 0 | any | ituu
= | content | 0 | chat story | temen
temen | content | 0 | chat story | temenn
kakak | content | 0 | chat greet | kakk
abang | content | 0 | chat greet | bangg
guys | filler | 0 | chat greet | gais
= | filler | 0 | chat greet | gaes
= | content | 0 | chat | cuy coy cuk nunggu nungguin tau ngomong omong pake
cuy | content | 0 | chat | cuyy
sayang | content | + | love chat | syng sayangg
= | content | + | love chat | ayang beb bebeb
pacar | content | 0 | chat story love | pacr ayangku
= | content | 0 | vent story | boss ngantor gajian
kantor | content | 0 | vent story | ktr kntr
kerja | content | 0 | vent story | gawe kerjaa
tugas | content | 0 | vent plan | tgs tugass
sekolah | content | 0 | chat story | skul sklh skola
kuliah | content | 0 | chat story | kulyah
rumah | content | 0 | chat | rmh rumh
= | content | 0 | chat vent | duit cuan
uang | content | 0 | chat vent | doku
gaji | content | 0 | vent story | gajii
makan | content | 0 | chat plan | makann mamam
tidur | content | 0 | bye chat | tidurr
bangun | content | 0 | greet chat | bgn
mandi | content | 0 | chat | mndi
pergi | content | 0 | chat plan | prgi
berangkat | content | 0 | plan bye | brgkt
nunggu | content | 0 | chat | nggu
liat | content | 0 | chat request | lht
tau | content | 0 | chat | tauu
ngomong | content | 0 | chat | ngmg
bilang | content | 0 | chat story | bilng
mau | function | 0 | chat plan | mauu mauuu
= | function | 0 | chat plan | pengen
pengen | function | + | chat | pengenn pengennn
punya | content | 0 | chat | pny punyaa
pake | content | 0 | chat | pke
kasih | content | 0 | request chat | ksh kasi ksih
ambil | content | 0 | request chat | ambl
tolong | request | 0 | request | tlng tolongg tulung plisss
minta | request | 0 | request | mintak
= | request | 0 | request | bantuin cobain
bantu | request | 0 | request | bntu bntuin
coba | request | 0 | request | cb
= | request | 0 | request chat | tungguin bentar
bentar | function | 0 | chat plan | bntarr bentarr
nanti | function | 0 | plan bye | ntr nantii
sekarang | function | 0 | any | skarang
besok | function | 0 | plan bye | besokk
kemarin | function | 0 | story | kmren
hari ini | function | 0 | any | harini
malam | content | 0 | greet bye | malemm
pagi | content | 0 | greet | pagii pagiii
siang | content | 0 | greet | siangg
halo | filler | + | greet | halooo
= | filler | + | greet | hai oi woy woi
hai | filler | + | greet | haiii
woi | filler | + | greet | woyy
= | content | + | chat reaction | makasih thanks suwun nuhun
makasih | content | + | chat reaction | makasii makaciw maaci tengkyu tengs
= | content | + | reaction | urwel
semangat | content | + | love bye | semangatt semangattt cemungut
otw | content | 0 | plan | otww
= | content | 0 | request | infoin
menurutku | filler | 0 | chat | menurutkuu
pokoknya | filler | 0 | chat | pkoknya pokonya pokonamah
misalnya | filler | 0 | chat | msl mislnya
terus | filler | 0 | story chat | teros teruss
lalu | function | 0 | story | trz
langsung | filler | 0 | story | lngsng
akhirnya | filler | 0 | story | akhirny ahirnya
mungkin | filler | 0 | chat | mngkn mgkn mungkn
pasti | filler | 0 | chat | psti pastii
banyak | function | 0 | any | bnyak
dikit | function | 0 | any | dkit sdikit
semua | function | 0 | any | smua smw semwa
lebih | function | 0 | any | lebi
masih | function | 0 | chat | masii
jangan | request | 0 | request chat | jgan
jangan lupa | request | 0 | request bye | janlup
kayak apa | question | 0 | question | kyapa
wkwk | reaction | + | chat reaction | hehee heheh hehehe hihihi
= | reaction | + | chat reaction | hoho
wkwk | reaction | + | reaction tease | hahah ahaha awokawok xixi
= | reaction | + | reaction tease | hhh hhhh
wkwk | reaction | + | reaction | ngakakk
= | reaction | + | reaction | ngekek goksss
= | reaction | - | vent reaction | huhu huhuu huhuhu hiks hikss
sedih | reaction | - | vent reaction | sedi sediih
capek | content | - | vent | capeee capekk lelahh
ngantuk | content | - | vent chat | ngntk ngantukk
= | content | - | chat vent | laper
laper | content | - | chat vent | lper laperr
pusing | content | - | vent | pusingg
= | content | - | vent | pening males malesin ngamuk nyinyir
males | content | - | vent | magerr mageran
bosen | content | - | vent chat | bosenn gabutt
kesel | content | - | vent | ksl keselll
marah | content | - | vent | mrh
takut | content | - | vent | atut tkt
= | content | 0 | vent tease | baper
terbawa perasaan | content | 0 | vent tease | baperan
galau | content | - | vent love | galauu
kaget | reaction | 0 | reaction | kagett
= | reaction | 0 | reaction | syok wahh wow oalah
malu | content | - | chat | maluu
= | content | - | chat | tengsin
= | content | 0 | love | kangen
kangen | content | 0 | love | kngen kangenn kangennn kgn
suka | content | + | chat love | sukaa
= | content | + | chat love | demen
= | reaction | - | reaction | yah
yah | reaction | - | reaction | yahh yahhh yhaa
= | content | + | chat | seneng tajir
seneng | content | + | chat | snng
bagus | evaluation | + | reaction | baguss bagusss
= | evaluation | + | reaction | apik kece
mantep | evaluation | + | reaction | mntap mantappp mantabb mantabs
keren | evaluation | + | reaction | kerennn
kece | evaluation | + | reaction | kecee
goks | reaction | + | reaction | gokss
gila | evaluation | 0 | reaction tease | gokill gokilll
gowkiel | evaluation | - | tease reaction | gowkielll gowkiell
mpruy | evaluation | - | vent reaction | mpruyy mpruyyy
gelo | reaction | - | vent reaction | geloo gelooo
gila | reaction | 0 | reaction vent | gilaaa
asik | evaluation | + | reaction plan | asek asekk
lucu | evaluation | + | reaction love | lucuu lucuuu lutu
= | evaluation | + | reaction love | gemes
gemes | evaluation | + | reaction love | gemess
cantik | evaluation | + | love reaction | cantikk
jelek | evaluation | - | vent tease | jlk jelekk
parah | evaluation | - | vent reaction | parahhh prh
ribet | evaluation | - | vent | ribett rempong
aneh | evaluation | - | chat vent | anehh
receh | evaluation | 0 | tease | recehh
garing | evaluation | - | tease | garingg
= | evaluation | - | tease | krik
lebay | evaluation | - | tease | lebayy
sok asik | evaluation | - | tease vent | sokasik skskd
kepo | content | 0 | tease question | kepoo
julid | content | - | vent | julidd
santai | content | + | chat | selow selaw
= | content | - | tease | jaim boong ngibul
bohong | content | - | tease | boongan
halu | content | 0 | tease | haluu ngehalu
= | content | + | plan | jjs bukber
= | content | 0 | story | ghibah gibah
= | content | 0 | plan | malming
gajian | content | + | chat | gajiann
bokek | content | - | vent | tongpes
murah | content | 0 | chat | murce
mahal | content | - | chat vent | mehong
wahh | reaction | 0 | reaction | wahhh
wow | reaction | 0 | reaction | woww
aduh | reaction | - | vent reaction | aduhh haduh hadeh hadehh adeh
astaga | reaction | - | reaction vent | astagaa astga yampun
ya allah | reaction | 0 | reaction vent | yallah yaallah
eh | filler | 0 | chat | ehh ehhh
hmm | filler | 0 | chat | hmmmm
oh | reaction | 0 | reaction | ohh ohhh
oalah | reaction | 0 | reaction | owalah
= | filler | 0 | reaction | loh
loh | filler | 0 | reaction | lohh laah lahh
kok | question | 0 | question | kokk koq
kan | filler | 0 | chat | kann
sih | filler | 0 | chat question | siih
dong | filler | 0 | request | dongg
= | filler | 0 | request | donk
kok gitu | reaction | - | reaction | kokgitu
nah | filler | 0 | chat | nahh nahkan
ih | reaction | - | reaction tease | ihh ihhh dihh
= | reaction | - | reaction tease | idih dih
cie | reaction | + | tease love | ciee ciyee
= | reaction | + | tease love | cieee
= | request | + | plan | yukk ayok
yuk | request | + | plan | yukkk
ayo | request | + | plan | ayuk ayoo ayooo
sialan | swear | - | vent | siall sialann
= | reaction | 0 | reaction vent | astaghfirullah
astaghfirullah | reaction | 0 | reaction vent | astagpirulloh
bodoh | rude | - | vent tease | begoo
= | rude | - | vent | songong nyolot belagu bacot
berisik | rude | - | vent | brisik
cuma | filler | 0 | any | cma cumaa
sakit | content | - | vent chat | skt sakitt
! | content | 0 | marked by the writer: also an ordinary word | mangap deh anjing gas yang lagi spa kaya sama masa balik pen bt si mang
! | content | 0 | has its own rule elsewhere | yy
! | content | 0 | also an ordinary word, a sound or a name for something else | iy iyo yap gag gush ku qm lo lau dy kt lom aje ae coz ama bet apah mosok moso ni tu broo brow brai bre broh gess ges geng umah mam mimik taw tw mo cri cba nti tar hr soree cu gm misal lbh jan wk aus ska asoy slow pd waw adu adoh hm ko kn dunk la sial pap
! | content | 0 | a name, a title or a form of address | kak adek dek dedek bg bang mass masbro siss sist bosku kul bli mursida
! | content | 0 | would run the quit command | dahh seeyou
`;
const ENGLISH = `
= | evaluation | + | reaction news | dope lit sick epic comfy fab clutch stoked hyped pumped chuffed neat dreamy bussin banging snazzy based legit
= | evaluation | - | vent tease | lame meh sketchy janky wonky cheugy basic gross yikes bogus bummed gutted grumpy cranky hangry clingy snarky shady nosy bossy pissed knackered
= | content | - | vent story | catfish flaky trauma simping rant
= | content | 0 | chat plan | brunch binging chill chilling vibing vibes snooze nap takeout leftovers roomie
= | content | 0 | chat tease | petty nerd geek dork boomer foodie workaholic
= | content | 0 | chat | playlist podcast spoiler meme selfie merch collab giveaway gig
= | reaction | 0 | reaction | oof welp whoa duh huh ooh aww phew yay woohoo bruh dude yep nope yup nah touche
= | rude | - | vent | dumbass jackass asshole dickhead slut whore bastard bullshit
! | reaction | 0 | also an ordinary word, a name or an Indonesian word | ion gg ez op bout cos tea dub cap bop swag hack atm
! | goodbye | 0 | would run the quit command | g2g gtg gotg
! | content | 0 | could hide a warning sign, left as typed | odd offed killin hurtin
you | function | 0 | any | yuo yoo youu
your | function | 0 | any | yoru
would not | function | 0 | any | wouldnt
should not | function | 0 | request | shouldnt
could not | function | 0 | story | couldnt
was not | function | 0 | story | wasnt
were not | function | 0 | story | werent
have not | function | 0 | story | havent
has not | function | 0 | story | hasnt
had not | function | 0 | story | hadnt
might have | function | 0 | story | mightve
must have | function | 0 | story | mustve
there is | function | 0 | story | theres
they are | function | 0 | story | theyre
you have | function | 0 | any | youve
a lot | emphasis | 0 | any | alot
out of | function | 0 | any | outta
trying to | function | 0 | story | tryna trynna
about to | function | 0 | plan | bouta boutta
have to | function | 0 | vent plan | hafta
sort of | filler | 0 | any | sorta
let me know | request | 0 | request | lmk
as far as i know | filler | 0 | chat | afaik
in real life | content | 0 | story | irl
i love you | content | + | love | ily ilysm
shaking my head | reaction | - | reaction | smh smfh
oh my god | reaction | 0 | reaction | omggg omfg omgsh
good night | goodbye | 0 | bye | gnite gudnite goodnite
good morning | reaction | 0 | greet | gmorning goodmorning gudmorning
morning | content | 0 | greet story | mornin mornng
see you later | goodbye | 0 | bye | syl
talk to you soon | goodbye | 0 | bye | ttys
take care | goodbye | + | bye | takecare
as soon as possible | content | 0 | request vent | asap
day off | content | + | news plan | dayoff
happy birthday | reaction | + | news | hbd
congratulations | reaction | + | news | congrats congratz grats congratss
thank you | reaction | + | reaction | thankyou tyy tyvm thanku
thanks | reaction | + | reaction | thnks thankss
you are welcome | reaction | + | reaction | yw
sorry | reaction | - | vent | sry srry soz sorryy sorrry
please | function | 0 | request | pleasee pleease plzz plss
okay | reaction | 0 | reaction | okayy okie okiee okeyy
yes | reaction | 0 | reaction | yess yesss yass yee
no | reaction | 0 | reaction | noo nooo naur
hello | reaction | 0 | greet | hellooo hellow helloo heyy heyyy hiya howdy hii hiii
what is up | question | 0 | greet question | wassup whatsup wazzup wsup
how are you | question | 0 | greet question | hru howre
what about you | question | 0 | question | wby
why | function | 0 | question | whyy whyyy
what | function | 0 | question | wht whta whaat whattt wut
when | function | 0 | question | whn
where | function | 0 | question | whre
because | function | 0 | any | becuz becasue becaus bcuz bcoz
before | function | 0 | story | b4 befor befoer
great | evaluation | + | reaction news | gr8 greatt
later | function | 0 | bye plan | l8r latr laterr
tonight | function | 0 | plan | 2nite tonightt tonihgt
today | function | 0 | any | 2day tdy todayy tday
tomorrow | function | 0 | plan | 2moro 2morrow tmrrw tomorro tommorow tommorrow
yesterday | function | 0 | story | ytd ystrday yesturday
weekend | content | + | plan | wknd weeknd
minutes | content | 0 | plan | mins
message | content | 0 | request | msg mssg
messages | content | 0 | story | msgs
picture | content | 0 | request | pic
pictures | content | 0 | request | pics
something | function | 0 | any | sth somthing somethin smthng sumthing
someone | function | 0 | story | smone somone
everything | function | 0 | vent | evrything everythng everythin
everyone | function | 0 | story | every1 evryone everyon
anything | function | 0 | any | anythin anythng
anyone | function | 0 | question | any1
nothing | function | 0 | vent | nothin nuthin nothng
people | content | 0 | story | peeps poeple peple
friend | content | 0 | story | frend freind frnd
friends | content | 0 | story | freinds frnds
boyfriend | content | 0 | love | boyfie
girlfriend | content | 0 | love | gurlfriend
husband | content | 0 | love story | hubby
wife | content | 0 | love story | wifey
brother | content | 0 | story | brotha
sister | content | 0 | story | sista
family | content | 0 | story | fam famm
grandma | content | 0 | story | granny
grandpa | content | 0 | story | gramps
work | content | 0 | vent story | wrk werk
working | content | 0 | vent story | workin wrking
boss | content | 0 | vent story | bossman
meetings | content | - | vent | mtgs
homework | content | - | vent | hmwk
assignment | content | - | vent | asgmt assignmnt
university | content | 0 | story | uni univ
exam | content | - | vent | examm
presentation | content | - | vent story | preso
vacation | content | + | plan news | vacay
definitely | emphasis | 0 | any | def defo deffo definately definitly defintely
probably | function | 0 | any | prbly probly probaly
actually | filler | 0 | any | actully actualy actuallly
literally | filler | 0 | any | literly litterly litteraly
really | emphasis | 0 | any | rlly reallyy realy reely
seriously | emphasis | 0 | any | srs seriosly seriuosly
totally | emphasis | 0 | any | totes totaly
obviously | filler | 0 | any | obvs obvi obviosly
absolutely | emphasis | 0 | any | absolutly
especially | function | 0 | any | esp especialy
whatever | reaction | - | reaction vent | whatevs whatevr wtv
favorite | evaluation | + | chat question | fav favs favv favourit favorit
beautiful | evaluation | + | love reaction | beautifull beutiful beautful
gorgeous | evaluation | + | love | gorg gorgous
adorable | evaluation | + | love reaction | adorbs
cute | evaluation | + | love reaction | cutee cuteee
awesome | evaluation | + | reaction news | awsome awesum
amazing | evaluation | + | reaction news | amazin amzing amazingg
perfect | evaluation | + | reaction | perfcet
delicious | evaluation | + | chat | delish delicous
hilarious | evaluation | + | reaction | hilarous
ridiculous | evaluation | - | vent | ridic rediculous
suspicious | evaluation | - | tease story | suss
jealous | evaluation | - | tease love | jealos
annoying | evaluation | - | vent | annoyin
annoyed | evaluation | - | vent | anoyed
tired | evaluation | - | vent | tierd tiredd tird
exhausted | evaluation | - | vent | exausted exhuasted
sleepy | evaluation | - | vent bye | sleepyy eepy
hungry | evaluation | - | vent chat | hungy hungryy hungery
boring | evaluation | - | vent | borin boringg
bored | evaluation | - | vent | boredd
busy | evaluation | - | vent plan | bizzy busyy
stressed | evaluation | - | vent | stresed
depressed | evaluation | - | vent | depresed
weird | evaluation | - | tease story | wierd weirdd
awkward | evaluation | - | story vent | awkard
embarrassed | evaluation | - | vent | embarrased
embarrassing | evaluation | - | vent | embarrasing
disappointed | evaluation | - | vent | dissapointed
excited | evaluation | + | news plan | exicted
happy | evaluation | + | news | hapy
crazy | evaluation | 0 | reaction | crazyy
nice | evaluation | + | reaction | noice nicee niice
cool | evaluation | + | reaction | kewl coool
relationship | content | 0 | love | relashionship
restaurant | content | 0 | plan | restaraunt resturant
breakfast | content | 0 | chat | brekky brekkie breakfest
dinner | content | 0 | plan chat | dinna
coffee | content | 0 | chat | cofee coffe
chocolate | content | + | chat | choccy choclate
sandwich | content | 0 | chat | sandwhich
laundry | content | - | vent | laundy
sleeping | content | 0 | chat | sleepin slepping
going | content | 0 | plan | goin
doing | content | 0 | question | doin
too much information | reaction | 0 | reaction tease | tmi
`;
const read = (list, language) => list.trim().split('\n').map(line => {
    const [standard, role, tone, contexts, forms] = line.split(' | ').map(s => s.trim());
    return { standard: standard, role: role, tone: tone === '+' ? 1 : tone === '-' ? -1 : 0, contexts: contexts, forms: forms.split(' '), language };
});
exports.SLANG = [...read(INDONESIAN, 'id'), ...read(ENGLISH, 'en')];
