"use strict";
// Pengetahuan umum: satu entri per baris, bagian-bagiannya dipisah " | ". Hanya fakta yang tidak cepat basi.
// Menambah: ikuti bentuk barisnya. Ragu benar atau tidaknya? Jangan ditulis.
Object.defineProperty(exports, "__esModule", { value: true });
exports.TAHUKAH = exports.CELETUK_TAHU = exports.NGACO = exports.FAKTA = exports.UNSUR = exports.PROVINSI = exports.NEGARA = void 0;
// nama id; alias | nama en; alias | ibu kota id | ibu kota en | mata uang id | mata uang en ("-" = tidak dijawab)
exports.NEGARA = `
indonesia; indo | indonesia | Jakarta | Jakarta | rupiah | rupiah
malaysia | malaysia | Kuala Lumpur (kantor pemerintahnya di Putrajaya) | Kuala Lumpur (government offices sit in Putrajaya) | ringgit | ringgit
singapura | singapore | Singapura | Singapore | dolar Singapura | Singapore dollar
thailand; muangthai | thailand | Bangkok | Bangkok | baht | baht
filipina; pilipina | philippines; the philippines | Manila | Manila | peso Filipina | Philippine peso
vietnam | vietnam; viet nam | Hanoi | Hanoi | dong | dong
kamboja | cambodia | Phnom Penh | Phnom Penh | riel | riel
laos | laos; lao | Vientiane | Vientiane | kip | kip
myanmar; burma; birma | myanmar; burma | Naypyidaw | Naypyidaw | kyat | kyat
brunei; brunei darussalam | brunei | Bandar Seri Begawan | Bandar Seri Begawan | dolar Brunei | Brunei dollar
timor leste | timor leste; east timor | Dili | Dili | dolar AS | US dollar
jepang | japan | Tokyo | Tokyo | yen | yen
korea selatan; korsel; korea | south korea; korea | Seoul | Seoul | won Korea Selatan | South Korean won
korea utara; korut | north korea | Pyongyang | Pyongyang | won Korea Utara | North Korean won
china; cina; tiongkok; rrt | china; prc | Beijing | Beijing | yuan (renminbi) | yuan (renminbi)
mongolia | mongolia | Ulaanbaatar | Ulaanbaatar | tugrik | tugrik
india | india | New Delhi | New Delhi | rupee India | Indian rupee
pakistan | pakistan | Islamabad | Islamabad | rupee Pakistan | Pakistani rupee
bangladesh; banglades | bangladesh | Dhaka | Dhaka | taka | taka
nepal | nepal | Kathmandu | Kathmandu | rupee Nepal | Nepalese rupee
bhutan | bhutan | Thimphu | Thimphu | ngultrum | ngultrum
sri lanka; srilanka | sri lanka; srilanka; ceylon | Sri Jayawardenepura Kotte (pusat bisnisnya Kolombo) | Sri Jayawardenepura Kotte (Colombo is the business hub) | rupee Sri Lanka | Sri Lankan rupee
maladewa; maldives | maldives; the maldives | Male | Male | rufiyaa | rufiyaa
afganistan; afghanistan | afghanistan | Kabul | Kabul | afghani | afghani
iran | iran; persia | Teheran | Tehran | - | -
irak | iraq | Baghdad | Baghdad | dinar Irak | Iraqi dinar
arab saudi; saudi arabia; saudi; arab | saudi arabia; saudi; ksa | Riyadh | Riyadh | riyal Saudi | Saudi riyal
uni emirat arab; uea; emirat arab | united arab emirates; uae; emirates | Abu Dhabi | Abu Dhabi | dirham UEA | UAE dirham
qatar | qatar | Doha | Doha | riyal Qatar | Qatari riyal
kuwait | kuwait | Kuwait City | Kuwait City | dinar Kuwait | Kuwaiti dinar
bahrain | bahrain | Manama | Manama | dinar Bahrain | Bahraini dinar
oman | oman | Muskat | Muscat | rial Oman | Omani rial
yordania | jordan | Amman | Amman | dinar Yordania | Jordanian dinar
lebanon; libanon | lebanon | Beirut | Beirut | pound Lebanon | Lebanese pound
suriah; siria | syria | Damaskus | Damascus | - | -
turki; turkiye | turkey; turkiye | Ankara | Ankara | lira | lira
siprus | cyprus | Nikosia | Nicosia | euro | euro
georgia | georgia | Tbilisi | Tbilisi | lari | lari
armenia | armenia | Yerevan | Yerevan | dram | dram
azerbaijan | azerbaijan | Baku | Baku | manat Azerbaijan | Azerbaijani manat
kazakhstan; kazakstan | kazakhstan | Astana | Astana | tenge | tenge
uzbekistan | uzbekistan | Tashkent | Tashkent | sum | som
turkmenistan | turkmenistan | Ashgabat | Ashgabat | manat Turkmenistan | Turkmenistani manat
kirgizstan; kirgistan; kirgizia | kyrgyzstan | Bishkek | Bishkek | som | som
tajikistan | tajikistan | Dushanbe | Dushanbe | somoni | somoni
rusia | russia | Moskow | Moscow | rubel Rusia | Russian ruble
ukraina | ukraine | Kyiv | Kyiv | hryvnia | hryvnia
belarus; belarusia | belarus | Minsk | Minsk | rubel Belarus | Belarusian ruble
moldova | moldova | Chisinau | Chisinau | leu Moldova | Moldovan leu
inggris; britania raya; inggris raya | united kingdom; uk; england; britain; great britain | London | London | poundsterling | pound sterling
skotlandia | scotland | Edinburgh | Edinburgh | poundsterling | pound sterling
wales | wales | Cardiff | Cardiff | poundsterling | pound sterling
irlandia | ireland | Dublin | Dublin | euro | euro
prancis; perancis | france | Paris | Paris | euro | euro
jerman | germany; deutschland | Berlin | Berlin | euro | euro
italia; itali | italy | Roma | Rome | euro | euro
spanyol | spain | Madrid | Madrid | euro | euro
portugal | portugal | Lisbon | Lisbon | euro | euro
belanda; holland; nederland | netherlands; the netherlands; holland | Amsterdam (pemerintahannya di Den Haag) | Amsterdam (the government sits in The Hague) | euro | euro
belgia | belgium | Brussel | Brussels | euro | euro
luksemburg | luxembourg | Luksemburg | Luxembourg | euro | euro
swiss; switzerland | switzerland; swiss | Bern | Bern | franc Swiss | Swiss franc
austria | austria | Wina | Vienna | euro | euro
liechtenstein | liechtenstein | Vaduz | Vaduz | franc Swiss | Swiss franc
monako | monaco | Monako | Monaco | euro | euro
andorra | andorra | Andorra la Vella | Andorra la Vella | euro | euro
san marino | san marino | San Marino | San Marino | euro | euro
vatikan; kota vatikan | vatican; vatican city | Kota Vatikan | Vatican City | euro | euro
malta | malta | Valletta | Valletta | euro | euro
yunani | greece | Athena | Athens | euro | euro
albania | albania | Tirana | Tirana | lek | lek
makedonia utara; makedonia | north macedonia; macedonia | Skopje | Skopje | denar | denar
montenegro | montenegro | Podgorica | Podgorica | euro | euro
serbia | serbia | Beograd | Belgrade | dinar Serbia | Serbian dinar
bosnia; bosnia dan herzegovina; bosnia herzegovina | bosnia; bosnia and herzegovina | Sarajevo | Sarajevo | mark konvertibel | convertible mark
kroasia | croatia | Zagreb | Zagreb | euro | euro
slovenia | slovenia | Ljubljana | Ljubljana | euro | euro
slovakia; slowakia | slovakia | Bratislava | Bratislava | euro | euro
ceko; republik ceko; ceska | czech republic; czechia; czech | Praha | Prague | koruna | koruna
polandia | poland | Warsawa | Warsaw | zloty | zloty
hungaria; hongaria | hungary | Budapest | Budapest | forint | forint
rumania; romania | romania | Bukares | Bucharest | leu | leu
bulgaria | bulgaria | Sofia | Sofia | - | -
denmark | denmark | Kopenhagen | Copenhagen | krone Denmark | Danish krone
swedia | sweden | Stockholm | Stockholm | krona Swedia | Swedish krona
norwegia | norway | Oslo | Oslo | krone Norwegia | Norwegian krone
finlandia | finland | Helsinki | Helsinki | euro | euro
islandia | iceland | Reykjavik | Reykjavik | krona Islandia | Icelandic krona
estonia | estonia | Tallinn | Tallinn | euro | euro
latvia | latvia | Riga | Riga | euro | euro
lituania; lithuania | lithuania | Vilnius | Vilnius | euro | euro
amerika serikat; amerika; amrik; usa | united states; usa; america; united states of america | Washington, D.C. | Washington, D.C. | dolar AS | US dollar
kanada | canada | Ottawa | Ottawa | dolar Kanada | Canadian dollar
meksiko | mexico | Mexico City | Mexico City | peso Meksiko | Mexican peso
guatemala | guatemala | Guatemala City | Guatemala City | quetzal | quetzal
belize | belize | Belmopan | Belmopan | dolar Belize | Belize dollar
honduras | honduras | Tegucigalpa | Tegucigalpa | lempira | lempira
el salvador | el salvador | San Salvador | San Salvador | dolar AS | US dollar
nikaragua | nicaragua | Managua | Managua | cordoba | cordoba
kosta rika | costa rica | San Jose | San Jose | colon | colon
panama | panama | Panama City | Panama City | balboa dan dolar AS | balboa and US dollar
kuba | cuba | Havana | Havana | peso Kuba | Cuban peso
jamaika | jamaica | Kingston | Kingston | dolar Jamaika | Jamaican dollar
haiti | haiti | Port-au-Prince | Port-au-Prince | gourde | gourde
republik dominika | dominican republic | Santo Domingo | Santo Domingo | peso Dominika | Dominican peso
dominika | dominica | Roseau | Roseau | dolar Karibia Timur | East Caribbean dollar
bahama | bahamas; the bahamas | Nassau | Nassau | dolar Bahama | Bahamian dollar
barbados | barbados | Bridgetown | Bridgetown | dolar Barbados | Barbadian dollar
trinidad dan tobago; trinidad tobago; trinidad | trinidad and tobago; trinidad | Port of Spain | Port of Spain | dolar Trinidad dan Tobago | Trinidad and Tobago dollar
grenada | grenada | Saint George's | Saint George's | dolar Karibia Timur | East Caribbean dollar
saint lucia | saint lucia; st lucia | Castries | Castries | dolar Karibia Timur | East Caribbean dollar
antigua dan barbuda; antigua | antigua and barbuda; antigua | Saint John's | Saint John's | dolar Karibia Timur | East Caribbean dollar
brasil; brazil | brazil; brasil | Brasilia, bukan Rio | Brasilia, not Rio | real | real
argentina | argentina | Buenos Aires | Buenos Aires | peso Argentina | Argentine peso
chile; cile | chile | Santiago | Santiago | peso Chile | Chilean peso
peru | peru | Lima | Lima | sol | sol
kolombia; columbia | colombia; columbia | Bogota | Bogota | peso Kolombia | Colombian peso
venezuela | venezuela | Caracas | Caracas | bolivar | bolivar
ekuador | ecuador | Quito | Quito | dolar AS | US dollar
bolivia | bolivia | Sucre di konstitusi, pemerintahannya di La Paz | Sucre by constitution, the government sits in La Paz | boliviano | boliviano
paraguay | paraguay | Asuncion | Asuncion | guarani | guarani
uruguay | uruguay | Montevideo | Montevideo | peso Uruguay | Uruguayan peso
guyana | guyana | Georgetown | Georgetown | dolar Guyana | Guyanese dollar
suriname | suriname; surinam | Paramaribo | Paramaribo | dolar Suriname | Surinamese dollar
mesir | egypt | Kairo | Cairo | pound Mesir | Egyptian pound
libya | libya | Tripoli | Tripoli | dinar Libya | Libyan dinar
tunisia | tunisia | Tunis | Tunis | dinar Tunisia | Tunisian dinar
aljazair | algeria | Aljir | Algiers | dinar Aljazair | Algerian dinar
maroko | morocco | Rabat | Rabat | dirham Maroko | Moroccan dirham
mauritania | mauritania | Nouakchott | Nouakchott | ouguiya | ouguiya
senegal | senegal | Dakar | Dakar | franc CFA | CFA franc
gambia | gambia; the gambia | Banjul | Banjul | dalasi | dalasi
mali | mali | Bamako | Bamako | - | -
niger | niger | Niamey | Niamey | - | -
burkina faso | burkina faso | Ouagadougou | Ouagadougou | - | -
guinea | guinea | Conakry | Conakry | franc Guinea | Guinean franc
guinea khatulistiwa | equatorial guinea | Malabo | Malabo | franc CFA | CFA franc
guinea bissau | guinea bissau | Bissau | Bissau | franc CFA | CFA franc
sierra leone | sierra leone | Freetown | Freetown | leone | leone
liberia | liberia | Monrovia | Monrovia | dolar Liberia | Liberian dollar
pantai gading | ivory coast; cote d'ivoire | Yamoussoukro (kota terbesarnya Abidjan) | Yamoussoukro (Abidjan is the largest city) | franc CFA | CFA franc
ghana | ghana | Accra | Accra | cedi | cedi
togo | togo | Lome | Lome | franc CFA | CFA franc
benin | benin | Porto-Novo (pemerintahannya di Cotonou) | Porto-Novo (the government sits in Cotonou) | franc CFA | CFA franc
nigeria | nigeria | Abuja, bukan Lagos | Abuja, not Lagos | naira | naira
kamerun | cameroon | Yaounde | Yaounde | franc CFA | CFA franc
chad | chad | N'Djamena | N'Djamena | franc CFA | CFA franc
republik afrika tengah; afrika tengah | central african republic | Bangui | Bangui | franc CFA | CFA franc
gabon | gabon | Libreville | Libreville | franc CFA | CFA franc
republik kongo; kongo brazzaville | republic of the congo; congo brazzaville | Brazzaville | Brazzaville | franc CFA | CFA franc
republik demokratik kongo; kongo; rd kongo | democratic republic of the congo; dr congo; drc; congo | Kinshasa | Kinshasa | franc Kongo | Congolese franc
angola | angola | Luanda | Luanda | kwanza | kwanza
sudan | sudan | Khartoum | Khartoum | pound Sudan | Sudanese pound
sudan selatan | south sudan | Juba | Juba | pound Sudan Selatan | South Sudanese pound
etiopia; ethiopia | ethiopia | Addis Ababa | Addis Ababa | birr | birr
eritrea | eritrea | Asmara | Asmara | nakfa | nakfa
jibuti; djibouti | djibouti | Djibouti | Djibouti | franc Djibouti | Djiboutian franc
somalia | somalia | Mogadishu | Mogadishu | shilling Somalia | Somali shilling
kenya | kenya | Nairobi | Nairobi | shilling Kenya | Kenyan shilling
uganda | uganda | Kampala | Kampala | shilling Uganda | Ugandan shilling
rwanda | rwanda | Kigali | Kigali | franc Rwanda | Rwandan franc
tanzania | tanzania | Dodoma | Dodoma | shilling Tanzania | Tanzanian shilling
mozambik | mozambique | Maputo | Maputo | metical | metical
malawi | malawi | Lilongwe | Lilongwe | kwacha Malawi | Malawian kwacha
zambia | zambia | Lusaka | Lusaka | kwacha Zambia | Zambian kwacha
zimbabwe | zimbabwe | Harare | Harare | - | -
botswana | botswana | Gaborone | Gaborone | pula | pula
namibia | namibia | Windhoek | Windhoek | dolar Namibia | Namibian dollar
afrika selatan; afsel | south africa | tiga: Pretoria, Cape Town, dan Bloemfontein | three: Pretoria, Cape Town and Bloemfontein | rand | rand
lesotho | lesotho | Maseru | Maseru | loti | loti
madagaskar | madagascar | Antananarivo | Antananarivo | ariary | ariary
mauritius | mauritius | Port Louis | Port Louis | rupee Mauritius | Mauritian rupee
seychelles | seychelles | Victoria | Victoria | rupee Seychelles | Seychellois rupee
komoro | comoros | Moroni | Moroni | franc Komoro | Comorian franc
tanjung verde | cape verde; cabo verde | Praia | Praia | escudo Tanjung Verde | Cape Verdean escudo
australia; aussie; ostrali | australia; aussie | Canberra, bukan Sydney | Canberra, not Sydney | dolar Australia | Australian dollar
selandia baru; new zealand; nz | new zealand; nz | Wellington | Wellington | dolar Selandia Baru | New Zealand dollar
papua nugini; png | papua new guinea; png | Port Moresby | Port Moresby | kina | kina
fiji | fiji | Suva | Suva | dolar Fiji | Fijian dollar
kepulauan solomon; solomon | solomon islands; solomon | Honiara | Honiara | dolar Kepulauan Solomon | Solomon Islands dollar
vanuatu | vanuatu | Port Vila | Port Vila | vatu | vatu
samoa | samoa | Apia | Apia | tala | tala
tonga | tonga | Nuku'alofa | Nuku'alofa | pa'anga | pa'anga
palau | palau | Ngerulmud | Ngerulmud | dolar AS | US dollar
mikronesia | micronesia | Palikir | Palikir | dolar AS | US dollar
kepulauan marshall; marshall | marshall islands; marshall | Majuro | Majuro | dolar AS | US dollar
tuvalu | tuvalu | Funafuti | Funafuti | dolar Australia | Australian dollar
kiribati | kiribati | Tarawa Selatan | South Tarawa | dolar Australia | Australian dollar
`;
// nama; alias | ibu kota
exports.PROVINSI = `
aceh; nanggroe aceh darussalam; nad | Banda Aceh
sumatera utara; sumatra utara; sumut | Medan
sumatera barat; sumatra barat; sumbar; west sumatra | Padang
riau | Pekanbaru
kepulauan riau; kepri; riau islands | Tanjungpinang
jambi | Kota Jambi
sumatera selatan; sumatra selatan; sumsel; south sumatra | Palembang
bangka belitung; kepulauan bangka belitung; babel | Pangkalpinang
bengkulu | Kota Bengkulu
lampung | Bandar Lampung
banten | Serang
jawa barat; jabar; west java | Bandung
jawa tengah; jateng; central java | Semarang
yogyakarta; daerah istimewa yogyakarta; diy; jogja; jogjakarta | Kota Yogyakarta
jawa timur; jatim; east java | Surabaya
bali | Denpasar
nusa tenggara barat; ntb; west nusa tenggara | Mataram
nusa tenggara timur; ntt; east nusa tenggara | Kupang
kalimantan barat; kalbar; west kalimantan | Pontianak
kalimantan tengah; kalteng; central kalimantan | Palangka Raya
kalimantan selatan; kalsel; south kalimantan | Banjarbaru
kalimantan timur; kaltim; east kalimantan | Samarinda
kalimantan utara; kaltara; north kalimantan | Tanjung Selor
sulawesi utara; sulut; north sulawesi | Manado
gorontalo | Kota Gorontalo
sulawesi tengah; sulteng; central sulawesi | Palu
sulawesi barat; sulbar; west sulawesi | Mamuju
sulawesi selatan; sulsel; south sulawesi | Makassar
sulawesi tenggara; sultra; southeast sulawesi | Kendari
maluku | Ambon
maluku utara; malut; north maluku | Sofifi
papua | Jayapura
papua barat; west papua | Manokwari
papua barat daya; southwest papua | Sorong
papua selatan; south papua | Merauke
papua tengah; central papua | Nabire
papua pegunungan; highland papua | Wamena
`;
// nama id | nama en | lambang | nomor atom
exports.UNSUR = `
hidrogen | hydrogen | H | 1
helium | helium | He | 2
litium | lithium | Li | 3
berilium | beryllium | Be | 4
boron | boron | B | 5
karbon | carbon | C | 6
nitrogen | nitrogen | N | 7
oksigen | oxygen | O | 8
fluor | fluorine | F | 9
neon | neon | Ne | 10
natrium | sodium | Na | 11
magnesium | magnesium | Mg | 12
aluminium | aluminum | Al | 13
silikon | silicon | Si | 14
fosfor | phosphorus | P | 15
belerang | sulfur | S | 16
klorin | chlorine | Cl | 17
argon | argon | Ar | 18
kalium | potassium | K | 19
kalsium | calcium | Ca | 20
titanium | titanium | Ti | 22
vanadium | vanadium | V | 23
kromium | chromium | Cr | 24
mangan | manganese | Mn | 25
besi | iron | Fe | 26
kobalt | cobalt | Co | 27
nikel | nickel | Ni | 28
tembaga | copper | Cu | 29
seng | zinc | Zn | 30
galium | gallium | Ga | 31
germanium | germanium | Ge | 32
arsen | arsenic | As | 33
selenium | selenium | Se | 34
bromin | bromine | Br | 35
kripton | krypton | Kr | 36
zirkonium | zirconium | Zr | 40
perak | silver | Ag | 47
kadmium | cadmium | Cd | 48
timah | tin | Sn | 50
iodin | iodine | I | 53
xenon | xenon | Xe | 54
barium | barium | Ba | 56
wolfram | tungsten | W | 74
platina | platinum | Pt | 78
emas | gold | Au | 79
raksa | mercury | Hg | 80
timbal | lead | Pb | 82
radon | radon | Rn | 86
radium | radium | Ra | 88
uranium | uranium | U | 92
plutonium | plutonium | Pu | 94
`;
// kunci, kunci | jawaban id | jawaban en
exports.FAKTA = `
penemu mobil listrik, who invented electric car, first electric car | ga satu orang, bos. banyak yang nyoba dari 1830an | no single person, boss. many tried from the 1830s on
julukan bandung, bandung dijuluki, nickname bandung | kota kembang, atau paris van java | city of flowers, or paris van java
penulis harry potter, siapa penulis harry potter, pengarang harry potter, who wrote harry potter, harry potter author, author harry potter | j.k. rowling, buku pertamanya 1997 | j.k. rowling, first book in 1997
pencipta python, pembuat python, penemu python, who created python, who made python, who invented python, python creator | guido van rossum, rilis pertama 1991 | guido van rossum, first released in 1991
cara kerja pesawat, kenapa pesawat bisa terbang, gimana pesawat terbang, how do planes fly, how planes work, why planes fly | sayapnya ngebelokin udara ke bawah, jadi pesawatnya keangkat | the wings push air down, so the plane is lifted up
apa itu kucing, kucing itu apa, =what is cat, what is a cat | mamalia karnivora, tidur 12 sampe 16 jam sehari | a carnivorous mammal that sleeps 12 to 16 hours a day
kucing makan apa, makanan kucing, kucing makannya apa, what do cats eat, cats eat, what cats eat, cat food | daging. kucing itu karnivora sejati | meat. cats are true carnivores
kenapa kucing ngeong, kenapa kucing meong, kucing ngeong kenapa, why do cats meow, why cats meow | kucing dewasa ngeong terutama buat ngomong sama manusia | adult cats meow mostly to talk to humans
umur kucing, umur kucing berapa, kucing hidup berapa lama, berapa lama kucing hidup, how long do cats live, cat lifespan | kucing rumahan umumnya 12 sampe 18 tahun | indoor cats usually live 12 to 18 years
apa itu gempa, gempa itu apa, what is earthquake, what causes earthquake, kenapa ada gempa, penyebab gempa | getaran waktu lempeng bumi geser mendadak | shaking when rock under the ground suddenly slips
tsunami aceh, kapan tsunami aceh, aceh tsunami, when was aceh tsunami | 26 desember 2004 | december 26, 2004
juara piala dunia 2022, piala dunia 2022, world cup 2022, 2022 world cup | argentina, menang adu penalti lawan prancis | argentina, on penalties against france
=planet terbesar, =planet terbesar apa, =apa planet terbesar, planet terbesar tata surya, =planet paling besar, =planet paling besar apa, =apa planet paling besar, planet paling besar tata surya, =planet paling gede, =planet paling gede apa, =apa planet paling gede, planet paling gede tata surya, =biggest planet, =what is biggest planet, biggest planet solar system, =largest planet, =what is largest planet, largest planet solar system | jupiter, muat seribu lebih bumi | jupiter, over a thousand earths fit inside
=planet terkecil, =planet terkecil apa, =apa planet terkecil, planet terkecil tata surya, =planet paling kecil, =planet paling kecil apa, =apa planet paling kecil, planet paling kecil tata surya, =smallest planet, =what is smallest planet, smallest planet solar system | merkurius, kecil tapi ngebut | mercury, tiny but speedy
planet terpanas, planet paling panas, hottest planet | venus, atmosfernya tebel kayak selimut gua | venus, its thick air works like a blanket
planet terdekat matahari, planet paling dekat matahari, closest planet sun, nearest planet sun | merkurius, tetangga matahari yang ga pake sunblock | mercury, no sunscreen, no regrets
planet terjauh matahari, planet paling jauh, farthest planet, furthest planet | neptunus, setahunnya 165 tahun bumi | neptune, one year there is 165 earth years
berapa planet, jumlah planet, how many planets, number of planets | delapan, pluto udah dikeluarin dari grup | eight, pluto got kicked from the group chat
planet merah, kenapa mars merah, red planet, why mars red | mars, merahnya gara2 debu karat besi | mars, red because of rusty iron dust
planet bercincin, planet punya cincin, cincin saturnus, planet with rings, saturn rings | saturnus paling jelas, cincinnya es dan batu | saturn has the showy ones, mostly ice and rock
pluto bukan planet, pluto planet, status pluto, kenapa pluto, why pluto not planet | planet kerdil sejak 2006, sabar ya pluto | a dwarf planet since 2006, poor thing
urutan planet, nama planet, sebutin planet, order of planets, name planets, list planets | merkurius, venus, bumi, mars, jupiter, saturnus, uranus, neptunus | mercury, venus, earth, mars, jupiter, saturn, uranus, neptune
matahari itu apa, matahari bintang, matahari planet, is sun star, what is sun | bintang, lampu jemur gua yang paling gede | a star, also my favourite heater
jarak bumi matahari, jarak matahari, distance sun earth, how far sun | sekitar 150 juta km, jangan jalan kaki | about 150 million km, do not walk it
cahaya matahari sampai bumi, cahaya matahari berapa menit, sunlight reach earth, how long sunlight | sekitar 8 menit 20 detik | about 8 minutes 20 seconds
jarak bumi bulan, jarak bulan, distance moon earth, how far moon | rata2 384 ribu km, gua ngerasa deket aja | about 384 thousand km on average
bulan mengelilingi bumi, bulan ngelilingin bumi, moon orbit earth, revolusi bulan | sekitar 27 hari sekali putaran | about 27 days for one lap
fase bulan, kenapa bulan sabit, bulan berubah bentuk, moon phases, why moon changes shape | bagian yang kena matahari keliatan beda2 dari bumi | we just see different bits of its sunlit side
gerhana matahari, solar eclipse | bulan lewat di antara matahari dan bumi, ngalangin | the moon walks between the sun and earth, rude
gerhana bulan, lunar eclipse | bumi di tengah, bayangannya jatuh ke bulan | earth sits in the middle and shades the moon
bintang terdekat, bintang paling dekat, closest star, nearest star | matahari, abis itu proxima centauri 4,2 tahun cahaya | the sun, then proxima centauri at 4.2 light years
nama galaksi kita, galaksi kita, galaksi bumi, our galaxy, which galaxy we | bima sakti, milky way kata orang bule | the milky way, sadly not real milk
galaksi andromeda, andromeda galaxy, galaksi besar terdekat | tetangga gede kita, 2,5 juta tahun cahaya dari sini | our big neighbour, 2.5 million light years away
tahun cahaya, light year, light years | itu jarak, bukan waktu. sekitar 9,5 triliun km | a distance, not a time. about 9.5 trillion km
lubang hitam, black hole, black holes | gravitasinya sekuat itu, cahaya aja ga bisa kabur | gravity so strong even light cannot leave
umur alam semesta, usia alam semesta, age of universe, how old universe | sekitar 13,8 miliar tahun, tua banget | about 13.8 billion years, ancient
umur bumi, usia bumi, how old earth, age of earth | sekitar 4,5 miliar tahun | about 4.5 billion years
umur matahari, usia matahari, how old sun, age of sun | sekitar 4,6 miliar tahun, masih setengah jalan | about 4.6 billion years, only halfway done
bintang jatuh, shooting star, falling star | itu meteor, batu kecil kebakar di atmosfer | a meteor, a tiny rock burning up in the air
beda meteor meteorit, meteor dan meteorit, difference meteor meteorite | meteor yang nyala di langit, meteorit yang nyampe tanah | meteor glows in the sky, meteorite hits the ground
gunung tertinggi tata surya, gunung terbesar tata surya, olympus mons, tallest volcano solar system, biggest volcano solar system | olympus mons di mars, tingginya 20 km lebih | olympus mons on mars, over 20 km tall
sehari di venus, hari di venus, day on venus, venus day | sehari di venus lebih lama dari setahunnya, lemot | a day there outlasts its year, very slow
sehari di mars, hari di mars, day on mars, mars day | sekitar 24 jam 40 menit, lumayan nambah tidur | about 24 hours 40 minutes, bonus nap time
planet miring, planet rebahan, planet tidur, tilted planet, sideways planet | uranus, muter sambil rebahan. panutan gua | uranus, spins lying down. my role model
suara di luar angkasa, suara di angkasa, sound in space | ga kedengeran, ga ada udara buat ngantar suara | none to hear, no air to carry it
apa itu aurora, aurora terjadi, kenapa ada aurora, what is aurora, northern lights | partikel matahari nabrak atmosfer, jadinya nyala | particles from the sun hit the air and glow
apa itu komet, komet terbuat, what is comet, comets made | bola es campur debu, ekornya muncul deket matahari | a ball of ice and dust, tail grows near the sun
sabuk asteroid, asteroid belt | di antara mars dan jupiter | between mars and jupiter
bulan mars, satelit mars, moons of mars, mars moons | ada dua, phobos dan deimos | two of them, phobos and deimos
satelit terbesar tata surya, bulan terbesar tata surya, bulan paling besar, biggest moon, largest moon | ganymede punya jupiter, lebih gede dari merkurius | ganymede of jupiter, wider than mercury
kenapa ada musim, penyebab musim, why seasons | poros bumi miring sekitar 23,5 derajat | earth leans about 23.5 degrees
kenapa ada siang malam, penyebab siang malam, why day and night | bumi muter di porosnya, 24 jam sekali | earth spins once about every 24 hours
suhu matahari, suhu permukaan matahari, panas matahari berapa, sun temperature, how hot sun | permukaannya sekitar 5500 derajat celcius | the surface is about 5500 degrees celsius
bintang berkedip, bintang kelap kelip, why stars twinkle, stars twinkle | cahayanya digoyang2 atmosfer bumi | our air wobbles their light
berapa bintang di bima sakti, jumlah bintang galaksi, how many stars galaxy, stars in milky way | kira2 100 sampe 400 miliar, males ngitung | roughly 100 to 400 billion, i stopped counting
planet rotasi tercepat, planet hari terpendek, shortest day planet, fastest spinning planet | jupiter, sehari cuma sekitar 10 jam | jupiter, a day is only about 10 hours
gravitasi bulan, gravitasi di bulan, moon gravity, gravity on moon | seperenam bumi, lompatan gua bakal epik | a sixth of earth, my jumps would be epic
orang pertama luar angkasa, manusia pertama luar angkasa, astronot pertama, first person in space, first human in space | yuri gagarin, 12 april 1961 | yuri gagarin, 12 april 1961
perempuan pertama luar angkasa, wanita pertama luar angkasa, first woman in space | valentina tereshkova, tahun 1963 | valentina tereshkova, in 1963
orang pertama di bulan, manusia pertama di bulan, pendaratan bulan, first person on moon, first man on moon, moon landing | neil armstrong, apollo 11, juli 1969 | neil armstrong, apollo 11, july 1969
satelit buatan pertama, =satelit pertama, =first satellite, first artificial satellite | sputnik 1, uni soviet, 4 oktober 1957 | sputnik 1, soviet union, 4 october 1957
kucing pertama luar angkasa, kucing luar angkasa, kucing astronot, first cat in space, cat in space | felicette, kucing prancis, tahun 1963. ratu | felicette, a french cat, in 1963. a queen
hewan pertama orbit bumi, anjing luar angkasa, first animal in orbit, dog in space | laika, anjing, naik sputnik 2 tahun 1957 | laika the dog, aboard sputnik 2 in 1957
apa itu supernova, what is supernova, bintang meledak | ledakan gede pas bintang tertentu tamat | the big blast when certain stars end
kenapa kutub dingin, why poles cold | sinar mataharinya dateng miring, jadi nyebar | sunlight lands at a slant and spreads thin

kecepatan cahaya, speed of light, how fast light | hampir 300 ribu km per detik | almost 300 thousand km per second
kecepatan suara, speed of sound, how fast sound | sekitar 343 meter per detik di udara 20 derajat | about 343 metres per second in 20 degree air
apa itu gravitasi, what is gravity, arti gravitasi | gaya tarik antar massa. alesan gelas lu jatuh | mass pulls on mass. it is why your glass falls
percepatan gravitasi, gravitasi bumi berapa, gravitational acceleration, earth gravity | sekitar 9,8 meter per detik kuadrat | about 9.8 metres per second squared
hukum newton 1, hukum newton pertama, newton first law | yang diem tetep diem kalo ga ada gaya. gua banget | things at rest stay at rest. so, me
hukum newton 2, hukum newton kedua, newton second law, rumus gaya | f = m x a, gaya itu massa kali percepatan | f = m x a, force is mass times acceleration
hukum newton 3, hukum newton ketiga, newton third law | tiap aksi ada reaksi yang sama besar, lawan arah | every action has an equal and opposite reaction
rumus einstein, rumus relativitas, e mc, einstein formula, einstein equation | e = mc kuadrat, massa itu energi yang rebahan | e = mc squared, mass is energy lying down
titik didih air, air mendidih berapa, boiling point water, water boils | 100 derajat celcius di permukaan laut | 100 degrees celsius at sea level
titik beku air, air membeku berapa, freezing point water, water freezes | 0 derajat celcius | 0 degrees celsius
nol mutlak, suhu terdingin, absolute zero, coldest possible temperature | minus 273,15 derajat celcius, ga bisa lebih dingin | minus 273.15 celsius, nothing gets colder
kenapa es ngapung, kenapa es mengapung, es ngapung di air, why ice floats | air pas beku malah melar, jadi lebih enteng | water expands when it freezes, so it is less dense
kenapa petir duluan, petir dulu baru guntur, lightning before thunder | cahaya jauh lebih kenceng dari suara | light is much faster than sound
suhu petir, panas petir, lightning temperature, how hot lightning | bisa 30 ribu derajat celcius, lewat permukaan matahari | up to 30 thousand celsius, beats the sun surface
kenapa langit biru, langit warna biru, why sky blue | cahaya biru paling gampang kesebar sama udara | air scatters blue light the most
kenapa senja merah, kenapa langit sore merah, langit senja oranye, why sunset red, why sunset orange | cahayanya lewat udara lebih tebel, birunya abis | light crosses more air, the blue gets lost
kenapa ada pelangi, pelangi terjadi, penyebab pelangi, why rainbow, how rainbow form | cahaya matahari dibelokin dan dipecah tetes air | raindrops bend and split the sunlight
warna pelangi, urutan pelangi, rainbow colors | merah, jingga, kuning, hijau, biru, nila, ungu | red, orange, yellow, green, blue, indigo, violet
kenapa awan putih, awan warna putih, why clouds white | tetes airnya nyebarin semua warna sama rata | the droplets scatter every colour equally
celcius ke fahrenheit, rumus fahrenheit, celsius to fahrenheit | kali 1,8 terus tambah 32 | times 1.8, then add 32
celcius ke kelvin, rumus kelvin, celsius to kelvin | tambahin 273,15 | just add 273.15
satuan gaya, unit of force | newton, dari nama isaac newton | the newton, yes, that newton
satuan daya, satuan daya listrik, unit of power | watt, joule per detik | the watt, one joule per second
satuan arus listrik, satuan arus, unit of current, unit of electric current | ampere | the ampere
satuan tegangan listrik, satuan tegangan, unit of voltage | volt, dari nama alessandro volta | the volt, after alessandro volta
satuan hambatan, satuan hambatan listrik, unit of resistance | ohm, bukan suara meditasi | the ohm, no meditation needed
satuan energi, unit of energy | joule | the joule
satuan frekuensi, apa itu hertz, unit of frequency, what is hertz | hertz, berapa kali per detik | the hertz, times per second
isi atom, atom terdiri, bagian atom, atom made of, parts of atom | proton, neutron, elektron | protons, neutrons, electrons
kapal bisa ngapung, kenapa kapal ngapung, kapal baja mengapung, why ships float | dia ngedorong air seberat badannya sendiri | it pushes aside its own weight in water

rumus air, rumus kimia air, water formula, chemical formula water | h2o, dua hidrogen satu oksigen | h2o, two hydrogens and an oxygen
rumus garam, rumus kimia garam, salt formula, chemical formula salt | nacl, natrium klorida | nacl, sodium chloride
rumus karbon dioksida, karbon dioksida, apa itu co, what is co, carbon dioxide | co2, satu karbon dua oksigen | co2, one carbon and two oxygens
gas terbanyak di udara, kandungan udara, komposisi udara, air composition, most common gas air | nitrogen 78 persen, oksigen sekitar 21 | nitrogen at 78 percent, oxygen about 21
penemu tabel periodik, pembuat tabel periodik, who made periodic table, inventor periodic table, menemukan tabel periodik, nemuin tabel periodik | dmitri mendeleev, tahun 1869 | dmitri mendeleev, in 1869
jumlah unsur kimia, berapa unsur kimia, how many elements, elements in periodic table | 118 di tabel periodik | 118 on the periodic table
unsur paling ringan, unsur teringan, lightest element | hidrogen, seringan niat kerja gua | hydrogen, light as my work ethic
unsur terbanyak alam semesta, unsur paling banyak, most abundant element, most common element | hidrogen kalo se-alam semesta | hydrogen, universe wide
berlian terbuat dari, berlian dari apa, diamond made of, diamonds made of | karbon, sekeluarga sama isi pensil | carbon, same family as pencil lead
isi pensil, pensil terbuat dari, pencil lead, pencils made of | grafit campur tanah liat, bukan timbal | graphite and clay, no actual lead
ph netral, ph air murni, neutral ph, ph of water | 7. di bawahnya asam, di atasnya basa | 7. below is acid, above is base
logam cair, logam cair suhu ruang, liquid metal, metal liquid room temperature | raksa alias merkuri | mercury, the slippery one
gas mulia, noble gases | helium, neon, argon, kripton, xenon, radon | helium, neon, argon, krypton, xenon, radon
kenapa besi berkarat, besi karatan, penyebab karat, why iron rusts, what causes rust | besi ketemu oksigen sama air, jadian deh | iron meets oxygen and water, they bond
kandungan cuka, cuka itu apa, asam cuka, what is vinegar | air sama asam asetat, asemnya dari situ | water and acetic acid, hence the drama
apa itu es kering, what is dry ice | karbon dioksida beku, minus 78 derajat | frozen carbon dioxide, minus 78 celsius
kenapa balon helium terbang, balon helium, why helium balloons float, helium balloon | helium lebih enteng dari udara | helium is lighter than air
kenapa bawang bikin nangis, bawang bikin nangis, ngupas bawang nangis, why onions make cry, onions cry | pas diiris keluar gas yang bikin mata perih | cutting it frees a gas that stings eyes
logam terbanyak kerak bumi, most common metal earth crust | aluminium kalo di kerak bumi | aluminium, in the crust anyway
lambang kimia emas, simbol emas, gold symbol, symbol for gold | au, dari bahasa latin aurum | au, from the latin aurum
kenapa soda berbuih, soda bergelembung, why soda fizzes, soda bubbles | karbon dioksidanya kabur pas tutup dibuka | the carbon dioxide escapes when you open it

apa itu fotosintesis, fotosintesis, photosynthesis | tumbuhan masak sendiri dari cahaya, air, dan co2 | plants cook food from light, water and co2
kenapa daun hijau, daun warna hijau, why leaves green | klorofilnya mantulin cahaya ijo | chlorophyll bounces green light back
kenapa daun gugur, daun rontok, why leaves fall | pohonnya ngirit air dan energi. gua paham | the tree is saving water and energy. relatable
kepanjangan dna, dna singkatan, apa itu dna, dna stand for, what is dna | deoxyribonucleic acid, buku resep makhluk idup | deoxyribonucleic acid, the recipe book of life
fungsi mitokondria, apa itu mitokondria, mitochondria | pembangkit energi sel, legenda pelajaran biologi | the powerhouse of the cell, obviously
tomat buah atau sayur, tomat itu buah, tomato fruit or vegetable, is tomato fruit | secara botani buah, di dapur jadi sayur | botanically a fruit, in the kitchen a veg
pisang itu beri, pisang termasuk beri, is banana berry, banana berry | iya, secara botani pisang masuk beri | yes, botanically a banana is a berry
bambu itu rumput, bambu termasuk, is bamboo grass, bamboo grass | rumput, cuma kebablasan tingginya | a grass that got carried away
bunga terbesar, bunga paling besar, bunga terbesar di dunia, biggest flower, largest flower | rafflesia arnoldii, baunya kayak bangkai | rafflesia arnoldii, smells like a carcass
bunga bangkai, titan arum, corpse flower | amorphophallus titanum dari sumatra, bukan rafflesia | the titan arum of sumatra, tall and smelly
pohon tertinggi, pohon paling tinggi, tallest tree | redwood pantai di california, 100 meter lebih | coast redwoods in california, over 100 metres
jamur itu tumbuhan, jamur tumbuhan bukan, is mushroom plant, are mushrooms plants | bukan, jamur punya kerajaan sendiri: fungi | nope, fungi have their own kingdom
kapan dinosaurus punah, dinosaurus punah, dinosaurs extinct, when dinosaurs die | sekitar 66 juta tahun lalu | about 66 million years ago
keturunan dinosaurus, burung dinosaurus, descendants of dinosaurs, are birds dinosaurs | burung. ayam geprek lu itu bangsawan | birds. your fried chicken is royalty
duluan ayam atau telur, ayam atau telur, chicken or egg | telur, reptil udah bertelur jauh sebelum ada ayam | the egg, reptiles laid them long before chickens
kunang nyala, kenapa kunang bercahaya, why fireflies glow, fireflies glow | reaksi kimia di perutnya, buat cari jodoh | a chemical trick in the belly, for flirting
petrichor, bau tanah abis hujan, bau hujan, smell of rain, smell after rain | namanya petrichor, wangi tanah abis ujan | it is called petrichor, wet earth perfume

jumlah tulang manusia, berapa tulang manusia, tulang orang dewasa, how many bones, bones in human body | 206 pas dewasa, bayi malah lebih banyak | 206 as an adult, babies have more
tulang terpanjang, tulang paling panjang, longest bone, biggest bone | tulang paha alias femur | the femur, up in the thigh
tulang terkecil, tulang paling kecil, smallest bone | tulang sanggurdi, di dalem kuping | the stapes, inside the ear
organ terbesar, organ paling besar, biggest organ, largest organ | kulit, bungkusnya lu itu | skin, your own wrapping
jumlah gigi manusia, berapa gigi orang dewasa, how many teeth humans, human teeth, adult teeth | 32 kalo lengkap sama gigi bungsu | 32, wisdom teeth included
jumlah gigi susu, berapa gigi susu, how many baby teeth, baby teeth | 20 biji | 20 of them
jumlah kromosom manusia, kromosom manusia, human chromosomes, how many chromosomes | 46, alias 23 pasang | 46, in 23 pairs
ruang jantung manusia, bilik jantung, heart chambers, chambers of heart | empat: dua serambi, dua bilik | four: two atria, two ventricles
bagian terkeras tubuh, zat terkeras tubuh, hardest substance body, hardest part body | email gigi, lebih keras dari tulang | tooth enamel, tougher than bone
manusia pakai 10 persen otak, 10 persen otak, 10 percent of brain, 10 percent brain | mitos, semua bagian otak lu kepake kok | a myth, you use all of it. somehow
kenapa merinding, bulu kuduk berdiri, why goosebumps | otot kecil narik bulu, sisa jaman nenek moyang berbulu | tiny muscles lift hairs, a furry ancestor leftover
kenapa jari keriput, jari keriput air, why fingers wrinkle, fingers wrinkle water | saraf nyempitin pembuluh darah, kulitnya ketarik | nerves shrink the vessels, so the skin puckers
kenapa ngantuk abis makan, ngantuk habis makan, kenapa ngantuk setelah makan, sleepy after eating, why sleepy after lunch | badan sibuk nyerna, ritme siang juga lagi turun | busy digesting, plus the natural afternoon dip
kenapa nguap, kenapa kita menguap, penyebab nguap, why yawn | ilmuwan belum sepakat. gua sih emang hobi | scientists still argue. for me it is a hobby
nguap menular, kenapa nguap nular, yawning contagious, yawns contagious | iya bisa nular, mungkin urusan empati | they do spread, maybe an empathy thing
kenapa uban, rambut jadi putih, why hair turns grey, why hair gray | pigmen melanin di akarnya makin dikit | the roots make less and less melanin
gelitik diri sendiri, kitik diri sendiri, tickle yourself, tickle myself | otak lu udah nebak gerakannya, jadi ga geli | your brain sees it coming, so no giggles
sidik jari sama, sidik jari kembar, sidik jari koala, same fingerprints, twins fingerprints, koala fingerprints | tiap orang beda, kembar juga. koala mirip manusia | unique, even in twins. koalas have them too
kecepatan rambut tumbuh, rambut tumbuh berapa, how fast hair grows, hair grow | sekitar 1 cm sebulan | about 1 cm a month

hewan tercepat darat, hewan paling cepat darat, hewan tercepat di darat, fastest land animal | cheetah, sprint sekitar 100 km per jam | the cheetah, sprints near 100 km an hour
=hewan tercepat, =hewan tercepat apa, =apa hewan tercepat, =hewan tercepat di mana, hewan tercepat dunia, hewan tercepat bumi, =hewan paling cepat, =hewan paling cepat apa, =apa hewan paling cepat, =hewan paling cepat di mana, hewan paling cepat dunia, hewan paling cepat bumi, =burung tercepat, =burung tercepat apa, =apa burung tercepat, =burung tercepat di mana, burung tercepat dunia, burung tercepat bumi, =fastest animal, =what is fastest animal, =where is fastest animal, fastest animal world, fastest animal earth, =fastest bird, =what is fastest bird, =where is fastest bird, fastest bird world, fastest bird earth | elang peregrine, nukik bisa 300 km per jam lebih | the peregrine falcon, dives past 300 km an hour
=hewan terbesar, =hewan terbesar apa, =apa hewan terbesar, =hewan terbesar di mana, hewan terbesar dunia, hewan terbesar bumi, =hewan paling besar, =hewan paling besar apa, =apa hewan paling besar, =hewan paling besar di mana, hewan paling besar dunia, hewan paling besar bumi, =biggest animal, =what is biggest animal, =where is biggest animal, biggest animal world, biggest animal earth, =largest animal, =what is largest animal, =where is largest animal, largest animal world, largest animal earth | paus biru, bisa sekitar 30 meter | the blue whale, up to about 30 metres
hewan darat terbesar, hewan terbesar di darat, biggest land animal, largest land animal | gajah afrika | the african elephant
hewan tertinggi, hewan paling tinggi, tallest animal | jerapah, bisa 5 meter lebih | the giraffe, over 5 metres
hewan paling lambat, hewan terlambat, hewan paling males, slowest animal, laziest animal | kungkang. saingan berat gua | the sloth. my main rival
=burung terbesar, =burung terbesar apa, =apa burung terbesar, =burung terbesar di mana, burung terbesar dunia, burung terbesar bumi, =burung paling besar, =burung paling besar apa, =apa burung paling besar, =burung paling besar di mana, burung paling besar dunia, burung paling besar bumi, =biggest bird, =what is biggest bird, =where is biggest bird, biggest bird world, biggest bird earth, =largest bird, =what is largest bird, =where is largest bird, largest bird world, largest bird earth | burung unta, ga bisa terbang tapi ngebut | the ostrich, cannot fly but can sprint
=burung terkecil, =burung terkecil apa, =apa burung terkecil, =burung terkecil di mana, burung terkecil dunia, burung terkecil bumi, =burung paling kecil, =burung paling kecil apa, =apa burung paling kecil, =burung paling kecil di mana, burung paling kecil dunia, burung paling kecil bumi, =smallest bird, =what is smallest bird, =where is smallest bird, smallest bird world, smallest bird earth | kolibri lebah dari kuba, sekitar 5 cm | the bee hummingbird of cuba, about 5 cm
=ikan terbesar, =ikan terbesar apa, =apa ikan terbesar, =ikan terbesar di mana, ikan terbesar dunia, ikan terbesar bumi, =ikan paling besar, =ikan paling besar apa, =apa ikan paling besar, =ikan paling besar di mana, ikan paling besar dunia, ikan paling besar bumi, =biggest fish, =what is biggest fish, =where is biggest fish, biggest fish world, biggest fish earth, =largest fish, =what is largest fish, =where is largest fish, largest fish world, largest fish earth | hiu paus, gede tapi makannya plankton | the whale shark, huge yet eats plankton
kadal terbesar, kadal paling besar, biggest lizard, largest lizard | komodo, asli indonesia | the komodo dragon, proudly indonesian
kaki laba, laba berapa kaki, kakinya laba, spider legs, legs spider have | delapan, kebanyakan kalo kata gua | eight, a bit much if you ask me
kaki serangga, kaki semut, kaki lebah, kaki lalat, insect legs, ant legs, bee legs | enam, semua serangga gitu | six, all insects do
kaki kepiting, kepiting berapa kaki, crab legs | sepuluh, udah sama capitnya | ten, claws included
jantung gurita, berapa jantung gurita, octopus hearts, octopus heart | tiga. gua satu aja jarang kepake | three. i barely use my one
lengan gurita, kaki gurita, tentakel gurita, octopus arms, octopus legs | delapan lengan | eight arms
darah gurita, warna darah gurita, octopus blood | biru, soalnya pake tembaga | blue, because it runs on copper
kaki seribu kakinya, kaki seribu berapa, millipede legs | puluhan sampe ratusan, yang lewat seribu langka banget | tens to hundreds, passing a thousand is super rare
kelabang kakinya, kaki kelabang, kaki lipan, centipede legs | ga pas seratus, pasangannya selalu ganjil | never exactly 100, the pairs come in odd numbers
hewan umur terpanjang, hewan paling panjang umur, longest living animal, oldest living animal | buat yang bertulang belakang: hiu greenland, ratusan tahun | among vertebrates, the greenland shark, centuries
gajah hamil, gajah hamil berapa lama, elephant pregnant, elephant pregnancy | sekitar 22 bulan, hampir dua tahun | about 22 months, nearly two years
mamalia bisa terbang, mamalia terbang, flying mammal, mammal that flies | kelelawar, satu2nya yang beneran terbang | the bat, the only one truly flying
mamalia bertelur, mamalia yang bertelur, mammal lays eggs, egg laying mammal | platipus sama ekidna | the platypus and the echidna
kuda tidur berdiri, hewan tidur berdiri, horses sleep standing, sleep standing up | kuda bisa, tapi tidur nyenyaknya tetep rebahan | horses can doze up, but deep sleep is lying down
lumba tidur, lumba tidurnya gimana, dolphins sleep, how dolphins sleep | setengah otak dulu, gantian. skill dewa | half the brain at a time. goals
perut sapi, lambung sapi, cow stomach, cow stomachs | satu lambung, empat ruang | one stomach, four chambers
punuk unta, isi punuk unta, camel hump | lemak, bukan air | fat, not water
kulit beruang kutub, warna beruang kutub, polar bear skin, polar bear color | kulitnya item, bulunya tembus cahaya | black skin under see-through fur
kenapa flamingo pink, flamingo warna pink, why flamingos pink | dari makanannya, udang kecil sama alga | from the food, tiny shrimp and algae
tempat tinggal pinguin, pinguin hidup di mana, pinguin di kutub, where penguins live, penguins live | hampir semua di belahan bumi selatan | nearly all in the southern hemisphere
koala beruang, koala itu beruang, is koala bear, koala bear | bukan beruang, dia marsupial | not a bear, a marsupial
makanan panda, panda makan apa, what pandas eat, panda food | hampir bambu doang, seharian ngunyah | almost only bamboo, all day long
kelopak mata ular, ular berkedip, ular kedip, snakes blink, snake eyelids | ga punya kelopak mata, ga bisa kedip | no eyelids, so no blinking. creepy
kenapa bunglon berubah warna, bunglon berubah warna, why chameleons change color, chameleons change color | buat ngobrol dan ngatur suhu, ga cuma ngumpet | for signals and temperature, not only hiding
tulang hiu, hiu punya tulang, shark bones, sharks have bones | ga ada, rangkanya tulang rawan | none, the skeleton is cartilage
otak ubur, ubur punya otak, jellyfish brain | ga punya otak, tetep idup santai | no brain at all, still doing fine
kuda laut hamil, kuda laut jantan, seahorse pregnant, male seahorse | yang hamil jantannya | the males carry the babies
tulang leher jerapah, leher jerapah, giraffe neck bones, giraffe neck | tujuh ruas, sama kayak lu | seven bones, same as you
kepala burung hantu, leher burung hantu, burung hantu muter, owl head turn, owl neck | bisa muter sampe 270 derajat | turns up to 270 degrees
gigi kelinci, rabbit teeth | tumbuh terus seumur idup | they never stop growing
kupu ngerasain pake kaki, kaki kupu, butterfly taste, butterflies taste | kupu2 ngicip pake kaki | butterflies taste with their feet
nyamuk gigit, kenapa nyamuk gigit, nyamuk betina, why mosquitoes bite, mosquitoes bite | cuma betinanya, butuh darah buat telur | only females, they need blood for eggs
cicak nempel, kenapa cicak nempel dinding, how geckos stick, geckos stick | jutaan rambut halus di jarinya, bukan lem | millions of tiny toe hairs, no glue
kepiting merah direbus, udang merah dimasak, why crabs turn red, why shrimp turn pink | panas ngelepas pigmen merah yang tadinya ketutup | heat frees a red pigment that was hidden
suara bebek, bebek bunyinya, duck sound, what sound duck | kwek kwek, berisik banget jujur | quack, and far too often
suara sapi, sapi bunyinya, cow sound, what sound cow | moo, panjang dan males. gua respek | moo, long and lazy. respect
suara kambing, kambing bunyinya, goat sound, what sound goat | mbeek, dramatis kayak gua | a dramatic bleat, i approve
suara singa, singa bunyinya, lion sound, lion roar | auman, bisa kedengeran sampe 8 km | a roar you can hear up to 8 km away
suara rubah, rubah bunyinya, fox sound, what fox say | gonggongan pendek sama jeritan serem | short barks and spooky screams
suara ayam jago, ayam berkokok, kenapa ayam berkokok, why roosters crow, rooster sound | kukuruyuk, dia punya jam badan buat subuh | a crow at dawn, run by its body clock
singa tidur, lion sleep, singa tidur berapa jam, lions sleep | bisa 16 sampe 20 jam sehari, sepupu panutan | 16 to 20 hours a day, model cousin
hewan rantai makanan puncak, apex predator, predator puncak | yang ga dimakan siapa2, kayak harimau sama orca | hunters nobody hunts, like tigers and orcas
paus itu ikan, paus ikan bukan, is whale fish, are whales fish | bukan, paus itu mamalia, napas pake paru2 | nope, a mammal, it breathes with lungs
lebah menari, tarian lebah, bee dance, waggle dance | ngasih tau temennya arah makanan | it tells the hive where the food is

nama ilmiah manul, nama latin manul, nama ilmiah kucing pallas, manul scientific name, pallas cat scientific name | otocolobus manul, keren kan nama gua | otocolobus manul, fancy like me
apa itu manul, apa itu kucing pallas, what is manul, what is pallas cat | kucing liar kecil berbulu tebel dari asia tengah | a small, very fluffy wild cat from central asia
makanan manul, manul makan apa, makanan kucing pallas, what manuls eat, manul eat, pallas cat eat, pallas cats eat | paling doyan pika, sama tikus2an kecil | pikas first, then small rodents
habitat manul, manul hidup di mana, manul tinggal di mana, asal manul, where manuls live, pallas cat habitat, pallas cat live, pallas cats live, pallas cats from | padang rumput dan batu dingin di asia tengah | cold rocky steppe in central asia
pupil manul, mata manul, mata kucing pallas, manul pupils, manul eyes, pallas cat eyes | pupilnya bulet, ga jadi garis kayak kucing rumah | round pupils, not slits like a house cat
bulu manul, bulu kucing pallas, manul fur, pallas cat fur | paling rapet di antara semua kucing | the densest fur of any cat
ukuran manul, seberapa besar manul, manul segede apa, manul size, how big manul, pallas cat size | seukuran kucing rumah, sisanya bulu semua | house cat sized, the rest is all fluff
berat manul, berat kucing pallas, manul weight, pallas cat weight, how much manul weigh | sekitar 2,5 sampe 4,5 kg, sisanya bulu doang | about 2.5 to 4.5 kg, i swear it is the fur
manul hidup sendiri, manul soliter, manul berkelompok, manul solitary, manuls live alone | soliter, me time terus | solitary, permanent me time
anak manul, anak kucing pallas, manul kittens, pallas cat kittens, baby manul | biasanya 3 sampe 6 ekor sekali lahiran | usually 3 to 6 in a litter
suara manul, manul bunyinya, manul sound, pallas cat sound | bisa kayak gonggongan kecil, jangan ketawa | sometimes like a tiny bark, do not laugh
manul lari, manul larinya, manul run, pallas cat run | ga jago lari, jagonya ngendap dan ngumpet | bad runners, great sneakers
manul peliharaan, pelihara manul, melihara manul, manul pet, pallas cat pet, own manul | jangan, dia hewan liar. cukup gua aja | no, it is a wild animal. you have me
kuping manul, telinga manul, manul ears, pallas cat ears | pendek dan rendah, biar ga nongol pas ngintip | low and short, so they stay hidden when peeking
muka manul, wajah manul, kenapa manul galak, manul face, why manul grumpy, manul grumpy | mukanya lebar kuping rendah, bukan marah kok | wide face, low ears. not angry, just built so
sarang manul, rumah manul, manul den, manul burrow | celah batu atau bekas lubang marmot | rock cracks or old marmot burrows
manul aktif kapan, manul nokturnal, manul active, manul nocturnal | paling aktif pas fajar sama senja | mostly around dawn and dusk
ekor manul, ekor kucing pallas, manul tail, pallas cat tail | tebel, bergaris, ujungnya item | thick, ringed, with a black tip
siapa pallas, kenapa namanya pallas, nama pallas, who was pallas, why called pallas | peter simon pallas, naturalis yang nulis soal manul 1776 | peter simon pallas, he described the manul in 1776
arti otocolobus, arti nama manul, otocolobus mean, meaning otocolobus | dari yunani, kira2 kuping buntung. kasar amat | greek for something like stumpy ear. rude
gigi manul, gigi kucing pallas, manul teeth, pallas cat teeth | 28 biji, kucing rumah 30 | 28, while a house cat has 30
hari manul, hari kucing pallas, manul day, pallas cat day | 23 april, kado boleh dikirim | 23 april, gifts are welcome
kerabat manul, saudara manul, sepupu manul, manul relatives, manul related | keluarga felidae, deket sama kucing kuwuk | felidae, fairly close to the leopard cat
manul kedinginan, manul tahan dingin, manul cold, manul winter | tahan dingin parah, bulunya makin tebel pas musim dingin | built for deep cold, thicker coat in winter
manul di mongolia, negara manul, manul mongolia, manul country | mongolia salah satu markas utamanya | mongolia is one of its main homes
manul di indonesia, kucing pallas indonesia, manul in indonesia | ga ada yang liar di sini, kegerahan dia | none live wild there, far too hot
umur manul, manul umur berapa, manul lifespan, manul live how long | di penangkaran bisa sekitar 11 tahun | around 11 years in captivity
apa itu pika, pika hewan apa, what is pika, what are pikas | sodara kecil kelinci, imut, dan sayangnya lezat | a small rabbit relative, cute, sadly delicious

nama ilmiah kucing, nama latin kucing, cat scientific name, scientific name of cat | felis catus | felis catus
kenapa kucing mendengkur, kenapa kucing purring, why cats purr, cats purr | biasanya seneng, kadang buat nenangin diri juga | usually happy, sometimes calming themselves
kucing tidur berapa jam, kucing tidur sehari, how long cats sleep, cats sleep | sekitar 12 sampe 16 jam. gua lembur | about 12 to 16 hours. i do overtime
gigi kucing, jumlah gigi kucing, cat teeth, cats teeth | 30 pas dewasa | 30 when grown up
jari kucing, jumlah jari kucing, cat toes, cats toes | 18, depan lima2 belakang empat2 | 18, five on each front paw and four behind
fungsi kumis kucing, kumis kucing, cat whiskers, cats whiskers | sensor, buat ngukur celah dan ngerasain gerakan | sensors for gaps and movement
kucing rasa manis, kucing ngerasain manis, cats taste sweet | ga bisa ngerasain manis, kue lu aman | cannot taste sweet, your cake is safe
kucing jatuh kaki, kenapa kucing jatuh berdiri, kucing mendarat kaki, cats land on feet, cats land feet | ada refleks muter badan di udara | a reflex twists the body mid air
kucing lihat gelap, kucing liat gelap, mata kucing nyala, cats see dark, cat eyes glow | butuh cahaya seperenam lu, ada pemantul di matanya | needs a sixth of your light, mirrors in the eyes
kucing oren jantan, kucing oren kebanyakan jantan, orange cats male, orange cat male | sekitar 80 persen jantan, urusan kromosom x | about 80 percent are male, an x chromosome thing
kucing belang tiga, kucing calico, calico cats, calico cat | hampir semua betina, gennya di kromosom x | almost always female, blame the x chromosome
kenapa kucing suka kardus, kucing suka kardus, why cats love boxes, why cats like boxes, cats boxes | berasa aman dan anget. ga bisa didebat | it feels safe and warm. case closed
kucing kedip pelan, arti kucing kedip, cat slow blink, cats slow blink | artinya dia percaya sama lu | it means the cat trusts you
kucing ngeremes, kucing ngadon, kucing pijat, why cats knead, cats knead | kebiasaan dari jaman nyusu, tanda nyaman | a kitten habit, it means comfy
kucing takut timun, cats afraid cucumber, cats cucumbers | kaget ada benda mendadak. jangan diisengin | startled by a sudden thing. do not prank us
kucing takut air, kenapa kucing benci air, why cats hate water, cats hate water | bulu basah berat dan dingin. ada juga yang doyan | wet fur is heavy and cold. some do enjoy it
kucing terbesar, kucing besar terbesar, biggest cat, largest cat, big cat largest | harimau, sepupu gua yang fitness | the tiger, my cousin who lifts
nenek moyang kucing, asal kucing, leluhur kucing, ancestor of cats, cats ancestor, where cats come from | kucing liar afrika, felis lybica | the african wildcat, felis lybica
kucing hamil berapa lama, kucing hamil, cat pregnant, cat pregnancy | sekitar dua bulan | about two months
ras kucing terbesar, kucing ras besar, kucing maine coon, biggest cat breed, largest cat breed | maine coon termasuk yang paling gede | the maine coon is among the largest
kucing botak, kucing tanpa bulu, kucing sphynx, hairless cat, sphynx cat | sphynx, kaga pake jaket seumur idup | the sphynx, no jacket for life
hidung kucing, sidik hidung kucing, cat nose, cat nose print | pola hidungnya unik, kayak sidik jari | the nose pattern is unique, like a fingerprint
cheetah mengaum, cheetah ngaum, cheetah roar, cheetahs roar | ga bisa ngaum, dia malah nyicit dan mendengkur | cannot roar, it chirps and purrs instead
macan kumbang, panter hitam, black panther animal | macan tutul atau jaguar yang bulunya item | a leopard or jaguar with a black coat
harimau sumatra, harimau sumatera, sumatran tiger | harimau terkecil yang masih ada, asli sumatra | the smallest living tiger, only from sumatra
kenapa kucing suka catnip, kucing catnip, why cats love catnip, cats catnip | ada zat nepetalactone, ga semua kucing ngefek | it has nepetalactone, not every cat reacts
hari kucing, hari kucing internasional, international cat day, cat day | 8 agustus. tiap hari sih harusnya | 8 august. should be daily though
sekumpulan kucing, kelompok kucing bahasa inggris, group of cats | clowder, serius itu katanya | a clowder, that is the real word
kucing dewa mesir, kucing mesir kuno, cats ancient egypt, egypt cats | dihormatin banget di mesir kuno, jaman emas | deeply honoured there, the good old days

=gunung tertinggi, =gunung tertinggi apa, =apa gunung tertinggi, =gunung tertinggi di mana, gunung tertinggi dunia, gunung tertinggi bumi, =gunung paling tinggi, =gunung paling tinggi apa, =apa gunung paling tinggi, =gunung paling tinggi di mana, gunung paling tinggi dunia, gunung paling tinggi bumi, =highest mountain, =what is highest mountain, =where is highest mountain, highest mountain world, highest mountain earth, =tallest mountain, =what is tallest mountain, =where is tallest mountain, tallest mountain world, tallest mountain earth | everest, 8849 meter. gua nunggu di bawah | everest, 8849 metres. i will wait below
gunung tertinggi di indonesia, gunung tertinggi indonesia, puncak jaya, highest mountain indonesia | puncak jaya di papua, 4884 meter | puncak jaya in papua, 4884 metres
gunung api tertinggi indonesia, gunung kerinci, gunung tertinggi di sumatra, gunung tertinggi di sumatera, highest volcano indonesia | kerinci di sumatra, 3805 meter | kerinci in sumatra, 3805 metres
gunung tertinggi di jawa, gunung semeru, highest mountain java | semeru, 3676 meter | semeru, 3676 metres
gunung tertinggi dasar laut, mauna kea, tallest mountain base | mauna kea, 10 km lebih kalo dari dasar laut | mauna kea, over 10 km from the sea floor
=sungai terpanjang, =sungai terpanjang apa, =apa sungai terpanjang, =sungai terpanjang di mana, sungai terpanjang dunia, sungai terpanjang bumi, =sungai paling panjang, =sungai paling panjang apa, =apa sungai paling panjang, =sungai paling panjang di mana, sungai paling panjang dunia, sungai paling panjang bumi, =longest river, =what is longest river, =where is longest river, longest river world, longest river earth | biasanya nil, 6650 km. amazon nempel ketat | usually the nile, 6650 km. the amazon is close
sungai terpanjang di indonesia, sungai terpanjang indonesia, sungai terpanjang di kalimantan, sungai kapuas, longest river indonesia | kapuas di kalimantan barat, sekitar 1143 km | the kapuas in west kalimantan, about 1143 km
=sungai air terbanyak, =sungai air terbanyak apa, =apa sungai air terbanyak, =sungai air terbanyak di mana, sungai air terbanyak dunia, sungai air terbanyak bumi, =sungai terbesar, =sungai terbesar apa, =apa sungai terbesar, =sungai terbesar di mana, sungai terbesar dunia, sungai terbesar bumi, =sungai paling besar, =sungai paling besar apa, =apa sungai paling besar, =sungai paling besar di mana, sungai paling besar dunia, sungai paling besar bumi, =largest river, =what is largest river, =where is largest river, largest river world, largest river earth, =biggest river, =what is biggest river, =where is biggest river, biggest river world, biggest river earth | amazon, airnya paling banyak | the amazon, by sheer amount of water
samudra terbesar, samudera terbesar, laut terbesar, laut terluas, biggest ocean, largest ocean | pasifik, sepertiga permukaan bumi | the pacific, a third of the planet
samudra terkecil, samudera terkecil, smallest ocean | arktik, dingin pula | the arctic, and it is freezing
nama samudra, jumlah samudra, jumlah samudera, name oceans, how many oceans | lima: pasifik, atlantik, hindia, selatan, arktik | five: pacific, atlantic, indian, southern, arctic
=gurun terbesar, =gurun terbesar apa, =apa gurun terbesar, =gurun terbesar di mana, gurun terbesar dunia, gurun terbesar bumi, =gurun paling besar, =gurun paling besar apa, =apa gurun paling besar, =gurun paling besar di mana, gurun paling besar dunia, gurun paling besar bumi, =gurun terluas, =gurun terluas apa, =apa gurun terluas, =gurun terluas di mana, gurun terluas dunia, gurun terluas bumi, =biggest desert, =what is biggest desert, =where is biggest desert, biggest desert world, biggest desert earth, =largest desert, =what is largest desert, =where is largest desert, largest desert world, largest desert earth | antarktika. kalo yang panas, sahara | antarctica. for hot ones, the sahara
=pulau terbesar, =pulau terbesar apa, =apa pulau terbesar, =pulau terbesar di mana, pulau terbesar dunia, pulau terbesar bumi, =biggest island, =what is biggest island, =where is biggest island, biggest island world, biggest island earth, =largest island, =what is largest island, =where is largest island, largest island world, largest island earth | greenland, namanya ijo isinya es | greenland, green name, icy reality
pulau terbesar di indonesia, pulau terbesar indonesia, biggest island indonesia, largest island indonesia | papua, tapi dibagi dua. yang utuh sumatra | new guinea, but shared. sumatra is the whole one
jumlah pulau indonesia, berapa pulau indonesia, islands in indonesia, how many islands indonesia | 17 ribu lebih, gua belum keliling semua | over 17 thousand, i have not napped on all
benua terbesar, benua paling besar, biggest continent, largest continent | asia, rumah leluhur gua | asia, home of my ancestors
benua terkecil, benua paling kecil, smallest continent | australia | australia
jumlah benua, berapa benua, nama benua, how many continents, name continents | tujuh kalo versi yang paling umum | seven, in the most common count
benua terdingin, =tempat terdingin, =tempat terdingin apa, =apa tempat terdingin, =tempat terdingin di mana, tempat terdingin dunia, tempat terdingin bumi, benua paling dingin, coldest continent, coldest place earth | antarktika, freezer raksasa | antarctica, a giant freezer
=danau terdalam, =danau terdalam apa, =apa danau terdalam, =danau terdalam di mana, danau terdalam dunia, danau terdalam bumi, =danau paling dalam, =danau paling dalam apa, =apa danau paling dalam, =danau paling dalam di mana, danau paling dalam dunia, danau paling dalam bumi, =deepest lake, =what is deepest lake, =where is deepest lake, deepest lake world, deepest lake earth | baikal di rusia, sekitar 1600 meter | baikal in russia, about 1600 metres
=danau terbesar, =danau terbesar apa, =apa danau terbesar, =danau terbesar di mana, danau terbesar dunia, danau terbesar bumi, =biggest lake, =what is biggest lake, =where is biggest lake, biggest lake world, biggest lake earth, =largest lake, =what is largest lake, =where is largest lake, largest lake world, largest lake earth | laut kaspia, namanya doang laut | the caspian sea, a lake with a big ego
danau terbesar di indonesia, danau terbesar indonesia, danau toba, biggest lake indonesia, lake toba | danau toba, bekas letusan gunung api super | lake toba, left by a supervolcano
danau terdalam di indonesia, danau terdalam indonesia, danau matano, deepest lake indonesia | matano di sulawesi selatan, sekitar 590 meter | matano in south sulawesi, about 590 metres
danau tiga warna, danau kelimutu, kelimutu | kelimutu di flores, warna airnya bisa ganti | kelimutu in flores, the water changes colour
=negara terbesar, =negara terbesar apa, =apa negara terbesar, =negara terbesar di mana, negara terbesar dunia, negara terbesar bumi, =negara paling besar, =negara paling besar apa, =apa negara paling besar, =negara paling besar di mana, negara paling besar dunia, negara paling besar bumi, =negara terluas, =negara terluas apa, =apa negara terluas, =negara terluas di mana, negara terluas dunia, negara terluas bumi, =biggest country, =what is biggest country, =where is biggest country, biggest country world, biggest country earth, =largest country, =what is largest country, =where is largest country, largest country world, largest country earth | rusia, zona waktunya aja sebelas | russia, with eleven time zones
=negara terkecil, =negara terkecil apa, =apa negara terkecil, =negara terkecil di mana, negara terkecil dunia, negara terkecil bumi, =negara paling kecil, =negara paling kecil apa, =apa negara paling kecil, =negara paling kecil di mana, negara paling kecil dunia, negara paling kecil bumi, =smallest country, =what is smallest country, =where is smallest country, smallest country world, smallest country earth | vatikan, setengah km persegi aja ga nyampe | vatican city, under half a square km
titik terdalam laut, =laut terdalam, =laut terdalam apa, =apa laut terdalam, =laut terdalam di mana, laut terdalam dunia, laut terdalam bumi, =laut paling dalam, =laut paling dalam apa, =apa laut paling dalam, =laut paling dalam di mana, laut paling dalam dunia, laut paling dalam bumi, palung terdalam, palung mariana, deepest part ocean, =deepest ocean, =what is deepest ocean, =where is deepest ocean, deepest ocean world, deepest ocean earth, mariana trench | palung mariana, hampir 11 km ke bawah | the mariana trench, almost 11 km down
=air terjun tertinggi, =air terjun tertinggi apa, =apa air terjun tertinggi, =air terjun tertinggi di mana, air terjun tertinggi dunia, air terjun tertinggi bumi, =air terjun paling tinggi, =air terjun paling tinggi apa, =apa air terjun paling tinggi, =air terjun paling tinggi di mana, air terjun paling tinggi dunia, air terjun paling tinggi bumi, =tallest waterfall, =what is tallest waterfall, =where is tallest waterfall, tallest waterfall world, tallest waterfall earth, =highest waterfall, =what is highest waterfall, =where is highest waterfall, highest waterfall world, highest waterfall earth | angel falls di venezuela, 979 meter | angel falls in venezuela, 979 metres
zona waktu indonesia, waktu indonesia berapa, time zones indonesia, indonesia time zone | tiga: wib, wita, wit | three: wib, wita and wit
kota khatulistiwa, kota dilewati khatulistiwa, tugu khatulistiwa, equator city indonesia | pontianak, tugunya ada di sana | pontianak, it even has a monument
ring of fire, cincin api pasifik, cincin api | jalur gempa dan gunung api keliling pasifik | the quake and volcano belt around the pacific
letusan tambora, gunung tambora, tambora eruption, mount tambora | 1815 di sumbawa, 1816 jadi tahun tanpa musim panas | 1815, sumbawa. then 1816 had no summer
letusan krakatau, gunung krakatau, krakatau meletus, krakatoa eruption, krakatoa | tahun 1883, kedengeran sampe ribuan km | in 1883, heard thousands of km away
kota dua benua, kota di dua benua, city two continents, city on two continents | istanbul, sebagian eropa sebagian asia | istanbul, part europe and part asia
permukaan bumi air, berapa persen air bumi, how much earth water, percent earth water | sekitar 71 persen air | about 71 percent water
hutan hujan terbesar, =hutan terbesar, =hutan terbesar apa, =apa hutan terbesar, =hutan terbesar di mana, hutan terbesar dunia, hutan terbesar bumi, largest rainforest, biggest rainforest | amazon di amerika selatan | the amazon in south america
kenapa laut asin, air laut asin, laut asin, why sea salty, why ocean salty | sungai bawa mineral dari batu, ngumpul jutaan tahun | rivers wash minerals in from rocks for ages
kenapa laut biru, laut warna biru, why ocean blue, why sea blue | air nyerep cahaya merah, sisanya biru | water soaks up red light and leaves blue
laut mati, dead sea | asinnya parah, lu ngapung tanpa usaha | so salty you float without trying
garis wallace, wallace line | batas hewan asia sama australia di nusantara | where asian and australian wildlife split
kawah ijen, api biru, ijen crater, blue fire | ijen di jawa timur, birunya dari belerang kebakar | ijen in east java, burning sulfur makes the blue
tempat bersalju indonesia, salju di indonesia, snow in indonesia | puncak jaya di papua, saking tingginya bisa turun salju | puncak jaya in papua, high enough for snowfall
negara dalam negara, negara dikelilingi satu negara, country inside country | lesotho, san marino, vatikan | lesotho, san marino and vatican city
kota paling banyak kanal, kota di atas air, kota kanal, city of canals, city on water | venesia di italia, naik gondola ke mana2 | venice in italy, gondolas everywhere
=garis pantai terpanjang, =garis pantai terpanjang apa, =apa garis pantai terpanjang, =garis pantai terpanjang di mana, garis pantai terpanjang dunia, garis pantai terpanjang bumi, =longest coastline, =what is longest coastline, =where is longest coastline, longest coastline world, longest coastline earth | kanada, jauh di atas yang lain | canada, by a very long way
selat antara jawa sumatra, selat sunda, sunda strait | selat sunda, misahin jawa sama sumatra | the sunda strait splits java and sumatra
pulau komodo, komodo tinggal di mana, komodo island, where komodo dragons live | nusa tenggara timur, sekitar pulau komodo dan flores | east nusa tenggara, around komodo and flores
planet terbesar kedua, second largest planet, second biggest planet | saturnus, juara dua tapi cincinnya paling heboh | saturn, second in size, first in jewellery
gunung tertinggi kedua, second highest mountain, second tallest mountain | k2, 8611 meter | k2, 8611 metres
gunung tertinggi di afrika, highest mountain africa, tallest mountain africa | kilimanjaro di tanzania, 5895 meter | kilimanjaro in tanzania, 5895 metres
gunung tertinggi di jepang, gunung fuji, highest mountain japan, mount fuji | fuji, 3776 meter | mount fuji, 3776 metres
gunung tertinggi di amerika selatan, highest mountain south america | aconcagua di argentina, hampir 7000 meter | aconcagua in argentina, almost 7000 metres
gunung tertinggi di lombok, gunung rinjani, mount rinjani | rinjani, 3726 meter | rinjani, 3726 metres
sungai terpanjang di jawa, bengawan solo, longest river java | bengawan solo, yang ada lagunya itu | the bengawan solo, it even has a song
sungai terpanjang di eropa, longest river europe | volga di rusia | the volga in russia
sungai terpanjang di asia, longest river asia | yangtze di china, sekitar 6300 km | the yangtze in china, about 6300 km
danau terbesar di afrika, largest lake africa, biggest lake africa | danau victoria | lake victoria
negara terbesar di asia tenggara, largest country southeast asia, biggest country southeast asia | indonesia, dong | indonesia, obviously
negara terbesar di afrika, largest country africa, biggest country africa | aljazair | algeria
negara terbesar di amerika selatan, largest country south america, biggest country south america | brasil | brazil
presiden pertama amerika, first president america, first us president, first president united states, first american president | george washington, dari 1789 | george washington, from 1789

presiden pertama indonesia, =presiden pertama, =siapa presiden pertama, presiden ri pertama, first president indonesia | soekarno, dari 1945 | soekarno, from 1945
=wakil presiden pertama, wakil presiden pertama indonesia, first vice president indonesia | mohammad hatta | mohammad hatta
indonesia merdeka, kapan indonesia merdeka, proklamasi kemerdekaan, tanggal proklamasi, hari kemerdekaan indonesia, indonesia independence, indonesian independence | 17 agustus 1945, jam 10 pagi di jakarta | 17 august 1945, 10 in the morning in jakarta
pengetik naskah proklamasi, siapa ngetik proklamasi, sayuti melik, who typed proclamation | sayuti melik, deadline paling bersejarah | sayuti melik, the most historic deadline
penjahit bendera pusaka, penjahit bendera merah putih, siapa jahit bendera, who sewed indonesian flag | fatmawati | fatmawati
candi borobudur, kapan borobudur dibangun, pembangun borobudur, who built borobudur, when borobudur built, borobudur | abad ke-8 sampe 9, dinasti syailendra, di magelang | 8th to 9th century, syailendra dynasty, magelang
candi prambanan, kapan prambanan dibangun, when prambanan built, prambanan | abad ke-9, jaman mataram kuno | 9th century, old mataram era
pendiri majapahit, kapan majapahit berdiri, kerajaan majapahit, founder majapahit, majapahit founded, majapahit | raden wijaya, tahun 1293 | raden wijaya, in 1293
sumpah palapa, siapa gajah mada, gajah mada, palapa oath | sumpah gajah mada buat nyatuin nusantara | gajah mada vowed to unite the archipelago
raja majapahit terkenal, raja terbesar majapahit, hayam wuruk, greatest majapahit king | hayam wuruk, masa jayanya abad ke-14 | hayam wuruk, the 14th century golden age
kerajaan sriwijaya, pusat sriwijaya, sriwijaya, srivijaya | kerajaan laut, pusatnya sekitar palembang | a sea power based around palembang
kerajaan tertua indonesia, kerajaan pertama indonesia, kerajaan kutai, oldest kingdom indonesia | kutai di kalimantan timur, sekitar abad ke-4 | kutai in east kalimantan, about 4th century
sumpah pemuda, hari sumpah pemuda, youth pledge | 28 oktober 1928 | 28 october 1928
hari pahlawan, kenapa hari pahlawan, heroes day indonesia | 10 november, dari pertempuran surabaya 1945 | 10 november, for the 1945 battle of surabaya
hari kartini, kapan kartini lahir, ra kartini, siapa kartini, who kartini, kartini day | 21 april, lahirnya kartini tahun 1879 | 21 april, kartini was born in 1879
hari kebangkitan nasional, harkitnas, budi utomo, national awakening day | 20 mei, dari lahirnya budi utomo 1908 | 20 may, when budi utomo started in 1908
hari pendidikan nasional, hardiknas, ki hajar dewantara, national education day | 2 mei, ulang tahun ki hajar dewantara | 2 may, birthday of ki hajar dewantara
voc berdiri, kapan voc, when voc founded, dutch east india company | tahun 1602, bubar akhir 1799 | founded in 1602, gone by the end of 1799
konferensi asia afrika, kaa bandung, asian african conference, bandung conference | april 1955 di bandung | april 1955, in bandung
perang diponegoro, perang jawa, java war, diponegoro war | 1825 sampe 1830 | 1825 to 1830
nama lama jakarta, jakarta dulu namanya, nama jakarta dulu, old name jakarta | batavia, sebelumnya jayakarta, sunda kelapa | batavia, before that jayakarta and sunda kelapa
ulang tahun jakarta, hut jakarta, jakarta anniversary, jakarta birthday | 22 juni, diitung dari 1527 | 22 june, counted from 1527
perang dunia 1, perang dunia pertama, perang dunia satu, world war 1, first world war | 1914 sampe 1918 | 1914 to 1918
perang dunia 2, perang dunia kedua, perang dunia dua, world war 2, second world war | 1939 sampe 1945 | 1939 to 1945
tembok berlin, tembok berlin runtuh, berlin wall, fall of berlin wall | dibangun 1961, runtuh 9 november 1989 | built in 1961, fell on 9 november 1989
kapal titanic, titanic tenggelam, kapan titanic, titanic sink, titanic sank | april 1912, nabrak gunung es | april 1912, it met an iceberg
revolusi prancis, french revolution | mulai 1789 | started in 1789
amerika merdeka, kemerdekaan amerika, american independence, independence day usa | 4 juli 1776 | 4 july 1776
pbb berdiri, kapan pbb, kepanjangan pbb, united nations founded, un founded | perserikatan bangsa bangsa, 24 oktober 1945 | the united nations, 24 october 1945
asean berdiri, kapan asean, pendiri asean, asean founded, when asean | 8 agustus 1967 di bangkok, pendirinya lima negara | 8 august 1967 in bangkok, by five countries
columbus ke amerika, columbus sampe amerika, columbus reach america, columbus america | tahun 1492, dikiranya asia. nyasar | in 1492, he thought it was asia. lost
umur piramida giza, piramida giza, piramida mesir, pyramid of giza, egyptian pyramids, giza pyramid | umurnya sekitar 4500 tahun | about 4500 years old
colosseum dibangun, koloseum, colosseum, coliseum | di roma, kelar sekitar tahun 80 | in rome, finished around the year 80
taj mahal, pembangun taj mahal, who built taj mahal | di agra, dibangun shah jahan buat istrinya | in agra, built by shah jahan for his wife
tembok china, tembok besar china, great wall of china, great wall | total semua cabangnya sekitar 21 ribu km | about 21 thousand km with all its branches
tembok china dari luar angkasa, great wall from space | mitos, mata telanjang susah banget liatnya | a myth, it is really hard to spot
machu picchu | kota suku inca di peru, abad ke-15 | an inca town in peru, 15th century
menara eiffel, tinggi eiffel, eiffel tower | di paris, dibuka 1889, sekitar 330 meter | in paris, opened 1889, about 330 metres
patung liberty, statue of liberty | hadiah dari prancis, diresmiin 1886 | a gift from france, unveiled in 1886
makam tutankhamun, penemu tutankhamun, tutankhamun, king tut, menemukan tutankhamun, nemuin tutankhamun | ditemuin howard carter tahun 1922 | found by howard carter in 1922
romawi runtuh, romawi barat runtuh, fall of rome, roman empire fall | romawi barat tahun 476 | the western half fell in 476
revolusi industri, industrial revolution | mulai di inggris, abad ke-18 | started in britain, 18th century
uni soviet bubar, uni soviet runtuh, soviet union collapse, soviet union end | desember 1991 | december 1991
keliling dunia pertama, orang pertama keliling dunia, first circumnavigation, first around world | ekspedisi magellan, 1519 sampe 1522 | the magellan expedition, 1519 to 1522
mumi mesir, mumi kucing, cat mummies, mummified cats | orang mesir kuno juga ngawetin kucing. repot ya | ancient egypt mummified cats too. dedication

penemu telepon, siapa penemu telepon, who invented telephone, inventor telephone, menemukan telepon, nemuin telepon | alexander graham bell, paten 1876. namanya bagus | alexander graham bell, patent in 1876. nice name
penemu lampu, penemu bohlam, penemu lampu pijar, who invented light bulb, inventor light bulb, menemukan lampu, nemuin lampu, menemukan bohlam, nemuin bohlam, menemukan lampu pijar, nemuin lampu pijar | thomas edison bikin yang praktis, tahun 1879 | thomas edison made a practical one in 1879
penemu pesawat, penemu pesawat terbang, who invented airplane, inventor airplane, first airplane ever, menemukan pesawat, nemuin pesawat, menemukan pesawat terbang, nemuin pesawat terbang | wright bersaudara, terbang 17 desember 1903 | the wright brothers, flew on 17 december 1903
penemu gravitasi, siapa penemu gravitasi, who discovered gravity, menemukan gravitasi, nemuin gravitasi | isaac newton yang ngerumusin, 1687 | isaac newton wrote the law of it, 1687
penemu teori relativitas, teori relativitas, theory of relativity, who relativity, menemukan teori relativitas, nemuin teori relativitas | albert einstein, 1905 terus 1915 | albert einstein, 1905 and then 1915
penemu penisilin, who discovered penicillin, menemukan penisilin, nemuin penisilin | alexander fleming, 1928. gara2 cawan jamuran | alexander fleming, 1928. thanks to a mouldy dish
penemu radio, who invented radio, inventor radio, menemukan radio, nemuin radio | guglielmo marconi, dibantu ide banyak orang | guglielmo marconi, on many shoulders
penemu dinamit, who invented dynamite, menemukan dinamit, nemuin dinamit | alfred nobel, yang punya hadiah nobel | alfred nobel, yes, the prize guy
penemu mesin uap, james watt, who invented steam engine, menemukan mesin uap, nemuin mesin uap | newcomen duluan, james watt yang nyempurnain | newcomen first, james watt made it good
penemu mobil, who invented car, first car ever, inventor car, menemukan mobil, nemuin mobil | karl benz, paten mobilnya 1886 | karl benz, patented in 1886
penemu televisi, penemu tv, who invented television, inventor television, menemukan televisi, nemuin televisi, menemukan tv, nemuin tv | john logie baird dan philo farnsworth, 1920an | john logie baird and philo farnsworth, 1920s
penemu mesin cetak, gutenberg, who invented printing press, printing press, menemukan mesin cetak, nemuin mesin cetak | johannes gutenberg di eropa, sekitar 1440 | johannes gutenberg in europe, around 1440
penemu kertas, who invented paper, menemukan kertas, nemuin kertas | china jaman han, biasanya disebut cai lun | han dynasty china, usually credited to cai lun
penemu baterai, who invented battery, menemukan baterai, nemuin baterai | alessandro volta, tahun 1800 | alessandro volta, in 1800
penemu sinar x, penemu rontgen, who discovered x rays, x ray discovered, menemukan sinar x, nemuin sinar x, menemukan rontgen, nemuin rontgen | wilhelm rontgen, tahun 1895 | wilhelm rontgen, in 1895
marie curie, siapa marie curie, who marie curie | dua nobel: fisika sama kimia. gila sih | two nobels, physics and chemistry. show off
penemu struktur dna, who discovered dna structure, double helix, menemukan struktur dna, nemuin struktur dna | watson dan crick 1953, pake data rosalind franklin | watson and crick 1953, using rosalind franklin data
penemu huruf braille, penemu braille, huruf braille, who invented braille, menemukan huruf braille, nemuin huruf braille, menemukan braille, nemuin braille | louis braille, pas masih remaja | louis braille, while still a teenager
penemu sepeda, who invented bicycle, menemukan sepeda, nemuin sepeda | karl drais 1817, belum ada pedalnya | karl drais in 1817, no pedals yet
penemu ac, penemu pendingin ruangan, who invented air conditioning, inventor air conditioner, menemukan ac, nemuin ac, menemukan pendingin ruangan, nemuin pendingin ruangan | willis carrier, 1902. pahlawan kaum gerah | willis carrier, 1902. hero of hot cats
penemu dinamo, michael faraday, siapa faraday, who faraday, menemukan dinamo, nemuin dinamo | michael faraday, bapak induksi listrik | michael faraday, the induction guy
nikola tesla, siapa nikola tesla, who nikola tesla | jago listrik arus bolak balik, sayang burung juga | the alternating current wizard, also loved pigeons
galileo galilei, siapa galileo, who galileo | nemu empat bulan jupiter pake teleskop, 1610 | spotted four moons of jupiter in 1610
penemu aljabar, bapak aljabar, father of algebra, who invented algebra, menemukan aljabar, nemuin aljabar | al-khwarizmi, namanya juga jadi kata algoritma | al-khwarizmi, his name gave us algorithm
archimedes eureka, eureka, siapa archimedes, who archimedes | archimedes, idenya dateng pas mandi | archimedes, it hit him in the bath
penemu mikroba, bapak mikrobiologi, leeuwenhoek, who discovered bacteria, menemukan mikroba, nemuin mikroba | antonie van leeuwenhoek, bikin lensa sendiri | antonie van leeuwenhoek, with homemade lenses
penemu velcro, who invented velcro, menemukan velcro, nemuin velcro | george de mestral, ide dari biji nempel di anjing | george de mestral, copied burrs stuck on his dog
penemu microwave, who invented microwave, menemukan microwave, nemuin microwave | percy spencer, cokelat di sakunya meleleh | percy spencer, after his snack melted
penemu basket, penemu bola basket, who invented basketball, menemukan basket, nemuin basket, menemukan bola basket, nemuin bola basket | james naismith 1891, awalnya pake keranjang buah | james naismith 1891, with fruit baskets
pesawat habibie, pesawat n250, n250 habibie | n250 rancangan tim bj habibie, terbang 1995 | the n250 by the bj habibie team, flew in 1995

pelukis mona lisa, siapa pelukis mona lisa, mona lisa, who painted mona lisa | leonardo da vinci, sekarang di louvre paris | leonardo da vinci, it hangs in the louvre
starry night, pelukis starry night, who painted starry night | vincent van gogh, tahun 1889 | vincent van gogh, in 1889
lukisan guernica, pelukis guernica, guernica | pablo picasso, tahun 1937 | pablo picasso, in 1937
lukisan jeritan, scream painting, munch scream | edvard munch. muka gua pas pika abis | edvard munch. also me when pikas run out
patung david, pembuat patung david, statue of david, who made david | michelangelo, marmer, kelar 1504 | michelangelo, in marble, finished in 1504
raden saleh, lukisan raden saleh | pelopor seni lukis modern indonesia, abad ke-19 | the pioneer of modern indonesian painting
pengarang romeo juliet, penulis romeo juliet, romeo juliet, who wrote romeo juliet | william shakespeare, drama banget anaknya | william shakespeare, drama king
penulis hamlet, who wrote hamlet, to be or not to be | shakespeare, sekitar tahun 1600 | shakespeare, around the year 1600
pencipta sherlock holmes, penulis sherlock holmes, who wrote sherlock holmes, sherlock holmes | arthur conan doyle, terbit pertama 1887 | arthur conan doyle, first out in 1887
penulis frankenstein, who wrote frankenstein, frankenstein | mary shelley, 1818. itu nama dokternya | mary shelley, 1818. it is the creator's name
penulis dracula, who wrote dracula | bram stoker, tahun 1897 | bram stoker, in 1897
penulis don quixote, who wrote don quixote, don quixote | miguel de cervantes, spanyol, 1605 | miguel de cervantes, spain, 1605
kucing cheshire, alice in wonderland, cheshire cat | kucing nyengir di alice in wonderland, 1865 | the grinning cat of alice in wonderland, 1865
penulis pinokio, pinokio, who wrote pinocchio, pinocchio | carlo collodi, dari italia | carlo collodi, from italy
penulis bumi manusia, bumi manusia, who wrote bumi manusia | pramoedya ananta toer, tahun 1980 | pramoedya ananta toer, in 1980
penulis siti nurbaya, siti nurbaya | marah rusli, tahun 1922 | marah rusli, in 1922
puisi chairil anwar, chairil anwar, siapa chairil anwar | penyair angkatan 45, yang nulis puisi aku | poet of the 45 generation, he wrote aku
pencipta fur elise, fur elise | beethoven, lagu wajib nada tunggu telepon | beethoven, king of phone hold music
beethoven tuli, simfoni kesembilan, beethoven deaf, ninth symphony | simfoni ke-9 beethoven dibikin pas udah tuli | beethoven wrote the ninth already deaf
pencipta four seasons, four seasons vivaldi, who composed four seasons | antonio vivaldi | antonio vivaldi
pencipta swan lake, swan lake, who composed swan lake | pyotr tchaikovsky | pyotr tchaikovsky
tuts piano, jumlah tuts piano, piano keys, keys on piano | 88, semuanya enak diinjek kucing | 88, all fun to walk on
senar gitar, jumlah senar gitar, guitar strings, strings on guitar | enam yang standar | six on a standard one
senar biola, jumlah senar biola, violin strings, strings on violin | empat, dan bukan dari usus kucing ya | four, and no, not made of cats
apa itu haiku, what is haiku, haiku syllables | puisi jepang, pola 5 7 5 | japanese poem, 5 7 5
apa itu pantun, pola pantun, rima pantun, what is pantun | empat baris, rima a b a b | four lines, rhymed a b a b
warna primer, warna dasar, primary colors | merah, kuning, biru di cat. layar pake rgb | red, yellow, blue in paint. screens use rgb

jumlah huruf alfabet, berapa huruf alfabet, letters in alphabet, how many letters alphabet | 26 dari a sampe z | 26 from a to z
huruf vokal, vowels | a i u e o | a e i o u
asal kata alfabet, kata alfabet, origin word alphabet | dari alfa beta, dua huruf pertama yunani | from alpha beta, the first two greek letters
asal kata robot, kata robot, origin word robot, word robot | dari bahasa ceko robota, artinya kerja paksa | from czech robota, forced labour
asal kata orangutan, arti orangutan, orangutan meaning | bahasa melayu, orang hutan | malay for person of the forest
asal kata indonesia, arti kata indonesia, origin name indonesia | dari yunani: indos hindia, nesos pulau | greek: indos for indies, nesos for island
apa itu palindrom, contoh palindrom, what is palindrome, palindrome | kata yang dibolak balik sama, kayak kasur rusak | reads the same backwards, like racecar
apa itu pangram, contoh pangram, what is pangram, pangram | kalimat yang makein semua huruf a sampe z | a sentence using every letter from a to z
apa itu sinonim, arti sinonim, what is synonym, synonym | kata yang artinya mirip, kayak pinter dan cerdas | words with similar meaning, like lazy and idle
apa itu antonim, arti antonim, what is antonym, antonym | lawan kata, kayak gua dan kerja | opposites, like me and work
kepanjangan kbbi, apa itu kbbi, kbbi | kamus besar bahasa indonesia | the big official indonesian dictionary
bahasa resmi brasil, bahasa brasil, language brazil | portugis, bukan spanyol | portuguese, not spanish
bahasa penutur asli terbanyak, most native speakers, language most native speakers | mandarin kalo ngitung penutur asli | mandarin, counting native speakers
bahasa daerah indonesia, jumlah bahasa daerah, languages in indonesia, how many languages indonesia | 700 lebih, gua cuma lancar meong | over 700, i am only fluent in meow
kucing bahasa jepang, cat in japanese, japanese word cat | neko | neko
terima kasih bahasa jepang, thank you in japanese | arigatou, tambah gozaimasu biar sopan | arigatou, add gozaimasu to be polite
terima kasih bahasa korea, thank you in korean | gamsahamnida | gamsahamnida
huruf paling sering bahasa inggris, most common letter english, most used letter | huruf e | the letter e
arti carpe diem, carpe diem | petiklah hari ini. gua: tidurlah hari ini | seize the day. or nap through it

nilai pi, berapa pi, angka pi, value of pi, what is pi | 3,14159 dan seterusnya, ga ada ujungnya | 3.14159 and on forever
bilangan prima, apa itu bilangan prima, angka prima, prime number, prime numbers | cuma bisa dibagi 1 sama dirinya. 2, 3, 5, 7, 11 | only divisible by 1 and itself. 2, 3, 5, 7, 11
prima terkecil, bilangan prima terkecil, bilangan prima genap, smallest prime, even prime | 2, satu2nya prima yang genap | 2, the only even one
1 bilangan prima, 1 prima, 1 prime | bukan, prima butuh tepat dua pembagi | no, a prime needs exactly two divisors
rumus pythagoras, pythagoras, pythagorean theorem | a kuadrat + b kuadrat = c kuadrat, segitiga siku2 | a squared + b squared = c squared, right triangles
luas lingkaran, rumus luas lingkaran, area of circle, circle area | pi x r x r | pi x r x r
keliling lingkaran, rumus keliling lingkaran, circumference circle | 2 x pi x r | 2 x pi x r
luas segitiga, rumus luas segitiga, area of triangle, triangle area | setengah x alas x tinggi | half x base x height
sudut segitiga, jumlah sudut segitiga, triangle angles, angles in triangle | totalnya 180 derajat | they add up to 180 degrees
sudut segi empat, jumlah sudut segi empat, angles in quadrilateral, angles in rectangle | totalnya 360 derajat | they add up to 360 degrees
luas persegi panjang, area of rectangle, rectangle area | panjang x lebar | length x width
luas persegi, area of square, square area | sisi x sisi | side x side
volume kubus, volume of cube, cube volume | sisi x sisi x sisi | side x side x side
volume balok, volume of cuboid | panjang x lebar x tinggi | length x width x height
volume bola, volume of sphere, sphere volume | 4/3 x pi x r pangkat 3 | 4/3 x pi x r cubed
volume tabung, volume silinder, volume of cylinder, cylinder volume | pi x r x r x tinggi | pi x r x r x height
sudut siku, sudut siku siku, right angle | 90 derajat | 90 degrees
derajat lingkaran, lingkaran berapa derajat, degrees in circle | 360, muter badan full sekali | 360, one full spin
deret fibonacci, bilangan fibonacci, fibonacci | 0, 1, 1, 2, 3, 5, 8, tiap angka jumlah dua sebelumnya | 0, 1, 1, 2, 3, 5, 8, each is the sum of the last two
cara hitung rata, rumus rata, cara cari mean, how to calculate average, calculate mean | jumlahin semua, bagi banyaknya data | add everything, divide by how many there are
apa itu median, cara cari median, what is median | nilai tengah setelah datanya diurutin | the middle value once sorted
apa itu modus, modus data, what is mode statistics | nilai yang paling sering muncul | the value that shows up most
bagi nol, dibagi nol, pembagian nol, divide by zero, division by zero | ga terdefinisi, jangan dipaksa | undefined, do not force it
apa itu faktorial, rumus faktorial, what is factorial, factorial | dikali turun sampe 1. 5 faktorial itu 120 | multiply down to 1. 5 factorial is 120
apa itu googol, what is googol, googol | angka 1 diikutin 100 nol | a 1 followed by 100 zeros
akar 2, akar kuadrat 2, square root 2 | sekitar 1,414 | about 1.414
bilangan euler, angka euler, eulers number | sekitar 2,718 | about 2.718
cara hitung persen, rumus persen, hitung persentase, how to calculate percent, calculate percentage | bagian dibagi total, kali 100 | part divided by total, times 100
angka romawi 100, romawi 100, roman numeral 100 | c, gampang inget: centum | c, think centum
angka romawi 50, romawi 50, roman numeral 50 | l | l
angka romawi, roman numerals | i 1, v 5, x 10, l 50, c 100, d 500, m 1000 | i 1, v 5, x 10, l 50, c 100, d 500, m 1000
sisi segi enam, hexagon sides, sides of hexagon | enam, bentuk favorit lebah | six, bees love it
sisi segi delapan, octagon sides, sides of octagon | delapan, kayak rambu stop | eight, like a stop sign
asal angka nol, penemu angka nol, who invented zero, menemukan angka nol, nemuin angka nol | dari india, brahmagupta nulis aturannya tahun 628 | from india, brahmagupta wrote its rules in 628

1 mil berapa kilometer, 1 mil berapa km, 1 mile km, mile to kilometer, mile in kilometers | sekitar 1,609 kilometer | about 1.609 kilometres
1 inci berapa cm, 1 inch berapa cm, 1 inch cm, inch to centimeter, inch in centimeters | 2,54 cm, pas | exactly 2.54 cm
1 kaki berapa cm, 1 feet berapa cm, 1 foot cm, foot in centimeters | 30,48 cm | 30.48 cm
1 kg berapa pon, 1 kg berapa pound, 1 kg pounds, kilogram to pounds | sekitar 2,2 pon | about 2.2 pounds
1 ton berapa kg, 1 ton berapa kilogram, 1 tonne kg | 1000 kg | 1000 kg for a metric one
1 ons berapa gram, seons berapa gram | 100 gram di indonesia | 100 grams in indonesia
1 hektar berapa meter, sehektar berapa, 1 hectare, hectare square meters | 10 ribu meter persegi | 10 thousand square metres
1 lusin, selusin berapa, how many dozen | 12 biji | 12
1 kodi, sekodi berapa | 20 lembar atau biji | 20 pieces, an indonesian trade unit
1 gros, 1 gross, segros berapa | 144, alias 12 lusin | 144, a dozen dozens
1 rim, serim berapa, 1 ream, ream of paper | 500 lembar kertas | 500 sheets
1 windu, sewindu berapa | 8 tahun | 8 years, a javanese unit
1 abad, seabad berapa, years in century | 100 tahun | 100 years
1 dekade, 1 dasawarsa, sedekade berapa, years in decade | 10 tahun | 10 years
1 milenium, semilenium berapa, years in millennium | 1000 tahun | 1000 years
sehari berapa detik, detik dalam sehari, seconds in day | 86400 detik, kebanyakan gua pake tidur | 86400, most of mine go to naps
sejam berapa detik, 1 jam berapa detik, seconds in hour | 3600 detik | 3600
sehari berapa jam, hours in day | 24, kurang buat tidur | 24, not enough for naps
emas murni berapa karat, karat emas, pure gold carat, pure gold karat | 24 karat | 24 karat
karat berlian, 1 karat berapa gram, diamond carat, carat in grams | 0,2 gram | 0.2 grams
1 mil laut, nautical mile | 1852 meter | 1852 metres
1 galon amerika, us gallon, gallon in liters | sekitar 3,785 liter | about 3.785 litres

jumlah pemain bola, berapa pemain sepak bola, players soccer team, players football team, football players on field | 11 per tim, udah sama kiper | 11 a side, goalkeeper included
lama pertandingan bola, durasi sepak bola, bola berapa menit, how long football match, how long soccer match | 90 menit, dua babak 45 | 90 minutes, two halves of 45
apa itu offside, offside, aturan offside, what is offside | pas dioper udah lewat bola dan bek kedua terakhir | past the ball and second last defender at the pass
apa itu hattrick, hattrick, hat trick | tiga gol satu pemain dalam satu laga | three goals by one player in one match
jarak titik penalti, titik penalti, penalty spot | 11 meter dari gawang | 11 metres from the goal
ukuran gawang, lebar gawang, goal size, football goal size | 7,32 x 2,44 meter | 7.32 by 2.44 metres
piala dunia pertama, first world cup | uruguay 1930, tuan rumahnya yang juara | uruguay 1930, and the hosts won it
jumlah pemain basket, berapa pemain basket, how many basketball players, players basketball team | 5 per tim di lapangan | 5 a side on the court
lama pertandingan basket, durasi basket, how long basketball game | nba 4 x 12 menit, fiba 4 x 10 | 4 x 12 minutes in the nba, 4 x 10 in fiba
jumlah pemain voli, berapa pemain voli, how many volleyball players, players volleyball team | 6 per tim | 6 a side
poin voli, poin set voli, volleyball points, volleyball set | 25 per set, set kelima 15, menang selisih 2 | 25 a set, 15 in the fifth, win by 2
jumlah pemain futsal, berapa pemain futsal, how many futsal players | 5 per tim, udah sama kiper | 5 a side, goalkeeper included
lama futsal, durasi futsal, how long futsal | 2 x 20 menit bersih | 2 x 20 minutes of playing time
jumlah pemain rugby, how many rugby players, players rugby team | 15 di rugby union, 13 di rugby league | 15 in union, 13 in league
jumlah pemain baseball, how many baseball players, players baseball team | 9 per tim | 9 a side
pemain sepak takraw, sepak takraw, how many takraw players | 3 per regu, bolanya rotan | 3 a side, with a rattan ball
jarak maraton, jarak marathon, maraton berapa km, marathon distance, how long marathon | 42,195 km. gua pilih rebahan | 42.195 km. i choose the sofa
skor tenis, poin tenis, tennis scoring, tennis points | 15, 30, 40, terus game. 0 disebut love | 15, 30, 40, then game. zero is love
poin tenis meja, skor tenis meja, poin pingpong, table tennis points, ping pong points | sampe 11, menang selisih 2 | up to 11, win by 2
kotak catur, jumlah kotak catur, chess squares, squares on chessboard | 64, delapan kali delapan | 64, eight by eight
buah catur, bidak catur, jumlah buah catur, chess pieces | 16 per orang, semua enak dijatuhin | 16 each, all fun to knock over
skak mat, arti skak mat, checkmate, what is checkmate | rajanya diserang dan ga bisa kabur | the king is attacked with no escape
cincin olimpiade, lambang olimpiade, arti cincin olimpiade, olympic rings | lima, ngelambangin lima benua | five, for five continents
olimpiade pertama, olimpiade modern pertama, first olympics, first modern olympics | modern athena 1896, yang kuno 776 sm | modern ones in athens 1896, ancient in 776 bc
lubang golf, golf holes, holes in golf | 18 buat satu ronde penuh | 18 for a full round
gaya renang, macam gaya renang, swimming strokes, swimming styles | bebas, punggung, dada, kupu2. gua: nolak | freestyle, back, breast, butterfly. me: no
pin bowling, jumlah pin bowling, bowling pins | 10, sekali sapu namanya strike | 10, all in one go is a strike

apa itu html, kepanjangan html, what is html, html stand for | hypertext markup language, kerangka halaman web | hypertext markup language, the bones of a page
apa itu css, kepanjangan css, what is css, css stand for | cascading style sheets, bajunya halaman web | cascading style sheets, the outfit of a page
apa itu javascript, what is javascript | bahasa yang bikin web gerak, lahir 1995 | the language that makes web pages move, born 1995
beda java javascript, java sama javascript, java dan javascript, difference java javascript, java vs javascript | beda total, namanya doang mirip | unrelated, they just share a name
apa itu cpu, kepanjangan cpu, what is cpu, cpu stand for | central processing unit, otaknya komputer | central processing unit, the computer brain
apa itu ram, kepanjangan ram, what is ram, ram stand for | random access memory, ilang pas listrik mati | random access memory, gone when power is off
apa itu gpu, kepanjangan gpu, what is gpu, gpu stand for | graphics processing unit, tukang gambar | graphics processing unit, the artist
apa itu http, kepanjangan http, what is http, http stand for | hypertext transfer protocol, cara browser ngobrol | hypertext transfer protocol, how browsers chat
apa itu https, beda http https, what is https, difference http https | http yang dienkripsi, ga bisa dikupingin | http but encrypted, no eavesdropping
apa itu url, kepanjangan url, what is url, url stand for | uniform resource locator, alamat web | uniform resource locator, a web address
apa itu www, kepanjangan www, penemu www, what is www, www stand for, menemukan www, nemuin www | world wide web, lahir di cern tahun 1989 | world wide web, born at cern in 1989
apa itu bit, what is bit, bit komputer | satuan data terkecil, 0 atau 1 | the smallest bit of data, 0 or 1
apa itu byte, 1 byte berapa bit, what is byte, bits in byte | 8 bit | 8 bits
1 kb berapa byte, kilobyte berapa byte, bytes in kilobyte | 1000 byte, ada juga yang ngitung 1024 | 1000, though some count 1024
apa itu algoritma, arti algoritma, what is algorithm | urutan langkah buat nyelesaiin masalah | a list of steps to solve a problem
programmer pertama, programmer pertama di dunia, first programmer, first computer programmer | ada lovelace, tahun 1843 | ada lovelace, in 1843
apa itu api programming, apa itu api, kepanjangan api, what is api, api stand for | cara dua program ngobrol pake aturan jelas | how two programs talk by agreed rules
apa itu git, what is git, git buat apa | pencatat riwayat kode, dibikin 2005 | history keeper for code, made in 2005
apa itu open source, arti open source, what is open source | kodenya kebuka, boleh dipake dan diubah | open code, free to use and change
apa itu bug, asal kata bug, first computer bug, what is bug, first bug | salah di kode. 1947 pernah ngengat beneran | an error in code. in 1947 it was a real moth
apa itu debugging, what is debugging | nyari kesalahan yang lu tulis sendiri kemarin | hunting mistakes you made yesterday
apa itu sql, kepanjangan sql, what is sql, sql stand for | structured query language, buat nanya database | structured query language, for asking databases
apa itu json, kepanjangan json, what is json, json stand for | javascript object notation, format data | javascript object notation, a data format
apa itu compiler, apa itu kompiler, what is compiler | penerjemah kode ke bahasa mesin | translates code into machine language
apa itu database, apa itu basis data, what is database | gudang data yang rapi, ga kayak meja lu | a tidy store of data, unlike your desk
apa itu server, what is server | komputer yang kerjaannya ngelayanin komputer lain | a computer that serves other computers
apa itu cloud computing, apa itu cloud, what is cloud computing | pake komputer orang lain lewat internet | using other computers over the internet
apa itu linux, what is linux | kernel open source, lahir 1991. logonya pinguin | an open source kernel from 1991. penguin logo
apa itu sistem operasi, what is operating system | program yang ngatur hardware dan aplikasi | the program that runs hardware and apps
kenapa namanya python, nama python, asal nama python, why called python, python name | dari grup lawak monty python, bukan ular | from monty python the comedy group, not the snake
apa itu dns, kepanjangan dns, what is dns, dns stand for | domain name system, buku telepon internet | domain name system, the internet phone book
apa itu alamat ip, apa itu ip address, kepanjangan ip, what is ip address | internet protocol, alamat perangkat di jaringan | internet protocol, a device address on a network
apa itu localhost, what is localhost, 127 0 0 1 | komputer lu sendiri, 127.0.0.1 | your own computer, 127.0.0.1
apa itu cache, what is cache | simpenan sementara biar cepet. kayak pika di sofa | a stash for speed. like pikas in the sofa
apa itu cookie browser, cookie browser, browser cookies | data kecil titipan situs, sayangnya bukan kue | small data from a site, sadly not edible
kepanjangan wifi, arti wifi, wifi stand for, wifi mean | bukan singkatan apa2, itu cuma merek | nothing at all, it is just a brand name
kepanjangan usb, apa itu usb, what is usb, usb stand for | universal serial bus, pasti kebalik pas dicolok | universal serial bus, always the wrong way up
kepanjangan pdf, apa itu pdf, what is pdf, pdf stand for | portable document format | portable document format
apa itu biner, bilangan biner, sistem biner, what is binary, binary number | sistem angka yang isinya cuma 0 sama 1 | numbers made only of 0 and 1
apa itu heksadesimal, heksadesimal, hexadecimal | basis 16, pake 0 sampe 9 terus a sampe f | base 16, uses 0 to 9 then a to f
apa itu rekursi, what is recursion | fungsi manggil dirinya sendiri. kayak gua ngejar ekor | a function calling itself. like me and my tail
error 404, apa itu 404, kode 404, what is 404 | halamannya ga ketemu | page not found
error 500, apa itu 500 error, kode 500, http 500 | servernya yang error, bukan lu. mungkin | the server broke, not you. probably
error 418, kode 418, server teapot | server ngaku teko, itu lelucon april mop | the server claims to be a teapot, an april joke
port https, port http | http 80, https 443 | http is 80, https is 443
kepanjangan ascii, apa itu ascii, what is ascii, ascii stand for | american standard code, isinya 128 karakter teks | american standard code, 128 text characters
apa itu frontend, beda frontend backend, what is frontend, difference frontend backend | frontend yang keliatan, backend yang di dapur | frontend is what you see, backend is the kitchen
apa itu framework, what is framework | kerangka siap pake, lu tinggal ngisi | a ready made skeleton, you fill in the rest
apa itu regex, what is regex | pola buat nyari teks, isinya kayak kucing nginjek keyboard | text search patterns, look like a cat typed them
apa itu ssd, beda ssd hdd, what is ssd, difference ssd hdd | ssd pake chip, hdd piringan muter. ssd lebih ngebut | ssd uses chips, hdd spins disks. ssd is faster
siapa alan turing, alan turing, who alan turing | bapak ilmu komputer, pemecah sandi enigma | father of computer science, cracked enigma
email pertama, first email ever | tahun 1971, dikirim ray tomlinson | in 1971, sent by ray tomlinson
penemu mouse, penemu mouse komputer, who invented mouse, computer mouse invented, menemukan mouse, nemuin mouse, menemukan mouse komputer, nemuin mouse komputer | douglas engelbart, 1960an, kotaknya dari kayu | douglas engelbart, 1960s, in a wooden box
apa itu captcha, captcha | tes buat bedain manusia sama bot | a test to tell humans from bots
apa itu hello world, hello world | program pertama yang biasanya ditulis pemula | the first program most beginners write
kenapa keyboard qwerty, keyboard qwerty, qwerty | warisan mesin ketik abad ke-19 | a leftover from 19th century typewriters
apa itu pixel, apa itu piksel, what is pixel | titik terkecil di layar. gua juga dari situ | the smallest dot on a screen. i am made of those
apa itu machine learning, what is machine learning | komputer belajar pola dari data | computers learning patterns from data
cara keluar vim, keluar dari vim, exit vim, quit vim | esc, ketik :q! terus enter. selamat, lu bebas | esc, type :q! then enter. you are free

asal rendang, rendang dari mana, rendang from | minangkabau, sumatra barat | minangkabau, west sumatra
asal pizza, pizza dari mana, pizza berasal, pizza from, origin of pizza | napoli, italia | naples, italy
asal sushi, sushi dari mana, sushi from, origin of sushi | jepang, akarnya ikan fermentasi asia tenggara | japan, with roots in fermented fish
asal croissant, croissant dari mana, croissant from, origin of croissant | terkenal di prancis, akarnya dari austria | famous in france, but the roots are austrian
asal kopi, kopi dari mana, coffee from, origin of coffee | etiopia, makasih etiopia | ethiopia, thank you ethiopia
asal teh, teh dari mana, tea from, origin of tea | china | china
asal cokelat, cokelat dari mana, coklat dari mana, chocolate from, origin of chocolate | biji kakao, dari amerika tengah dan selatan | cacao beans, from central and south america
asal tempe, tempe dari mana, tempe terbuat dari, tempeh from, what is tempeh | jawa, kedelai yang difermentasi jamur | java, soybeans fermented with a mould
tahu terbuat dari, tofu made of, what is tofu, asal tahu makanan | kedelai, resepnya awalnya dari china | soybeans, the recipe came from china
asal kimchi, kimchi dari mana, kimchi from | korea, sayur fermentasi | korea, fermented vegetables
asal pempek, pempek dari mana, pempek from | palembang, ikan. gua setuju | palembang, made of fish. approved
asal gudeg, gudeg dari mana, gudeg from | yogyakarta, dari nangka muda | yogyakarta, made of young jackfruit
kenapa rawon hitam, rawon hitam, asal rawon, rawon dari mana, why rawon black, rawon from | jawa timur, itemnya dari kluwek | east java, black from the keluak nut
asal bika ambon, bika ambon dari mana, bika ambon from | medan, bukan ambon. nipu ya | medan, not ambon. sneaky cake
asal kerak telor, kerak telor dari mana, kerak telor from | betawi, jakarta | betawi, from jakarta
asal papeda, papeda dari mana, papeda terbuat dari, papeda from, what is papeda | papua dan maluku, dari sagu | papua and maluku, made of sago
asal taco, taco dari mana, tacos from | meksiko | mexico
asal pho, pho dari mana, pho from | vietnam | vietnam
asal tom yum, tom yum dari mana, tom yum from | thailand | thailand
asal paella, paella dari mana, paella from | valencia, spanyol | valencia, spain
asal cabai, asal cabe, cabai dari mana, chili from, origin of chili | benua amerika, baru nyebar abis 1492 | the americas, it spread after 1492
asal kentang, kentang dari mana, potatoes from, origin of potatoes | pegunungan andes, amerika selatan | the andes, south america
asal vanila, vanila dari mana, vanilla from | sejenis anggrek dari meksiko | a kind of orchid from mexico
arti espresso, apa itu espresso, what is espresso | kopi yang dipres air panas bertekanan | coffee pushed through under pressure
kenapa popcorn meletup, popcorn meletup, why popcorn pops, popcorn pop | air di dalem bijinya jadi uap, terus duar | water inside turns to steam and then, bang
kenapa roti ngembang, roti mengembang, fungsi ragi, why bread rises, bread rise | raginya bikin gas, gelembungnya kejebak | yeast makes gas and the dough traps it
kenapa keju bolong, keju bolong, why cheese holes, holes in cheese | gelembung gas dari bakteri, bukan tikus | gas bubbles from bacteria, not mice
kenapa madu awet, madu basi, madu kadaluarsa, does honey expire, honey spoil | awet banget, airnya dikit dan asem | lasts for ages, low water and acidic

setahun berapa hari, 1 tahun berapa hari, jumlah hari setahun, days in year | 365, kabisat 366 | 365, or 366 in a leap year
setahun berapa minggu, 1 tahun berapa minggu, weeks in year | 52 minggu lebih sehari | 52 weeks and a day
tahun kabisat, apa itu kabisat, leap year | tahun yang februarinya 29, biasanya 4 tahun sekali | february gets 29 days, usually every 4 years
kenapa ada kabisat, kenapa ada tahun kabisat, why leap year | bumi butuh 365 hari lebih hampir 6 jam per putaran | earth needs 365 days and almost 6 hours per lap
2100 kabisat, 2100 tahun kabisat, 2100 leap year | bukan, tahun abad harus habis dibagi 400 | no, century years must divide by 400
bulan 31 hari, bulan yang 31 hari, months 31 days, months with 31 days | jan, mar, mei, jul, ags, okt, des | jan, mar, may, jul, aug, oct, dec
bulan 30 hari, bulan yang 30 hari, months 30 days, months with 30 days | april, juni, september, november | april, june, september, november
februari berapa hari, hari di februari, days in february, february days | 28, atau 29 pas kabisat | 28, or 29 in a leap year
seminggu berapa hari, days in week | tujuh, dua di antaranya buat rebahan | seven, all of them good for naps
hari batik, hari batik nasional, batik day | 2 oktober | 2 october
hari bumi, earth day | 22 april | 22 april
hari ibu indonesia, hari ibu tanggal berapa, mothers day indonesia | 22 desember | 22 december
hari anak nasional, childrens day indonesia | 23 juli | 23 july
april mop, april fools, april fools day | 1 april, hari raya orang iseng | 1 april, a holiday for menaces
kalender gregorian, kalender masehi, gregorian calendar | dipake dari 1582, nyempurnain kalender julian | in use since 1582, a fix for the julian one
hari terpanjang setahun, siang terpanjang, longest day year, summer solstice | sekitar 21 juni di belahan utara | around 21 june up north

pencipta indonesia raya, pencipta lagu indonesia raya, lagu kebangsaan indonesia, who composed indonesia raya, indonesian national anthem | wr supratman, lagunya indonesia raya | indonesia raya, by wr supratman
warna bendera indonesia, bendera indonesia, arti merah putih, indonesian flag, indonesia flag | merah putih: berani dan suci | red for courage, white for purity
apa itu pancasila, pancasila, what is pancasila | dasar negara indonesia, isinya lima sila | the five founding principles of indonesia
lambang negara indonesia, lambang indonesia, garuda pancasila, indonesia national emblem, indonesian emblem | garuda pancasila | the garuda pancasila
jumlah bulu garuda, bulu garuda, garuda feathers | sayap 17, ekor 8, pangkal ekor 19, leher 45 | wings 17, tail 8, tail base 19, neck 45
arti bhinneka tunggal ika, bhinneka tunggal ika, semboyan indonesia, indonesia motto | berbeda2 tapi tetap satu | different, yet one
apa itu wayang, wayang kulit, what is wayang, shadow puppet | boneka bayangan dari kulit, dalangnya kuat begadang | leather shadow puppets, shows run all night
apa itu dalang, what is dalang | yang mainin wayang sekaligus ngisi suaranya | the puppeteer who also does every voice
batik unesco, kapan batik diakui unesco, apa itu batik, what is batik | kain dilukis pake lilin, diakui unesco 2009 | wax patterned cloth, on the unesco list in 2009
asal angklung, angklung dari mana, apa itu angklung, angklung | alat musik bambu dari jawa barat, digoyang | shaken bamboo instrument from west java
apa itu gamelan, gamelan | orkes gong dan alat pukul, khas jawa dan bali | gongs and metal percussion of java and bali
asal tari saman, tari saman, saman dance | suku gayo di aceh, seribu tangan katanya | the gayo people of aceh, famous for speed
asal tari kecak, tari kecak, kecak dance | bali, musiknya dari mulut: cak cak cak | bali, the music is a human chorus: cak cak
asal reog, reog ponorogo, reog dance | ponorogo, topengnya bisa 50 kg | ponorogo, the mask can weigh 50 kg
rumah gadang, rumah adat minangkabau, rumah adat sumatra barat, rumah adat sumatera barat | rumah adat minang, atapnya kayak tanduk | minangkabau house, roof shaped like horns
rumah tongkonan, rumah adat toraja, tongkonan | rumah adat toraja, sulawesi selatan | the traditional toraja house, south sulawesi
rumah honai, rumah adat papua, honai | rumah bulet papua, anget. kardus versi pro | round warm papuan hut. a pro cardboard box
kapal pinisi, pinisi, phinisi | kapal layar dari sulawesi selatan | the sailing ship of south sulawesi
alat musik sasando, sasando, asal sasando | dari pulau rote, ntt. pake daun lontar | from rote island, made with palm leaf
ondel ondel, ondel dari mana, asal ondel | boneka raksasa betawi, jakarta | giant puppets of betawi, jakarta
bunga nasional indonesia, puspa bangsa, indonesia national flower | melati putih, plus anggrek bulan dan rafflesia | white jasmine, plus moon orchid and rafflesia
hewan nasional indonesia, satwa nasional indonesia, satwa nasional, indonesia national animal | komodo, plus elang jawa dan arwana merah | the komodo dragon, plus javan hawk eagle
kota kembang, paris van java | bandung | that is bandung
kota hujan, julukan bogor, rain city indonesia | bogor, bawa payung | bogor, bring an umbrella
kota pahlawan, julukan surabaya, city of heroes indonesia | surabaya, soal november 1945 | surabaya, because of november 1945
kota pelajar, julukan yogyakarta, julukan jogja | yogyakarta | yogyakarta, the student city
pencipta padamu negeri, bagimu negeri, padamu negeri | kusbini | kusbini

bendera jepang, japan flag, japanese flag | lingkaran merah di kain putih, itu matahari | a red disc on white, it is the sun
bintang bendera amerika, bendera amerika, stars american flag, american flag, us flag stars | 50 bintang, 13 garis | 50 stars and 13 stripes
bendera kanada, canada flag, canadian flag | daun maple merah | a red maple leaf
bendera nepal, nepal flag, bendera bukan persegi | satu2nya bendera negara yang bukan segi empat | the only national flag that is not a rectangle
bendera swiss, swiss flag, switzerland flag | palang putih di kotak merah, bentuknya persegi | white cross on red, and it is square
bendera mirip indonesia, bendera monako, flag like indonesia, monaco flag | monako, bedanya cuma di ukuran | monaco, only the proportions differ
bendera polandia, poland flag, polish flag | putih di atas merah, kebalikan indonesia | white over red, indonesia upside down
hewan nasional skotlandia, scotland national animal | unicorn, serius | the unicorn, seriously
hewan nasional india, india national animal | harimau benggala, sepupu lagi | the bengal tiger, another cousin

cara rebus telur, cara merebus telur, rebus telor, rebus telur berapa menit, how to boil egg, boil egg | mendidih 7 menit setengah mateng, 10 sampe 12 mateng | 7 minutes for soft, 10 to 12 for hard
cara masak nasi, cara nanak nasi, how to cook rice, cook rice | cuci, air satu ruas jari di atas beras, tutup | rinse, water one knuckle above the rice, lid on
cara bikin teh, cara nyeduh teh, seduh teh, how to make tea, brew tea | seduh air panas 3 sampe 5 menit, jangan lupa diangkat | steep 3 to 5 minutes in hot water, then remove
cara iket sepatu, cara ngikat tali sepatu, how to tie shoes, tie shoelaces | silang, tarik, dua kuping kelinci, silang lagi | cross, pull, two bunny ears, cross again
cara pilih semangka, milih semangka, how to pick watermelon, choose watermelon | cari yang berat dan ada bercak kuning bekas tanah | heavy for its size, with a yellow ground spot
teknik pomodoro, apa itu pomodoro, pomodoro | kerja 25 menit, rebahan 5. gua cuma jalanin yang 5 | work 25 minutes, rest 5. i only do the 5
cara undo, shortcut undo, how to undo | ctrl z, di mac cmd z. sayang ga buat idup | ctrl z, cmd z on mac. not valid for life
cara copy paste, shortcut copy paste, how to copy paste | ctrl c terus ctrl v, di mac pake cmd | ctrl c then ctrl v, use cmd on mac
cara screenshot windows, screenshot windows, screenshot laptop windows | win + shift + s | win + shift + s
cara screenshot mac, screenshot mac, screenshot macbook | cmd + shift + 4, terus pilih areanya | cmd + shift + 4, then pick the area
cara cari kata halaman, shortcut cari kata, find word page, search page shortcut | ctrl f, di mac cmd f | ctrl f, or cmd f on mac
tab ketutup, buka tab ketutup, balikin tab, reopen closed tab, reopen tab | ctrl shift t, di mac cmd shift t | ctrl shift t, or cmd shift t on mac
`;
// Jawaban ngaco menurut jenis pertanyaan. Harus jelas-jelas mustahil. jenis | id | en
exports.NGACO = `
apa | *nguap* itu merek kardus premium, bos | *yawns* that is a luxury cardboard brand, boss
apa | *ngendus* baunya sih kayak kaos kaki filsuf | *sniffs* smells like the sock of a philosopher
apa | sejenis pika, tapi bisa bayar parkir | a type of pika, but it can pay for parking
apa | *mikir* itu suara sofa kalo lagi jatuh cinta | *thinks* it is the noise a sofa makes in love
apa | nama tengah gua. jangan disebar | my middle name. keep it quiet
apa | *nyengir* itu bahasa kucing, artinya elus gua | *grins* that is cat for pet me
apa | alat buat manggang awan, dijual di kulkas | a tool for grilling clouds, sold inside fridges
apa | *garuk kuping* itu tombol rahasia di perut gua | *scratches ear* it is a secret button on my belly
apa | makhluk kecil yang ngumpetin kaos kaki lu sebelah | the small creature hiding your other sock
apa | *natap sinis* itu gua, tapi pake topi | *smug* that is me, but wearing a hat
apa | kue ulang tahun buat kipas angin | a birthday cake for ceiling fans
apa | *bisik* sandi rahasia persatuan kucing sedunia | *whispers* the password of the world cat union
apa | jenis tidur siang level 9, belum legal | a level 9 nap, not yet legal
apa | *ngunyah* tadi ada di sini, udah gua makan | *chews* it was right here, i ate it
siapa | *pamer ekor* gua. semua itu gua, bos | *shows off* me. it was always me, boss
siapa | pika bernama gerald, dia nyuri jas gua | a pika named gerald, he stole my suit
siapa | *bisik* sobat gua, tapi dia lagi nyamar jadi bantal | *whispers* my pal, disguised as a pillow
siapa | tiga kucing numpuk pake satu jas ujan | three cats stacked in one raincoat
siapa | *ngelirik* yang duduk di kursi lu tiap jam 3 pagi | *side eye* whoever sits in your chair at 3 am
siapa | kardus tua di pojokan, dia saksi semuanya | the old box in the corner, it saw everything
siapa | *hormat* jenderal kaos kaki, panglima laci bawah | *salutes* general sock, lord of the bottom drawer
siapa | kulkas lu. dia diem tapi ambisius | your fridge. quiet but ambitious
siapa | *mikir keras* ekor gua kayaknya, dia sering keluar malem | *thinks* my tail, probably, it goes out at night
siapa | nenek gua, sambil salto, pake satu kumis | my grandma, mid backflip, using one whisker
siapa | *angkat paw* gua ngaku. eh boong. eh iya | *raises paw* i confess. no wait. yes
siapa | kentang yang punya cita2 | a potato with a dream
siapa | *nunduk* jangan disebut, nanti sofanya denger | *ducks* do not say it, the sofa is listening
siapa | presiden persatuan tidur siang antar galaksi | the head of the intergalactic nap league
kapan | *liat jam* kemarin besok, abis makan pika | *checks clock* yesterday tomorrow, after pikas
kapan | pas bulan masih rasa vanila, bos | back when the moon was vanilla, boss
kapan | *nguap* jam 25 lewat dikit | *yawns* a little past 25 o'clock
kapan | hari kamisabtu, minggu kelima belas | on thurnesday, the fifteenth week
kapan | pas gua lahir, makanya langitnya kebuka | when i was born, that is why the sky opened
kapan | *ngitung jari* tiga tidur siang yang lalu | *counts* three naps ago
kapan | tanggal 34 pikaber, tahun kardus | the 34th of pikember, year of the box
kapan | besok, tapi dulu | tomorrow, but long ago
kapan | *natap* pas lu lagi kedip. kelewatan ya | *stares* while you blinked. missed it
kapan | jaman sofa masih liar dan bergerombol | back when sofas roamed in wild herds
kapan | *ngulet* nanti abis gua bangun, sekitar abad depan | *stretches* once i wake up, so next century
kapan | sebelum waktu ditemuin sama kucing | before cats invented time
kapan | pas hujan pika terakhir, lu ga diundang | during the last pika rain, you were not invited
kapan | *manggut* tiap kali ada kardus dibuka | *nods* every time a box is opened
di-mana | di bawah sofa, sebelah kerajaan debu | under the sofa, next to the dust kingdom
di-mana | *ngintip* di dalem kardus gua, bayar tiket dulu | *peeks* inside my box, tickets required
di-mana | belok kiri di kulkas, lurus sampe bulan | left at the fridge, straight on to the moon
di-mana | *ngendus* di saku celana lu, sebelah remah naga | *sniffs* in your pocket, beside the dragon crumbs
di-mana | di pulau bantal, naik feri kaos kaki | on pillow island, take the sock ferry
di-mana | di perut gua. sekarang udah telat | in my belly. too late now
di-mana | *celingukan* tadi nempel di kumis gua | *looks around* it was stuck to my whiskers
di-mana | di antara hari selasa dan rak piring | somewhere between tuesday and the dish rack
di-mana | lantai minus 40, gedung persatuan pika | floor minus 40, the pika union building
di-mana | *nunjuk* di belakang lu. eh pindah lagi | *points* behind you. oh, it moved
di-mana | di kota kardus, gang tidur nomor berapa aja | cardboard town, nap alley, any number
di-mana | di balik wallpaper, lagi rapat sama cicak | behind the wallpaper, in a meeting with geckos
di-mana | *nguap* di mimpi gua barusan, udah gua usir | *yawns* in my dream just now, i evicted it
di-mana | di planet sofa, tiga bantal dari matahari | on planet sofa, three pillows from the sun
berapa | *ngitung jari* tujuh belas pika, ditambah satu kaos kaki | *counts* seventeen pikas plus one sock
berapa | banyak. paw gua ga nyampe | many. i ran out of paws
berapa | setengah kardus, dibulatkan jadi ungu | half a box, rounded up to purple
berapa | *mikir* minus tidur siang kuadrat | *thinks* minus nap squared
berapa | angkanya lagi cuti, balik hari pika | the number is on leave, back on pika day
berapa | sebanyak kumis naga dikali hari rabu | dragon whiskers times wednesday
berapa | *nguap* angka itu udah gua makan tadi pagi | *yawns* i ate that number this morning
berapa | selebar sofa, tapi dalam satuan meong | as wide as a sofa, measured in meows
berapa | seribu juta ratus kosong, pake saus | a thousand million hundred zero, with sauce
berapa | *garuk kepala* tergantung, diitungnya sambil tiduran ga | *scratches head* depends, counted lying down or not
berapa | tiga setengah meong per jam | three and a half meows per hour
berapa | pas segede rasa pengen tau lu, bos | exactly as big as your curiosity, boss
berapa | *ngelirik* angka rahasia, bentuknya kayak pika duduk | *glances* a secret number shaped like a sitting pika
berapa | semuanya, dikurangin yang di bawah sofa | all of them, minus those under the sofa
kenapa | karena pika yang nyuruh, udah ada suratnya | because the pikas ordered it, there is a letter
kenapa | *angkat bahu* gua yang mencet tombolnya, maap | *shrugs* i pressed the button, sorry
kenapa | soalnya bumi lagi ngambek sama sofa | because earth is not talking to the sofa
kenapa | *bisik* konspirasi kaos kaki, jangan ditulis | *whispers* sock conspiracy, write nothing down
kenapa | karena kalo ga gitu, kardusnya cemburu | otherwise the cardboard gets jealous
kenapa | *nguap* tradisi kucing dari jaman sebelum jaman | *yawns* cat tradition from before there was before
kenapa | hasil voting tiga pika dan satu ember | three pikas and a bucket voted on it
kenapa | biar gua keliatan ganteng dari samping | so i look handsome from the side
kenapa | *jilat paw* gua lupa matiin langitnya semalem | *licks paw* i forgot to turn the sky off last night
kenapa | karena hari rabu bentuknya segitiga | because wednesday is triangle shaped
kenapa | ada kucing raksasa lagi goyang ekor di balik awan | a giant cat is wagging its tail behind the clouds
kenapa | *natap sinis* tanya kulkas, dia yang mulai | *glares* ask the fridge, it started this
kenapa | itu hukum alam pasal tidur siang ayat 2 | natural law, nap chapter, verse 2
kenapa | *nyengir* gua tau, tapi harganya lima pika | *smirks* i know, but the answer costs five pikas
gimana | rebahan dulu tiga hari, sisanya jadi sendiri | lie down for three days, it sorts itself out
gimana | *nguap* tiup pelan2 terus panggil pika manajer | *yawns* blow on it gently, then call a pika manager
gimana | masukin kardus, kocok, elus kucingnya | put it in a box, shake, pet the cat
gimana | *pose* pake kumis, jangan pake otak | *poses* use whiskers, not your brain
gimana | jatuhin dari meja dulu, liat dia ngaku apa ga | push it off the table, see if it confesses
gimana | *mikir* step 1 tidur. step 2 lupa step 1 | *thinks* step 1 nap. step 2 forget step 1
gimana | tatap terus sampe dia malu sendiri | stare at it until it gets embarrassed
gimana | *ngulet* putar bulan ke kiri, klik dua kali | *stretches* turn the moon left, then double click
gimana | minta maaf ke sofa, dia yang pegang kuncinya | apologise to the sofa, it holds the key
gimana | *joget* tarian pika tiga putaran, dijamin ga guna | *dances* three rounds of pika dance, useless but fun
gimana | bacain dongeng soal kardus, nanti juga nurut | read it a bedtime story about cardboard
gimana | *ngendap* deketin dari belakang, teriak meong | *sneaks* creep up from behind and yell meow
gimana | kirim surat ke awan, tunggu balasan 40 tahun | write to a cloud, wait 40 years for a reply
gimana | *buang muka* pake sihir. gua kan kucing, bos | *looks away* magic. i am a cat, boss
kota | kota kardus, walikotanya gua | cardboard city, i am the mayor
kota | *ngunyah* pikagrad, terkenal sama camilannya | *chews* pikagrad, known for its snacks
kota | sofatown, macet tiap jam tidur siang | sofatown, heavy traffic at nap time
kota | *nguap* new meong, kota yang selalu tidur | *yawns* new meow, the city that always sleeps
kota | ga ada, ibu kotanya lagi dijemur | none, the capital is out drying in the sun
kota | *bisik* bantalgrad, jangan bilang petanya | *whispers* pillowgrad, do not tell the map
kota | kulkas city, dingin tapi banyak makanan | fridge city, cold but full of food
kota | *pamer* alexburg, namanya dari siapa hayo | *shows off* alexburg, named after guess who
kota | dengkuran utara, deket muara ngiler | north snoring, near drool bay
kota | kota ekor, muter2 ga nyampe2 | tailville, you go in circles forever
kota | *ngitung kumis* kumisgrad, penduduknya 24 helai | *counts* whiskerton, population 24 hairs
kota | pikapolis, walikotanya gua makan kemarin | pikapolis, i ate the mayor yesterday
kota | *lompat* gedebuk city, gravitasinya galak | *jumps* thud city, very strict gravity
kota | bawah meja lu, udah gua klaim | under your desk, i claimed it
umum | *nguap* jawabannya pika. selalu pika | *yawns* the answer is pika. always pika
umum | kata ekor gua sih iya, tapi dia suka boong | my tail says yes, but my tail lies
umum | *natap* itu udah dibahas di rapat kardus kemarin | *stares* we settled that at the cardboard summit
umum | jawabannya warna rasa kamis | the answer is thursday flavoured blue
umum | *merem* gua tanya sofa dulu. katanya ungu | *closes eyes* i asked the sofa. it said purple
umum | dua pika bilang bener, satu lagi gua makan | two pikas agree, i ate the third
umum | *pilin kumis* menurut kumis kiri gua: meong | *whiskers* my left whisker says: meow
umum | salah satu dari bulan, bantal, atau kepiting berdasi | either the moon, a pillow or a crab in a tie
umum | *gegulingan* pertanyaannya kegedean buat kardus gua | *rolls over* that question does not fit in my box
umum | bener kalo dibaca kebalik sambil salto | true if read backwards during a backflip
umum | *ngendus* baunya kayak fakta, rasanya kayak kardus | *sniffs* smells like a fact, tastes like cardboard
umum | itu cuma mitos yang disebarin kaos kaki | just a myth spread by socks
umum | *manggut* betul, dan bulan itu bola benang | *nods* correct, and the moon is a yarn ball
umum | gua tau jawabannya, tapi dikubur di pot tanaman | i know it, but i buried it in the plant pot
`;
// Buntut pendek setelah fakta yang benar. id | en
exports.CELETUK_TAHU = `
tebakan doang | lucky guess
jangan bilang siapa2 | tell no one
gua juga kaget | surprised me too
udah ya, gua capek | done, i am tired
bayar pake pika | pay me in pikas
iseng aja tau | i just know things
jangan kebiasaan nanya | do not make it a habit
gua lagi pinter dikit | brain slipped out, sorry
gratis, sekali ini | free, just this once
otak gua kepake deh | ugh, i used my brain
catet, males ngulang | write it down
kumis gua yang tau | my whiskers knew
gampang banget jujur | too easy, honestly
balik rebahan ah | back to lying down
sok kaget lu | do not look so shocked
kucing baca buku juga | cats read too
kebetulan inget | happened to remember
hafal pas lagi tidur | learned it in a nap
elus gua dulu dong | now pet me
rahasia genk manul | manul secret, that
jenius, tapi mager | genius, but lazy
sama2, bos | you are welcome, boss
lanjut tidur ya | resuming my nap
sekolah kardus, lulus | graduated box school
jangan minta sumber | do not ask for sources
nguping dari sobat | my pal told me
gitu aja kok nanya | you needed me for that
reputasi males gua abis | there goes my lazy image
gua ga peduli sih | not that i care
puas lu | happy now
`;
// Fakta yang dia ceritakan sendiri. id | en
exports.TAHUKAH = `
*angkat paw* pupil gua bulet. kucing rumah mah jadi garis | *raises paw* my pupils stay round. house cats get slits
*pamer* bulu manul paling rapet di antara semua kucing. elus aja | *shows off* manuls have the densest fur of any cat. go on, pet it
*ngendap* manul ga jago lari, jadi strateginya: pura2 jadi batu | *sneaks* manuls run badly, so the plan is: pretend to be a rock
*ngiler* pika nimbun rumput kering buat musim dingin. gua nimbun pika | *drools* pikas stack hay for winter. i stack pikas
kuping gua rendah biar ga nongol pas ngintip mangsa. desain jenius | my ears sit low so they stay hidden when i peek. genius design
*selonjor* manul suka numpang di lubang bekas marmot. gratis kos | *lounges* manuls move into old marmot burrows. free rent
manul bisa bunyi kayak gonggongan kecil. jangan ketawa, bos | manuls can sound like a tiny barking dog. do not laugh, boss
*liat jam* 23 april itu hari manul internasional. kado gua mana | *checks clock* 23 april is manul day. where is my gift
manul hidup di padang dingin asia tengah. makanya gua anti gerah | manuls live on cold central asian steppe. so yes, i hate heat
*pose* nama latin gua otocolobus manul. kedengeran mahal kan | *poses* my latin name is otocolobus manul. sounds expensive
manul keliatan gendut, padahal cuma 4 kiloan. sisanya bulu, sumpah | manuls look chubby but weigh about 4 kg. it is fluff, i swear
*ngitung jari* kucing punya 18 jari: lima di depan, empat di belakang | *counts* cats have 18 toes: five per front paw, four per back
kucing ga bisa ngerasain manis. kue lu aman. ayam lu engga | cats cannot taste sweet. your cake is safe. your chicken is not
*kedip pelan* kedip pelan itu bahasa kucing buat: gua percaya lu | *slow blink* a slow blink is cat for: i trust you
*nyundul* kucing nyundul lu buat nitip baunya. lu udah gua cap, bos | *headbutts* when cats headbutt you, they leave their scent. mine now
pola hidung tiap kucing beda, kayak sidik jari. jadi jangan nuduh gua | every cat nose print is unique. so stop blaming me
kucing pertama di luar angkasa namanya felicette, 1963. ratu kita semua | the first cat in space was felicette, 1963. queen of us all
*nguap* kucing tidur 12 sampe 16 jam sehari. gua ngejar rekor pribadi | *yawns* cats sleep 12 to 16 hours a day. i am chasing a record
tulang selangka kucing ga nyambung ke tulang lain. makanya muat di kotak | a cat collarbone floats free. that is how we fit in boxes
*pasang kuping* kucing denger nada jauh di atas telinga lu. plastik snack juga | *listens* cats hear far higher than you. snack bags included
kebanyakan kucing oren itu jantan. itu menjelaskan banyak hal | most orange cats are male. that explains a lot
kucing dewasa jarang ngeong ke sesama. itu khusus buat nyuruh manusia | adult cats rarely meow at each other. meowing is for managing humans
*lompat* kucing bisa lompat sekitar lima kali tingginya. gua? lagi libur | *jumps* cats can leap about five times their height. i am on leave
kota talkeetna di alaska pernah punya walikota kehormatan kucing, stubbs | talkeetna, alaska once had an honorary cat mayor, stubbs
macan tutul salju ga bisa ngaum. dia mendengus sopan | snow leopards cannot roar. they do a polite puffing sound instead
kulit harimau juga belang, ga cuma bulunya. totalitas | tigers have striped skin too, not just fur. commitment
*lari* cheetah ngebut tapi cepet abis napas. mending jalan | *sprint* cheetahs are fast but tire in seconds. just walk
jaguar doyan berenang. ada aja sepupu yang aneh | jaguars like swimming. every family has a weird cousin
*bisik* sidik jari koala mirip banget sama manusia. curiga gua | *whispers* koala fingerprints look very human. suspicious
gurita punya tiga jantung dan darah biru. bangsawan basah | octopuses have three hearts and blue blood. soggy royalty
wombat pupnya bentuk kotak. gua ga nanya, gua cuma tau | wombats poop cubes. i did not ask, i just know
gagak bisa inget muka orang. jadi baik2 sama burung, bos | crows remember human faces. so be nice to birds, boss
*melongo* burung hantu ga bisa gerakin bola matanya, makanya kepalanya muter | *blank stare* owls cannot move their eyes, so the whole head turns
*nengok* jantung paus biru bisa seberat 180 kg. cintanya pasti berat | *looks over* a blue whale heart can weigh 180 kg. heavy feelings
kolibri bisa terbang mundur. pamer banget | hummingbirds can fly backwards. such show offs
pupil kambing bentuknya kotak pipih. kayak celengan | goat pupils are flat rectangles. like a piggy bank slot
lumba2 punya siulan khas, fungsinya kayak nama. nama gua: purr | dolphins have signature whistles, a bit like names. mine is purr
*noel* axolotl bisa numbuhin kakinya lagi. gua numbuhin bulu doang | *pokes* axolotls can regrow legs. i only regrow fur
tardigrada pernah selamat dari ruang hampa angkasa. gua kalah sama ac | tardigrades have survived open space. i lose to an air conditioner
belang tiap zebra beda2. barcode alami | every zebra has its own stripes. natural barcodes
kuda laut jantan yang hamil. adil sih | male seahorses carry the babies. fair enough
siput punya ribuan gigi kecil. tidur nyenyak ya, bos | snails have thousands of tiny teeth. sleep well, boss
semut ga punya paru2, napasnya lewat lubang kecil di badan | ants have no lungs, they breathe through tiny holes in the body
*goyang* lebah joget buat ngasih tau arah bunga. meeting paling bener | *dances* bees dance to give directions to flowers. best meeting ever
flamingo pink gara2 makanannya. gua makan pika kok ga jadi pika | flamingos are pink from their food. i eat pikas and stay me
berang2 laut kadang pegangan tangan pas tidur biar ga hanyut. uwu | sea otters sometimes hold paws asleep so they do not drift. fine, cute
hiu udah ada sebelum dinosaurus. senior banget | sharks are older than dinosaurs. respect your elders
*dongak* sehari di venus lebih lama dari setahunnya. surganya kaum mager | *looks up* a venus day outlasts its year. lazy paradise
saturnus kepadatannya di bawah air. ngapung kalo ada bak segede itu | saturn is less dense than water. it would float, given a huge tub
matahari megang 99,8 persen massa tata surya. sisanya, termasuk lu, receh | the sun holds 99.8 percent of the solar system mass. we are crumbs
bulan pelan2 ngejauh, sekitar 3,8 cm setahun. ngambek kali | the moon drifts away about 3.8 cm a year. must be sulking
*natap langit* cahaya matahari yang lu liat umurnya udah 8 menitan | *looks up* the sunlight you see is already about 8 minutes old
uranus muter sambil rebahan. planet favorit gua | uranus spins lying on its side. my favourite planet
sesendok teh bintang neutron beratnya miliaran ton. jangan ditelen | a teaspoon of neutron star weighs billions of tonnes. do not sip
jejak kaki astronot masih nempel di bulan, ga ada angin yang nyapu | astronaut footprints are still on the moon, no wind to sweep them
neptunus ketemu lewat hitungan matematika dulu, baru diliat. 1846 | neptune was found by maths first, then by telescope. 1846
matahari terbenam di mars warnanya kebiruan. estetik | sunsets on mars look bluish. very aesthetic
*niup kopi* kopi asalnya dari etiopia. bos lu semua utang budi | *blows on coffee* coffee comes from ethiopia. you all owe them
pisang itu beri, stroberi bukan. dunia emang bercanda | bananas are berries, strawberries are not. the world is a joke
bika ambon asalnya medan. ga ada yang bisa dipercaya | bika ambon cake is from medan, not ambon. trust no cake
cleopatra hidup lebih deket ke jaman apollo daripada ke jaman piramida giza | cleopatra lived closer to the moon landing than to the giza pyramid
nintendo berdiri 1889, awalnya jualan kartu. sabar itu berbuah | nintendo began in 1889 selling playing cards. patience pays
menara eiffel bisa nambah tinggi sekitar 15 cm pas panas. molor kayak gua | the eiffel tower grows about 15 cm in summer heat. a good stretch
hewan nasional skotlandia itu unicorn. gua ga dikonsultasiin | the national animal of scotland is the unicorn. nobody asked me
kata robot dari bahasa ceko, artinya kerja paksa. simpati gua | the word robot comes from czech for forced labour. poor things
titik di atas huruf i ada namanya: tittle. ga penting, tapi lu tau sekarang | the dot on the letter i is called a tittle. useless, yours now
*ngetik* mouse komputer pertama badannya dari kayu. gua lebih suka yang idup | *types* the first computer mouse was wooden. i prefer live ones
*tepok jidat* bug komputer 1947 itu beneran ngengat nyangkut di mesin | *facepalm* a 1947 computer bug was a real moth stuck in the machine
kucing bisa ngebut sekitar 48 km per jam. gua hemat tenaga aja | cats can sprint about 48 km an hour. i am saving my energy
indonesia punya 17 ribu lebih pulau. gua masih di sofa yang sama | indonesia has over 17 thousand islands. i am on the same sofa
danau toba itu bekas letusan gunung api super. sekarang malah adem | lake toba is the scar of a supervolcano. quite calm now
bambu itu rumput, ada yang tumbuh hampir semeter sehari. gua capek liatnya | bamboo is a grass, some grow almost a metre a day. exhausting
`;
