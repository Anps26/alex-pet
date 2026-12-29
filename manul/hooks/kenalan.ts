// Kartu perkenalan, tampil sekali saat pertama kali dipasang.
import type { Bahasa } from './bahasa'
import type { Pemilik } from './kenal'

export const KENALAN: Record<Bahasa, readonly string[]> = {
  id: [
    'Halo! Kenalin, pet baru lu:',
    'Nama lengkap : Alexander Maximus von Schwartz the 3rd',
    'Panggilan    : Alex, Lex, Alexander',
    'Jenis        : manul (kucing Pallas), abu perak',
    'Hobi         : tidur, guling-guling, ngejar ekor sendiri',
    'Makanan      : pika, makanan asli manul',
    'Bakat        : jenius, tapi pura-pura bego',
    'Benci        : dibangunin pas lagi lelap',
    'Motto        : "sebenernya gua tau, cuma males"',
    'Bisa ditanya: pengetahuan, hitungan, curhat. Coba: "lex ibu kota Jepang apa?"',
    'Ketik "lex halo" buat nyapa. /manul buat munculin atau sembunyiin. English: /manul lang en',
    'Mau dipanggil lain selain bos? /manul panggil <nama>',
    'Mau dia niru gaya ngomong lu? Mati dari awal. Penjelasannya: /manul copy',
  ],
  en: [
    'Hello! Meet your new pet:',
    'Full name : Alexander Maximus von Schwartz the 3rd',
    'Nicknames : Alex, Lex, Alexander',
    "Species   : manul (Pallas's cat), silver grey",
    'Hobbies   : sleeping, rolling around, chasing his own tail',
    'Food      : pika, what manuls eat in the wild',
    'Talent    : a genius who plays dumb',
    'Hates     : being woken up mid-nap',
    'Motto     : "i knew that, i just can\'t be bothered"',
    'Ask him things: facts, maths, or just vent. Try: "lex what is the capital of Japan?"',
    'Type "lex hello" to say hi. /manul shows or hides him. Bahasa Indonesia: /manul lang id',
    'Want to be called something other than boss? /manul call <name>',
    'Want him to pick up your style? Off by default. Read about it: /manul copy',
  ],
}

// Belum tahu siapa yang punya: dia bertanya sekali, waktu pertama kali dimunculkan.
export const BAWAAN: Pemilik | null = null

// Reads nothing until `/manul copy on`. See mimic.ts.
export const COPY_DEFAULT: boolean = false
