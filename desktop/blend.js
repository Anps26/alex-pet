// From any picture to any other without a snap: the outline of one grows into the outline of the other.
// This is the one transition everything goes through (Body.show): new antic, interrupted antic, early end, the engine's own poses.
// Distances to the outline are mixed, not dots, so it works for pictures that have nothing in common. Pure functions.
const { WIDTH, HEIGHT } = require('./rig')

const FAR = 99
// How deep inside (+) or far outside (-) every dot is.
function depth(rows) {
  const spread = inside => {
    const d = new Float32Array(WIDTH * HEIGHT).fill(FAR)
    for (let y = 0, i = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++, i++) if ((rows[y][x] !== '.') !== inside) d[i] = 0
    const pull = (i, j, c) => { if (d[j] + c < d[i]) d[i] = d[j] + c }
    for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++) {
      const i = y * WIDTH + x
      if (x) pull(i, i - 1, 1)
      if (y) { pull(i, i - WIDTH, 1); if (x) pull(i, i - WIDTH - 1, 1.4); if (x < WIDTH - 1) pull(i, i - WIDTH + 1, 1.4) }
    }
    for (let y = HEIGHT - 1; y >= 0; y--) for (let x = WIDTH - 1; x >= 0; x--) {
      const i = y * WIDTH + x
      if (x < WIDTH - 1) pull(i, i + 1, 1)
      if (y < HEIGHT - 1) { pull(i, i + WIDTH, 1); if (x < WIDTH - 1) pull(i, i + WIDTH + 1, 1.4); if (x) pull(i, i + WIDTH - 1, 1.4) }
    }
    return d
  }
  const [inner, outer] = [spread(true), spread(false)]
  return inner.map((n, i) => n - outer[i])
}
// Part of the outline that differs: 0 = same shape, 1 = as much changed as he is big.
function change(a, b) {
  let [differ, size] = [0, 1]
  for (let y = 0; y < HEIGHT; y++) {
    const [p, q] = [a[y], b[y]]
    for (let x = 0; x < WIDTH; x++) {
      const [on, now] = [p.charCodeAt(x) !== 46, q.charCodeAt(x) !== 46]
      if (on !== now) differ++
      size += on + now
    }
  }
  return (2 * differ) / size
}
// Where his face is: the nose, or else the middle of everything (rolled up, engine pictures from behind).
function anchor(rows) {
  for (let y = 0; y < HEIGHT; y++) {
    const x = rows[y].indexOf('wppw')
    if (x >= 0) return [x + 2, y]
  }
  let [n, sx, sy] = [0, 0, 0]
  rows.forEach((r, y) => { for (let x = 0; x < WIDTH; x++) if (r[x] !== '.') { n++; sx += x; sy += y } })
  return n ? [sx / n, sy / n] : [WIDTH / 2, HEIGHT / 2]
}
// A picture with what the blend needs to know about it.
const known = new WeakMap()
function still(rows) {
  if (!known.has(rows)) known.set(rows, { rows, depth: depth(rows), nose: anchor(rows) })
  return known.get(rows)
}
// In between a and b. Both slide along so that the faces stay on top of each other. The colours come from whichever is nearer,
// taken from just inside its outline where the shape has moved on.
function between(from, to, p) {
  const [a, b] = [still(from), still(to)]
  const way = [0, 1].map(i => b.nose[i] - a.nose[i])
  const [ax, ay] = [0, 1].map(i => -Math.round(way[i] * p))
  const [bx, by] = [0, 1].map(i => Math.round(way[i] * (1 - p)))
  const deep = (d, x, y) => {
    const [i, j] = [Math.max(0, Math.min(WIDTH - 1, x)), Math.max(0, Math.min(HEIGHT - 1, y))]
    return i === x && j === y ? d[j * WIDTH + i] : Math.min(-1, d[j * WIDTH + i]) - Math.hypot(x - i, y - j)
  }
  const [source, sx, sy] = p < 0.5 ? [a, ax, ay] : [b, bx, by]
  const d = source.depth
  const on = new Uint8Array(WIDTH * HEIGHT)
  for (let y = 0, n = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++, n++) on[n] = deep(a.depth, x + ax, y + ay) * (1 - p) + deep(b.depth, x + bx, y + by) * p > 0 ? 1 : 0
  const inside = (x, y) => x >= 0 && y >= 0 && x < WIDTH && y < HEIGHT && on[y * WIDTH + x]
  return Array.from({ length: HEIGHT }, (_, y) => {
    let row = ''
    for (let x = 0; x < WIDTH; x++) {
      if (!inside(x, y)) { row += '.'; continue }
      let [i, j] = [Math.max(0, Math.min(WIDTH - 1, x + sx)), Math.max(0, Math.min(HEIGHT - 1, y + sy))]
      const own = source.rows[j][i]
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || (y < HEIGHT - 1 && !inside(x, y + 1))
      if (edge) { row += own === 'k' ? 'k' : 'o'; continue }
      // Climb towards the inside of the picture the colour is from.
      for (let n = 0; n < 14 && (d[j * WIDTH + i] < 1 || (n && source.rows[j][i] === 'o')); n++) {
        let best = j * WIDTH + i
        for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
          const [s, t] = [i + u, j + v]
          if (s >= 0 && t >= 0 && s < WIDTH && t < HEIGHT && d[t * WIDTH + s] > d[best]) best = t * WIDTH + s
        }
        if (best === j * WIDTH + i) break
        ;[i, j] = [best % WIDTH, Math.floor(best / WIDTH)]
      }
      const c = source.rows[j][i]
      row += c === '.' ? 'g' : c
    }
    return row
  })
}

module.exports = { between, change }
