"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SCENES_BY_NAME = exports.mixesEnglish = exports.threadAt = exports.invitesAnswer = exports.heAsked = exports.dangerNow = exports.previousLine = void 0;
exports.noteLine = noteLine;
exports.forgetThread = forgetThread;
exports.seriousNow = seriousNow;
exports.maybeNow = maybeNow;
exports.heSaid = heSaid;
exports.lastAnswer = lastAnswer;
exports.converse = converse;
exports.noteSubject = noteSubject;
exports.didNotGet = didNotGet;
// What this conversation is about right now. Only in memory: nothing here is written to disk.
const bahaya_1 = require("./bahaya");
const chat_replies_1 = require("./chat-replies");
const serius_1 = require("./serius");
const kata_1 = require("./kata");
const understand_message_1 = require("./understand-message");
const BURST = 2 * 60_000; // messages this close together can be one sentence cut in pieces
const DANGER = new Set(['bahaya', 'cek', 'bahaya-orang-lain', 'gawat-badan', 'kekerasan', 'bahaya-ke-orang', 'bahaya-sekarang', 'bencana']);
const lines = [];
const size = (s) => s.trim().split(/\s+/).length;
function noteLine(text, now) {
    lines.push({ text, at: now });
    if (lines.length > 3)
        lines.shift();
}
function forgetThread() { lines.length = 0; thread = null; asked = null; lastMixed = false; lastEcho = null; }
// The serious subject of a message, read together with the short ones just before it: "gua pengen" / "mati aja".
function seriousNow(text, now) {
    const alone = (0, serius_1.cariSerius)(text), recent = lines.filter(l => now - l.at < 5 * BURST), last = recent.at(-1);
    if (alone?.nama === 'gawat-badan' && last && now - last.at < BURST && (0, bahaya_1.tiredTogether)(last.text, text) && !recent.some(l => DANGER.has((0, serius_1.cariSerius)(l.text)?.nama ?? '')))
        return null;
    if (!(alone && DANGER.has(alone.nama)) && recent.some(l => (0, bahaya_1.excused)(l.text))) {
        const worse = (0, bahaya_1.turnedWorse)(text);
        if (worse)
            return serius_1.SERIUS.find(s => s.nama === worse);
    }
    const before = lines.filter(l => now - l.at < BURST && size(l.text) <= 6).slice(-2).map(l => l.text);
    if (!before.length || size(text) > 5)
        return alone;
    // "laptop gue 3%" / "so this is goodbye": the battery, not a farewell.
    if (alone?.nama === 'bahaya' && /^\W*(?:so |well |ok |i guess )*(?:this is|its|it is) (?:goodbye|bye)\W*$/i.test(text) && before.some(b => /\d ?%|charger|batt?ery|batre|baterai|lowbat|logging off/i.test(b)) && !before.some(b => (0, serius_1.cariSerius)(b)))
        return null;
    if (alone && DANGER.has(alone.nama))
        return size(text) <= 3 && (0, bahaya_1.harmlessTogether)(before.at(-1), text) ? null : alone;
    for (const start of [before.length - 1, 0]) {
        const part = before.slice(start);
        if (part.some(b => DANGER.has((0, serius_1.cariSerius)(b)?.nama ?? '')))
            break;
        const joined = (0, serius_1.cariSerius)([...part, text].join(' '));
        if (joined && DANGER.has(joined.nama) && (0, bahaya_1.plainDanger)([...part, text].join(' ')))
            return joined;
    }
    return alone;
}
// Something that could be danger, alone or together with the message just before it: worth one calm question.
function maybeNow(text, now) {
    if ((0, exports.dangerNow)(text, now) || serius_1.KRISIS.includes((0, serius_1.cariSerius)(text)?.nama ?? ''))
        return null; // serious already, or excused on purpose
    const alone = (0, serius_1.maybeSerious)(text);
    if (alone)
        return alone;
    if (lines.some(l => now - l.at < 5 * BURST && (0, bahaya_1.excused)(l.text)) && (0, bahaya_1.perhapsWorse)(text))
        return serius_1.SERIUS.find(s => s.nama === 'gawat-badan');
    const last = (0, exports.previousLine)(now, BURST);
    if (!last || size(text) < 2 || (0, serius_1.cariSerius)(last) || (0, serius_1.maybeSerious)(last))
        return null;
    if (!(0, bahaya_1.heavy)(last) && !(0, bahaya_1.heavy)(text) && !/\b(?:kesemutan|kebas|baal|numb)\b/i.test(last))
        return null;
    const joined = (0, bahaya_1.weigh)(`${last} , ${text}`);
    return joined ? serius_1.SERIUS.find(s => s.nama === joined.kind) : null;
}
const previousLine = (now, within = 10 * 60_000) => { const last = lines.at(-1); return last && now - last.at < within ? last.text : null; };
exports.previousLine = previousLine;
const dangerNow = (text, now) => { const s = seriousNow(text, now); return !!s && serius_1.KRISIS.includes(s.nama); };
exports.dangerNow = dangerNow;
// ---------- following along ----------
const KEEP = 10 * 60_000;
const ANSWER = 3 * 60_000;
let thread = null;
let asked = null; // his own question that is still open, unprompted ones included
let lastMixed = false;
let lastEcho = null;
// Everything he says passes here, so that "udah" or "belum" can be matched to what he asked.
function heSaid(text, now) {
    const q = (0, kata_1.dasar)(text);
    if (!/\?/.test(q)) {
        asked = null;
        return;
    }
    const about = /\b(?:makan|sarapan)\b.*\b(?:belum|udah|blm)\b|\budah (?:makan|sarapan)\b|\b(?:eaten|did you (?:at least )?eat|have you eaten)\b/.test(q) ? 'eaten'
        : /\b(?:apa(?:nya|an)?|siapa|kapan|kenapa|gimana|berapa|mana|what|who|when|where|why|how|which|whose)\b/.test(q) ? 'open' : 'yes-no';
    asked = { about, until: now + ANSWER };
}
// A line he said on his own (greeting, idle bubble). Only a question matters here.
const heAsked = (text, now) => { if (/\?/.test(text))
    heSaid(text, now); };
