// Kegiatan iseng yang dipilih sendiri.
export type Tingkah = 'gelinding' | 'injak' | 'kepentok' | 'flip' | 'ngulet' | 'bola' | 'joget' | 'ngintip' | 'kupu' | 'kardus' | 'kopi'
export type Mood = 'santai' | 'kerja' | 'senang'
export type Gaya = 'jalan' | 'duduk' | 'guling' | 'ekor' | 'makan' | 'tidur' | 'nguap' | 'jilat' | Tingkah
export type Ngoding = { mulai: number; terakhir: number; berikut: number; sampai: number }
export type Kondisi = {
  kesal?: number;
  spesial?: number
  selimut?: boolean // tidur larut malam
  tujuan?: 'sini' | 'sono' | 'sobat' // sedang jalan karena disuruh
  tengah?: number // kolom tempat dia ngedumel di jalan
  tampil?: number // sisa tik balonnya kelihatan; kosong = selalu
  bengong?: boolean // duduk menatap yang punya
  ancang?: number // ticks left turning on the spot before he moves
  jedot?: number // tik sisa setelah kejedot
  target?: number // kolom tujuan jalan santai; kosong = sampai ujung
  aksi: Gaya
  sisa: number
  x: number
  arah: 1 | -1
  energi: number
  lapar: number
  iseng: number
  kata: string
  riwayat?: string[] // kalimat terakhir, supaya tidak diulang
  pose?: string // gerakan tanpa kata yang sedang main (nama lakon)
  sisaPose?: number // tik sisa momen; kosong kalau posenya bagian dari cerita
  jedaPose?: number // tik sampai momen berikutnya
  poseLalu?: string[]
  cerita?: { nama: string; ke: number } // rangkaian yang sedang main dan babaknya
  jedaCerita?: number // tik sampai boleh bercerita lagi
  ceritaLalu?: string
}
// Ringkasan kebiasaan di $.store. Angkanya sudah disusutkan per hari aktif, paling besar 10.
export type Kebiasaan = {
  v: 1
  jam: number[] // 24 angka: di berapa hari jam itu dipakai
  hari: number
  begadang: number
  panjang: number
  terakhir: number // waktu prompt terakhir
  mulai: number // awal sesi yang sedang jalan
  jamKe: number // penanda supaya jam, begadang, dan sesi panjang dihitung sekali
  begadangKe: number
  panjangKe: number
}

declare module 'claude-code' {
  interface PluginState {
    manul: { mood: Mood; tick: number; isHidden: boolean; kucing: Kondisi; ngoding: Ngoding; omelan: { babak: number; kata: string } | null; jawaban: { kata: string; sampai: number } | null; ngobrolTerus: boolean; sesaat: { gerak: string; sampai: number } | null; sesi: string }
  }
}
