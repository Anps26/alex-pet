"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fits = exports.mealTime = exports.MEALS = exports.USES = exports.HOURS = exports.slotAt = exports.SLOTS = void 0;
// from = first hour. dark = the same boundary as the backgrounds (`malamkah` in latar.ts).
exports.SLOTS = {
    subuh: { from: 4, dark: true, moments: ['merinding', 'kucekMata', 'meremMelek', 'liatJendela', 'roti', 'meditate'] },
    pagi: { from: 6, dark: false, moments: ['pemanasan', 'jemur', 'liatBurung', 'kucekMata', 'liatJendela', 'brushTeeth', 'mirror'] },
    siang: { from: 11, dark: false, moments: ['kipas', 'lapJidat', 'gepeng', 'meremMelek', 'liatBurung', 'iceCream', 'melt'] },
    sore: { from: 15, dark: false, moments: ['liatLangit', 'siul', 'pamerEkor', 'selonjor', 'liatBurung', 'guitar', 'readBook'] },
    malam: { from: 18, dark: true, moments: ['liatBulan', 'mataNyala', 'mataBulet', 'roti', 'selonjor', 'chess', 'brushTeeth'] },
    tengahMalam: { from: 23, dark: true, moments: ['liatBulan', 'mataNyala', 'meremMelek', 'denger', 'liatJam', 'phone', 'formula'] },
};
const slotAt = (hour) => (hour >= 23 || hour < 4 ? 'tengahMalam' : hour < 6 ? 'subuh' : hour < 11 ? 'pagi' : hour < 15 ? 'siang' : hour < 18 ? 'sore' : 'malam');
exports.slotAt = slotAt;
const DAY = ['pagi', 'siang', 'sore'];
const NIGHT = ['malam', 'tengahMalam', 'subuh'];
// Animations that say something about the hour. Not listed = fine at any time. A direct request is always played.
exports.HOURS = {
    jemur: DAY, liatBurung: DAY, liatLangit: DAY, kupu: DAY, kupuLirik: DAY, kupuIncar: DAY, windowDay: DAY,
    kipas: DAY, lapJidat: DAY, iceCream: DAY, melt: ['siang', 'sore'],
    liatBulan: NIGHT, liatBintang: NIGHT, mataNyala: NIGHT, fireflies: NIGHT, telescope: NIGHT, lampu: NIGHT, phone: ['malam', 'tengahMalam'], formula: ['malam', 'tengahMalam', 'subuh'],
    meditate: ['subuh', 'pagi'], brushTeeth: ['subuh', 'pagi', 'malam', 'tengahMalam'], cook: ['pagi', 'siang', 'malam'],
};
exports.USES = {
    subuh: [['nest', 5, ['roti', 'meremMelek']], ['here', 1, []], ['water', 2, ['minum']], ['food', 1, ['makan']]],
    pagi: [['food', 4, ['makan']], ['water', 2, ['minum']], ['toy', 3, ['batToy']], ['ball', 2, ['bola']], ['here', 5, []]],
    siang: [['here', 3, []], ['couch', 5, ['selonjor', 'gepeng', 'telentang', 'meremMelek']], ['food', 3, ['makan']], ['water', 3, ['minum']]],
    sore: [['here', 7, []], ['couch', 4, ['readBook', 'selonjor', 'nyantai']], ['toy', 3, ['batToy']], ['ball', 3, ['bola']], ['water', 1, ['minum']]],
    malam: [['here', 5, []], ['food', 3, ['makan']], ['toy', 2, ['batToy']], ['ball', 2, ['bola']], ['couch', 4, ['selonjor', 'roti', 'nyantai']], ['water', 1, ['minum']]],
    tengahMalam: [['here', 2, []], ['nest', 6, ['roti', 'meremMelek', 'phone']], ['water', 1, ['minum']]],
};
// Meal times: then an empty stomach goes first.
exports.MEALS = [[6, 9], [12, 14], [18, 20]];
const mealTime = (hour) => exports.MEALS.some(([a, b]) => hour >= a && hour < b);
exports.mealTime = mealTime;
const fits = (name, slot) => !name || (exports.HOURS[name]?.includes(slot) ?? true);
exports.fits = fits;
