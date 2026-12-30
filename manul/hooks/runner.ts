// The manul running straight at you or straight away, at any size from a speck (0.1) to here (1).
// The four smallest sizes are drawn by hand, the rest is the usual rig scaled down.
import { rakit, tambah } from './rangka'
import type { Benda, Bingkai, Pose, Suasana } from './rangka'

export const HORIZON = 9 // row where the ground ends
export const FLOOR = 20
export const EMPTY: Bingkai = Array.from({ length: 20 }, () => '.'.repeat(40))
const SMALL = {
  front: [
    [['g..g', 'gggg', '.ww.'], ['g..g', 'gggg', 'ww..']],
    [['g.....g', 'ggggggg', 'gygggyg', 'ggwpwgg', '.ggggg.', '.w...g.'], ['g.....g', 'ggggggg', 'gygggyg', 'ggwpwgg', '.ggggg.', '.g...w.']],
    [
      ['.gg......gg.', 'gggggggggggg', 'ggdgdggdgdgg', 'gyykggggkyyg', 'ggyggppggygg', 'dggwwoowwggd', '.gggwwwwggg.', '.gwwgggggg..', '..ww....gg..'],
      ['.gg......gg.', 'gggggggggggg', 'ggdgdggdgdgg', 'gyykggggkyyg', 'ggyggppggygg', 'dggwwoowwggd', '.gggwwwwggg.', '..ggggggwwg.', '..gg....ww..'],
    ],
    [
      ['..gg..........gg..', '.gddg........gddg.', '.gggggggggggggggg.', 'ggddggddggddggddgg', 'ggyyyyggggggyyyygg', 'ggykkyggggggykkygg', 'gdyyyygwppwgyyyydg', 'ggggggwwoowwgggggg', '.gdgggwoowoowggdg.', '..gggggwwwwggggg..', '..owwwo.....ggg...'],
      ['..gg..........gg..', '.gddg........gddg.', '.gggggggggggggggg.', 'ggddggddggddggddgg', 'ggyyyyggggggyyyygg', 'ggykkyggggggykkygg', 'gdyyyygwppwgyyyydg', 'ggggggwwoowwgggggg', '.gdgggwoowoowggdg.', '..gggggwwwwggggg..', '...ggg.....owwwo..'],
    ],
  ],
  back: [
    [['g..g', 'gggg', '.gk.'], ['g..g', 'gggg', '.kg.']],
    [['g.....g', 'ggggggg', 'ggdkdgg', 'gggkggg', '.gglgg.', '.w...g.'], ['g.....g', 'ggggggg', 'gdkdggg', 'gggkggg', '.gglgg.', '.g...w.']],
    [
      ['.gg......gg.', 'gggggggggggg', 'ggdgdkkgdggg', 'gggggkkggggg', 'ggdgdllgdggg', 'gggggddggggg', '.ggggllgggg.', '.gwwgggggg..', '..ww....gg..'],
      ['.gg......gg.', 'gggggggggggg', 'gggdkkdgdggg', 'ggggkkgggggg', 'ggdgdllgdggg', 'gggggddggggg', '.ggggllgggg.', '..ggggggwwg.', '..gg....ww..'],
    ],
    [
      ['..gg..........gg..', '.gggg........gggg.', '.gggggggggggggggg.', 'ggddggddggddggddgg', 'ggggggggkkgggggggg', 'ggddgggkkkgggdddgg', 'gggggggglkgggggggg', 'ggdddgggllgggdddgg', '.gggggggddggggggg.', '..ggggggllgggggg..', '..owwwo.....ggg...'],
      ['..gg..........gg..', '.gggg........gggg.', '.gggggggggggggggg.', 'ggddggddggddggddgg', 'ggggggggkkgggggggg', 'ggddgggkkkgggdddgg', 'gggggggglkgggggggg', 'ggdddgggllgggdddgg', '.gggggggddggggggg.', '..ggggggllgggggg..', '...ggg.....owwwo..'],
    ],
  ],
} as const

// Shrinks towards the point (cx, feet) on the canvas; the body of the rig is centred on column 15.
function shrink(b: Bingkai, size: number, cx: number, feet: number): Bingkai {
  return EMPTY.map((_, y) => {
    const v = Math.floor(FLOOR - (feet - y - 0.5) / size)
    return Array.from({ length: 40 }, (_, x) => b[v]?.[Math.floor((x + 0.5 - cx) / size + 15)] ?? '.').join('')
  })
}

export const running = (i: number, back: boolean): Pose => {
  const left = i % 4 < 2
  const up = i % 2 ? -1 : 0
  const lift = back ? 16 : 14 // from behind only the soles show
  return { naik: up, hy: 1, kiri: [7, left ? lift : 17], kanan: [22, left ? 17 : lift], hx: left ? -1 : 1, kuping: back ? 1 : 2, mata: 'biasa', mulut: 'senyum', belakang: back, ekor: 'tanpa' }
}
// Seen from behind he carries his tail straight up, swaying with every step.
const TAIL = ['.kk.', 'kkkk', 'kkkk', 'olllo', 'odddo', 'olllo', 'odddo', 'olllo', '.ooo.']
export const fromBehind = (i: number, s: Suasana, extra: Pose = {}): Bingkai =>
  tambah(rakit({ ...running(i, true), ...extra }, { ...s, e: 1, ekor: 0 }), ...TAIL.map((r, y): Benda => [13 + (y < 5 ? (i % 4 < 2 ? -1 : 1) : 0), 5 + y, [r]]))
// The runner alone, at any size, on the ground that belongs to it. `i` drives the legs.
export function runner(size: number, i: number, back: boolean, s: Suasana, pose?: Pose): Bingkai {
  const feet = Math.round(HORIZON + (FLOOR - HORIZON) * size)
  const cx = 15 + 5 * (1 - size) + 3 * Math.sin(i / 2) * size * (1 - size) * 2
  const art = SMALL[back ? 'back' : 'front']
  const small = size < 0.18 ? art[0] : size < 0.3 ? art[1] : size < 0.46 ? art[2] : size < 0.68 ? art[3] : null
  if (small) {
    const b = small[i % 2]!
    return tambah(EMPTY, [Math.round(cx - b[0]!.length / 2), feet - b.length, b])
  }
  return shrink(back && !pose ? fromBehind(i, s) : rakit(pose ?? running(i, back), { ...s, e: 1, ekor: 0 }), Math.min(1, size), cx, feet)
}
