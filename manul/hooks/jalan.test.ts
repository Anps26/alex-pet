import { expect, test } from 'claude-code/testing'
import { TAHAP, pentas, pilihLakon, stanceAt } from './panggung'

test('walking starts with a turn on the spot, and the gait never changes on the way', () => {
  let p = pentas(null, 'makan', false, 100).peran
  p = pentas(p, 'jalan', false, 120).peran
  // First he lets go of the meal, then he turns, then he walks.
  expect([p.nama, p.lama?.nama, p.mulai]).toEqual(['jalan', 'makan', 120 + TAHAP.length])
  expect(stanceAt('jalan', 0)).toBe('side')
  const walking = 120 + 2 * TAHAP.length
  p = pentas(p, 'jalan', false, walking).peran
  p = pentas(p, 'jalanDumel', false, walking + 1).peran
  expect(p.nama).toBe('jalan')
  // The other way round means turning again, never a flip.
  p = pentas(p, 'jalan', true, walking + 2).peran
  expect([p.kiri, p.lama?.nama, p.lama?.kiri]).toEqual([true, 'jalan', false])
  expect(pilihLakon({ gaya: 'jalan', mood: 'santai', kata: '"halo"', menjawab: true })).toBe('jalan')
})
