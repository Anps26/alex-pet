// Running towards you out of the distance, and away into it: the frames, how small he is at which moment, and the shrinking.
const { drawFront, front } = require('./front')
const { compose } = require('./poses')
const { HEIGHT, WIDTH } = require('./rig')

const TAU = 2 * Math.PI
const FARTHEST = 13 // that many times as far away as the floor in front of you
const STEPS = 62 // one way
const MIDDLE = 24.5 // the column he shrinks to
const STRIDE = 9 // steps per bound

// How big he looks after `u` (0..1) of the way out. Slow to start and slow near the end, never more than a dot or two per step.
const sizeAt = u => 1 / (1 + FARTHEST * u * u)

// One bound seen from the front or from behind: gathers, pushes off, flies, lands on one paw and then the other.
function bound(round, back, more = {}) {
  const [s, c] = [Math.sin(round * TAU), Math.cos(round * TAU)]
  const air = Math.max(0, -Math.cos(2 * round * TAU)) // twice per round he is off the floor
  const up = side => Math.max(0, side * s)
  const lines = round < 0.5 ? [[-7, 6, ['l', 'l', 'l', 'l']], [33, 10, ['l', 'l', 'l']], [-4, 14, ['l', 'l']]] : [[-5, 9, ['l', 'l', 'l']], [35, 5, ['l', 'l', 'l', 'l']], [32, 15, ['l', 'l']]]
  const dust = round < 0.5 ? [[-3, 17, ['.ll.', 'l..l']], [27, 18, ['.l.', 'l.l']]] : [[-2, 18, ['.l.', 'l.l']], [28, 17, ['.ll.', 'l..l']]]
  const p = front({
    back, y: -3 * air, lean: 1.6 * s, wide: 1.2 * (1 - air) - 0.6, legs: 'sit',
    hx: 0.8 * s, hy: back ? 1.2 * c : 1 - 1.6 * air, tilt: 0.9 * s, earL: 0.8 + 0.6 * c, earR: 0.8 + 0.6 * c,
    pawL: [7 - 2 * up(1), 17 - 7 * up(1)], pawR: [22 + 2 * up(-1), 17 - 7 * up(-1)],
    curl: 1, bend: back ? [15 + 7 * s, 5] : [33, 9], tip: back ? [15 - 6 * s, -5] : [31 + 4 * s, -2], fat: back ? 0.8 : 0.4, swish: 0,
    pupil: 0.7, mouth: 'smile', ...more,
  })
  return { p, rows: drawFront(p), air: [...lines, ...dust] }
}

// Smaller, on the same dots: every dot of the small one takes what most of its patch of the big one is. His feet stay on the floor line.
// Eyes count for more, or his face would go first; in the end he is a dot.
const WEIGHT = { y: 1.6, k: 1.2, w: 1.1, o: 0.8, l: 0.9 }
function shrink(rows, size, outlined = true) {
  if (size >= 1) return rows
  const out = []
  for (let y = 0; y < HEIGHT; y++) {
    let line = ''
    const [y0, y1] = [HEIGHT - (HEIGHT - y) / size, HEIGHT - (HEIGHT - y - 1) / size]
    for (let x = 0; x < WIDTH; x++) {
      const [x0, x1] = [MIDDLE + (x - MIDDLE) / size, MIDDLE + (x + 1 - MIDDLE) / size]
      if (y1 <= 0 || x1 <= 0 || x0 >= WIDTH) { line += '.'; continue }
      const votes = {}
      let [all, filled] = [0, 0]
      for (let v = Math.max(0, Math.floor(y0 + 0.5)); v < Math.max(Math.floor(y0 + 0.5) + 1, y1 + 0.5) && v < HEIGHT; v++) for (let h = Math.max(0, Math.floor(x0 + 0.5)); h < Math.max(Math.floor(x0 + 0.5) + 1, x1 + 0.5) && h < WIDTH; h++) {
        const c = rows[v][h]
        all++
        if (c === '.') continue
        filled++
        votes[c] = (votes[c] ?? 0) + (WEIGHT[c] ?? 1)
      }
      line += all && filled * 2 >= all ? Object.entries(votes).reduce((a, b) => (b[1] > a[1] ? b : a))[0] : '.'
    }
    out.push(line)
  }
  if (out.every(r => /^\.*$/.test(r))) out[HEIGHT - 1] = '.'.repeat(24) + 'o' + '.'.repeat(WIDTH - 25)
  // A thin line would be lost on the way: drawn anew around what is left. The black tip of his tail stays.
  return !outlined ? out : out.map((r, y) => [...r].map((c, x) => (c !== '.' && c !== 'k' && [r[x - 1], r[x + 1], out[y - 1]?.[x], out[y + 1]?.[x] ?? 'o'].some(n => !n || n === '.') ? 'o' : c)).join(''))
}
// The whole picture: speed lines and dust behind him, gone when he is only a speck.
const EMPTY = Array(HEIGHT).fill('.'.repeat(WIDTH))
function farPicture({ rows, air }, size) {
  const him = shrink(rows, size)
  if (size < 0.2) return him
  const behind = shrink(compose(EMPTY, air.map(([x, y, pattern]) => [x + 10, y + 24, pattern])), size, false)
  return him.map((r, y) => [...r].map((c, x) => (c === '.' ? behind[y][x] : c)).join(''))
}

module.exports = { STEPS, STRIDE, bound, farPicture, sizeAt }
