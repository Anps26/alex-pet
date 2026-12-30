"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MOUSE_OFF = exports.MOUSE_ON = exports.settle = exports.buttonAt = exports.buttonsOf = exports.MIN_WIDTH = exports.saysOf = void 0;
exports.layRow = layRow;
exports.readInput = readInput;
const TEXT = {
    feed: { id: { long: 'kasih makan', short: 'makan', says: ['isi mangkuk makan'] }, en: { long: 'feed him', short: 'feed', says: ['fill the food bowl'] } },
    water: { id: { long: 'kasih minum', short: 'minum', says: ['kasih minum'] }, en: { long: 'give water', short: 'water', says: ['fill the water bowl'] } },
    play: { id: { long: 'main', short: 'main', says: ['main bola', 'main laser'] }, en: { long: 'play', short: 'play', says: ['play ball', 'play laser'] } },
    wake: { id: { long: 'bangunin', short: 'bangun', says: ['bangun'] }, en: { long: 'wake up', short: 'wake', says: ['wake up'] } },
    enough: { id: { long: 'udahan', short: 'udahan', says: ['udahan'] }, en: { long: 'stop playing', short: 'stop', says: ['stop playing'] } },
    home: { id: { long: 'panggil pulang', short: 'pulang', says: ['pulang'] }, en: { long: 'call him home', short: 'home', says: ['come home'] } },
    chat: { id: { long: 'ngobrol', short: 'obrol', says: ['apa kabar', 'kasih jokes'] }, en: { long: 'chat', short: 'chat', says: ['how are you', 'tell me a joke'] } },
    pet: { id: { long: 'elus', short: 'elus', says: ['elus'] }, en: { long: 'pet him', short: 'pet', says: ['pet'] } },
    lounge: { id: { long: 'santai', short: 'santai', says: ['selonjoran'] }, en: { long: 'lounge', short: 'lounge', says: ['lie down'] } },
    list: { id: { long: 'list', short: 'list', says: ['list'] }, en: { long: 'list', short: 'list', says: ['list'] } },
};
const SHOWN = {
    awake: ['feed', 'water', 'play', 'chat', 'pet', 'lounge', 'list'],
    asleep: ['wake', 'feed', 'water', 'pet', 'list'],
    game: ['enough', 'list'],
    serious: ['list'],
    out: ['home', 'list'],
    busy: [],
};
// What the n-th press of it says.
const saysOf = (id, lang, n = 0) => (id === 'fold' ? '' : TEXT[id][lang].says[n % TEXT[id][lang].says.length]);
exports.saysOf = saysOf;
const BARS = { id: { food: 'makan', water: 'minum', energy: 'tenaga' }, en: { food: 'food', water: 'water', energy: 'energy' } };
exports.MIN_WIDTH = 40;
// Everything on the row with its column. Bars first, they never go; labels get shorter, then the last buttons do go, but not the list.
function layRow({ width, lang, mood, open, levels, plain }) {
    if (width < exports.MIN_WIDTH)
        return [];
    const names = mood === 'asleep' ? [] : mood === 'out' ? ['food', 'water'] : ['food', 'water', 'energy'];
    const [on, off] = plain ? ['█', '░'] : ['▰', '▱'];
    const build = (cells, size, ids) => {
        const parts = [];
        let x = 0;
        const add = (text, as, more = {}) => { if (text)
            parts.push({ x, text, as, ...more }); x += text.length; };
        add(open ? ' - ' : ' + ', 'button', { id: 'fold' });
        if (!open) {
            x++;
            add('Tab', 'label');
        }
        x++;
        for (const n of names) {
            const level = Math.max(0, Math.min(100, levels[n])), full = level > 0 ? Math.max(1, Math.round((level * cells) / 100)) : 0;
            add(`${BARS[lang][n]} `, 'label');
            add(on.repeat(full), 'full', { level });
            add(off.repeat(cells - full), 'rest');
            x++;
        }
        for (const id of ids) {
            add(` ${TEXT[id][lang][size]} `, 'button', { id });
            x++;
        }
        return parts;
    };
    const fits = (p) => { const last = p.at(-1); return last.x + last.text.length <= width; };
    const ids = open ? SHOWN[mood] : [];
    for (const [cells, size] of [[8, 'long'], [5, 'long'], [5, 'short'], [3, 'short']]) {
        const p = build(cells, size, ids);
        if (fits(p))
            return p;
    }
    for (let n = ids.length - 2; n >= 0; n--) {
        const p = build(3, 'short', [...ids.slice(0, n), 'list']);
        if (fits(p))
            return p;
    }
    return build(2, 'short', []);
}
const buttonsOf = (parts) => parts.flatMap(p => (p.id ? [p.id] : []));
exports.buttonsOf = buttonsOf;
const buttonAt = (parts, x) => parts.find(p => p.id && x >= p.x && x < p.x + p.text.length)?.id;
exports.buttonAt = buttonAt;
// `rest` = the unfinished end of a sequence: hand it in again with what comes next. A lone Esc stays there too; `settle` says what it was when nothing follows.
function readInput(data) {
    const events = [];
    const d = data.replace(/\r\n/g, '\r'); // a paste from Windows: one Enter, not two
    for (let i = 0; i < d.length;) {
        const c = String.fromCodePoint(d.codePointAt(i));
        if (c === '\x1b') {
            const s = d.slice(i);
            const m = /^\x1b(?:\[([<-?]?)([\d;:]*)([ -/]*[@-~])|O([ -~])|([^[O]))/.exec(s);
            if (!m) {
                if (s.length < 40)
                    return { events, rest: s };
                i++;
                continue;
            }
            if (m[5] === '\x1b') {
                events.push({ type: 'escape' });
                i++;
                continue;
            }
            i += m[0].length;
            const [, mark, numbers = '', end, ss3] = m;
            const key = end ?? ss3;
            if (mark === '<') {
                const [button, x, y] = numbers.split(';').map(Number);
                if (end === 'M' && (button & ~28) === 0 && x && y)
                    events.push({ type: 'click', x: x - 1, y: y - 1 }); // left button, with or without Shift, Alt, Ctrl; no wheel, no moves
            }
            else if (!mark && key === 'D')
                events.push({ type: 'left' });
            else if (!mark && key === 'C')
                events.push({ type: 'right' });
            else if (!mark && key === 'Z')
                events.push({ type: 'backTab' });
            continue;
        }
        i += c.length;
        if (c === '\x03' || c === '\x04')
            events.push({ type: 'quit' });
        else if (c === '\r' || c === '\n')
            events.push({ type: 'enter' });
        else if (c === '\x7f' || c === '\b')
            events.push({ type: 'erase' });
        else if (c === '\t')
            events.push({ type: 'tab' });
        else if (c >= ' ')
            events.push({ type: 'text', text: c });
    }
    return { events, rest: '' };
}
const settle = (rest) => (rest === '\x1b' ? [{ type: 'escape' }] : []);
exports.settle = settle;
exports.MOUSE_ON = '\x1b[?1000h\x1b[?1006h';
exports.MOUSE_OFF = '\x1b[?1006l\x1b[?1000l';
