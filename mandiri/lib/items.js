"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PICTURES = exports.awayActs = exports.needsFor = exports.ITEMS = void 0;
exports.fetchLine = fetchLine;
exports.createItems = createItems;
const fs = require('fs');
const os = require('os');
const path = require('path');
exports.ITEMS = ['ball', 'toy', 'box', 'pillow', 'book', 'umbrella'];
// These can be left lying somewhere and are drawn there. The rest never leave his side on the way home.
const LOOSE = ['ball', 'toy', 'box'];
const FORGETS = 0.2;
// What he needs for a gesture (terminal) or an antic (desktop).
const NEEDS = {
    bola: 'ball', tendangBola: 'ball', sundulBola: 'ball', bawaBola: 'ball', tangkepBola: 'ball', playBall: 'ball', chaseBall: 'ball',
    batToy: 'toy', yarn: 'toy', ballNap: 'toy',
    kardus: 'box', box: 'box', boxNap: 'box',
    sodorBantal: 'pillow', readBook: 'book', umbrella: 'umbrella',
};
const needsFor = (act) => (act && Object.hasOwn(NEEDS, act) ? NEEDS[act] : null);
exports.needsFor = needsFor;
// Everything he can not do as long as his things are elsewhere.
const awayActs = (atHand) => Object.keys(NEEDS).filter(act => !atHand(NEEDS[act]));
exports.awayActs = awayActs;
// Small enough for a paw, and for the desktop's little windows (12 x 6 dots).
exports.PICTURES = {
    ball: ['.ooo.', 'omwmo', 'owmwo', 'omwmo', '.ooo.'], toy: ['.ooo.', 'ommmo', 'ommmo', '.ooo.'], box: ['ooooooo', 'owwwwwo', 'owwwwwo', 'ooooooo'],
    pillow: ['.ooooo.', 'owwwwwo', '.ooooo.'], book: ['ooooo', 'owowo', 'owowo', 'ooooo'], umbrella: ['.ooo.', 'ommmo', '..o..', '..o..'],
};
const NAMES = { ball: ['bola', 'ball'], toy: ['mainan', 'toy'], box: ['kardus', 'box'], pillow: ['bantal', 'pillow'], book: ['buku', 'book'], umbrella: ['payung', 'umbrella'] };
const PLACE_NAMES = { home: ['di rumah', 'at home'], out: ['di desktop', 'on the desktop'], claude: ['di Claude Code', 'over in Claude Code'] };
// Said before he goes and gets it.
function fetchLine(item, from, language) {
    const i = language === 'en' ? 1 : 0;
    return i ? `*sighs* "my ${NAMES[item][1]} is ${PLACE_NAMES[from][1]}. genius problems. one sec"` : `*hela napas* "${NAMES[item][0]} gua ${PLACE_NAMES[from][0]}. bentar, jenius lagi repot"`;
}
const PLACES = ['home', 'out', 'claude'];
// An odd entry counts as "at home": a thing is never lost. null = not readable at all.
function parse(text) {
    const state = { v: 1, items: {} };
    try {
        const o = JSON.parse(text);
        if (!o || typeof o !== 'object')
            return null;
        for (const item of exports.ITEMS) {
            const s = o?.items?.[item];
            if (s && PLACES.includes(s.at))
                state.items[item] = { at: s.at, t: Number(s.t) || 0, ...(Number.isFinite(s.x) ? { x: s.x } : {}) };
        }
        if (exports.ITEMS.includes(o.carrying))
            state.carrying = o.carrying;
    }
    catch {
        return null;
    }
    return state;
}
// `keep` = ms a reading is good for while only drawing; every change reads afresh.
function createItems({ dir = path.join(os.homedir(), '.alex-pet-presence'), now = Date.now, keep = 250 } = {}) {
    const file = path.join(dir, 'items.json');
    let seen = null;
    let seenAt = 0;
    function read(fresh = false) {
        if (!fresh && seen && now() - seenAt < keep)
            return seen;
        // The mod writes in place, so the file can be caught half-written: try again, and otherwise the last good reading counts.
        let state = null;
        for (let i = 0; !state && i < (fresh ? 100 : 1); i++) {
            try {
                state = parse(fs.readFileSync(file, 'utf8'));
            }
            catch (e) {
                if (e.code === 'ENOENT')
                    state = { v: 1, items: {} };
            }
        }
        seenAt = now();
        return (seen = state ?? seen ?? { v: 1, items: {} });
    }
    // One change at a time. A lock that a crash left behind counts for two seconds; without one (a full disk) he goes on all the same.
    function alone(work) {
        const lock = `${file}.lock`;
        let mine = false;
        for (const end = Date.now() + 50; !mine && Date.now() < end;) {
            try {
                fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
                fs.mkdirSync(lock);
                mine = true;
            }
            catch (e) {
                if (e.code !== 'EEXIST')
                    break;
                try {
                    if (Date.now() - fs.statSync(lock).mtimeMs > 2000)
                        fs.rmdirSync(lock);
                }
                catch { }
            }
        }
        try {
            return work();
        }
        finally {
            if (mine)
                try {
                    fs.rmdirSync(lock);
                }
                catch { }
        }
    }
    function write(state) {
        seen = state;
        seenAt = now();
        try {
            const temp = `${file}.${process.pid}.tmp`;
            fs.writeFileSync(temp, JSON.stringify(state), { mode: 0o600 });
            fs.renameSync(temp, file);
        }
        catch { }
    }
    const where = (item) => read().items[item]?.at ?? 'home';
    const carrying = () => read().carrying ?? null;
    // True = he can take it: his paws are free, or it is in them already. Wherever it is: fetching is walking there.
    const pickUp = (item) => alone(() => {
        const s = read(true);
        if (s.carrying)
            return s.carrying === item;
        write({ ...s, carrying: item });
        return true;
    });
    // What is in his paws now lies here.
    const putDown = (at, x) => alone(() => {
        const { carrying: item, ...s } = read(true);
        if (!item)
            return null;
        write({ ...s, items: { ...s.items, [item]: { at, t: now(), ...(Number.isFinite(x) ? { x: Math.round(x) } : {}) } } });
        return item;
    });
    return {
        where,
        carrying,
        pickUp,
        putDown,
        read,
        // Lies here for him to use, or to be drawn.
        here: (item, place) => where(item) === place && carrying() !== item,
        // Where it came to rest. Never moves it from one place to another.
        moved: (item, place, x) => alone(() => {
            const s = read(true);
            if (s.carrying === item || (s.items[item]?.at ?? 'home') !== place)
                return;
            write({ ...s, items: { ...s.items, [item]: { at: place, t: now(), x: Math.round(x) } } });
        }),
        // On his way home from `from`: what should go along (the caller picks it up). Now and then he forgets, and takes it the next time.
        bringHome(from, random = Math.random) {
            if (from === 'home')
                return null;
            const held = carrying();
            if (held)
                return held;
            const item = exports.ITEMS.find(i => where(i) === from);
            return !item || (LOOSE.includes(item) && random() < FORGETS) ? null : item;
        },
    };
}
