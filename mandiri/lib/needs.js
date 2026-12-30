"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fillFor = exports.lowest = exports.HELPS = exports.LOW = void 0;
exports.levels = levels;
exports.filled = filled;
exports.toppedUp = toppedUp;
exports.tripOf = tripOf;
exports.remark = remark;
const HOUR = 3600_000;
const DROP = { food: 5, water: 7 }; // per hour
const AWAY = 8 * HOUR; // never more than this goes off at once
const LOWEST = 5;
exports.LOW = 35; // he mentions it
exports.HELPS = 25; // he fills the bowl himself ...
const SELF = { by: 30, upTo: 60 }; // ... part of the way
const QUIET = 4 * HOUR; // between two remarks
const fine = (v) => typeof v === 'number' && Number.isFinite(v);
const within = (v) => Math.max(LOWEST, Math.min(100, v));
function levels(stored, now = Date.now()) {
    const { food, water, t, told } = (stored && typeof stored === 'object' ? stored : {});
    const gone = fine(t) ? Math.max(0, Math.min(AWAY, now - t)) / HOUR : 0;
    const left = (v, name) => within((fine(v) ? within(v) : 80) - gone * DROP[name]);
    return { food: left(food, 'food'), water: left(water, 'water'), t: Math.max(now, fine(t) ? t + 1 : 0), told: fine(told) ? Math.min(told, now) : 0 };
}
function filled(stored, name, byHimself = false, now = Date.now()) {
    const n = levels(stored, now);
    return { ...n, [name]: byHimself ? Math.max(n[name], Math.min(SELF.upTo, n[name] + SELF.by)) : 100 };
}
// He came home for it and fills the bowl himself: nearly full, so that the walk was worth it.
const AT_HOME = 90;
function toppedUp(stored, name, now = Date.now()) {
    const n = levels(stored, now);
    return { ...n, [name]: Math.max(n[name], AT_HOME) };
}
const FRESH = 10 * 60_000;
function tripOf(stored, now = Date.now()) {
    const trip = (stored && typeof stored === 'object' ? stored.trip : null) ?? null;
    if (!trip || !fine(trip.t) || Math.abs(now - trip.t) > FRESH)
        return null;
    return trip.for === 'food' || trip.for === 'water' || trip.for === 'nap' ? trip.for : null;
}
const lowest = (n, below) => (Math.min(n.food, n.water) >= below ? null : n.food < n.water ? 'food' : 'water');
exports.lowest = lowest;
function remark(stored, now = Date.now()) {
    const n = levels(stored, now);
    return now - n.told < QUIET ? null : (0, exports.lowest)(n, exports.LOW);
}
// What the bowl shows for a level.
const fillFor = (level) => (level < exports.HELPS ? 0 : level < 45 ? 1 : level < 70 ? 2 : 3);
exports.fillFor = fillFor;
