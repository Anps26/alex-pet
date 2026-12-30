// The one shared transition: in-between frames from sitting to any other stance. The stage plays them forwards to get in and backwards to get out,
// so no animation, finished or interrupted, ever cuts straight to a different body shape.
import { REBAH, TATAP } from './gambar'
import { bola, gepeng, geser, rebahan, telentang } from './gerak'
import { cermin, kepalaDi, rakit } from './rangka'
import type { Bingkai, Pose, Stance, Suasana } from './rangka'
import { runner } from './runner'
import { STAND, side } from './side'

const EMPTY = '.'.repeat(40)
// Scale around a centre column, feet staying on the floor.
export function resize(b: Bingkai, fx: number, fy = 1, from = 20, to = from): Bingkai {
  return b.map((_, y) => {
    const v = Math.floor(19.5 - (19.5 - y) / fy + 0.5)
    return Array.from({ length: 40 }, (_, x) => b[v]?.[Math.floor((x + 0.5 - to) / fx + from)] ?? '.').join('')
  })
}
// The lying body on its own, closed off where the head normally covers it.
const BODY: Bingkai = REBAH[0]!.map((r, y) => (y < 5 ? EMPTY : (y < 15 ? r.slice(0, 14) : r.slice(0, 18).padEnd(18, 'o')).padEnd(18, y > 8 ? 'g' : '.') + (y > 8 && y < 18 ? 'ggggggo' : y === 18 ? 'ooooooo' : '.......') + '.'.repeat(15)))

// u = 0.25, 0.5, 0.75 on the way from sitting to the full stance. `at` = where the ball is, or how far away he is; `goal` = the frame being entered or left.
export function bridge(stance: Stance, u: number, s: Suasana, { at = 15, goal }: { at?: number | undefined; goal?: Bingkai } = {}): Bingkai {
  const full: Suasana = { ...s, e: 1, ekor: 0 }
  const front = (p: Pose) => rakit(p, full)
  const k = u < 0.4 ? 0 : u < 0.6 ? 1 : 2
  switch (stance) {
    case 'side': {
      const d = s.kiri ? -1 : 1
      if (k === 0) return front({ fx: 3 * d, hx: 2 * d, hy: 1, mata: s.kiri ? 'kiri' : 'kanan' })
      // Half turned: the head is still wide, the flank already shows behind it.
      const body = side({ ...STAND, bob: 1, headless: k === 1, tail: [[8, 12], [7, 7]] })
      const turned = k === 1 ? resize(kepalaDi(body, { fx: 4, hy: 1, mata: 'kanan' }, 9, 0, full), 0.9, 1, 25, s.kiri ? 29 : 21) : resize(body, 0.9, 1, 31, 30)
      return s.kiri ? cermin(turned) : turned
    }
    case 'rear': {
      const d = s.kiri ? -1 : 1
      const eyes = s.kiri ? 'kiri' : 'kanan'
      if (k === 0) return front({ fx: 3 * d, hx: d, mata: eyes })
      if (k === 1) return resize(front({ fx: 6 * d, hx: d, mata: eyes, ...(s.kiri ? { ekor: 'tanpa' } : {}) }), 0.86, 1, 17, s.kiri ? 20 : 18)
      const away = resize(front({ belakang: true, hx: 1 }), 0.93, 1, 17, 18)
      return s.kiri ? cermin(away) : away
    }
    case 'lying':
      if (k === 0) return front({ hy: 2, hx: 2, mata: 'setengah' })
      return kepalaDi(resize(BODY, 1, k === 1 ? 0.75 : 0.9), { mata: k === 1 ? 'setengah' : 'layu', hy: k === 1 ? 0 : 0 }, k === 1 ? 5 : 8, 3, full)
    case 'belly':
      if (k === 0) return front({ hy: 3, condong: 2, mata: 'senang' })
      return k === 1 ? gepeng(front({ mata: 'senang', condong: 3 }), 0.72) : gepeng(goal ?? telentang(0, full), 0.84)
    case 'ball': {
      const move = (n: number) => 15 + (at - 15) * n
      if (k === 0) return resize(front({ hy: 3, mata: 'senang' }), 1, 1, 15, move(0.18))
      return k === 1 ? resize(gepeng(front({ hy: 2, mata: 'senang', ekor: 'tanpa' }), 0.85), 0.8, 1, 15, move(0.4)) : resize(bola(15, 0, 1.15, 12), 1, 1, 15, move(0.75))
    }
    case 'under':
      return geser(front({ mata: k ? 'atas' : 'biasa' }), [3, 6, 9][k]!)
    case 'close':
      return k === 0 ? resize(front({ hy: 1, mata: 'melotot', ekor: 'tanpa' }), 1.06, 1, 15, 16) : resize(goal ?? TATAP, k === 1 ? 0.85 : 0.92, k === 1 ? 0.9 : 0.95, 20, k === 1 ? 17 : 18)
    case 'far': {
      // Grows back to his own size on the way to sitting. s.kiri = he was running away, so he turns round as well.
      const size = 1 + (Math.min(1, at) - 1) * [0.1, 0.27, 0.65][k]!
      return runner(size, 1, k > 0 && !!s.kiri, s, k === 0 ? { fx: s.kiri ? 5 : 0, hy: 1, mata: s.kiri ? 'kanan' : 'biasa' } : undefined)
    }
    case 'front':
      return front({})
  }
}