exports.heAsked = heAsked;
// Does this ask for an answer, or invite one ("terus?", "go on")? Only how it ends counts: "males mikir? iya, dikit" is no question.
const INVITES = /\?[^?]{0,8}$|(?:^|[.,!?*]\s*)(?:(?:ayo|buruan|coba|bentar|langsung|sure|okay|oke|so|just) )?(?:terus|terus terus|lanjut|cerita|ceritain|spill|go on|tell me(?: more)?|keep going|(?:gua |i am |i'm )?(?:dengerin|listening))(?:,? (?:dong|aja|sini|lagi|deh|ya|bos|boss|it|the tea|then|though))*[\s.!"~]*$/i;
const invitesAnswer = (text) => INVITES.test(text.trim());
exports.invitesAnswer = invitesAnswer;
const threadAt = (now) => (thread && thread.until > now ? thread : null);
exports.threadAt = threadAt;
const mixesEnglish = (now) => !!(0, exports.threadAt)(now)?.mixed;
exports.mixesEnglish = mixesEnglish;
const YES = /^(?:(?:udah|iya|ya|yoi|yup|yep|yes|yeah|of course|jelas|pasti|boleh|mau|ada|bener|kayaknya iya|i did|i do|i am|i have|just did|tadi|barusan|sure|definitely|lumayan|kok|dong|sih|banget|lah|lex|alex|bos|already|kind of|a bit|dikit|so much)\s?)+$/;
const NO = /^(?:(?:ga|engga|no|nope|nah|ga ada|bukan|ga juga|never|not really|i do not|i did not|ga mau|jangan|ga usah|males|kok|sih|ah|lah|lex|alex|bos|not at all|dong|pernah|sempet|biasa aja)\s?)+$/;
const NOT_YET = /^(?:(?:belum|not yet|masih belum|belum sempet|hampir|almost|lah|nih|sih|kok|lex|alex|bos|even|makan|sarapan|eaten)\s?)+$/;
const LATER = /^(?:(?:nanti|bentar lagi|later|soon|in a bit|nanti aja|abis ini|aja|deh|lah|maybe later|tomorrow|besok)\s?)+$/;
const DUNNO = /^(?:(?:ga tau|entah|entahlah|i do not know|do not know|no idea|not sure|bingung|dunno|mungkin|maybe|juga|deh|sih|ah|lah|gua|kali|hmm+|ya)\s?)+$/;
const CONNECTOR = /^(?:(?:ternyata|turns out|terus|trus|and|then|so|ok|oke|okay|jadi|eh|lex|alex|nah|jadi gini|abis itu|and then|like|well|um|uh|gini|ceritanya|jadi gini ceritanya|basically|bos|boss|which is|padahal|tapi|but|karena|gara gara)\s?)+$/;
// Subjects that are often only a detail of the story that is already running.
const DETAIL = new Set(['boss', 'coworker', 'parent', 'sibling', 'partner', 'class', 'in-class', 'meeting', 'coffee', 'social-media', 'out-and-about', 'money-tight', 'noise-home', 'running-late', 'waiting', 'hangout', 'lazy-day', 'payday']);
// Real decisions: what comes after the advice is weighed with them.
const CHOICE = new Set(['job-offer', 'quit-or-stay']);
const JOY = new Set(['passed', 'good-work-news', 'music', 'trip', 'my-birthday', 'small-win']);
const MADE_OF_FEELING = [
    ['vent-tired', /\b(?:capek|lemes|drained|exhausted|exhausting|exhausted|tired|burnout|tepar|worn out|stres|mumet|pusing|overwhelmed|butuh istirahat|need a break)\b/],
    ['vent-mad', /\b(?:so done|kesel|emosi|marah|muak|bete|annoying|annoyed|angry|mad|ngeselin|nyebelin|frustrating|over it|jengkel|pissed|sebel|badmood|benci|can not (?:anymore|with (?:this|these|him|her|them)|take (?:this|it))|fed up)\b/],
    ['vent-sad', /\b(?:sedih|nangis|kecewa|sad|crying|cry|cried|sakit hati|disappointed|galau|upset|kena mental|nyesek|lonely|kesepian)\b/],
];
const talk = (name) => chat_replies_1.TALK_LINES[name];
const ROUGH = /\b(?:jir|anjir|gelo|mpruy|goks+|gokil|gowkiel|bgst)\b/;
const BODY = /\b(?:numb\w*|kebas|mati rasa|kesemutan|vision|penglihatan|pandangan|dizzy|pusing|sakit|nyeri|pain\w*|hurts?|bleed\w*|darah|berdarah|bengkak|swollen|sesak|breath\w*|(?:turn\w*|went) (?:black|blue|purple))\b/; // a complaint about the body is never waved off with a joke
const LEISURE = new Set(['show', 'music', 'trip', 'game']);
// A real answer to a direct question, by what is asked: why, how, when, how many...
function answerTo(m, say) {
    const s = m.std;
    const form = /\b(?:kenapa|why|how come|kok bisa)\b|^kok\b/.test(s) ? 'why' : /\b(?:berapa|how (?:many|much|long|old|often|far))\b/.test(s) ? 'many' : /\bkapan\b|^(?:\w+ ){0,2}when (?:is|are|am|do|does|did|will|should|can|was|were)\b/.test(s) ? 'when' : /\b(?:siapa|who)\b/.test(s) ? 'who'
        : /\b(?:gimana|cara|how|way to|trik|tips)\b/.test(s) ? 'how' : /\b(?:ngapain|apaan|mana|what|which)\b|\bapa(?: (?:ya|sih|dong|enaknya|aja))*(?:$| (?:kalo|pas|biar|buat|hari ini|sekarang|btw|tadi)\b)|^(?:lu )?lagi apa\b/.test(s) ? 'what' : 'verdict';
    const opinion = /\b(?:menurut lu|you think|your (?:opinion|take)|kalo lu)\b/.test(s);
    if (m.toHim && !opinion && (!/\b(?:gua|i|my|me)\b/.test(s) || /^(?:do|are|can|have|did|would|why|what|lu|kenapa)(?: (?:do|are|is|did))? (?:you|lu)\b|^lu\b/.test(s)))
        return say(form === 'why' || form === 'how' ? 'him-why' : form === 'what' ? 'him-what' : form === 'verdict' ? (/\b(?:bisa|jago|pernah|can|ever|have you|could)\b/.test(s) ? 'him-can' : 'him-verdict') : form === 'when' ? 'him-when' : form === 'many' ? 'him-many' : `q-${form}`);
    return say(`q-${form}`);
}
// For the end of the line, where he would otherwise say that he did not understand a question.
function lastAnswer(text, c) {
    const m = (0, understand_message_1.readMessage)(text, c.language);
    return m.question && !c.careful ? answerTo(m, name => ({ pool: name, lines: chat_replies_1.TALK_LINES[name][c.language], fill: {}, story: false })) : null;
}
function converse(text, c) {
    const m = (0, understand_message_1.readMessage)(text, c.language);
    const running = (0, exports.threadAt)(c.now);
    const open = asked && asked.until > c.now ? asked : null;
    asked = null;
    const mixed = c.language === 'id' && (m.mixed || !!running?.mixed);
    const person = m.person ?? (m.newSubject ? null : running?.person ?? null);
    const size = m.std.split(' ').length;
    const fill = (scene) => ({ n: person ?? undefined, s: scene?.label[c.language], l: /\b(\d+(?:[.,]\d+)? ?(?:rb|ribu|k|jt|juta))\b/.exec(m.plain)?.[1] });
    const pick = (pool, from, scene = null, story = false) => {
        const usable = (l) => !(c.gentle && ROUGH.test(l)) && (!l.includes('{n}') || !!person) && (!l.includes('{l}') || !!fill(scene).l);
        let list = from[c.language].filter(usable);
        if (mixed && !lastMixed && c.random() < 0.4) {
            const extra = from.mixed.filter(l => usable(l) && c.fresh(l));
            if (extra.length) {
                list = extra;
                lastMixed = true;
                return { pool, lines: list, fill: fill(scene), story };
            }
        }
        lastMixed = false;
        return list.length ? { pool, lines: list, fill: fill(scene), story } : null;
    };
    const say = (name, scene = running?.scene ?? null, story = false) => pick(name, talk(name), scene, story);
    const stay = (scene, tone, steps, advice = false) => {
        thread = { scene, person, tone: tone || (scene?.tone ?? 0), steps, advice, mixed: m.mixed || (!!running?.mixed && !m.newSubject), until: c.now + KEEP };
    };
    const answer = () => answerTo(m, name => say(name)) ?? say('q-verdict');
    // Taking up something he really said: a quote, a number, a short punchline.
    const echo = () => {
        if (c.careful || c.gentle)
            return null;
        const quote = /["\u201c]([^"\u201c\u201d]{3,32})["\u201d]/.exec(text)?.[1]?.toLowerCase().replace(/[^a-z0-9 ,?-]+/g, '').trim();
        const number = /\b((?:\d+(?:[.,]\d+)?|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|forty|fifty|dua|tiga|empat|lima|enam|tujuh|sepuluh) ?(?:rb|ribu|jt|juta|km|kg|jam|menit|detik|hari|minggu|bulan|taun|tahun|persen|kali|hours?|hrs|minutes?|mins?|seconds?|days?|weeks?|months?|years?|percent|times|bucks|dollars|miles|pages|slides|episodes?|gelas|cups?|orang|people))\b/.exec(m.plain)?.[1];
        const bare = m.plain.replace(/\b(?:wkwk\w*|haha\w*|lol|lmao|anjir|njir|jir|coy|bro|sumpah|sih|dong|lex|alex)\b/g, '').replace(/\s+/g, ' ').trim();
        const short = running && !m.newSubject && !kind && !m.toHim && !m.question && bare.split(' ').length <= 3 && /^[a-z0-9 ]{3,24}$/.test(bare) && m.content.length && !/\b(?:gua|i|im|my|me|we|kita|it|its|and|then|terus|trus|jadi|so|yang|yg|to|the|di|ke|dia|he|she|they|lu|h+m+|u+gh|ceritanya)\b/.test(bare) ? bare : undefined;
        const [name, x] = quote && lastEcho !== 'echo-quote' ? ['echo-quote', quote] : number && lastEcho !== 'echo-number' ? ['echo-number', number] : short && lastEcho !== 'echo-short' ? ['echo-short', short] : [null, ''];
        lastEcho = name;
        const r = name && !(0, understand_message_1.swearsAt)({ ...m, std: x, toHim: false }) ? say(name) : null;
        return r && { ...r, fill: { ...r.fill, x }, story: true };
    };
    // Instead of "go on": something he really said, when there is something to take up.
    const remark = (name, scene) => (m.tone <= 0 ? echo() : null) ?? say(name, scene, true);
    const unsaid = (from) => from[c.language].some(l => !l.includes('{l}') && c.fresh(l.replaceAll('{n}', person ?? '')) && (!l.includes('{n}') || !!person));
    // The fixed topics keep what they fully explain: questions about him, facts, games.
    const kind = m.kind;
    if (kind === 'him-ate') {
        thread = m.newSubject ? null : running;
        return say(kind);
    }
    if (kind === 'react-sarcasm')
        return say(kind);
    if (c.topic.fun && c.topic.cover >= 0.5)
        return null;
    if (kind === 'mini-him' && !c.careful && !c.gentle) {
        stay(running?.scene ?? null, 0, running?.steps ?? 0);
        return say(kind);
    }
    // The owner tells a riddle or a joke: play along, then react to the punchline.
    const riddle = running?.riddle;
    if (kind === 'riddle-offer' || kind === 'riddle' || (riddle === 'offered' && size >= 3)) {
        stay(null, 0, 0);
        thread.riddle = kind === 'riddle-offer' ? 'offered' : 'open';
        return say(kind === 'riddle-offer' ? kind : 'riddle');
    }
    if (riddle === 'open' && !(kind && /^(?:goodbye|sorry|lost-me)/.test(kind))) {
        stay(null, 0, 1);
        return say('joke');
    }
    if (kind === 'joke-after' || kind === 'kidding' || kind === 'no-laugh' || kind === 'bad-news') {
        stay(running?.scene ?? null, kind === 'bad-news' ? -1 : running?.tone ?? 0, running?.steps ?? 0);
        return say(kind);
    }
    if (kind === 'permission') {
        stay(running?.scene ?? null, 0, running?.steps ?? 0);
        return say(kind);
    }
    if (kind === 'sorry') {
        stay(running?.scene ?? null, running?.tone ?? 0, running?.steps ?? 0);
        return say('sorry');
    }
    if (kind === 'lost-me') {
        stay(running?.scene ?? null, 0, running?.steps ?? 0);
        return say('lost-me');
    }
    if (kind && /^(?:goodbye|leaving|back)/.test(kind)) {
        if (kind !== 'leaving-soon')
            thread = null;
        else
            stay(running?.scene ?? null, 0, running?.steps ?? 0);
        return say(kind);
    }
    if (kind && /^(?:for-him|luck|treat-self)/.test(kind)) {
        stay(running?.scene ?? null, 1, running?.steps ?? 0);
        return say(kind);
    }
    if (m.std && CONNECTOR.test(m.std) && !/^(?:(?:ok|oke|okay|well|um|uh|bos|boss|lex|alex|eh|terus|then) ?)+$/.test(m.std) || /^eh (?:lex|alex)$/.test(m.std) || (running && /^(?:terus|then|well|eh)$/.test(m.std))) {
        stay(running?.scene ?? null, running?.tone ?? 0, running?.steps ?? 0);
        return running ? say('go-on') : say('opener');
    }
    const advice = kind === 'ask-advice' || kind === 'yes-no-advice';
    if (!(advice && (running || /\b(?:harus|mesti|should)\b/.test(m.std))) && c.topic.him && c.topic.cover >= (m.toHim ? (m.question ? 0.25 : 0.4) : 0.6) && c.topic.score >= 18 && !(running?.scene && !m.toHim) && !(open && size <= 3 && !m.question))
        return null;
    if (/^(?:(?:lex|alex) ?){1,4}$/.test(m.std))
        return say('hey');
    // Short answers belong to his question first.
    if (open && size <= 5 && !m.question) {
        const s = m.std.replace(/\b(?:makasih|thanks)\b/g, '').trim();
        const answer = NOT_YET.test(s) ? 'answer-notyet' : NO.test(s) ? 'answer-no' : LATER.test(s) ? 'answer-later' : YES.test(s) ? 'answer-yes' : DUNNO.test(s) ? 'answer-dunno' : null;
        if (answer) {
            stay(running?.scene ?? null, running?.tone ?? 0, (running?.steps ?? 0) + 1);
            if (open.about === 'eaten' && (answer === 'answer-yes' || answer === 'answer-notyet' || answer === 'answer-no' || answer === 'answer-later'))
                return say(answer === 'answer-yes' ? 'eaten-yes' : 'eaten-no');
            if (open.about === 'open' && (answer === 'answer-yes' || answer === 'answer-no') && running)
                return say('go-on');
            return say(answer);
        }
        if (open.about === 'eaten' && /^(?:tadi |barusan |udah |just |i )*(?:makan|had|ate|eat)\b/.test(s))
            return say('eaten-yes');
    }
    // Said to him: teasing, affection, praise. In the middle of a story only when he is clearly meant.
    if (kind && /^(?:tease|affection|praise)/.test(kind) && m.scene?.name !== 'rival-cat' && (m.toHim || !running?.scene || kind === 'tease-rent' || /^jangan /.test(m.std))) {
        if (!running?.scene)
            stay(null, 0, 0);
        if (thread)
            thread.banter = true;
        return say(kind);
    }
    if (kind === 'invite')
        return say(kind);
    if (kind === 'say-nice' || kind === 'accused' || kind === 'be-cat' || kind === 'late-hour' || kind === 'name-it' || kind === 'hey' || kind === 'proud' || kind === 'how-to') {
        if (c.topic.cover >= 0.6 && c.topic.score >= 30)
            return null;
        return say(kind);
    }
    if (kind && /^(?:him-|q-)/.test(kind)) {
        stay(running?.scene ?? null, 0, running?.steps ?? 0);
        return say(kind);
    }
    if (kind === 'pick' && !(m.scene && CHOICE.has(m.scene.name))) {
        stay(running?.scene ?? m.scene ?? null, 0, (running?.steps ?? 0) + 1, true);
        return say('pick');
    }
    if (kind === 'imagine')
        return say('imagine');
    if (kind === 'opener' || kind === 'opener-advice') {
        const only = !m.scene;
        if (only) {
            stay(null, 0, 0);
            return say(kind);
        }
    }
    if (m.question && !kind && /^(?:eh |btw |wait |lex |alex )*(?:lu (?:pernah|suka|bisa|tau|kenal|punya)|(?:do|can|have|did) you (?!think))\b/.test(m.std))
        return null;
    // A question about him that no topic knows.
    if (m.question && !kind && /\b(?:lu|you|your)\b/.test(m.std) && !m.scene && c.topic.cover < 0.4 && !/\b(?:menurut lu|(?:do|did) you (?:think|know)|you think|lu tau)\b/.test(m.std))
        return answer();
    const here = running && !m.newSubject ? running : null;
    if (m.question && (!kind || (kind === 'ask-advice' && /\bhow (?:do|did|are|can) you\b/.test(m.std) && !/\b(?:i|my|me|gua)\b/.test(m.std))) && /^(?:are|do|did|can|have|will|would|were|why (?:are|do|did)|how (?:are|do|did|can)|what (?:are|do|did|would)|when (?:are|do|did)|where (?:are|do|did)) you\b(?! (?:think|know|doing$|up to))|^(?:kenapa )?lu\b(?!.*\bgua\b)|\bwhat would you\b/.test(m.std.replace(/^(?:(?:eh|lex|alex|btw|so|anyway|and|terus|ok|like|but|tapi|okay|random|banget) )+/, '')) && (c.topic.cover < 0.5 || /\bhow are you \w+ing\b/.test(m.std))) {
        stay(here?.scene ?? null, 0, here?.steps ?? 0);
        return answer();
    }
    if (kind && kind.startsWith('react') && !(m.scene && m.scene !== here?.scene)) {
        stay(here?.scene ?? null, here?.tone ?? 0, here?.steps ?? 0, here?.advice);
        if (kind === 'react-wow' && here && (here.steps > 0 || here.scene))
            return say(here.tone < 0 ? 'follow-bad' : 'react-wow-more');
        return say(kind);
    }
    // Going back and forth about him.
    if (here?.banter && !m.scene && !kind && (m.toHim || (size <= 9 && !here.scene && !/\b(?:gua|my)\b/.test(m.std))) && !m.person && !m.question) {
        stay(here.scene, 0, here.steps);
        thread.banter = true;
        return say('banter');
    }
    // A remark about him that is not a question: he plays it down.
    if (m.toHim && !kind && !m.scene && !m.question && !m.person && /^(?:\w+ ){0,3}(?:lu|you|your)\b/.test(m.std) && !/^(?:gua|i)\b/.test(m.std)) {
        stay(here?.scene ?? null, 0, here?.steps ?? 0);
        thread.banter = true;
        return say('banter');
    }
    const funny = /\b(?:wkwk|lol|lmao|haha|ternyata|turns out|bruh)\b/.test(m.std);
    // "gelo mpruy bgt tu orang": about the person, on the owner's side.
    if (!m.toHim && !m.question && size <= 12 && /\b(?:tu|tuh|itu) orang(?:nya)?\b|\bsi itu\b|\bthat (?:guy|girl|man|woman|person)\b/.test(m.plain) && (m.tone < 0 || (0, understand_message_1.swearsAt)(m))) {
        stay(m.scene ?? here?.scene ?? null, -1, (here?.steps ?? 0) + 1);
        return say('that-person', undefined, true);
    }
    // Only the person so far: "bos gua".
    if (m.person && size <= 3 && !here?.scene && !kind) {
        stay(m.scene, 0, 0);
        return say('person-plain');
    }
    // What should i do? Answered from the subject.
    const missing = /\bpassed away\b/.test(m.std) || /\b(?:belum|ga|not|never)\b (?:\w+ ){0,2}(?:dapet|keterima|lulus|menang|got|get|passed|win|won)\b/.test(m.std) && (m.scene?.tone ?? 0) > 0; // "belum dapet kerja" is no good news
    const found = missing ? null : m.scene?.name === 'ex' && here?.scene && !/\b(?:mantan|ex|balikan|clbk)\b/.test(m.std) ? null : m.scene;
    const detail = (s) => DETAIL.has(s.name) || !!here?.advice || (!!here?.scene?.tone && here.steps <= 4 && (s.tone === 0 || s.name === 'food' || s.name === 'commute'));
    const moved = found && (!here?.scene || (found !== here.scene && !detail(found)));
    const scene = found && here?.scene && found !== here.scene && here.scene.match.some(r => r.test(m.std) || r.test(m.plain)) ? here.scene : moved ? found : here?.scene ?? found;
    if (kind === 'not-weird' || kind === 'ask-advice' || kind === 'yes-no-advice') {
        const steps = here?.steps ?? 0;
        if (kind === 'not-weird') {
            stay(scene, 0, steps + 1, true);
            return say('not-weird', scene);
        }
        const about = found && ['looks', 'hungry', 'gift', 'white-lie'].includes(found.name) ? found : here?.scene ?? scene;
        if (scene || here || m.toHim || /\bgua|\bi\b/.test(m.std)) {
            stay(about, 0, steps + 1, kind === 'yes-no-advice' || (!!about && CHOICE.has(about.name)));
            if (about && unsaid(about.advice) && (kind === 'ask-advice' || found === about))
                return pick(`${about.name}-advice`, about.advice, about);
            return say(kind, about);
        }
    }
    if (!running && !m.scene && c.topic.score >= 9 && c.topic.cover >= 0.5)
        return null;
    // A question about the world, not about the story.
    if (m.question && !m.scene && (c.topic.cover >= 0.4 || !here))
        return null;
    if (/^\W*\d+\W*$/.test(text) && here) {
        stay(here.scene, here.tone, here.steps + 1);
        return say('react-wow-more');
    }
    const feeling = MADE_OF_FEELING.find(([, r]) => r.test(m.std) && !m.toHim && !/\b(?:ga|not) \w+$/.test(m.std));
    if (m.question && m.toHim && c.topic.score >= 9 && c.topic.cover >= 0.4)
        return null;
    // A calm line about something he knows (a museum, a film genre) is better answered than waved on.
    if (c.topic.newer && c.topic.score >= 9 && !kind && !feeling && !funny && !m.person && !m.toHim && !BODY.test(m.std) && m.tone === 0 && (!here || (!here.scene && here.tone === 0)) && (!scene || LEISURE.has(scene.name)))
        return null;
    if (scene) {
        const again = here?.scene === scene;
        const steps = again ? here.steps + 1 : 1;
        const tone = m.tone;
        const weighing = again ? here.advice : !!here?.advice;
        stay(scene, tone && scene.tone && tone !== scene.tone ? (tone > 0 && scene.tone < 0 ? 0 : scene.tone) : tone || scene.tone, steps, weighing);
        if (!again)
            return pick(scene.name, scene.first, scene, true);
        if (m.question) {
            const wh = /\b(?:apa|siapa|kapan|kenapa|gimana|berapa|mana|what|who|when|where|why|how|which)\b/.test(m.std);
            if (wh && /\b(?:gimana|harus|ngapain|how (?:do|should|can|to)|should|what (?:do|should))\b/.test(m.std) && !m.toHim && unsaid(scene.advice))
                return pick(`${scene.name}-advice`, scene.advice, scene, true);
            return answer();
        }
        if (kind === 'plan')
            return say('plan', scene, true);
        if (feeling && scene.tone < 0 && found !== scene && steps % 2 === 0)
            return say(feeling[0], scene, true);
        if (weighing && !(CHOICE.has(scene.name)))
            thread.advice = false;
        if (weighing)
            return say('advice-more', scene, true);
        if (JOY.has(scene.name) && /\b(?:nangis|cry|crying|cried|tears|shaking|gemeteran)\b/.test(m.std))
            return say('joy-tears', scene, true);
        if (funny && !JOY.has(scene.name) && scene.name !== 'embarrassed' && c.random() < 0.8)
            return say('follow-funny', scene, true);
        if (steps % 3 === 2 && unsaid(scene.next) && found === scene)
            return pick(`${scene.name}-next`, scene.next, scene, true);
        if (m.scene === scene && steps % 3 === 0 && unsaid(scene.first))
            return pick(scene.name, scene.first, scene, true);
        if (scene.name === 'embarrassed')
            return say('follow-oops', scene, true);
        if (scene.tone < 0)
            return (tone < 0 || (tone === 0 && steps % 4 === 1) ? say('follow-bad', scene, true) : remark('follow-plain', scene));
        return tone > 0 || (JOY.has(scene.name) && tone === 0) ? say('follow-good', scene, true) : tone < 0 && !JOY.has(scene.name) ? say('follow-bad', scene, true) : remark('follow-plain', scene);
    }
    if (kind === 'plan') {
        stay(null, 0, (here?.steps ?? 0) + 1);
        return say('plan', null, true);
    }
    // No known subject, but a person or a feeling.
    if (!m.question || here) {
        if (m.person || (person && (0, understand_message_1.swearsAt)(m))) {
            stay(null, m.tone, (here?.steps ?? 0) + 1);
            return say(m.tone < 0 || (0, understand_message_1.swearsAt)(m) ? 'person-bad' : m.tone > 0 ? 'person-good' : 'person-plain', null, true);
        }
        if (feeling) {
            const first = !here || here.steps === 0;
            stay(null, -1, (here?.steps ?? 0) + 1);
            return say(first || here.tone >= 0 ? feeling[0] : 'follow-bad', null, true);
        }
        if (here) {
            const steps = here.steps + 1, tone = m.tone || here.tone;
            stay(null, tone, steps, here.advice);
            if (m.question)
                return answer();
            if (here.advice)
                return say('advice-more', null, true);
            if (funny)
                return say('follow-funny', null, true);
            return remark(m.tone > 0 ? 'follow-good' : m.tone < 0 || (tone < 0 && steps % 3 === 0) ? 'follow-bad' : steps % 2 ? 'go-on' : 'follow-plain');
        }
        // The first line of a story about themselves.
        if (size >= 2 && !m.question && !m.toHim && c.topic.cover < 0.5) {
            stay(null, m.tone, 1);
            return remark(m.tone < 0 ? 'follow-bad' : m.tone > 0 ? 'follow-good' : 'go-on');
        }
    }
    return null;
}
// A fixed topic answered instead: the subject is remembered, so the next line can go on from it.
function noteSubject(text, language, now) {
    const m = (0, understand_message_1.readMessage)(text, language);
    const running = (0, exports.threadAt)(now);
    if (m.scene)
        thread = { scene: m.scene, person: m.person, tone: m.scene.tone, steps: 1, advice: false, mixed: m.mixed, until: now + KEEP };
    else if (running) {
        running.until = now + KEEP;
        if (m.toHim && !running.scene)
            running.banter = true;
    }
    else if (m.toHim)
        thread = { scene: null, person: null, tone: 0, steps: 0, advice: false, banter: true, mixed: m.mixed, until: now + KEEP };
}
// Nothing matched. Honest about it: ask about the subject they were on, or what a word means.
function didNotGet(text, c) {
    const m = (0, understand_message_1.readMessage)(text, c.language);
    const running = (0, exports.threadAt)(c.now);
    const mixed = m.mixed && c.random() < 0.4 && talk('ga-nyambung').mixed.length;
    const word = m.content.length === 1 && /^[a-z]{4,14}$/.test(m.content[0]) ? m.content[0] : undefined;
    const name = running?.scene ? 'ga-lanjut' : word && c.random() < 0.5 ? 'ga-arti' : 'ga-nyambung';
    const l = talk(name);
    return { pool: name, lines: mixed && l.mixed.length ? l.mixed : l[c.language], fill: { s: running?.scene?.label[c.language], x: word }, story: false };
}
exports.SCENES_BY_NAME = new Map(chat_replies_1.SCENE_LIST.map(s => [s.name, s]));
