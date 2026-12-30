"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STALE = exports.BEAT = void 0;
exports.createPresence = createPresence;
exports.desktopCommand = desktopCommand;
exports.launchDesktop = launchDesktop;
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const PLACES = ['home', 'out', 'claude'];
exports.BEAT = 5000;
exports.STALE = 15_000; // no heartbeat for this long = gone
const TRAVEL = 25_000; // time an app gets to start after he was sent out to it
const STAY = 20 * 60_000; // he stays at least this long before he moves by himself
const WANDER = 1 / 240; // chance per heartbeat after that: about 20 more minutes
const HERE = () => path.join(os.homedir(), '.alex-pet-presence');
const running = (pid) => { try {
    process.kill(pid, 0);
    return true;
}
catch (e) {
    return e.code === 'EPERM';
} };
function createPresence(place, { dir = HERE(), now = Date.now, alive = running, launch } = {}) {
    const other = place === 'home' ? 'out' : 'home';
    const file = (p) => path.join(dir, `${p}.json`);
    // The mod writes in place (its sessions share the file), so it can be caught half-written: then the last good reading counts.
    const last = {};
    const read = (p) => { try {
        return (last[p] = JSON.parse(fs.readFileSync(file(p), 'utf8')) ?? {});
    }
    catch (e) {
        return e.code === 'ENOENT' ? {} : last[p] ?? {};
    } };
    const me = { v: 1, pid: process.pid, beat: 0, showing: false, claim: read(place).claim, launch };
    let since = now();
    let graceUntil = 0;
    // A second terminal window writes the same file; the newer claim of the two counts.
    function refresh() {
        const c = read(place).claim;
        if (c && c.t > (me.claim?.t ?? 0))
            me.claim = c;
    }
    function write() {
        refresh();
        try {
            fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
            const temp = `${file(place)}.${process.pid}.tmp`;
            fs.writeFileSync(temp, JSON.stringify(me), { mode: 0o600 });
            fs.renameSync(temp, file(place));
        }
        catch { } // the next beat tries again
    }
    // Just after the computer slept both heartbeats are old; then only a missing process counts as gone.
    const isAlive = (o) => !!o.beat && (now() - o.beat < exports.STALE || now() < graceUntil) && (o.pid === undefined || alive(o.pid));
    const others = () => Object.fromEntries(PLACES.filter(p => p !== place).map(p => [p, read(p)]));
    const newest = (o) => [me.claim, ...Object.values(o).map(n => n.claim)].filter((c) => !!(c && Number.isFinite(c.t) && PLACES.includes(c.at))).sort((a, b) => b.t - a.t || (a.at === 'home' ? -1 : 1))[0];
    function where(notes = others()) {
        refresh();
        const up = (p) => p === place || isAlive(notes[p]);
        const left = up('home') ? 'home' : place; // everybody has to agree on this one
        const c = newest(notes);
        if (!c)
            return left;
        if (up(c.at))
            return c.at;
        // We sent him to an app that is not running. Home can wait with its door closed; out must open soon.
        const beat = notes[c.at].beat ?? 0;
        if (c === me.claim && (c.at === 'home' ? c.t > beat : c.at === 'out' && beat <= c.t && now() - c.t < TRAVEL))
            return c.at;
        return left;
    }
    function claim(at) {
        me.claim = { at, t: Math.max(now(), (newest(others())?.t ?? 0) + 1) };
        if (!me.beat)
            me.beat = now();
        write();
    }
    return {
        // Call about once a second.
        tick() {
            if (now() - me.beat < exports.BEAT)
                return;
            if (me.beat && now() - me.beat > exports.STALE)
                graceUntil = now() + exports.STALE;
            me.beat = now();
            write();
        },
        where,
        // Without a name: the other one of terminal and desktop.
        otherAlive: (p = other) => isAlive(read(p)),
        // True = he is here and nobody else is showing him.
        mayShow() {
            const o = others();
            return where(o) === place && !Object.values(o).some(n => n.showing && isAlive(n));
        },
        // Call with true just before he appears, with false once he is out of sight.
        setShowing(on) {
            if (on)
                since = now();
            me.showing = on;
            me.beat = now();
            write();
        },
        // Send him somewhere, or call him over.
        claim,
        // He is back here because Claude Code was closed. Without this the next session would take him away again.
        settle() {
            refresh();
            if (newest(others())?.at === 'claude')
                claim(place);
        },
        // Ask once per heartbeat while he is here and idle: does he feel like moving?
        restless: (random = Math.random) => isAlive(read(other)) && now() - since > STAY && random() < WANDER,
        close() {
            const mine = read(place).pid;
            if (mine !== undefined && mine !== process.pid && alive(mine))
                return; // another window still has him
            me.beat = 0;
            me.showing = false;
            write();
        },
    };
}
// ---------- starting the desktop app from the terminal ----------
// The desktop app leaves its own command in out.json, so it is known once it has been opened one time.
// In the Windows package Alex.exe sits next to the terminal folder. null = not installed.
function desktopCommand(dir = HERE()) {
    const ok = (l) => !!l && typeof l.command === 'string' && path.isAbsolute(l.command) && fs.existsSync(l.command);
    let known;
    try {
        known = JSON.parse(fs.readFileSync(path.join(dir, 'out.json'), 'utf8'))?.launch;
    }
    catch { }
    if (ok(known))
        return known;
    const beside = { command: path.join(__dirname, '..', '..', 'Alex.exe') };
    return process.platform === 'win32' && ok(beside) ? beside : null;
}
function launchDesktop({ dir = HERE(), run = spawn } = {}) {
    const found = desktopCommand(dir);
    if (!found)
        return false;
    try {
        const { ELECTRON_RUN_AS_NODE: _, ...env } = process.env;
        const child = run(found.command, found.args ?? [], { detached: true, stdio: 'ignore', env });
        child.on('error', () => { });
        child.unref();
        return true;
    }
    catch {
        return false;
    }
}
