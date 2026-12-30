"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FADE = exports.adaLangit = exports.deskFrom = exports.malamkah = exports.NAMA_LATAR = exports.LATAR_SAH = void 0;
exports.latarOtomatis = latarOtomatis;
exports.kolomMeja = kolomMeja;
exports.gambarLatar = gambarLatar;
exports.taruhDia = taruhDia;
exports.pudar = pudar;
exports.LATAR_SAH = ['kamar', 'taman', 'kerja', 'atap', 'auto', 'polos'];
exports.NAMA_LATAR = {
    kamar: { id: 'kamar', en: 'bedroom' }, taman: { id: 'taman', en: 'garden' }, kerja: { id: 'meja kerja', en: 'desk' }, atap: { id: 'atap', en: 'rooftop' },
};
const malamkah = (jam) => jam < 6 || jam >= 18;
exports.malamkah = malamkah;
// Otomatis: ikut jam dan kegiatannya. `pesta` = malam tahun baru, ditonton dari atap. Tidur selalu di kamar; akhir pekan tidak ke meja kerja.
function latarOtomatis(kini, tidur, pesta = false) {
    const jam = kini.getHours();
    if (pesta && !tidur && (0, exports.malamkah)(jam))
        return 'atap';
    if (tidur || jam >= 22 || jam < 6)
        return 'kamar';
    if (jam >= 18)
        return 'atap';
    const libur = kini.getDay() === 0 || kini.getDay() === 6;
    return !libur && ((jam >= 9 && jam < 12) || (jam >= 13 && jam < 17)) ? 'kerja' : 'taman';
}
const W = (hex) => parseInt(hex.slice(1), 16);
const campur = (a, b, n) => [16, 8, 0].reduce((h, s) => h | (Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * n) << s), 0);
class Kuas {
    k;
    depan; // 1 = ada benda di depan langit, jadi awan dan bintang lewat di belakangnya
    menggambarLangit = false;
    mendung; // warna yang mencampuri langitnya waktu hujan
    kaca = []; // jendela yang ada di gambarnya
    tembus; // 1 = kaca yang tidak tertutup apa-apa
    constructor(lebar, tinggi, dari, mendung = null) { this.mendung = dari ? dari.mendung : mendung; this.tembus = dari ? dari.tembus : new Uint8Array(lebar * tinggi); this.k = { lebar, tinggi, px: dari ? dari.k.px.slice() : new Int32Array(lebar * tinggi) }; this.depan = dari ? dari.depan : new Uint8Array(lebar * tinggi); }
    titik(x, y, c) {
        x = Math.round(x);
        y = Math.round(y);
        if (x < 0 || y < 0 || x >= this.k.lebar || y >= this.k.tinggi)
            return;
        const p = y * this.k.lebar + x;
        if (this.menggambarLangit) {
            if (this.depan[p])
                return;
        }
        else {
            this.depan[p] = 1;
            this.tembus[p] = 0;
        }
        this.k.px[p] = c;
    }
    kotak(x, y, l, t, c) {
        const [x0, y0] = [Math.max(0, Math.round(x)), Math.max(0, Math.round(y))];
        const [x1, y1] = [Math.min(this.k.lebar, Math.round(x + l)), Math.min(this.k.tinggi, Math.round(y + t))];
        for (let j = y0; j < y1; j++)
            for (let i = x0; i < x1; i++)
                this.titik(i, j, c);
    }
    lonjong(x, y, rx, ry, c) {
        for (let j = Math.ceil(-ry); j <= ry; j++) {
            const n = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry + ry * 0.6))));
            this.kotak(Math.round(x) - n, Math.round(y) + j, 2 * n + 1, 1, c);
        }
    }
    bulat(x, y, r, c) {
        if (r < 1.2)
            this.kotak(x, y, Math.max(1, Math.round(r * 2)), Math.max(1, Math.round(r * 2)), c);
        else
            this.lonjong(x, y, Math.round(r), Math.round(r), c);
    }
    garis(x0, y0, x1, y1, c, tebal = 1) {
        const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
        for (let i = 0; i <= n; i++)
            this.kotak(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, tebal, 1, c);
    }
    // Cahaya lembut di sekitar satu titik. Digambar sebelum bendanya, jadi tidak menempel di atas pigura.
    cahaya(x, y, r, c, kuat) {
        const { lebar, tinggi, px } = this.k;
        for (let j = Math.max(0, Math.ceil(y - r)); j <= Math.min(tinggi - 1, y + r); j++)
            for (let i = Math.max(0, Math.ceil(x - r)); i <= Math.min(lebar - 1, x + r); i++) {
                const d = 1 - Math.hypot(i - x, j - y) / r;
                const p = j * lebar + i;
                if (d > 0 && !(this.menggambarLangit && this.depan[p]))
                    px[p] = campur(px[p], c, (Math.ceil(d * d * 24) / 24) * kuat);
            }
    }
    terang(x, y, l, t, c, n) {
        const { lebar, tinggi, px } = this.k;
        for (let j = Math.max(0, Math.round(y)); j < Math.min(tinggi, Math.round(y + t)); j++)
            for (let i = Math.max(0, Math.round(x)); i < Math.min(lebar, Math.round(x + l)); i++)
                px[j * lebar + i] = campur(px[j * lebar + i], c, n);
    }
    cap(x, y, gambar, warna) { gambar.forEach((b, j) => [...b].forEach((h, i) => { if (h !== ' ')
        this.titik(x + i, y + j, warna[h]); })); }
}
// Acak yang selalu sama untuk angka yang sama, supaya bintang dan jendela tidak berpindah-pindah.
const tebar = (n) => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const batas = (n, a, b) => Math.max(a, Math.min(b, n));
function jejer(dari, ke, sela, benda) {
    const muat = [];
    let pakai = sela;
    for (const b of benda)
        if (pakai + b[0] + sela <= ke - dari) {
            muat.push(b);
            pakai += b[0] + sela;
        }
    const jarak = (ke - dari - muat.reduce((n, b) => n + b[0], 0)) / (muat.length + 1);
    let x = dari + jarak;
    for (const [l, gambar] of muat) {
        gambar(Math.round(x));
        x += l + jarak;
    }
}
// ---------- langit ----------
function langit(g, sampai, atas, bawah, x = 0, y0 = 0, l = g.k.lebar) {
    const [a, b] = [W(atas), W(bawah)].map(c => (g.mendung === null ? c : campur(c, g.mendung, 0.7)));
    const luar = l === g.k.lebar;
    for (let y = 0; y < sampai; y++)
        g.kotak(x, y0 + y, l, 1, campur(a, b, Math.floor((y / Math.max(1, sampai - 1)) * 14) / 14));
    if (luar)
        g.depan.fill(0);
}
function bintang(g, sampai, f) {
    if (g.mendung !== null)
        return;
    g.menggambarLangit = true;
    const n = Math.round((g.k.lebar * sampai) / 85);
    for (let i = 0; i < n; i++) {
        const redup = (Math.floor(f / 8) + i) % 11 === 0;
        const [x, y, c] = [Math.floor(tebar(i * 7 + 1) * g.k.lebar), Math.floor(tebar(i * 7 + 2) * sampai), W(redup ? '#5c6896' : tebar(i * 7 + 3) > 0.75 ? '#ffe9b0' : '#c3cdf0')];
        g.titik(x, y, c);
        if (i % 23 === 5 && !redup)
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
                g.titik(x + dx, y + dy, W('#6f7cb0'));
    }
    g.menggambarLangit = false;
}
function bulan(g, x, y, r) {
    if (g.mendung !== null)
        return;
    g.cahaya(x, y, r * 4, W('#aeb9e6'), 0.4);
    g.bulat(x, y, r, W('#f3ecd0'));
    const c = W('#d8cfae');
    g.bulat(x - r * 0.35, y - r * 0.3, Math.max(0.5, r * 0.2), c);
    g.bulat(x + r * 0.4, y + r * 0.2, Math.max(0.5, r * 0.26), c);
    g.bulat(x - r * 0.1, y + r * 0.55, Math.max(0.4, r * 0.14), c);
}
function matahari(g, x, y, r) {
    if (g.mendung !== null)
        return;
    g.cahaya(x, y, r * 4, W('#fff4bd'), 0.75);
    g.bulat(x, y, r, W('#ffd95e'));
    g.bulat(x - r * 0.25, y - r * 0.25, r * 0.55, W('#ffe88f'));
}
function awan(g, x, y, k, bentuk, c, bawah) {
    const gumpal = [[[4, 0, 4], [9, -2, 5], [14, 0, 4], [18, 1, 2]], [[3, 1, 2], [7, -1, 4], [13, -1, 3]], [[3, 1, 3], [8, 0, 4], [14, -2, 5], [20, 0, 4], [25, 1, 2]]][bentuk % 3];
    const ujung = (gumpal.at(-1)[0] + 3) * k;
    for (const [dx, dy, r] of gumpal)
        g.lonjong(x + dx * k, y + dy * k, r * k * 1.1, r * k * 0.75, c);
    g.kotak(x, y + 1.6 * k, ujung, Math.max(1, 1.4 * k), bawah);
    g.kotak(x + k, y + 0.4 * k, ujung - 2 * k, Math.max(1, 1.4 * k), c);
}
function awanan(g, sampai, k, f, malam) {
    g.menggambarLangit = true;
    const l = g.k.lebar;
    const kelabu = (hex) => (g.mendung === null ? W(hex) : campur(W(hex), g.mendung, 0.65));
    const n = Math.max(2, Math.round(l / (34 * k)));
    for (let i = 0; i < n; i++) {
        const besar = k * (0.55 + tebar(i * 3 + 5) * 0.55);
        const jalan = Math.floor(f / (malam ? 26 : 12 + (i % 3) * 5));
        const x = ((Math.round((i + tebar(i * 3 + 6) * 0.7) * (l / n)) + jalan) % (l + 36 * k)) - 32 * k;
        awan(g, Math.round(x), Math.round(sampai * (0.12 + 0.78 * ((i * 0.618) % 1))), besar, i, kelabu(malam ? '#2b3560' : '#f9fdff'), kelabu(malam ? '#252e55' : '#dcebf4'));
    }
    g.menggambarLangit = false;
}
// ---------- benda di dalam ruangan ----------
function lantaiKayu(g, y, a, b, garis) {
    let [j, n] = [y, 0];
    while (j < g.k.tinggi) { // papan makin tebal ke depan
        const t = 2 + (n >> 1);
        g.kotak(0, j, g.k.lebar, t, W(n % 2 ? b : a));
        for (let x = (n * 13) % 29; x < g.k.lebar; x += 29 + n * 3)
            g.kotak(x, j, 1, t, W(garis));
        j += t;
        n++;
    }
}
const BUKU = { siang: ['#d9594c', '#3f7fb5', '#f0c04a', '#5d9a55', '#8a65b5', '#e98a4e', '#e9e0cc'], malam: ['#8a4a52', '#4a6a94', '#94814a', '#5a7a5a', '#6a5a8a', '#8c5f48', '#8f8aa0'] };
function buku(g, x, y, l, t, benih, m) {
    let i = x;
    for (let n = 0; i < x + l - 1; n++) {
        const tb = 1 + Math.round(tebar(benih + n * 3) * Math.max(1, t / 6));
        if (i + tb > x + l)
            break;
        const acak = tebar(benih + n * 3 + 1);
        if (acak < 0.1) {
            i += tb + 1;
            continue;
        }
        const h = Math.max(2, Math.round(t * (0.65 + acak * 0.35)));
        const c = W((m ? BUKU.malam : BUKU.siang)[Math.floor(tebar(benih + n * 3 + 2) * 7)]);
        g.kotak(i, y - h, tb, h, c);
        if (h > 5)
            g.kotak(i, y - h + 1, tb, 1, campur(c, 0xffffff, 0.3));
        i += tb;
    }
}
function tanaman(g, x, y, k, m, jenis) {
    const c = (d, n) => W(m ? n : d);
    const [pot, bibir] = [c('#d98a5a', '#7d5248'), c('#eba877', '#946357')];
    const pt = Math.max(3, Math.round(5 * k));
    const [daun, terang] = [c('#3f8f4a', '#2b6650'), c('#68b660', '#3d8064')];
    if (jenis === 0)
        for (let i = -4; i <= 4; i++) { // daun panjang melengkung
            const tg = (13 - Math.abs(i) * 1.3) * k;
            for (let n = 0; n <= tg; n++)
                g.kotak(x + i * k * 1.3 * Math.pow(n / tg, 1.6), y - pt - n, Math.max(1, k * (1 - n / tg / 1.3)), 1, i % 2 ? terang : daun);
        }
    else if (jenis === 1) {
        g.lonjong(x, y - pt - 4 * k, 5 * k, 4.5 * k, daun);
        g.lonjong(x - 2 * k, y - pt - 6 * k, 2.6 * k, 2.2 * k, terang);
        g.lonjong(x + 3 * k, y - pt - 3 * k, 1.6 * k, 1.4 * k, terang);
    }
    else { // kaktus
        g.kotak(x - k, y - pt - 9 * k, 2.4 * k, 9 * k, daun);
        g.kotak(x - 3.4 * k, y - pt - 6 * k, 1.4 * k, 3 * k, daun);
        g.kotak(x - 3 * k, y - pt - 4 * k, 3 * k, 1.2 * k, daun);
        g.kotak(x + 2 * k, y - pt - 7 * k, 1.4 * k, 3 * k, daun);
        g.kotak(x + k, y - pt - 5 * k, 2 * k, 1.2 * k, daun);
        g.kotak(x - k, y - pt - 9 * k, Math.max(1, k * 0.6), 9 * k, terang);
    }
    for (let j = 0; j < pt; j++) {
        const n = Math.round((3.4 - (j / pt) * 1.1) * k);
        g.kotak(x - n, y - pt + j, n * 2 + 1, 1, pot);
    }
    g.kotak(x - Math.round(3.9 * k), y - pt, Math.round(3.9 * k) * 2 + 1, Math.max(1, Math.round(k)), bibir);
}
function jendela(g, x, y, l, t, m, bingkai, gelap, luar, k) {
    const b = Math.max(1, Math.round(k));
    g.kotak(x - b, y - b, l + 2 * b, t + 2 * b, bingkai);
    langit(g, t, m ? '#141b3c' : '#7cc0e2', m ? '#37406e' : '#d8eff2', x, y, l);
    const [cx, cy, r] = [x + l * 0.74, y + t * 0.27, Math.max(1, Math.min(l, t) * 0.11)];
    if (g.mendung === null)
        g.bulat(cx, cy, r, W(m ? '#f3ecd0' : '#ffe08a'));
    if (g.mendung !== null) { /* langitnya tertutup */ }
    else if (m)
        for (let i = 0; i < (l * t) / 110; i++)
            g.titik(x + 1 + Math.floor(tebar(i + 301) * (l - 2)), y + 1 + Math.floor(tebar(i + 351) * t * 0.55), W('#c3cdf0'));
    else {
        g.kotak(x + l * 0.12, y + t * 0.3, l * 0.3, Math.max(1, k), W('#f7fcff'));
        g.kotak(x + l * 0.18, y + t * 0.3 - k, l * 0.16, Math.max(1, k), W('#f7fcff'));
    }
    for (let i = 0; i < l;) {
        if (luar === 'bukit') {
            const h = Math.round(t * (0.2 + 0.07 * Math.sin(i / (3.5 * k)) + 0.05 * Math.sin(i / (1.7 * k) + 1)));
            g.kotak(x + i, y + t - h, 1, h, W(m ? '#1f3a45' : '#86c08f'));
            i++;
        }
        else {
            const lb = Math.min(l - i, 3 + Math.floor(tebar(i + 401) * 4 * k));
            const h = Math.round(t * (0.18 + tebar(i + 431) * 0.34));
            g.kotak(x + i, y + t - h, lb, h, W(i % 2 ? (m ? '#1c2145' : '#93abc0') : m ? '#23294f' : '#a5bbcd'));
            for (let j = y + t - h + 1; j < y + t - 1; j += 2)
                for (let q = x + i + 1; q < x + i + lb - 1; q += 2)
                    if (tebar(q * 13 + j * 7) > 0.5)
                        g.titik(q, j, W(m ? '#e2b765' : '#dbe8f0'));
            i += lb;
        }
    }
    g.kaca.push({ x, y, l, t });
    for (let j = Math.max(0, Math.round(y)); j < Math.min(g.k.tinggi, y + t); j++)
        g.tembus.fill(1, j * g.k.lebar + Math.max(0, Math.round(x)), j * g.k.lebar + Math.max(0, Math.min(g.k.lebar, Math.round(x + l))));
    g.kotak(x + l / 2 - b / 2, y, b, t, bingkai);
    g.kotak(x, y + t * 0.45, l, b, bingkai);
    g.kotak(x - 2 * b, y + t + b, l + 4 * b, b, bingkai);
    g.kotak(x - 2 * b, y + t + 2 * b, l + 4 * b, 1, gelap);
}
function gorden(g, x, y, l, t, a, b, k) {
    for (let i = 0; i < l; i++)
        g.kotak(x + i, y, 1, t - (Math.floor(i / Math.max(1, k)) % 3 === 2 ? 1 : 0), Math.floor(i / Math.max(1, k)) % 3 === 1 ? b : a);
}
function pigura(g, x, y, l, t, m, isi) {
    const c = (d, n) => W(m ? n : d);
    g.kotak(x, y, l, t, c('#7a4a35', '#6b5a80'));
    g.kotak(x + 1, y + 1, l - 2, t - 2, isi === 'gunung' ? c('#bfe3ee', '#39446f') : c('#f2e3bf', '#4a4f78'));
    const [cx, cy, u] = [x + (l - 1) / 2, y + (t - 1) / 2, Math.min(l, t) / 9];
    if (isi === 'ikan') {
        const w = c('#d9694f', '#8fa3d6');
        g.lonjong(cx - u * 0.6, cy, 2.6 * u, 1.6 * u, w);
        for (let i = 0; i <= 2 * u; i++)
            g.kotak(cx + 1.8 * u + i, cy - i * 0.8, 1, i * 1.6 + 1, w);
        g.titik(cx - 2 * u, cy - u * 0.4, c('#3a2a2a', '#20264a'));
    }
    else if (isi === 'gunung')
        for (const [p, h, w] of [[0.35, 0.62, c('#7f98b5', '#59659a')], [0.7, 0.42, c('#5f7d99', '#46517f')]])
            for (let j = 0; j < (t - 2) * h; j++) {
                const n = Math.min(j * 0.8, l * 0.4);
                g.kotak(Math.max(x + 1, x + l * p - n), y + t - 1 - (t - 2) * h + j, Math.min(n * 2 + 1, x + l - 1 - Math.max(x + 1, x + l * p - n)), 1, j < 1.5 * u ? c('#ffffff', '#a9b3da') : w);
            }
    else {
        const w = c('#a8835e', '#8d84a8');
        g.lonjong(cx, cy + u, 2.6 * u, 1.8 * u, w);
        g.bulat(cx - 1.6 * u, cy - u, u, w);
        g.bulat(cx + 1.6 * u, cy - u, u, w);
        g.titik(cx - u, cy + u * 0.6, c('#3a2a2a', '#20264a'));
        g.titik(cx + u, cy + u * 0.6, c('#3a2a2a', '#20264a'));
    }
}
function jamDinding(g, x, y, r, m) {
    g.bulat(x, y, r, W(m ? '#6b5a80' : '#7a4a35'));
    g.bulat(x, y, r - Math.max(1, r * 0.22), W(m ? '#b9b4d2' : '#fffaf0'));
    const c = W(m ? '#2a2747' : '#4a3328');
    g.garis(x, y, x, y - r * 0.55, c);
    g.garis(x, y, x + r * 0.4, y + r * 0.2, c);
}
function rakBuku(g, x, y, l, t, k, m, benih) {
    const c = (d, n) => W(m ? n : d);
    const b = Math.max(1, Math.round(k));
    const [kayu, dalam] = [c('#8a5a3c', '#54404f'), c('#6d452f', '#3b2d40')];
    g.kotak(x, y, l, t, kayu);
    const n = Math.max(2, Math.round((t - b) / (9 * k)));
    const h = (t - b) / n;
    for (let i = 0; i < n; i++) {
        const [ax, ay, al, at] = [x + b, Math.round(y + b + i * h), l - 2 * b, Math.round(y + b + (i + 1) * h) - b - Math.round(y + b + i * h)];
        g.kotak(ax, ay, al, at, dalam);
        const isi = (i * 2 + benih) % 5;
        if (isi === 1 && at >= 7) {
            tanaman(g, ax + al * 0.22, ay + at, Math.min(k * 0.55, at / 13), m, 1);
            buku(g, ax + al * 0.48, ay + at, al * 0.5, at - 1, benih + i * 97, m);
        }
        else if (isi === 3) { // kotak dan bola
            g.kotak(ax + 1, ay + at * 0.4, al * 0.42, at * 0.6 + 0.5, c('#d9ae7b', '#7c6656'));
            g.kotak(ax + 1 + al * 0.17, ay + at * 0.4, al * 0.08, at * 0.6 + 0.5, c('#c18f59', '#665246'));
            g.bulat(ax + al * 0.7, ay + at - 1 - at * 0.25, at * 0.25, c('#e0604a', '#8a4a52'));
        }
        else
            buku(g, ax, ay + at, al, at - 1, benih + i * 97, m);
    }
}
const skala = (g, l, t, ikut = 0.8) => { const n = Math.min(g.k.lebar / l, g.k.tinggi / t); return batas(n > 1 ? 1 + (n - 1) * ikut : n, 0.5, 2.4); };
function kamar(g, m) {
    const { lebar: l, tinggi: t } = g.k;
    const k = skala(g, 84, 44, 0.52);
    const s = (n) => Math.max(1, Math.round(n * k));
    const c = (d, n) => W(m ? n : d);
    const lantai = t - Math.round(batas(t * 0.17, 5, 17));
    const plafon = t < 30 ? 1 : s(2);
    const panel = lantai - s(8);
    // Dinding: kertas bergaris, panel di bawah, dan lis di atas.
    for (let y = 0; y < lantai; y++)
        g.kotak(0, y, l, 1, campur(c('#c4897a', '#262343'), c('#d49d8a', '#353054'), Math.floor((y / lantai) * 6) / 6));
    for (let x = 4; x < l; x += 9)
        g.terang(x, 0, 2, lantai, 0xffffff, m ? 0.035 : 0.09);
    for (let y = plafon + 5, i = 0; y < panel - 1; y += 8, i++)
        for (let x = i % 2 ? 0 : 9; x < l; x += 18)
            g.titik(x, y, c('#e3b3a1', '#433d66'));
    const tidurX = l - s(33);
    const lampuX = tidurX - s(6);
    const lampuY = lantai - s(12);
    if (m)
        g.cahaya(lampuX, lampuY, s(24), W('#ffb95e'), 0.55);
    g.kotak(0, panel, l, lantai - panel, c('#ecd6c3', '#413b63'));
    for (let x = s(3); x < l; x += s(12)) {
        g.kotak(x, panel + s(2), s(9), lantai - panel - s(4), c('#e0c5af', '#3a3459'));
        g.kotak(x, panel + s(2), s(9), 1, c('#cfae96', '#322d4e'));
    }
    if (m)
        g.cahaya(lampuX, lampuY + s(6), s(16), W('#ffb95e'), 0.3);
    g.kotak(0, panel, l, Math.max(1, s(1)), c('#fff3e6', '#5a5380'));
    g.kotak(0, lantai - s(1), l, s(1), c('#fff3e6', '#5a5380'));
    g.kotak(0, 0, l, plafon, c('#fff3e6', '#4d4672'));
    g.kotak(0, plafon, l, 1, c('#dcbba8', '#1f1c38'));
    lantaiKayu(g, lantai, m ? '#3d2f3d' : '#94624a', m ? '#372a38' : '#875840', m ? '#2b2030' : '#6f4633');
    // Jendela besar di kiri dengan gorden sampai hampir ke lantai.
    const [jx, jl] = [s(9), s(22)];
    const jy = plafon + s(t < 30 ? 2 : 6);
    const jt = Math.max(6, panel - s(4) - jy);
    if (t - lantai > 5)
        for (let j = 0; j < t - lantai; j++)
            g.terang(jx + j * 1.4, lantai + j, jl * 0.95, 1, m ? W('#8fa4e6') : W('#fff0bd'), m ? 0.13 : 0.22); // cahayanya di lantai
    jendela(g, jx, jy, jl, jt, m, c('#fffaf0', '#8f86b5'), c('#d8c2ae', '#5f5885'), 'bukit', k);
    const [ga, gb] = [c('#5f8f9b', '#5b4a86'), c('#4f7d8a', '#4d3e74')];
    gorden(g, jx - s(6), jy - s(2), s(6), Math.min(jt + s(10), lantai - 1 - jy + s(2)), ga, gb, k);
    gorden(g, jx + jl, jy - s(2), s(6), Math.min(jt + s(10), lantai - 1 - jy + s(2)), ga, gb, k);
    g.kotak(jx - s(7), jy - s(3), jl + s(14), s(1), c('#7a4a35', '#8a7cb5'));
    // Kasur, meja kecil, dan lampu di kanan.
    const [kayu, kayuGelap] = [c('#7a4a35', '#54394a'), c('#613827', '#432d3d')];
    g.kotak(l - s(4), lantai - s(14), s(4), s(19), kayu);
    g.kotak(l - s(4), lantai - s(14), s(1), s(19), kayuGelap);
    g.kotak(tidurX, lantai - s(5), s(2), s(10), kayu);
    g.kotak(tidurX + s(2), lantai - s(3), s(27), s(6), c('#f7eee2', '#8d88b8'));
    g.kotak(tidurX + s(2), lantai - s(6), s(18), s(9), c('#4f8fa8', '#3e5a8f'));
    for (let i = 0; i < 4; i++)
        g.kotak(tidurX + s(4) + i * s(4.5), lantai - s(6), s(1.6), s(9), c('#66a9c1', '#4a6aa4'));
    g.kotak(tidurX + s(18), lantai - s(6), s(3), s(9), c('#ffffff', '#a6a1cf'));
    g.lonjong(l - s(8), lantai - s(6), s(4), s(2.6), c('#ffffff', '#b5b0da'));
    g.kotak(tidurX + s(1), lantai + s(3), l - tidurX - s(2), s(2), kayu);
    g.kotak(lampuX - s(5), lantai - s(5), s(10), s(8), c('#94603f', '#4a3344'));
    g.kotak(lampuX - s(5), lantai - s(5), s(10), s(1), c('#ab7450', '#5f4456'));
    g.kotak(lampuX - s(4), lantai - s(2), s(8), s(3), c('#7f5034', '#3a2736'));
    g.kotak(lampuX - s(1) / 2, lantai - s(1), s(1), s(1), c('#e6c06a', '#caa25a'));
    g.kotak(lampuX - s(1) / 2, lantai - s(9), s(1), s(4), c('#caa25a', '#a88848'));
    for (let j = 0; j < s(5); j++) {
        const n = Math.round(1.6 * k + (j * 2.4) / 5);
        g.kotak(lampuX - n, lantai - s(13) + j, n * 2 + 1, 1, c('#f3c46b', j > s(3) ? '#ffe9b0' : '#ffd98a'));
    }
    // Di atas kasur: rak dan pigura.
    const rakY = Math.round(plafon + (lantai - s(14) - plafon) * 0.62);
    if (rakY - plafon > s(10)) {
        g.kotak(tidurX + s(6), rakY, s(24), s(1), kayu);
        g.kotak(tidurX + s(8), rakY + s(1), s(1), s(2), kayuGelap);
        g.kotak(tidurX + s(26), rakY + s(1), s(1), s(2), kayuGelap);
        buku(g, tidurX + s(8), rakY, s(11), s(6), 71, m);
        tanaman(g, tidurX + s(25), rakY, k * 0.55, m, 1);
        if (rakY - plafon > s(24))
            pigura(g, tidurX + s(9), plafon + s(8), s(15), s(10), m, 'gunung');
    }
    // Di tengah: benda yang berbeda-beda, sebanyak yang muat.
    const dekat = lantai + s(2);
    const lega = panel - plafon;
    jejer(jx + jl + s(6), lampuX - s(5), s(4), [
        [s(24), x => {
                if (lega > s(16))
                    pigura(g, x + s(4), Math.round(plafon + (lantai - s(12) - plafon) * 0.42), s(15), s(10), m, 'ikan');
                g.kotak(x, lantai - s(9), s(24), s(10), c('#a86f4a', '#5a4052'));
                g.kotak(x - s(1), lantai - s(10), s(26), s(1), c('#c08659', '#6e5064'));
                for (const [a, b] of [[1, 8], [12, 8], [1, 4], [12, 4]]) {
                    g.kotak(x + s(a), lantai - s(b), s(11), s(3), c('#94603f', '#4a3344'));
                    g.kotak(x + s(a + 5), lantai - s(b) + s(1), s(1.5), s(1), c('#e6c06a', '#a88848'));
                }
                g.kotak(x + s(1), lantai + s(1), s(2), s(1), kayuGelap);
                g.kotak(x + s(21), lantai + s(1), s(2), s(1), kayuGelap);
                tanaman(g, x + s(20), lantai - s(10), k * 0.5, m, 2);
                buku(g, x + s(3), lantai - s(10), s(7), s(4), 41, m);
            }],
        [s(14), x => { if (lega > s(26))
                jamDinding(g, x + s(7), Math.round(plafon + s(9)), s(4.5), m); tanaman(g, x + s(7), dekat, k * 1.05, m, 0); }],
        [s(21), x => rakBuku(g, x, Math.max(plafon + s(4), lantai - s(34)), s(21), Math.min(s(35), lantai + s(1) - plafon - s(4)), k, m, 12)],
        [s(26), x => {
                const [a, b] = [c('#d9a441', '#7d6549'), c('#c08a30', '#68533e')];
                if (lega > s(16))
                    pigura(g, x + s(7), Math.round(plafon + (lantai - s(16) - plafon) * 0.4), s(12), s(12), m, 'pika');
                g.kotak(x + s(3), lantai - s(14), s(20), s(12), a);
                g.kotak(x + s(5), lantai - s(12), s(16), s(8), b);
                g.kotak(x, lantai - s(8), s(5), s(9), a);
                g.kotak(x + s(21), lantai - s(8), s(5), s(9), a);
                g.kotak(x + s(5), lantai - s(5), s(16), s(4), a);
                g.kotak(x + s(5), lantai - s(1), s(16), s(2), b);
                g.kotak(x + s(1), lantai + s(1), s(2), s(2), kayuGelap);
                g.kotak(x + s(23), lantai + s(1), s(2), s(2), kayuGelap);
            }],
        [s(24), x => {
                const y = Math.max(plafon + s(3), lantai - s(32));
                g.kotak(x, y, s(24), lantai + s(1) - y, c('#a86f4a', '#5a4052'));
                g.kotak(x - s(1), y, s(26), s(1.5), c('#c08659', '#6e5064'));
                for (const a of [2, 13]) {
                    g.kotak(x + s(a), y + s(4), s(9), lantai - y - s(5), c('#94603f', '#4a3344'));
                    g.kotak(x + s(a === 2 ? 9 : 13.5), y + (lantai - y) / 2, s(1), s(3), c('#e6c06a', '#a88848'));
                }
            }],
    ]);
    // Karpet, di bawah kakinya.
    if (t - lantai >= 6) {
        const [rx, ry] = [Math.min(l * 0.3, s(48)), (t - lantai) * 0.33];
        g.lonjong(l * 0.46, t - ry - 2, rx, ry, c('#e8d2b0', '#5b5280'));
        g.lonjong(l * 0.46, t - ry - 2, rx - 3, ry - 1, c('#c9705c', '#4a4270'));
        g.lonjong(l * 0.46, t - ry - 2, rx * 0.72, Math.max(1, ry * 0.5), c('#dd8f74', '#5b5280'));
    }
    // Lampu hias menjuntai di langit-langit.
    if (t < 38)
        return () => { };
    const bentang = Math.max(1, Math.round(l / (46 * Math.sqrt(k))));
    const kabel = (x) => { const p = ((x / l) * bentang) % 1; return plafon + 1 + s(5) * 4 * p * (1 - p); };
    for (let x = 0; x < l; x++)
        g.titik(x, kabel(x), c('#8a5a4a', '#1a1733'));
    return (a, f) => { for (let x = 3, i = 0; x < l; x += 7, i++) {
        const nyala = (Math.floor(f / 5) + i) % 4;
        const w = W((m ? ['#ffd97a', '#ff9d8a', '#8fd6e8', '#c9a8f0'] : ['#ffe9ad', '#f7b8a8', '#bfe2ea', '#dcc8ee'])[i % 4]);
        const y = Math.round(kabel(x)) + 1;
        if (m && nyala)
            a.cahaya(x, y, 5, w, 0.35);
        a.kotak(x, y, 1, 2, m && !nyala ? campur(w, W('#262343'), 0.55) : w);
    } };
}
// Kolom badannya (40 lebar) supaya pas di depan monitor, untuk kanvas selebar dan setinggi itu.
function kolomMeja(lebar, tinggi) {
    const s = (n) => Math.max(1, Math.round(n * skala({ k: { lebar, tinggi } }, 84, 44, 0.52)));
    return batas(lebar - s(44) + s(8) + (s(21) >> 1) - 15, 0, Math.max(0, lebar - 40));
}
// The column where the desk begins: his own bed and sofa stay left of it.
const deskFrom = (lebar, tinggi) => lebar - Math.round(44 * skala({ k: { lebar, tinggi } }, 84, 44, 0.52));
exports.deskFrom = deskFrom;
function kerja(g, m) {
    const { lebar: l, tinggi: t } = g.k;
    const k = skala(g, 84, 44, 0.52);
    const s = (n) => Math.max(1, Math.round(n * k));
    const c = (d, n) => W(m ? n : d);
    const lantai = t - Math.round(batas(t * 0.15, 5, 15));
    const plafon = t < 30 ? 1 : s(2);
    for (let y = 0; y < lantai; y++)
        g.kotak(0, y, l, 1, campur(c('#77a196', '#182736'), c('#90b8aa', '#243a4b'), Math.floor((y / lantai) * 6) / 6));
    for (let y = plafon + 6; y < lantai; y += 7)
        g.terang(0, y, l, 1, 0xffffff, m ? 0.04 : 0.12);
    const mx = l - s(44);
    const meja = lantai - s(9);
    const lampuX = l - s(8);
    const layarX = mx + s(8);
    if (m) {
        g.cahaya(layarX + s(10), meja - s(8), s(24), W('#5fb4ea'), 0.32);
        g.cahaya(lampuX - s(3), meja - s(6), s(17), W('#ffc870'), 0.5);
    }
    g.kotak(0, 0, l, plafon, c('#eef5ee', '#33475a'));
    g.kotak(0, plafon, l, 1, c('#5f8a7e', '#111d29'));
    g.kotak(0, lantai - s(2), l, s(2), c('#eef5ee', '#35495a'));
    lantaiKayu(g, lantai, m ? '#33303a' : '#b58357', m ? '#2e2b35' : '#a8774d', m ? '#24222b' : '#8a5f3d');
    // Rak buku tinggi di kiri.
    const rakAtas = plafon + s(t < 30 ? 2 : 4);
    const rakL = s(24);
    rakBuku(g, s(3), rakAtas, rakL, lantai + s(1) - rakAtas, k, m, 5);
    // Di atas meja: papan catatan.
    const ruang = meja - s(17) - plafon;
    if (ruang > s(9)) {
        const [px, pt] = [mx + s(5), Math.min(s(16), ruang - s(3))];
        const py = Math.round(plafon + (ruang - pt) * 0.55);
        g.kotak(px, py, s(28), pt, c('#7a4f35', '#54404a'));
        g.kotak(px + s(1), py + s(1), s(26), pt - s(2), c('#d9ae7b', '#7d6551'));
        const w = [c('#ffe66d', '#b3a35c'), c('#8fdcf0', '#6f9aa8'), c('#ff9fb0', '#b3707c'), c('#ffffff', '#a39fb0')];
        for (const [i, [a, b]] of [[2.5, 0.16], [9, 0.3], [15.5, 0.12], [21, 0.34], [5, 0.6], [12, 0.62], [18, 0.58]].entries())
            if (py + pt * b + s(4) < py + pt - s(1)) {
                g.kotak(px + s(a), py + pt * b, s(4.5), s(4), w[i % 4]);
                g.kotak(px + s(a) + s(1), py + pt * b + s(1.5), s(2.5), 1, campur(w[i % 4], 0, 0.3));
                g.titik(px + s(a) + s(2), py + pt * b, c('#d9483c', '#8a3f45'));
            }
    }
    // Tengah.
    const lega = lantai - plafon;
    jejer(s(3) + rakL, mx, s(4), [
        [s(34), x => {
                const y = plafon + s(t < 30 ? 3 : 6);
                const jt = Math.max(6, lantai - s(14) - y);
                jendela(g, x + s(2), y, s(30), jt, m, c('#ffffff', '#5c7488'), c('#c4d6cc', '#30475a'), 'kota', k);
                g.kotak(x + s(1), y - s(2), s(32), s(2), c('#f3efe2', '#6d8292'));
                for (let j = 0; j < Math.min(s(5), jt / 3); j += 2)
                    g.kotak(x + s(2), y + j, s(30), 1, c('#f3efe2', '#6d8292')); // kerai
                g.kotak(x, lantai - s(8), s(34), s(9), c('#f1ead9', '#4b5a69'));
                g.kotak(x - s(1), lantai - s(9), s(36), s(1), c('#c98d5a', '#7a5642'));
                for (const a of [1, 12, 23]) {
                    g.kotak(x + s(a), lantai - s(7), s(10), s(7), c('#e2d9c3', '#404e5c'));
                    g.kotak(x + s(a + 4), lantai - s(6), s(2), s(1), c('#a99f88', '#64778a'));
                }
                tanaman(g, x + s(6), lantai - s(9), k * 0.5, m, 2);
            }],
        [s(14), x => { if (lega > s(34))
                jamDinding(g, x + s(7), plafon + s(9), s(5), m); tanaman(g, x + s(7), lantai + s(2), k * 1.1, m, 0); }],
        [s(30), x => {
                const y = Math.round(plafon + lega * 0.2);
                const pt = Math.min(s(20), lega * 0.55);
                g.kotak(x, y, s(30), pt, c('#8a95a0', '#4a5866'));
                g.kotak(x + s(1), y + s(1), s(28), pt - s(2), c('#fbfdfd', '#a9b6c0'));
                for (const [i, h] of [0.25, 0.42, 0.35, 0.6].entries())
                    g.kotak(x + s(4 + i * 4), y + pt - s(3) - pt * h, s(2.5), pt * h, [c('#3f7fb5', '#4a6a94'), c('#d9594c', '#8a4a52'), c('#f0c04a', '#94814a'), c('#5d9a55', '#5a7a5a')][i]);
                g.garis(x + s(21), y + s(5), x + s(26), y + s(5), c('#6b7a88', '#55636f'));
                g.garis(x + s(21), y + s(8), x + s(25), y + s(8), c('#6b7a88', '#55636f'));
                g.garis(x + s(21), y + s(11), x + s(26), y + s(11), c('#6b7a88', '#55636f'));
                g.kotak(x + s(3), y + pt, s(24), s(1), c('#6d7883', '#3b4854'));
                g.kotak(x + s(4), y + pt, s(1), lantai + s(1) - y - pt, c('#6d7883', '#3b4854'));
                g.kotak(x + s(25), y + pt, s(1), lantai + s(1) - y - pt, c('#6d7883', '#3b4854'));
            }],
        [s(30), x => {
                const [a, b] = [c('#e08a5a', '#75504a'), c('#cb7547', '#62433f')];
                if (lega > s(30)) {
                    pigura(g, x + s(2), plafon + s(9), s(12), s(9), m, 'gunung');
                    pigura(g, x + s(17), plafon + s(7), s(10), s(12), m, 'pika');
                }
                g.kotak(x + s(2), lantai - s(12), s(26), s(9), a);
                g.kotak(x, lantai - s(8), s(4), s(9), a);
                g.kotak(x + s(26), lantai - s(8), s(4), s(9), a);
                g.kotak(x + s(4), lantai - s(5), s(11), s(4), b);
                g.kotak(x + s(15.5), lantai - s(5), s(10.5), s(4), b);
                g.kotak(x + s(4), lantai - s(1), s(22), s(2), a);
            }],
    ]);
    // Meja kerja.
    const [atas, sisi, kaki] = [c('#d69a64', '#7a5642'), c('#a8703f', '#5a3d30'), c('#94603a', '#4c3329')];
    g.kotak(mx + s(27), meja + s(2), s(14), s(9), sisi);
    for (const a of [3, 6])
        g.kotak(mx + s(28), meja + s(a), s(12), s(2.4), kaki);
    g.kotak(mx + s(2), meja + s(2), s(2), s(9), kaki);
    g.kotak(mx, meja, s(44), s(2), atas);
    g.kotak(mx, meja + s(2), s(44), Math.max(1, s(0.6)), sisi);
    g.kotak(layarX, meja - s(15), s(21), s(13), W('#2a2f38'));
    g.kotak(layarX + s(1), meja - s(14), s(19), s(11), W('#12263a'));
    g.kotak(layarX + s(9), meja - s(2), s(3), s(2), W('#3b424d'));
    g.kotak(layarX + s(6), meja - s(0.6), s(9), s(0.6), W('#4a525e'));
    g.kotak(layarX + s(2), meja + 0, s(14), Math.max(1, s(0.7)), c('#e8ecf0', '#8c96a3'));
    const gelas = c('#ffffff', '#cfc6b8');
    const gx = mx + s(31);
    g.kotak(gx, meja - s(4), s(4), s(4), gelas);
    g.kotak(gx + s(4), meja - s(3), s(1), s(2), gelas);
    g.kotak(gx, meja - s(4), s(4), s(1), W('#5a3420'));
    g.kotak(mx + s(2), meja - s(1), s(5), s(1), c('#3f7fb5', '#4a6a94'));
    g.kotak(mx + s(2.4), meja - s(2), s(4), s(1), c('#f0c04a', '#94814a'));
    g.kotak(lampuX + s(1), meja - s(1), s(4), s(1), W('#454b57'));
    g.garis(lampuX + s(3), meja - s(1), lampuX + s(4), meja - s(6), W('#454b57'), s(0.7));
    g.garis(lampuX + s(4), meja - s(6), lampuX, meja - s(10), W('#454b57'), s(0.7));
    for (let j = 0; j < s(3.4); j++) {
        const n = Math.round(k + j);
        g.kotak(lampuX - s(1) - n, meja - s(11) + j, n * 2 + 1, 1, j >= s(3.4) - 1 && m ? W('#ffe6a8') : c('#e0604a', '#c0504a'));
    }
    // Yang bergerak: baris kode dan uap kopi.
    const kode = ['#7ee0a1', '#f7c86a', '#7fc8ff', '#e58fb0'].map(W);
    const tb = Math.max(1, Math.round(k * 0.8));
    return (a, f) => {
        for (let b = 0; (b + 1) * tb * 2 <= s(11) - 1; b++) {
            const n = b + Math.floor(f / 6);
            a.kotak(layarX + s(2) + Math.floor(tebar(n + 9) * 3) * tb * 2, meja - s(13.4) + b * tb * 2, Math.min(s(11), s(3) + tebar(n + 40) * s(9)), tb, kode[n % 4]);
        }
        for (let j = 0; j < s(5); j++)
            a.kotak(gx + s(2) + Math.round(Math.sin(j / k / 1.2 + f / 2) * k * 0.8), meja - s(5) - j, Math.max(1, k * 0.7), 1, campur(a.k.px[Math.max(0, Math.round(meja - s(5) - j)) * l + Math.min(l - 1, gx + s(2))], 0xffffff, (m ? 0.3 : 0.55) * (1 - j / s(6))));
    };
}
function pohon(g, x, y, tg, k, m, jenis) {
    const c = (d, n) => W(m ? n : d);
    const [batang, sisi] = [c('#8a5a3c', '#4a3a40'), c('#6f452e', '#3a2d34')];
    if (jenis === 'cemara') {
        g.kotak(x - k, y - tg * 0.15, 2.4 * k, tg * 0.15 + k, batang);
        for (let n = 0; n < 4; n++) {
            const [y0, h, lb] = [y - tg + (tg * 0.2 * n), tg * 0.32, (5 + n * 3) * k];
            for (let j = 0; j < h; j++) {
                const w = (lb * (j + 1)) / h;
                g.kotak(x - w, y0 + j, w * 2, 1, j > h - 2 * k ? c('#24603f', '#133129') : c('#2f7a4c', '#1a4537'));
                g.kotak(x - w, y0 + j, w * 0.5, 1, c('#419258', '#235a45'));
            }
        }
        return;
    }
    const [daun, terang, gelap] = jenis === 'apel' ? [c('#3f8f4a', '#1f5746'), c('#66b860', '#2f7259'), c('#2f7440', '#153c32')] : [c('#f2a7bd', '#75587f'), c('#ffd0dc', '#957199'), c('#d9839f', '#584369')];
    const r = tg * 0.3;
    const cy = y - tg + r * 1.05;
    for (let j = 0; j < tg * 0.62; j++) {
        const w = k * (1.6 + 1.5 * Math.pow(j / (tg * 0.62), 3));
        g.kotak(x - w, y - tg * 0.62 + j, w * 2, 1, batang);
        g.kotak(x + w * 0.3, y - tg * 0.62 + j, w * 0.7, 1, sisi);
    }
    g.garis(x, y - tg * 0.34, x - r * 0.9, cy + r * 0.5, batang, Math.max(1, k));
    g.garis(x, y - tg * 0.4, x + r * 0.9, cy + r * 0.4, sisi, Math.max(1, k));
    for (const [dx, dy, q] of [[-0.95, 0.35, 0.62], [0.95, 0.35, 0.62], [0, 0.5, 0.75]])
        g.lonjong(x + dx * r, cy + dy * r, q * r * 1.1, q * r, gelap);
    for (const [dx, dy, q] of [[0, -0.1, 0.92], [-0.85, 0.12, 0.6], [0.85, 0.1, 0.6], [-0.35, 0.35, 0.55], [0.45, 0.35, 0.5]])
        g.lonjong(x + dx * r, cy + dy * r, q * r * 1.1, q * r, daun);
    for (const [dx, dy, q] of [[-0.3, -0.5, 0.34], [0.45, -0.3, 0.24], [-0.95, 0, 0.26], [0.95, 0.02, 0.2], [0.05, 0.15, 0.2]])
        g.lonjong(x + dx * r, cy + dy * r, q * r * 1.2, q * r, terang);
    for (let i = 0; i < r * r * 0.35; i++) { // bintik daun
        const [a, q] = [tebar(i * 3 + 811) * 6.28, Math.sqrt(tebar(i * 3 + 812))];
        g.kotak(x + Math.cos(a) * q * r * 1.35, cy + r * 0.1 + Math.sin(a) * q * r * 0.85, Math.max(1, k * 0.7), 1, i % 3 ? gelap : terang);
    }
    if (jenis === 'apel')
        for (let i = 0; i < 9; i++) {
            const [a, q] = [i * 2.4, 0.3 + tebar(i + 911) * 0.6];
            g.bulat(x + Math.cos(a) * q * r * 1.3, cy + r * 0.15 + Math.sin(a) * q * r * 0.8, Math.max(0.5, k * 0.7), c('#e8504a', '#9a5560'));
        }
}
function semak(g, x, y, k, m, bunga) {
    const c = (d, n) => W(m ? n : d);
    for (const [dx, r] of [[-5, 3.4], [5, 3.2], [0, 4.6]]) {
        g.lonjong(x + dx * k, y - r * k * 0.7, r * k * 1.2, r * k, c('#3c8646', '#1c4f40'));
        g.lonjong(x + dx * k - k, y - r * k, r * k * 0.6, r * k * 0.45, c('#5aa956', '#2a6650'));
    }
    for (let i = 0; i < 7; i++)
        g.kotak(x + (tebar(i + 501) - 0.5) * 14 * k, y - (0.8 + tebar(i + 521) * 5) * k, Math.max(1, k), Math.max(1, k), W(bunga));
}
function taman(g, m) {
    const { lebar: l, tinggi: t } = g.k;
    const k = skala(g, 90, 44);
    const s = (n) => Math.max(1, Math.round(n * k));
    const c = (d, n) => W(m ? n : d);
    const tanah = t - Math.round(batas(t * 0.24, 6, 26));
    langit(g, tanah, m ? '#0f1532' : '#58a9d8', m ? '#34446f' : '#d6eef0');
    g.menggambarLangit = true;
    const [mx, my, mr] = [Math.round(l * 0.2), Math.max(s(5), Math.round(tanah * 0.24)), s(3.6)];
    if (m)
        bulan(g, mx, my, mr);
    else
        matahari(g, mx, my, mr);
    g.menggambarLangit = false;
    if (g.mendung === null)
        g.bulat(mx, my, mr, g.k.px[Math.min(t - 1, my) * l + mx]); // awan lewat di belakangnya
    if (m)
        bulan(g, mx, my, mr);
    else
        matahari(g, mx, my, mr);
    // Gunung, bukit, lalu deretan pohon jauh.
    const gelombang = (x, a, b, e) => Math.sin(x / (a * k) + e) * 0.6 + Math.sin(x / (b * k) + e * 2) * 0.4;
    for (let x = 0; x < l; x++) {
        const g1 = tanah * (0.3 + 0.1 * gelombang(x, 21, 9, 1));
        g.kotak(x, tanah - g1, 1, g1, c('#a3c9d6', '#26345c'));
        const g2 = tanah * (0.2 + 0.055 * gelombang(x, 17, 8, 3));
        g.kotak(x, tanah - g2, 1, g2, c('#8cc6a0', '#1f3a4a'));
        const g3 = s(6) + s(1.6) * gelombang(x, 5, 1.7, 5);
        g.kotak(x, tanah - g3, 1, g3, c('#6db07e', '#1a3340'));
    }
    // Rumah kecil di bukit.
    if (l >= 100) {
        const [x, y] = [Math.round(l * 0.4), Math.round(tanah - tanah * 0.17)];
        g.kotak(x, y - s(5), s(9), s(6), c('#f3e6cf', '#4c5578'));
        for (let j = 0; j < s(4); j++)
            g.kotak(x + s(4.5) - j * 1.5 - 1, y - s(9) + j, j * 3 + 2, 1, c('#c9604e', '#5a3f58'));
        g.kotak(x + s(2), y - s(3), s(2), s(2), W(m ? '#ffd97a' : '#8fc4dc'));
        g.kotak(x + s(5.5), y - s(3), s(2), s(4), c('#94603f', '#3a2d40'));
    }
    g.kotak(0, tanah, l, t - tanah, c('#64b45b', '#22503f'));
    for (let j = 0, y = tanah; y < t; j++) {
        const h = 2 + j * 2;
        g.kotak(0, y, l, h, campur(c('#6cbd61', '#275a47'), c('#479346', '#183d31'), Math.min(1, j / 4)));
        y += h;
    }
    // Pagar.
    const [pagar, pagarGelap] = [c('#fff6e3', '#5f698a'), c('#e3d5ba', '#4a5474')];
    const pw = Math.max(2, s(2));
    for (let x = 1; x < l; x += pw + s(3)) {
        g.kotak(x, tanah - s(6), pw, s(7), pagar);
        g.titik(x, tanah - s(6), c('#6db07e', '#1a3340'));
        if (pw > 2)
            g.titik(x + pw - 1, tanah - s(6), c('#6db07e', '#1a3340'));
    }
    g.kotak(0, tanah - s(4), l, s(1), pagarGelap);
    g.kotak(0, tanah - s(1.6), l, Math.max(1, s(0.7)), pagarGelap);
    // Jalan setapak dan rumput.
    for (let i = 0; i < (l * (t - tanah)) / 34; i++) {
        const x = Math.floor(tebar(i * 5 + 11) * l);
        const y = tanah + 2 + Math.floor(tebar(i * 5 + 12) * (t - tanah - 3));
        const h = 1 + Math.round(((y - tanah) / (t - tanah)) * k);
        g.kotak(x, y - h, 1, h + 1, c('#86d072', '#32705a'));
        g.titik(x + 1, y, c('#86d072', '#32705a'));
        if (i % 6 === 0) {
            const w = W((m ? ['#8f7fb8', '#a8a0c8', '#b58a9a', '#7f96c0'] : ['#ff8fa3', '#ffe27a', '#ffffff', '#b59af0'])[(i / 6) % 4]);
            g.titik(x - 1, y - h, w);
            g.titik(x + 1, y - h, w);
            g.titik(x, y - h - 1, w);
            g.titik(x, y - h + 1, w);
            g.titik(x, y - h, c('#f7a93b', '#c9b56e'));
        }
    }
    // Pohon besar di kanan, dari tanah sampai hampir ke atas layar.
    const dasar = tanah + s(4);
    const tg = Math.min(dasar - s(3), s(39));
    const px = l - Math.round(tg * 0.44) - s(1);
    g.lonjong(px, dasar + s(1), tg * 0.36, s(1.6), c('#4f9a4a', '#173a2f'));
    pohon(g, px, dasar + s(1), tg, k, m, 'apel');
    if (tg > 32) {
        const [ax, ay, by] = [px - Math.round(tg * 0.27), dasar - tg * 0.45, dasar - s(3)];
        g.kotak(ax, ay, 1, by - ay, c('#d9b98a', '#6b5a58'));
        g.kotak(ax + s(6), ay, 1, by - ay, c('#d9b98a', '#6b5a58'));
        g.kotak(ax - 1, by, s(6) + 3, s(1), c('#a86f4a', '#5a4052'));
    } // ayunan
    jejer(0, px - Math.round(tg * 0.42), s(5), [
        [s(16), x => pohon(g, x + s(8), tanah + s(2), Math.min(tanah * 0.62, s(24)), k * 0.8, m, 'cemara')],
        [s(16), x => semak(g, x + s(8), tanah + s(3), k, m, m ? '#a87f9a' : '#ff9fb8')],
        [s(24), x => {
                const [a, b] = [c('#b5794c', '#5a4350'), c('#8f5c38', '#443240')];
                const y = tanah + s(3);
                g.kotak(x + s(2), y - s(9), s(1.4), s(10), b);
                g.kotak(x + s(20), y - s(9), s(1.4), s(10), b);
                g.kotak(x, y - s(9), s(24), s(1.6), a);
                g.kotak(x, y - s(6.6), s(24), s(1.6), a);
                g.kotak(x - s(1), y - s(4), s(26), s(1.6), a);
            }],
        [s(26), x => pohon(g, x + s(13), tanah + s(3), Math.min(tanah * 0.75, s(27)), k * 0.8, m, 'sakura')],
        [s(8), x => {
                const y = tanah + s(3);
                const h = Math.min(tanah * 0.6, s(20));
                if (m)
                    g.cahaya(x + s(4), y - h, s(12), W('#ffd98a'), 0.5);
                g.kotak(x + s(4), y - h, s(1), h, W(m ? '#2c3350' : '#4a5563'));
                g.kotak(x + s(2.5), y - h - s(3), s(4), s(4), W(m ? '#ffe6a8' : '#fff3cf'));
                g.kotak(x + s(2), y - h - s(4), s(5), s(1), W(m ? '#2c3350' : '#4a5563'));
                g.kotak(x + s(3), y - s(1), s(3), s(1), W(m ? '#2c3350' : '#4a5563'));
            }],
        [s(18), x => semak(g, x + s(9), tanah + s(4), k * 1.2, m, m ? '#a8a27c' : '#ffe27a')],
    ]);
    return (a, f) => {
        if (m)
            bintang(a, tanah * 0.75, f);
        awanan(a, tanah * 0.62, k, f, m);
        if (m)
            for (let i = 0; i < l / 14; i++) {
                if ((Math.floor(f / 3) + i * 5) % 7 < 4)
                    a.kotak(tebar(i + 71) * l + Math.sin(f / 9 + i) * 3, tanah * 0.7 + tebar(i + 72) * (t - tanah * 0.75) + Math.cos(f / 7 + i) * 2, 1, 1, W('#e9f58a'));
            }
        else
            for (let i = 0; i < Math.max(1, l / 65); i++) { // kupu-kupu
                const x = Math.round(((i * 71 + 46 + f * 0.5) % (l + 10)) - 5);
                const y = Math.round(tanah - s(9) - (i % 3) * s(5) + 4 * Math.sin(f / 7 + i * 2));
                a.cap(x, y, f % 2 ? ['aa aa', 'aabaa', ' aba '] : [' a a ', ' aba ', '  b  '], { a: W(['#f0683c', '#7a5cd6', '#f0c04a'][i % 3]), b: W('#3a2a2a') });
            }
    };
}
function atap(g, m, own = false) {
    const { lebar: l, tinggi: t } = g.k;
    const k = skala(g, 90, 44);
    const s = (n) => Math.max(1, Math.round(n * k));
    const c = (d, n) => W(m ? n : d);
    const tepi = t - Math.round(batas(t * 0.2, 6, 20));
    langit(g, tepi, m ? '#0b1029' : '#62aadb', m ? '#4a3f6e' : '#fbe3c6');
    const [bx, by, br] = [l - Math.max(s(9), Math.round(l * 0.16)), Math.max(s(6), Math.round(tepi * 0.22)), s(4)];
    if (m)
        bulan(g, bx, by, br);
    else
        matahari(g, bx, by, br);
    // Tiga lapis kota: makin dekat makin gelap dan makin rendah.
    const kedipan = [];
    const lampu = [];
    const lapisan = [['#c3d3df', '#2e2f5c', 0.34, 0.24, 1.1], ['#a3bacd', '#23264d', 0.22, 0.22, 1.15], ['#7f9ab3', '#171a39', 0.12, 0.16, 1]];
    for (const [n, [d, mlm, dasar, beda, lebarnya]] of lapisan.entries()) {
        const w = c(d, mlm);
        for (let x = -Math.round(tebar(n + 5) * 6), i = 0; x < l; i++) {
            const b = n * 1000 + i * 5;
            const lb = Math.round((7 + tebar(b) * 8) * k * lebarnya);
            const tg = Math.round(tepi * (dasar + tebar(b + 1) * beda));
            const y = tepi - tg;
            const mode = tebar(b + 2);
            g.kotak(x, y, lb, tg, w);
            if (mode > 0.82) {
                g.kotak(x + lb * 0.45, y - s(5), Math.max(1, k * 0.6), s(5), w);
                kedipan.push([Math.round(x + lb * 0.45), y - s(5)]);
            }
            else if (mode > 0.62)
                g.kotak(x + lb * 0.2, y - s(2), lb * 0.6, s(2), w);
            else if (mode > 0.5)
                for (let j = 0; j < s(3); j++)
                    g.kotak(x + (lb * j) / s(3) / 2, y - 1 - j, lb * (1 - j / s(3)), 1, w);
            if (n)
                g.kotak(x, y, 1, tg, campur(w, 0xffffff, m ? 0.07 : 0.14));
            const [wl, wt] = k > 1.5 && n === 2 ? [2, 2] : [1, n && k > 1.5 ? 2 : 1];
            const padat = 0.45 + tebar(b + 3) * 0.35;
            for (let j = y + 2; j < tepi - 1; j += wt + 1 + (n === 0 ? 1 : 0))
                for (let q = x + 2; q + wl < x + lb; q += wl + 1 + (n === 0 ? 1 : 0)) {
                    const a = tebar(q * 31 + j * 17 + n);
                    if (a < padat)
                        continue;
                    const nyala = m ? (a > 0.9 ? '#ffe39a' : a > 0.78 ? '#e8b862' : n === 0 ? '#6a5f7c' : '#8f7358') : n === 2 ? '#c4d6e3' : n === 1 ? '#c9d8e4' : '#dbe6ee';
                    g.kotak(q, j, wl, wt, W(nyala));
                    if (m && n && a > 0.985)
                        lampu.push([q, j, w, W(nyala)]);
                }
            x += lb + (n === 2 ? s(1) : 0);
        }
        if (n === 0) { // menara tinggi, satu saja
            const [mx, puncak] = [Math.round(l * 0.36), Math.round(tepi * 0.16)];
            const tw = c('#b3c6d5', '#292b56');
            for (let y = puncak; y < tepi; y++) {
                const p = (y - puncak) / (tepi - puncak);
                const w2 = (0.4 + p * p * 5.5) * k;
                g.kotak(mx - w2, y, w2 * 2 + 1, 1, tw);
                if (w2 > 2.5 && y % 3)
                    g.kotak(mx - w2 + 1.4 * k * 0.7, y, w2 * 2 - 1.4 * k * 1.4, 1, campur(tw, c('#e6ecee', '#403a68'), 0.6));
            }
            g.lonjong(mx, puncak + (tepi - puncak) * 0.32, 3.4 * k, 1.3 * k, tw);
            g.kotak(mx - 3 * k, puncak + (tepi - puncak) * 0.32, 6 * k, 1, c('#e6f0f5', '#ffd97a'));
            kedipan.push([mx, puncak]);
        }
    }
    // Kabut tipis di kaki kota.
    for (let i = 0; i < 4; i++)
        g.terang(0, tepi - s(8) + i * s(2), l, s(8) - i * s(2), c('#fff0dc', '#4a4478'), 0.07);
    // Pembatas bata dan lantai atap.
    const bata = Math.max(3, Math.round((t - tepi) * 0.42));
    g.kotak(0, tepi - s(1.4), l, s(1.4), c('#f3e2cf', '#7a7396'));
    g.kotak(0, tepi, l, bata, c('#c0705a', '#5a3f55'));
    for (let y = 0, n = 0; y < bata; y += s(2), n++) {
        g.kotak(0, tepi + y + s(2) - 1, l, k > 1.4 ? 1 : 0, c('#a55a47', '#4a3348'));
        for (let x = n % 2 ? 0 : s(3); x < l; x += s(6)) {
            g.kotak(x, tepi + y, 1, Math.min(s(2), bata - y), c('#a55a47', '#46304a'));
            if (tebar(x * 7 + n) > 0.8)
                g.kotak(x + 1, tepi + y, s(6) - 1, Math.min(s(2) - (k > 1.4 ? 1 : 0), bata - y), c('#cd8069', '#664a62'));
        }
    }
    g.kotak(0, tepi + bata, l, t, c('#b5aca4', '#3a3a55'));
    g.kotak(0, tepi + bata, l, 1, c('#8f8780', '#2b2b45'));
    for (let y = tepi + bata + s(3), n = 0; y < t; y += s(4), n++) {
        g.kotak(0, y, l, 1, c('#a69d95', '#34344e'));
        for (let x = n % 2 ? s(6) : s(16); x < l; x += s(22))
            g.kotak(x, y, 1, s(4), c('#a69d95', '#34344e'));
    }
    // Benda di atap, berdiri di depan pembatasnya.
    const alas = tepi + bata + s(1);
    const besi = c('#6b6f7a', '#2c2f48');
    // Lampu untai di atas kepala, dari tiang ke tiang.
    const adaUntai = t >= 52;
    const bentang = Math.max(2, Math.round(l / s(52)));
    const untaiY = (x) => { const p = ((x / l) * bentang) % 1; return alas - s(27) + s(5) * 4 * p * (1 - p); };
    if (adaUntai) {
        for (let i = 1; i < bentang; i++)
            g.kotak((l * i) / bentang, alas - s(28), s(1), s(28), besi);
        for (let x = 0; x < l; x++)
            g.titik(x, untaiY(x), c('#5a5f6b', '#1b1d33'));
    }
    { // tandon air di kiri
        const x = s(3), y = alas - s(18);
        g.garis(x + s(2), alas - s(1), x + s(12), alas - s(6), besi);
        g.garis(x + s(2), alas - s(6), x + s(12), alas - s(1), besi);
        for (const a of [1, 7, 13])
            g.kotak(x + s(a), alas - s(8), s(1.2), s(8), besi);
        g.kotak(x, alas - s(8), s(15), s(1), besi);
        g.kotak(x + s(1), y, s(13), s(10), c('#4f9ac2', '#3f5f80'));
        g.kotak(x + s(2), y, s(2), s(10), c('#74b7d8', '#54789c'));
        g.kotak(x + s(12), y, s(2), s(10), c('#3f83a8', '#34506e'));
        for (const a of [3, 6.5])
            g.kotak(x + s(1), y + s(a), s(13), 1, c('#3f83a8', '#34506e'));
        for (let j = 0; j < s(3); j++)
            g.kotak(x + s(1) + j * 2, y - 1 - j, s(13) - j * 4, 1, c('#6bb4d8', '#4d7195'));
    }
    jejer(s(20), l - s(3), s(6), [
        ...(own ? [] : [[s(32), x => {
                    const y = alas - s(17);
                    for (const a of [0, 31])
                        g.kotak(x + s(a), y - s(1), s(1), s(18), besi);
                    for (let i = 0; i < s(31); i++)
                        g.titik(x + i, y + Math.sin((i / s(31)) * 3.14) * s(1.4), c('#f2f2f2', '#6d7090'));
                    for (const [a, w, h, d, n] of [[3, 6, 8, '#ff7a7a', '#a35a68'], [11, 7, 6, '#ffffff', '#a8a4c0'], [20, 4, 9, '#ffd25e', '#a08a58'], [25, 5, 7, '#58b0e0', '#4f7aa0']]) {
                        g.kotak(x + s(a), y + s(1), s(w), s(h), c(d, n));
                        g.kotak(x + s(a), y + s(1), s(1), s(h), campur(c(d, n), 0, 0.12));
                    }
                }]]),
        [s(18), x => {
                g.kotak(x, alas - s(9), s(18), s(9), c('#dfe3e6', '#555a78'));
                g.kotak(x, alas - s(9), s(18), s(1), c('#f5f7f8', '#6b7090'));
                g.bulat(x + s(6), alas - s(4), s(3), c('#9aa3ab', '#3a3e5a'));
                g.bulat(x + s(6), alas - s(4), s(1), besi);
                for (const a of [6.5, 4.5, 2.5])
                    g.kotak(x + s(11), alas - s(a), s(5), s(0.6), c('#9aa3ab', '#3a3e5a'));
            }],
        ...(own ? [] : [[s(12), x => {
                    g.kotak(x + s(6), alas - s(13), s(1), s(13), besi);
                    g.kotak(x + s(3), alas - s(1), s(7), s(1), besi);
                    for (let j = 0; j < s(8); j++) {
                        const w = Math.sin((j / s(8)) * 3.14) * s(3);
                        g.kotak(x + s(5) - w * 0.6, alas - s(17) + j, w + 1, 1, c('#f1f3f4', '#8388a6'));
                    }
                    g.garis(x + s(5), alas - s(13), x + s(1), alas - s(15), besi);
                }]]),
        [s(20), x => { tanaman(g, x + s(4), alas + s(1), k * 0.85, m, 0); tanaman(g, x + s(14), alas + s(1), k * 0.8, m, 1); }],
        [s(24), x => {
                const y = alas - s(20);
                g.kotak(x, y, s(24), s(20), c('#d9b79c', '#4a4058'));
                g.kotak(x - s(1), y - s(1), s(26), s(2), c('#f3e2cf', '#7a7396'));
                g.kotak(x + s(8), alas - s(14), s(9), s(14), c('#5d8a8f', '#33465e'));
                g.kotak(x + s(15), alas - s(7), s(1), s(1), W('#e6c06a'));
                g.kotak(x + s(11), alas - s(17), s(3), s(1.5), W(m ? '#ffe6a8' : '#fff3cf'));
            }],
    ]);
    // Lampu yang tertutup benda di atap tidak ikut berkedip.
    const tampak = lampu.filter(([x, y, , w]) => g.k.px[y * l + x] === w);
    const merah = kedipan.filter(([x, y]) => y < alas - s(19) || (x > s(20) && y < tepi - s(12)));
    return (a, f) => {
        if (m)
            bintang(a, tepi * 0.7, f);
        awanan(a, tepi * 0.5, k, f, m);
        for (const [i, [x, y]] of merah.entries())
            if ((Math.floor(f / 3) + i) % 4 === 0)
                a.kotak(x, y, Math.max(1, k * 0.7), Math.max(1, k * 0.7), W('#ff6a5a'));
        for (const [i, [x, y, w]] of tampak.entries())
            if ((Math.floor(f / 15) + i * 3) % 5 === 0)
                a.kotak(x, y, 1, 1, w);
        if (adaUntai)
            for (let x = 5; x < l; x += 9) {
                const y = Math.round(untaiY(x)) + 1;
                if (m)
                    a.cahaya(x, y + 1, 4, W('#ffcf7a'), 0.45);
                a.kotak(x, y, k > 1.5 ? 2 : 1, 2, W(m ? '#ffe39a' : '#fff6d8'));
            }
        if (m && g.mendung === null && f % 150 < 5) {
            const [x, y] = [l * (0.2 + 0.5 * tebar(Math.floor(f / 150) + 77)) + (f % 150) * 5, tepi * 0.08 + (f % 150) * 2.2];
            a.menggambarLangit = true;
            a.garis(x, y, x + 7, y + 3, W('#e8ecff'));
            a.menggambarLangit = false;
        } // bintang jatuh
    };
}
// Semua yang di luar ruangan digambar lewat `menggambarLangit`, jadi dari dalam kamar hanya terlihat di kacanya.
function hujan(a, bidang, terbuka, f, m) {
    const { lebar, tinggi, px } = a.k;
    const c = W(m ? '#9fb2dc' : '#eef6ff');
    for (const [b, q] of bidang.entries()) {
        const n = Math.min(110, Math.round((q.l * q.t) / (terbuka ? 75 : 22)));
        for (let i = 0; i < n; i++) {
            const benih = i * 3 + b * 1000 + 2001;
            const y = Math.floor(tebar(benih) * (q.t + 4) + f * (4 + (i % 3))) % (q.t + 4);
            for (let j = 0; j < 3; j++) {
                const [x1, y1] = [Math.round(q.x + ((tebar(benih + 1) * q.l + (q.t - y - j) * 0.25) % q.l)), Math.round(q.y + y - j)];
                const p = y1 * lebar + x1;
                if (x1 < 0 || x1 >= lebar || y1 < 0 || y1 >= tinggi || y1 >= q.y + q.t || y1 < q.y || (!terbuka && a.depan[p]))
                    continue;
                px[p] = campur(px[p], c, 0.5 - j * 0.12);
            }
        }
    }
}
// Satu kilat tiap kira-kira 26 detik: terang sekali lalu meredup pelan, hanya di sekitar petirnya. Sengaja tidak pernah berkedip beruntun.
const JARAK_PETIR = 130;
function petir(a, bidang, f) {
    const n = f % JARAK_PETIR;
    if (n >= 12)
        return;
    const ke = Math.floor(f / JARAK_PETIR);
    a.menggambarLangit = true;
    for (const q of bidang) {
        let [x, y] = [q.x + q.l * (0.2 + 0.6 * tebar(ke + 3001)), q.y];
        const kuat = 0.4 * (n === 0 ? 0.5 : 1 - n / 12);
        a.cahaya(x, y + q.t * 0.15, Math.min(q.l, q.t) * 0.6, W('#cdd6f5'), kuat);
        if (n < 5)
            for (let i = 0; i < 6; i++) {
                const [x1, y1] = [x + (tebar(ke * 7 + i + 3101) - 0.5) * q.t * 0.16, y + q.t * 0.09];
                a.garis(x, y, x1, y1, campur(W('#8f9cc8'), W('#fdf6d8'), 1 - n / 6));
                [x, y] = [x1, y1];
            }
    }
    a.menggambarLangit = false;
}
const WARNA_API = ['#ffd25e', '#ff7f8f', '#7fd8ff', '#b59af0', '#8fe6a4', '#ffb070'].map(W);
function kembangApi(a, bidang, f, ramai) {
    const { lebar, tinggi, px } = a.k;
    const titik = (x, y, c, n) => {
        const p = Math.round(y) * lebar + Math.round(x);
        if (x >= 0 && Math.round(x) < lebar && y >= 0 && Math.round(y) < tinggi && !a.depan[p])
            px[p] = campur(px[p], c, n);
    };
    const LAMA = 34;
    const banyak = ramai ? 6 : 3;
    for (const [b, q] of bidang.entries())
        for (let s = 0; s < banyak; s++) {
            const w = f + s * Math.round(LAMA / banyak) + b * 9;
            const [n, ke] = [w % LAMA, Math.floor(w / LAMA) * 13 + s * 5 + b * 101];
            const [x, y] = [q.x + q.l * (0.08 + 0.26 * tebar(ke + 4001) + ((s + ke) % 2) * 0.56), q.y + q.t * (0.2 + 0.16 * tebar(ke + 4002))]; // kiri-kanan bergantian, tidak di balik papan tahun
            const r = Math.min(q.l * 0.3, q.t * 0.3, 22) * (0.75 + 0.4 * tebar(ke + 4003));
            const c = WARNA_API[ke % WARNA_API.length];
            if (n < 7) {
                for (let j = 0; j < 3; j++)
                    titik(x, y + (q.t * 0.45 * (6 - n)) / 6 + j, W('#ffe6b0'), 0.8 - j * 0.25);
                continue;
            } // naik
            const u = (n - 7) / (LAMA - 13);
            if (u > 1)
                continue;
            const mekar = r * (1 - Math.pow(1 - u, 3));
            const sinar = r > 9 ? 14 : 8;
            // Jejak tiap percikan: ujungnya terang, pangkalnya memudar lebih dulu.
            for (let i = 0; i < sinar; i++)
                for (let j = Math.round(mekar * (0.25 + 0.6 * u)); j <= mekar; j++) {
                    const sudut = (i / sinar) * Math.PI * 2 + ke;
                    const ujung = j / Math.max(1, mekar);
                    titik(x + Math.cos(sudut) * j, y + Math.sin(sudut) * j * 0.92 + u * u * r * 0.3 * ujung, ujung > 0.85 ? campur(c, 0xffffff, 0.5) : c, (0.25 + 0.75 * ujung) * (1 - u * u * u));
                }
        }
}
// Bendera segitiga di sepanjang tepi atas, papan tahun, dan kue. Balonnya bergerak, jadi digambar tiap bingkai.
const ANGKA = ['###|# #|# #|# #|###', ' # |## | # | # |###', '###|  #|###|#  |###', '###|  #|###|  #|###', '# #|# #|###|  #|  #', '###|#  |###|  #|###', '###|#  |###|# #|###', '###|  #|  #| # | # ', '###|# #|###|# #|###', '###|# #|###|  #|###'].map(a => a.split('|'));
function hiasi(g, o, m) {
    const { lebar: l, tinggi: t } = g.k;
    const warna = (o.ultah ? ['#ff8fa3', '#ffd25e', '#7fc8ff', '#a8e08a', '#c9a8f0'] : ['#ffd25e', '#f4f4fa', '#e0604a', '#5b7fd0']).map(c => campur(W(c), W('#262343'), m ? 0.25 : 0));
    const bentang = Math.max(2, Math.round(l / 48));
    const tali = (x) => { const p = ((x / l) * bentang) % 1; return Math.round(Math.min(5, t * 0.09) * 4 * p * (1 - p)); };
    const h = t < 36 ? 3 : 4;
    for (let x = 0; x < l; x++)
        g.titik(x, tali(x), W(m ? '#8a84ad' : '#6b5a58'));
    for (let x = 2, i = 0; x + 5 <= l; x += 7, i++)
        for (let j = 0; j < h; j++)
            g.kotak(x + ((j + 1) >> 1), tali(x + 2) + 1 + j, 5 - 2 * ((j + 1) >> 1), 1, warna[i % warna.length]);
    if (o.tahun && t >= 40) {
        const s = t >= 64 && l >= 110 ? 2 : 1;
        const lebar = 15 * s + 6;
        const [x0, y0] = [Math.round(l * 0.5 - lebar / 2), 5 + h];
        for (const x of [x0 + 2, x0 + lebar - 3])
            g.kotak(x, tali(x) + 1, 1, y0 - tali(x), W(m ? '#8a84ad' : '#6b5a58'));
        g.kotak(x0 - 1, y0 - 1, lebar + 2, 5 * s + 6, W('#ffd25e'));
        g.kotak(x0, y0, lebar, 5 * s + 4, W('#2b2f5a'));
        [...String(o.tahun)].forEach((d, i) => ANGKA[Number(d)].forEach((b, j) => [...b].forEach((c, n) => { if (c === '#')
            g.kotak(x0 + 3 + (i * 4 + n) * s, y0 + 2 + j * s, s, s, W('#ffe9ad')); })));
    }
}
function balon(a, m, f) {
    const { lebar: l, tinggi: t } = a.k;
    const r = batas(t / 16, 2, 5);
    const letak = [[0.035, 0.34], [0.085, 0.46], [0.965, 0.32], [0.915, 0.45], ...(l > 130 ? [[0.14, 0.36], [0.86, 0.35]] : [])];
    for (const [i, [px, py]] of letak.entries()) {
        const [x, y] = [Math.round(px * l), Math.round(py * t + Math.sin(f / 7 + i * 1.7) * 1.5)];
        const c = campur(W(['#ff7f8f', '#ffd25e', '#7fc8ff', '#a8e08a', '#c9a8f0', '#ffb070'][i]), W('#262343'), m ? 0.2 : 0);
        for (let j = 0; j < r * 3; j++)
            a.titik(x + Math.sin(j / 3 + i) * 0.8, y + r + j, W(m ? '#8a84ad' : '#fffaf0'));
        a.lonjong(x, y, r, r * 1.2, c);
        a.kotak(x - r * 0.45, y - r * 0.6, Math.max(1, r * 0.35), Math.max(1, r * 0.4), campur(c, 0xffffff, 0.6));
    }
}
function kue(a, f) {
    const { lebar: l, tinggi: t } = a.k;
    const k = t >= 90 ? 2 : 1;
    const [x, y] = [Math.round(l * 0.62), t - 2 * k];
    a.kotak(x - k, y, 13 * k, k, W('#e9e6f2'));
    a.kotak(x, y - 5 * k, 11 * k, 5 * k, W('#f6cfa0'));
    a.kotak(x, y - 3 * k, 11 * k, k, W('#e07a8c'));
    a.kotak(x, y - 6 * k, 11 * k, 2 * k, W('#ffe3ea'));
    for (const i of [1, 5, 9])
        a.kotak(x + i * k, y - 4 * k, k, k, W('#ffe3ea'));
    for (const [i, p] of [2, 5, 8].entries()) {
        a.kotak(x + p * k, y - 9 * k, k, 3 * k, W(['#7fc8ff', '#ffd25e', '#a8e08a'][i]));
        a.cahaya(x + (p + 0.5) * k, y - 10 * k, 4 * k, W('#ffc870'), 0.3);
        a.kotak(x + p * k, y - (10 + (Math.floor(f / 3) + i) % 2 * 0.5) * k, k, k, W('#ffb040'));
    }
}
const GAMBAR = { kamar, taman, kerja, atap };
const TEMPO = 4; // tik per bingkai latar: 0,4 detik sekali, cukup untuk uap dan kupu-kupu
const TEMPO_CEPAT = 2; // hujan dan kembang api
// Gambar diamnya dibuat sekali per ukuran layar; tiap bingkai hanya menambahkan yang bergerak.
let diam = null;
let akhir = null;
function gambarLatar(tempat, malam, lebar, tinggi, t, o = {}) {
    const f = Math.floor(t / TEMPO);
    const cepat = Math.floor(t / TEMPO_CEPAT);
    const terbuka = tempat === 'taman' || tempat === 'atap';
    const dasar = `${tempat} ${malam} ${lebar} ${tinggi} ${!!o.cuaca} ${o.tahun} ${o.ultah} ${!!o.own}`;
    const kunci = `${dasar} ${o.cuaca} ${o.api} ${o.cuaca || o.api ? cepat : f}`;
    if (akhir?.kunci === kunci)
        return akhir.k;
    if (diam?.kunci !== dasar) {
        const g = new Kuas(lebar, tinggi, undefined, o.cuaca ? W(malam ? '#1d2338' : '#8794a3') : null);
        const gerak = GAMBAR[tempat](g, malam, o.own);
        if (o.cuaca && terbuka)
            for (let p = 0; p < g.k.px.length; p++)
                if (g.depan[p])
                    g.k.px[p] = campur(g.k.px[p], W('#34405a'), 0.2);
        if (o.tahun || o.ultah)
            hiasi(g, o, malam);
        if (!terbuka)
            g.tembus.forEach((n, p) => { g.depan[p] = n ? 0 : 1; }); // dari dalam ruangan, langitnya cuma yang di kaca
        diam = { kunci: dasar, g, gerak };
    }
    const g = new Kuas(lebar, tinggi, diam.g);
    const depan = diam.g.depan.slice(); // yang bergerak tidak mengubah penanda aslinya
    const bidang = terbuka ? [{ x: 0, y: 0, l: lebar, t: tinggi }] : diam.g.kaca;
    if (o.cuaca === 'petir')
        petir(g, bidang, cepat);
    diam.gerak(g, f);
    if (o.api)
        kembangApi(g, bidang, cepat, o.api === 2);
    if (o.cuaca)
        hujan(g, bidang, terbuka, cepat, malam);
    if (o.ultah) {
        balon(g, malam, f);
        kue(g, f);
    }
    diam.g.depan.set(depan);
    akhir = { kunci, k: g.k };
    return g.k;
}
// Dari tempat yang terakhir digambar, langitnya kelihatan? Meja kerja di layar sedang tidak punya jendela.
const adaLangit = () => !!diam && (/^(?:taman|atap)/.test(diam.kunci) || diam.g.kaca.length > 0);
exports.adaLangit = adaLangit;
// Dia ditaruh di atas latarnya, dengan garis tepi terang supaya tidak pernah menyatu.
const TEPI = { siang: W('#fffaf0'), malam: W('#aab4d4') };
function taruhDia(latar, dia, x, y, warna, malam, tepi = true) {
    const { lebar, tinggi } = latar;
    const px = latar.px.slice();
    const isi = (i, j) => { const h = dia[j]?.[i]; return h !== undefined && warna[h] !== undefined; };
    for (let j = -1; j <= dia.length; j++)
        for (let i = -1; i <= (dia[0]?.length ?? 0); i++) {
            const [a, b] = [x + i, y + j];
            if (a < 0 || b < 0 || a >= lebar || b >= tinggi)
                continue;
            if (isi(i, j))
                px[b * lebar + a] = W(warna[dia[j][i]]);
            else if (tepi && (isi(i - 1, j) || isi(i + 1, j) || isi(i, j - 1) || isi(i, j + 1)))
                px[b * lebar + a] = malam ? TEPI.malam : TEPI.siang;
        }
    return { lebar, tinggi, px };
}
// Another place, or day into night: the picture fades over instead of flipping.
exports.FADE = 8; // ticks
let shown = null;
function pudar(k, key, t) {
    if (shown && shown.key !== key && shown.k.px.length === k.px.length && shown.k.lebar === k.lebar)
        shown = { key, k, from: shown.k, since: t };
    else
        shown = { key, k, from: shown?.key === key && shown.k.px.length === k.px.length ? shown.from : null, since: shown?.since ?? t };
    const u = (t - shown.since + 1) / exports.FADE;
    const { from } = shown;
    if (!from || u >= 1 || u < 0) {
        shown.from = null;
        return k;
    }
    return { ...k, px: k.px.map((c, i) => { const a = from.px[i]; return a === c ? c : a < 0 || c < 0 ? ((i * 7919) % 97) / 97 < u ? c : a : campur(a, c, u); }) }; // -1 = the colour of the terminal: that one can only be dotted in
}
