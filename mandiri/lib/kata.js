"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tanpaPengisi = exports.dikenal = exports.pangkal = exports.dasar = exports.bakuSlang = exports.PENGISI = void 0;
exports.daftarkan = daftarkan;
exports.jarak = jarak;
exports.katakan = katakan;
exports.bacaKunci = bacaKunci;
exports.nilai = nilai;
exports.bacaTopik = bacaTopik;
// Memahami ketikan: singkatan, slang, huruf dipanjangkan, dan salah ketik. Modul murni, tanpa AI.
// Menambah slang: `baku: varian varian`, satu per baris. Yang di kiri dipakai di semua kata kunci.
const SLANG = `
gua: gue gw gwe w aku ak saya sy ane gwa akoh aq
lu: lo loe elo elu kamu km kau anda kmu lw luh ente
ga: gak nggak ngga enggak engga tidak tdk gk kagak kaga ndak gx tak nda kgk ngak g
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
got to: gotta gtg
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
`;
// Kata tempelan yang tidak mengubah maksud kalimat.
exports.PENGISI = new Set('bos boss lex alex alexander dong deh sih nih tuh kok lah ya yah eh oi woi woy weh bro sis guys kan mah the a an so well hey um uh just then very too banget aja coba nah dah duh si bang min gan cuy cuk coy bray jir lho loh please maaf'.split(' '));
// Kata umum yang tidak boleh "diperbaiki" menjadi kata kunci. Kata di semua balasan otomatis ikut dikenal.
const UMUM = `kuning kunci kurang makin masih malah malang mahal murah mulai musim mudah salah sabar sadar sampe sampai sebab sebelum sesudah selalu selesai semua sendiri sering suatu surat susah tangan tanah teman tempat tinggi tinggal
rendah besar kecil panjang pendek berat ringan cepat lambat keras lembut bersih kotor kering basah kosong penuh benar bener betul balik bantu batas bawah bayar belakang belajar belum berani berhasil beri bersama biasa bicara bikin boleh buang
buka bukan butuh cari cukup dalam dapat datang depan dekat dengar diri dulu dunia erat gagal ganti gerak hadir hampir hanya harap harga harus hati hidup hilang hitam ikut jadi jalan janji jatuh jauh jelas jual juga kabar kalah kamar kanan karya
kasih kebun kecuali keluar kembali kena kenal kepala ketemu kira kiri kirim lagian lahir lain langsung lanjut lari lebih lemah lengkap lepas lewat lihat luar luas lupa main maju mana marah masuk mati menang mirip muda muka muncul naik nama nanti
negara nyata oleh pakai paling panas pasang pasar pasti pecah pegang pelan percaya perlu pernah pertama pikir pilih pindah pinggir pintar pintu pulang punya putih putus rajin ramai rasa rumah rusak satu sayur sebentar segera sehat sejak
sekolah selama senang sepatu seru siap simpan suara sulit taruh tentang tentu terjadi terlalu tetap tiap timur tua tulis turun tutup uang ujung umum utama utara selatan barat waktu warna wajah yakin kursi meja lemari jendela sepeda celana
kaos topi tas sabun handuk piring sendok garpu gelas botol kaca kayu besi batu pasir udara angin awan petir sawah hutan lautan sungai danau bukit lembah kampung desa gedung kantor toko warung bengkel parkir jembatan stasiun bandara
about above after again against almost along already also always among another around asked away back became become before began being below best better between board body book both bring brought build built called came care carry change
check child clean clear close cold come common could country course cover cross dark deal deep didn different does doing done door down draw drive during each early earth easy either else end enough even ever every example face fact fall family far
fast feel feet felt field fight figure fill final find fine first floor follow food foot form found four free friend front full game gave give goes gone great green ground group grow hand happen hard have head hear heard heart heavy held help here high
hold home horse hour house however idea inside keep kind king knew know land large last late later laugh lead learn least leave left less letter life light like line list listen little live long look lose lost made main make many mark matter mean might
mind minute miss money month more most mountain move much must name near need never next north note nothing notice number often once only open order other over page paper part pass past pattern perhaps person picture piece place plain plan
plane plant play point possible power press problem pull push question quick quiet quite reach read ready real reason record remember rest right river road rock room round rule said same saw say school second seem sent sentence serve shall shape ship
short should show side simple since sing size sleep slow small snow some song soon sound south space speak special spell stand star start state stay step still stood stop story strong study such sure table take talk teach tell than their them
there these they thing think this those though thought three through time together told took toward town travel tree true turn under until upon usual voice wait walk want warm watch week weight went were west wheel when where which while
white whole will wind with woman wonder wood word work world would write wrong year yellow yesterday young bored hugs hungry angry funny sunny honey monkey poetry pottery app apps`;
const peta = new Map();
for (const baris of SLANG.trim().split('\n')) {
    const [baku, varian] = baris.split(': ');
    for (const v of varian.split(' '))
        peta.set(v, baku.split(' '));
}
// Ganti singkatan saja, tanpa menebak salah ketik.
const bakuSlang = (k) => peta.get(k)?.join(' ') ?? k;
exports.bakuSlang = bakuSlang;
// Kata penting yang tidak boleh ditebak jadi kata lain.
const PENTING = 'salon mango mourning chest choking bleach punch bully bullied pecat dipecat hutang kehilangan perceraian overdose noose wrist wrists slit swallowed pills abused beaten threatened stalker blackmail miscarriage funeral pemakaman keguguran sekarat ditampar dipukul dicekik dicekek diperas diancam selamanya nyawa gantung loncat racun pemutih baygon depresi trauma pregnant apartemen bacon bagel bakar bandeng basil bedak berak besan bidan blender boxer bujang busuk casino copet drunk emping ferry hijab hostel jambu kadas kasbon kecamatan kembung keponakan kerang kolak kolor komedo korset kostan kukus kutang lamar lebam mahar manggis mantel melon merak mules onion panggang pastel pastor pede perawat pertamax pijet pusar rawat salat salep sampo sarung sereh shore sprain strangle stroke suster tahu teased terong tilang tumor widow'.split(' ');
const kenal = new Set([...PENTING, ...UMUM.split(/\s+/), ...exports.PENGISI, ...peta.keys(), ...[...peta.values()].flat()]);
const sasaran = new Map(); // kata kunci yang boleh jadi hasil perbaikan, dikelompokkan menurut huruf depannya
const dasar = (t) => t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019'`]/g, '');
exports.dasar = dasar;
const KETAWA = /^(?:a?w*(?:kw|wk)+[kw]*|(?:h[aeio]){2,}h?|(?:x[ia]){2,}x?|lo+l+|lma+o+|awok(?:awok)+)$/;
function daftarkan(kata, kunci) {
    for (const k of kata) {
        if (kunci && k.length >= 5 && !k.endsWith('*')) {
            const sehuruf = sasaran.get(k[0]) ?? [];
            if (!sehuruf.includes(k))
                sasaran.set(k[0], [...sehuruf, k]);
        }
        kenal.add(k);
    }
}
const AKHIRAN = /(?:nya|lah|kah|ku|mu|pun)$/;
const pangkal = (k) => (k.length > 5 ? k.replace(AKHIRAN, '') : k);
exports.pangkal = pangkal;
const dikenal = (k) => kenal.has(k) || kenal.has((0, exports.pangkal)(k));
exports.dikenal = dikenal;
// Beda paling banyak `batas` huruf: ganti, hilang, lebih, atau tertukar dengan sebelahnya.
function jarak(a, b, batas) {
    if (Math.abs(a.length - b.length) > batas)
        return batas + 1;
    let lama = [];
    let lalu = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const kini = [i];
        for (let j = 1; j <= b.length; j++) {
            kini[j] = Math.min(lalu[j] + 1, kini[j - 1] + 1, lalu[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
                kini[j] = Math.min(kini[j], lama[j - 2] + 1);
        }
        lama = lalu;
        lalu = kini;
    }
    return lalu[b.length];
}
function satu(k) {
    if (/^\d/.test(k))
        return [k];
    if (KETAWA.test(k))
        return ['wkwk'];
    if (/[a-z]2$/.test(k))
        k = k.slice(0, -1); // kucing2
    const coba = [k, k.replace(/([a-z])\1{2,}/g, '$1$1'), k.replace(/([a-z])\1{2,}/g, '$1'), ...(k.length >= 5 ? [k.replace(/([a-z])\1+/g, '$1')] : [])];
    for (const c of coba) {
        if (peta.has(c))
            return peta.get(c);
        if (kenal.has(c))
            return [c];
    }
    for (const c of coba)
        if (kenal.has((0, exports.pangkal)(c)))
            return [c];
    const inti = coba[2];
    if (inti.length >= 5) {
        const batas = inti.length >= 9 ? 2 : 1;
        let dapat = '';
        let terdekat = batas + 1;
        for (const s of sasaran.get(inti[0]) ?? []) {
            const j = jarak(inti, s, batas);
            if (j < terdekat)
                [dapat, terdekat] = [s, j];
        }
        if (dapat)
            return [dapat];
    }
    return [inti];
}
// Ketikan menjadi kata-kata baku.
function katakan(teks) {
    return (0, exports.dasar)(teks).replace(/\b(?:ur|your) ((?:so |very |such a |a |too )*(?:annoying|cute|fat|lazy|stupid|dumb|smart|funny|ugly|weird|boring|mean|cool|nice|adorable|silly|useless|welcome|right|wrong|amazing|awesome|the best))(?= *(?:$|[!.?,]|lol|lex|alex|boss|bro|haha|tho|man))/g, 'you are $1').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).slice(0, 60).flatMap(satu);
}
const tanpaPengisi = (kata) => {
    const isi = kata.filter(k => !exports.PENGISI.has(k));
    return isi.length ? isi : [...kata];
};
exports.tanpaPengisi = tanpaPengisi;
function bacaKunci(teks) {
    return teks.split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const tanda = /^[=^~]*/.exec(s)[0];
        const utuh = tanda.includes('=');
        const awal = tanda.includes('^');
        const kata = (0, exports.dasar)(s.slice(tanda.length)).split(/[^a-z0-9*]+/).filter(Boolean).flatMap(k => (k.endsWith('*') ? [k] : peta.get(k) ?? [k]));
        return { kata: utuh || awal ? (0, exports.tanpaPengisi)(kata) : kata, utuh, awal, lemah: tanda.includes('~') };
    });
}
const kena = (k, pola) => (pola.endsWith('*') ? k.startsWith(pola.slice(0, -1)) : k === pola || (0, exports.pangkal)(k) === pola);
// 0 = tidak cocok. Makin banyak dan makin panjang katanya, makin tinggi.
function nilai(kunci, kata, inti) {
    const p = kunci.kata;
    if (kunci.utuh)
        return p.length === inti.length && p.every((x, i) => kena(inti[i], x)) ? 45 + 10 * p.length : 0;
    if (kunci.awal && !p.every((x, i) => inti[i] !== undefined && kena(inti[i], x)))
        return 0;
    let terbaik = 0;
    // Cari jendela terpendek yang memuat semua katanya.
    for (let i = 0; i < kata.length; i++) {
        if (!p.some(x => kena(kata[i], x)))
            continue;
        const sisa = [...p];
        for (let j = i; j < kata.length && j - i < p.length + 2; j++) {
            const n = sisa.findIndex(x => kena(kata[j], x));
            if (n >= 0)
                sisa.splice(n, 1);
            if (sisa.length)
                continue;
            const rapat = j - i + 1 === p.length;
            const urut = rapat && p.every((x, m) => kena(kata[i + m], x));
            terbaik = Math.max(terbaik, 10 * p.length + p.reduce((a, x) => a + Math.min(8, x.length), 0) + (rapat ? 2 : 0) + (urut ? 3 : 0));
            break;
        }
    }
    return kunci.lemah ? terbaik * 0.4 : terbaik;
}
// Satu topik = satu blok, dipisah baris kosong:
//   # nama
//   ? kata kunci, kata kunci
//   i balasan Indonesia        e balasan Inggris
//   x balasan ngaco Indonesia  y balasan ngaco Inggris
//   +i / +e kalau dia lalu dijawab "iya", -i / -e kalau dijawab "ga"
//   ! lurus = topik ini tidak pernah ngaco
function bacaTopik(teks) {
    return teks.trim().split(/\n\s*\n/).map(blok => {
        const isi = {};
        for (const b of blok.trim().split('\n')) {
            const m = /^(#|\?|!|[+-][ie]|[iexy]) +(.+)$/.exec(b.trim());
            if (!m)
                throw new Error(`baris topik tidak dikenal: ${b}`);
            (isi[m[1]] ??= []).push(m[2].trim());
        }
        const dua = (a, b) => (isi[a] || isi[b] ? { id: isi[a] ?? [], en: isi[b] ?? [] } : undefined);
        const teksKunci = (isi['?'] ?? []).join(', ');
        return { nama: isi['#'][0], teks: teksKunci, kunci: bacaKunci(teksKunci), bener: dua('i', 'e') ?? { id: [], en: [] }, ngaco: dua('x', 'y'), ya: dua('+i', '+e'), tidak: dua('-i', '-e'), lurus: !!isi['!'] };
    });
}
