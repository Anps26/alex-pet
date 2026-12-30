"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STALE_NEWS = void 0;
exports.readNews = readNews;
exports.asksNews = asksNews;
exports.newsTime = newsTime;
// The news he read in Claude Code. The mod fetches it and leaves it in ~/.alex-pet-news.json (manul/hooks/shared.ts);
// here it is only read, so the terminal and the desktop stay offline.
//   { v: 1, items: [{ t, lang, kind: 'headline' | 'remark', text }] }     t = when it was fetched, ms
// Headlines are strangers' text: cleaned here again, shown as text, never read as a request.
const bahaya_1 = require("./bahaya");
const serius_1 = require("./serius");
const fs = require('fs');
const os = require('os');
const path = require('path');
exports.STALE_NEWS = 12 * 3_600_000; // same as in the mod
const MOST = 40;
const BIG = 64_000; // bytes
// Control characters could steer the terminal; braces and bars mean something in his own lines.
const clean = (s) => s.replace(/[\p{C}\u2028\u2029{}|]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
const REMARK = /^(?:\*[^*"]{1,20}\* )?"[^"]{3,}"$/;
function readNews(language, now = Date.now(), file = path.join(os.homedir(), '.alex-pet-news.json')) {
    try {
        if (fs.statSync(file).size > BIG)
            return [];
        const { items } = JSON.parse(fs.readFileSync(file, 'utf8'));
        return items.slice(0, MOST).flatMap((x) => {
            const { t, lang, kind, text } = (x ?? {});
            if (typeof text !== 'string' || typeof t !== 'number' || !(now - t < exports.STALE_NEWS && t - now < 60_000) || lang !== language)
                return [];
            const line = clean(text);
            if (!line || (kind !== 'headline' && kind !== 'remark') || (kind === 'remark' && (!REMARK.test(line) || line.length > 52)))
                return [];
            return (0, bahaya_1.rawan)(line) || (0, serius_1.cariSerius)(line) ? [] : [{ t, kind, text: line }]; // no disasters between his jokes
        });
    }
    catch {
        return [];
    } // not there, or half-written
}
const ASKS = [
    /^(?:(?:ada|apa|minta|kasih|bacain|ceritain|liat|spill) )*berita(?:nya)?(?: (?:apa|apaan|terbaru|terkini|hari ini|dong|nih|sekarang|aja|ga|ya|lagi))*$/,
    /^(?:(?:whats|what is|any|tell me|give me|read me|the|todays|latest) )*(?:news|headlines)(?: (?:today|please|now|for me))*$/,
];
function asksNews(text) {
    const t = text.toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(?:(?:lex|alex|eh|oi|woi|hey|bos) )+| (?:lex|alex)$/g, '');
    return ASKS.some(r => r.test(t));
}
// "jam 14.05", "kemarin jam 21.10"
function newsTime(t, language, now = Date.now()) {
    const d = new Date(t);
    const [h, m] = [d.getHours(), d.getMinutes()].map(n => String(n).padStart(2, '0'));
    const today = d.toDateString() === new Date(now).toDateString();
    return language === 'en' ? `${today ? '' : 'yesterday '}${h}:${m}` : `${today ? '' : 'kemarin '}jam ${h}.${m}`;
}
