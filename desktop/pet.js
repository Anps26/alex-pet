// Used by pet.html (him) and toy.html (ball, laser dot, treat): draws the picture it gets, reports the mouse.
const pet = document.getElementById('pet')
const ctx = pet.getContext('2d')
const image = ctx.createImageData(pet.width, pet.height)
const colors = {}

alex.on('colors', list => {
  for (const [letter, hex] of Object.entries(list)) colors[letter] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
})
alex.on('picture', rows => {
  image.data.fill(0)
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = colors[row[x]]
      if (c) image.data.set([...c, 255], (y * pet.width + x) * 4)
    }
  })
  ctx.putImageData(image, 0, 0)
})

addEventListener('mousemove', () => alex.send('hover'))
document.addEventListener('mouseleave', () => alex.send('hover'))
pet.addEventListener('pointerdown', e => {
  if (e.button !== 0) return
  pet.setPointerCapture(e.pointerId)
  alex.send('grab')
})
for (const name of ['pointerup', 'pointercancel']) pet.addEventListener(name, () => alex.send('release'))
addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) alex.send('scroll', -Math.sign(e.deltaY))
})
addEventListener('contextmenu', e => {
  e.preventDefault()
  alex.send('menu')
})
