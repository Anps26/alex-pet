import { expect, test } from 'claude-code/testing'

import { minta } from './asked'
import { suruhan } from './jawab'
import { cocokkan } from './aksi'

test('the terminal words work here too, when he is named', () => {
  expect(minta('lex joget joget')).toEqual({ act: 'joget' })
  expect(minta('wave your paw, lex')).toEqual({ act: 'lambai' })
  expect(minta('lex power nap dong')).toEqual({ act: 'meremMelek' })
  expect(minta('lex elus')).toEqual({ care: 'pet' })
  expect(minta('lex wake up')).toEqual({ care: 'wake' })
  expect(minta('lex isi mangkuk')).toEqual({ care: 'both' })
  expect(minta('wave')).toBeNull()
  expect(minta('lex wave the flag in the header')).toBeNull()
})

test('lying awake is not sleep', () => {
  for (const t of ['lex rebahan', 'lex tiduran', 'lex selonjoran di sofa']) expect(suruhan(t)).toBe('santai')
  for (const t of ['lex tidur', 'lex sono tidur', 'lex tidur di kasur']) expect(suruhan(t)).toBe('rebah')
  expect(suruhan('lex minggir ke kiri')).toBe('sini')
  expect(suruhan('lex samperin sobat')).toBe('sobat')
  expect(cocokkan('tiduran')).toBe('selonjor')
})
