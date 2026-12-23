import { expect, test } from 'claude-code/testing'
import { adaDiDaftar, bacaBuddy, efektif, namai, samakan } from './buddy'
import { suruhan } from './jawab'
import { LAHIR, disuruh, maju, suasana } from './kucing'

test('buddy dikenali dari konteks prompt, dengan atau tanpa nama', () => {
  expect(bacaBuddy(['lain', 'The user has a /buddy pet, a lynx named Mochi, beside the prompt. It speaks'])).toEqual({ nama: 'Mochi' })
  expect(bacaBuddy(['The user has a /buddy pet, an owl, beside the prompt.'])).toEqual({ nama: null })
  expect([bacaBuddy(['halo']), bacaBuddy(undefined)]).toEqual([null, null])
  expect([adaDiDaftar(['cc-plugin-buddy']), adaDiDaftar(['easel'])]).toEqual([true, false])
  expect(efektif({ ada: false, nama: null, paksa: 'Kiko' })).toEqual({ ada: true, nama: 'Kiko' })
  expect(efektif({ ada: true, nama: 'Mochi', paksa: '' }).ada).toBe(false)
})

test('nama buddy dipakai di balon dan dikenali di pesan', () => {
  expect(namai('"sobat! main yuk"', 'Mochi')).toBe('"Mochi! main yuk"')
  expect(suruhan(samakan('lex sono main sama Mochi', 'Mochi'))).toBe('sobat')
  expect(samakan('mochila', 'mochi')).toBe('mochila')
})

test('tanpa buddy tidak ada satu pun kalimat soal buddy', () => {
  let benih = 5
  const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647
  const s = { ...suasana(18, 3), buddy: false }
  let k = LAHIR
  const salah: string[] = []
  for (let i = 0; i < 60_000; i++) {
    if (i % 3000 === 0) k = disuruh(k, i % 6000 ? 'sobat' : 'sono', s, acak, 60)
    k = maju(k, s, acak, 60)
    if (/sobat/i.test(k.kata)) salah.push(k.kata)
  }
  expect(salah).toEqual([])
})
