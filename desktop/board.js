// The button panel: what is on it, what it says, and where its window goes. The drawing is in panel.js, the doing in main.js.

const PANEL = { width: 352, height: 480 }
const CHAT = { width: 336, height: 440 } // the panel stretched into the small chat; the same numbers are in style.css
const ROOM = { play: 370, about: 420, chat: 446, closed: 190 } // what the tabs need with a balloon on top, or a balloon alone; with less above his head the window goes beside him

// name of the wish: [Indonesian, English, whole sentence id, en, does the panel stay open]
const BUTTONS = {
  treat: ['Makan', 'Feed', 'Kasih camilan', 'Give a treat'],
  drink: ['Minum', 'Water', 'Kasih minum', 'Give him water'],
  ball: ['Bola', 'Ball', 'Lempar bola', 'Throw the ball'],
  laser: ['Laser', 'Laser', 'Main laser', 'Play laser'],
  hide: ['Umpet', 'Hide', 'Petak umpet', 'Hide and seek'],
  pet: ['Elus', 'Pet', 'Elus Alex', 'Pet Alex', true],
  room: ['Chat', 'Chat', 'Buka obrolan', 'Open the chat', true],
  doze: ['Tidur', 'Sleep', 'Suruh tidur', 'Send him to sleep'],
  still: ['Diem', 'Stay', 'Diem dulu di situ', 'Stay still', true],
  smaller: ['Kecil', 'Small', 'Kecilin', 'Make him smaller', true],
  bigger: ['Besar', 'Big', 'Gedein', 'Make him bigger', true],
  home: ['Pulang', 'Home', 'Suruh pulang ke terminal', 'Send him home to the terminal'],
}
// How he is, for the panel and for the little sign when the pointer rests on him.
function metersFor({ language, energy, food, water }) {
  const names = language === 'en' ? ['Energy', 'Food', 'Water'] : ['Energi', 'Kenyang', 'Minum']
  return [['energy', energy], ['food', food], ['water', water]].map(([name, v], i) => ({ name, text: names[i], level: Math.round(Math.max(0, Math.min(100, v ?? 0))) }))
}

// What panel.js draws. game = the one going on: its button stops it.
function boardFor({ language, energy, food, water, bond, game, still, busy, folded = false, canGrow, canShrink }) {
  const en = language === 'en' ? 1 : 0
  return {
    folded,
    fold: folded ? ['Buka tombol', 'Show the buttons'][en] : ['Lipat tombol', 'Hide the buttons'][en],
    meters: metersFor({ language, energy, food, water }),
    bond,
    words: en ? { bond: 'Bond', play: 'Play', about: 'About you', say: 'say something...' } : { bond: 'Dekat', play: 'Main', about: 'Soal lu', say: 'ngomong apa kek...' },
    buttons: Object.entries(BUTTONS).map(([name, b]) => {
      const stops = name === game
      const waits = name === 'still' && still // pressed already: the next press lets him play again
      return {
        name,
        text: stops ? ['Udahan', 'Stop'][en] : b[en],
        title: waits ? ['Boleh main lagi', 'You can play again'][en] : stops ? ['Udahan mainnya', 'Stop the game'][en] : b[2 + en],
        on: stops || !!waits,
        off: busy || (name === 'bigger' && !canGrow) || (name === 'smaller' && !canShrink),
      }
    }),
  }
}

// Above his head and never past the screen. No room there: next to him, on the side with the most room.
// open = the tab that is open, or false. Returns the window and where his head is in it.
function place({ x, y, W, H, dot, on }, a, open) {
  const head = x + 24 * dot
  const top = y + H - (on === 'floor' ? 20 * dot : H) - 4
  const width = Math.min(PANEL.width, a.width)
  const inside = (v, low, high) => Math.round(Math.max(low, Math.min(high, v)))
  const room = ROOM[open || 'closed']
  if (top - a.y >= room) {
    const left = inside(head - width / 2, a.x, a.x + a.width - width)
    const height = inside(top - a.y, room, PANEL.height)
    return { bounds: { x: left, y: Math.max(a.y, Math.round(top) - height), width, height }, tail: Math.round(head) - left }
  }
  const height = Math.min(PANEL.height, a.height)
  const right = head > a.x + a.width / 2
  const left = inside(right ? x - width : x + W, a.x, a.x + a.width - width)
  return { bounds: { x: left, y: inside(y + H - height, a.y, a.y + a.height - height), width, height }, tail: right ? width : 0 }
}

module.exports = { BUTTONS, CHAT, PANEL, boardFor, metersFor, place }
