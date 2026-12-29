const [balloon, list, input, energy] = ['balloon', 'list', 'input', 'energy'].map(id => document.getElementById(id))
let lines = ''
let tail = 160 // where his head is

alex.on('frame', ({ text, bar, list: page, chatting }) => {
  balloon.textContent = text
  if (String(page) !== lines) fillList((lines = String(page)) && page ? page : [])
  if (bar) {
    energy.textContent = `${bar.isi}${bar.kosong} ${bar.persen}`
    energy.style.color = bar.warna
  }
  list.hidden = !page
  balloon.hidden = !text || !!page
  energy.hidden = !bar || !!page
  input.hidden = !chatting
  follow()
})
alex.on('tail', x => { tail = x; follow() })
alex.on('type', () => input.focus())

function fillList(rows) {
  list.replaceChildren(...rows.map((row, i) => {
    const p = document.createElement('p')
    if (!row.startsWith('  ')) {
      p.textContent = row
      if (i < rows.length - 1) p.className = 'head'
      return p
    }
    // "  what to type (padded to 31)what he does"
    for (const [tag, text] of [['b', row.slice(2, 33).trim()], ['span', row.slice(33)]]) p.appendChild(document.createElement(tag)).textContent = text
    return p
  }))
}
// Everything sits above his head, but never past the window.
function follow() {
  for (const box of [balloon, energy, input]) {
    if (box.hidden) continue
    const left = Math.round(Math.max(6, Math.min(innerWidth - 6 - box.offsetWidth, tail - box.offsetWidth / 2)))
    box.style.marginLeft = `${left}px`
    if (box === balloon) box.style.setProperty('--tail', `${Math.max(16, Math.min(box.offsetWidth - 20, tail - left))}px`)
  }
}

input.addEventListener('keydown', e => {
  if (e.isComposing) return
  if (e.key === 'Escape') alex.send('close')
  if (e.key !== 'Enter') return
  alex.send('say', input.value) // empty = next page of the list
  input.value = ''
})
addEventListener('blur', () => { if (!input.hidden && !input.value) alex.send('close') })
list.addEventListener('click', () => alex.send('say', ''))

// Only the input and the list catch the mouse.
let solid = false
function setSolid(on) {
  if (on !== solid) alex.send('solid', (solid = on))
}
addEventListener('mousemove', e => setSolid(e.target === input || list.contains(e.target)))
document.addEventListener('mouseleave', () => setSolid(false))
