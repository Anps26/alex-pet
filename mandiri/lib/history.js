"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mayKeep = exports.clearHistory = void 0;
exports.historyDir = historyDir;
exports.openHistory = openHistory;
// The chats with him, kept on this computer only. Append-only: one file per month, one line per message, so it stays fast however
// long it gets. Used by the desktop app; the terminal can use the same functions (see SCHEDULE.md, "Chat history").
// The lines are scrambled so that nobody reads along at a glance and a file search does not find them. That is NOT security:
// whoever has this file and this source can read it.
const ingatan_1 = require("./ingatan");
const jawaban_1 = require("./jawaban");
const fs = require('fs');
const os = require('os');
const path = require('path');
const FILE = /^(\d{4}-\d\d)\.chat$/; // nothing else in the folder is ever read or deleted
const LONGEST = 2000;
const CHUNK = 32 * 1024;
const KEY = Buffer.from('alexander maximus von schwartz the 3rd');
// The folder the desktop app has for its own data anyway.
function historyDir() {
    const home = os.homedir();
    const data = process.platform === 'darwin' ? path.join(home, 'Library', 'Application Support') : process.platform === 'win32' ? process.env.APPDATA || path.join(home, 'AppData', 'Roaming') : process.env.XDG_CONFIG_HOME || path.join(home, '.config');
    return path.join(data, 'Alex', 'chats');
}
const scramble = (b) => b.map((x, i) => x ^ KEY[i % KEY.length]);
const write = (m) => scramble(Buffer.from(JSON.stringify([m.t, m.who === 'you' ? 0 : 1, m.text]))).toString('base64');
function read(line) {
    try {
        const [t, who, text] = JSON.parse(scramble(Buffer.from(line, 'base64')).toString());
        return Number.isFinite(t) && typeof text === 'string' ? { t, who: who ? 'alex' : 'you', text } : null;
    }
    catch {
        return null;
    } // a broken line costs that one message
}
const monthOf = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
// The lines before byte `end`, last one first, reading only as much of the file as is asked for.
function* linesBefore(file, end) {
    const fd = fs.openSync(file, 'r');
    try {
        let at = Math.min(end, fs.fstatSync(fd).size);
        let stop = at;
        let rest = '';
        while (at > 0) {
            const size = Math.min(CHUNK, at);
            const part = Buffer.alloc(size);
            at -= size;
            fs.readSync(fd, part, 0, size, at);
            const lines = (part.toString('latin1') + rest).split('\n');
            rest = at > 0 ? lines.shift() : '';
            for (const line of lines.reverse()) {
                stop -= line.length;
                if (line)
                    yield { line, at: stop };
                stop--;
            }
        }
    }
    finally {
        fs.closeSync(fd);
    }
}
function openHistory(dir = historyDir()) {
    const months = () => {
        try {
            return fs.readdirSync(dir).map((f) => FILE.exec(f)?.[1]).filter(Boolean).sort().reverse();
        }
        catch {
            return [];
        }
    };
    return {
        // false = could not be written (disk full, no rights). Never throws: the chat goes on.
        add(who, text, t = Date.now()) {
            try {
                fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
                fs.appendFileSync(path.join(dir, `${monthOf(t)}.chat`), `${write({ t, who, text: text.slice(0, LONGEST) })}\n`, { mode: 0o600 });
                return true;
            }
            catch {
                return false;
            }
        },
        // The latest messages, or with `before` (from the page after it) the ones before those.
        page(before = null, count = 40) {
            const messages = [];
            for (const month of months()) {
                if (before && month > before.month)
                    continue;
                try {
                    for (const { line, at } of linesBefore(path.join(dir, `${month}.chat`), before?.month === month ? before.at : Infinity)) {
                        const m = read(line);
                        if (m)
                            messages.push(m);
                        if (messages.length >= count)
                            return { messages: messages.reverse(), before: { month, at } };
                    }
                }
                catch { } // just deleted, or not readable: on to the month before
            }
            return { messages: messages.reverse(), before: null };
        },
        // Everything, for good. false = something is still there.
        clear() {
            for (const month of months())
                try {
                    fs.unlinkSync(path.join(dir, `${month}.chat`));
                }
                catch { }
            return !months().length;
        },
    };
}
const clearHistory = () => openHistory().clear();
exports.clearHistory = clearHistory;
// The same promise as for the stories he remembers (ingatan.ts): danger, passwords and "between us" are never written down,
// and nothing at all after "stop remembering". Ask before he reads the message; his answer to it follows the same verdict.
const mayKeep = (text, memory, now) => !memory.mati && !(0, jawaban_1.sedangKrisis)(now) && !(0, jawaban_1.needsCare)(text, now) && (0, ingatan_1.bolehDicatat)(text);
exports.mayKeep = mayKeep;
