import { expect, test } from 'claude-code/testing'
import { pentas, pilihLakon } from './panggung'

test('jalan itu mutlak: tanpa frame peralihan, gayanya tidak ganti di tengah jalan', () => {
  let p = pentas(null, 'makan', false, 100).peran
  p = pentas(p, 'jalan', false, 120).peran
  expect([p.nama, p.lama]).toEqual(['jalan', undefined])
  p = pentas(p, 'jalanDumel', false, 121).peran
  expect(p.nama).toBe('jalan')
  p = pentas(p, 'jalan', true, 122).peran
  expect([p.kiri, p.lama]).toEqual([true, undefined])
  expect(pilihLakon({ gaya: 'jalan', mood: 'santai', kata: '"halo"', menjawab: true })).toBe('jalan')
})
