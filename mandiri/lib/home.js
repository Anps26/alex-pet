"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holds = exports.spotFor = exports.LOUNGES = exports.HERE = void 0;
exports.loungeSpot = loungeSpot;
exports.kindOf = kindOf;
exports.atHome = atHome;
const pieces_1 = require("./pieces");
const BELONGS = {
    ...Object.fromEntries(Object.entries(pieces_1.PLAYS).map(([kind, act]) => [act, kind])),
    makan: 'food', kunyah: 'food', ngemil: 'food', eatBowl: 'food', pourFood: 'food',
    minum: 'water', drinkBowl: 'water', pourWater: 'water',
    tidur: 'nest', selimut: 'nest', selimutan: 'nest', meringkuk: 'nest', merem: 'nest',
    selonjor: 'couch', gepeng: 'couch', telentang: 'couch', roti: 'couch', nyantai: 'couch', readBook: 'couch', phone: 'couch', guitar: 'couch', meremMelek: 'couch',
    bola: 'ball', tendangBola: 'ball', sundulBola: 'ball', batToy: 'toy',
};
// What there is to do with the things of one place.
exports.HERE = {
    swing: ['swing'], slide: ['slide'], sandbox: ['digSand'], pot: ['knockPot'], flowers: ['kupu', 'fireflies'],
    beanbag: ['selonjor', 'readBook', 'phone'], scratcher: ['scratch'], tv: ['watchTv'],
    chair: ['spinChair'], mug: ['pushMug'], paperbox: ['paperBox'], lamp: ['lampBask'],
    rail: ['railSit'], antenna: ['fixAntenna'], line: ['batSock'], mat: ['liatBintang', 'telescope', 'telentang'],
};
const SOFT = new Set(['couch', 'nest', 'beanbag', 'mat']);
const PERCH = new Set(['swing', 'chair', 'rail', 'sandbox', 'paperbox']); // to sit on, not to lie on
// Lying about, awake. That goes anywhere: on the sofa, in bed, in the hammock, or on the floor where he happens to be.
exports.LOUNGES = new Set(['selonjor', 'gepeng', 'telentang', 'roti', 'nyantai']);
// Where he goes for it; undefined = he stays where he is. Asked for a place he does not have: the next best one.
function loungeSpot(spots, slot, x, acak, where) {
    const soft = spots.filter(p => SOFT.has(p.kind));
    const perched = spots.some(p => p.x === x && PERCH.has(p.kind));
    // Off the bed first: to the nearest thing that stands on the floor.
    if (where === 'floor')
        return perched || soft.some(p => p.x === x) ? spots.filter(p => !soft.includes(p) && !PERCH.has(p.kind)).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0] : undefined;
    if (where)
        return soft.find(p => p.kind === where) ?? (where === 'couch' ? soft.find(p => p.kind === 'beanbag') : undefined) ?? soft[0];
    if (soft.some(p => p.x === x) || (!perched && acak() < 1 / 3))
        return undefined;
    const night = slot === 'tengahMalam' || slot === 'subuh';
    return (night && acak() < 0.6 ? soft.find(p => p.kind === 'nest') : undefined) ?? soft[Math.floor(acak() * soft.length)];
}
// At night he is lazy in bed. Without a sofa the bed will do, and the other way round.
function kindOf(act, slot, spots) {
    const kind = BELONGS[act];
    if (!kind)
        return null;
    const has = (k) => spots.some(s => s.kind === k);
    const [bed, sofa] = [has('nest') ? 'nest' : null, has('couch') ? 'couch' : has('beanbag') ? 'beanbag' : null];
    if (kind === 'nest')
        return bed ?? sofa;
    if (kind === 'couch')
        return slot === 'tengahMalam' || slot === 'subuh' ? bed ?? sofa : sofa ?? bed;
    return has(kind) ? kind : null;
}
const spotFor = (act, slot, spots) => {
    const kind = spots?.length ? kindOf(act, slot, spots) : null;
    return kind ? spots.find(s => s.kind === kind) : undefined;
};
exports.spotFor = spotFor;
const AT_BOWL = { food: { makan: 'eatBowl', kunyah: 'eatBowl', ngemil: 'eatBowl' }, water: { minum: 'drinkBowl' } };
// These bring a bowl or a glass of their own. Where the real one is in sight they never do: away from it he only licks his lips.
const OWN_COPY = { makan: 'food', minum: 'water' };
const PLAY_ACT = new Set(Object.values(pieces_1.PLAYS));
function atHome(act, at, spots) {
    if (PLAY_ACT.has(act))
        return at && BELONGS[act] === at ? act : 'siul'; // nobody swings in thin air
    const real = at && AT_BOWL[at]?.[act];
    if (real)
        return real;
    const copy = OWN_COPY[act];
    return copy && spots.some(s => s.kind === copy) ? 'jilatBibir' : act;
}
// The ball in these frames is the ball that lies there otherwise.
const WITH_BALL = ['bola', 'tendangBola', 'sundulBola', 'bawaBola', 'tangkepBola'];
const holds = (act) => (!act ? null : WITH_BALL.includes(act) ? 'ball' : act === 'batToy' ? 'toy' : null);
exports.holds = holds;
