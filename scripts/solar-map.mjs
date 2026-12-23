// Draws the picture of every working spacecraft beyond Earth orbit, from data/solar-map/<date>.json and
// <date>-paths.json (real paths, made by scripts/solar_map_paths.py).
//   node scripts/solar-map.mjs 2026-12-31 <slug>     writes site/public/news/<slug>.png (2160 by 2700)
// Directions are true heliocentric longitudes from NASA's Horizons system; distance is even out to the
// outer edge of the asteroid belt and logarithmic past it, as the picture says.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { readFileSync, mkdirSync } from 'node:fs';
const sharp = createRequire(new URL('../site/', import.meta.url))('sharp');
const [date, slug] = process.argv.slice(2);
if (!date || !slug) { console.error('usage: node scripts/solar-map.mjs <date> <slug>'); process.exit(1); }
const read = (f) => JSON.parse(readFileSync(new URL(`../data/solar-map/${f}.json`, import.meta.url), 'utf8'));
const D = read(date), PATHS = read(`${date}-paths`);

const W = 1080, H = 1350;
const C = { bg: '#070a0e', panel: '#0f141b', text: '#f0ebe2', soft: '#d3cdc1', muted: '#9aa0a9', rust: '#d9825a', rustText: '#ee9c74', steel: '#8fb5d2', ochre: '#b89a6a' };
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif", MONO = "Menlo, 'SF Mono', Consolas, monospace";
const SUN = { x: 445, y: 568 }, EDGE = 3.4, INNER = 285, OUTER = 132, MAX = 180, ROT = 120; // longitude 120 points right
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const f1 = (v) => (+v).toFixed(1);
const rr = (au) => (au <= EDGE ? (au / EDGE) * INNER : INNER + (Math.log(au / EDGE) / Math.log(MAX / EDGE)) * OUTER);
const rad = (lon) => ((lon - ROT) * Math.PI) / 180;
const pos = ([au, lon]) => ({ x: SUN.x + rr(au) * Math.cos(rad(lon)), y: SUN.y - rr(au) * Math.sin(rad(lon)) });
const T = (x, y, s, { size = 14, fill = C.soft, w = 400, a = 'start', font = SANS, ls = 0, halo = true } = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" font-family="${font}" font-size="${size}" font-weight="${w}" text-anchor="${a}" letter-spacing="${ls}" fill="${fill}"${halo ? ` stroke="${C.bg}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`;
let seed = 20261231; const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
const bell = () => (rnd() + rnd() + rnd()) / 3;

let stars = ''; for (let i = 0; i < 420; i++) stars += `<circle cx="${f1(rnd() * W)}" cy="${f1(rnd() * H)}" r="${(0.3 + rnd() ** 3 * 1.3).toFixed(2)}" fill="${C.text}" opacity="${(0.08 + rnd() * 0.45).toFixed(2)}"/>`;

// The asteroid belt, 2.1 to 3.4 AU, and the two swarms that share Jupiter's orbit. Drawn, not catalogued.
const tint = ['#d9825a', '#e0a070', '#b89a6a', '#f0d6b0', '#7fa6c4'];
let belt = '';
for (let i = 0; i < 6500; i++) {
  const au = 2.08 + bell() * 1.36; if (Math.abs(au - 2.5) < 0.022 || Math.abs(au - 2.82) < 0.022) continue; // the gaps Jupiter clears
  const p = pos([au, rnd() * 360]);
  belt += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${(0.35 + rnd() ** 4 * 1.7).toFixed(2)}" fill="${tint[Math.floor(rnd() * 5)]}" opacity="${(0.22 + rnd() * 0.6).toFixed(2)}"/>`;
}
const jup = PATHS.Jupiter.at(-1)[1];
for (const off of [60, -60]) for (let i = 0; i < 520; i++) {
  const p = pos([5.2 + (bell() - 0.5) * 1.5, jup + off + (bell() - 0.5) * 62]);
  belt += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${(0.35 + rnd() ** 3 * 0.9).toFixed(2)}" fill="${C.steel}" opacity="${(0.2 + rnd() * 0.5).toFixed(2)}"/>`;
}
const glow = `<circle cx="${SUN.x}" cy="${SUN.y}" r="${rr(2.75)}" fill="none" stroke="${C.rust}" stroke-width="82" opacity="0.2" filter="url(#blur)"/>`;
const rings = D.planets.map((p) => `<circle cx="${SUN.x}" cy="${SUN.y}" r="${f1(rr(p.orbit))}" fill="none" stroke="${C.text}" stroke-opacity="0.15" stroke-width="0.9"/>`).join('');

// A path that fades out toward the past.
const tail = (pts, col, w, max = 0.95) => pts.slice(1).map((p, i) => `<line x1="${f1(pts[i].x)}" y1="${f1(pts[i].y)}" x2="${f1(p.x)}" y2="${f1(p.y)}" stroke="${col}" stroke-width="${(w * (0.35 + (0.65 * (i + 1)) / pts.length)).toFixed(2)}" stroke-linecap="round" opacity="${(max * ((i + 1) / pts.length) ** 1.6).toFixed(3)}"/>`).join('');

// Planets, drawn with a lit side facing the Sun.
let clip = 0;
function globe(kind, x, y, r, lit = { x: -0.4, y: -0.4 }) {
  const id = `g${clip++}`, base = { Mercury: '#a79c8e', Venus: '#e6c98f', Earth: '#3f86c9', Mars: '#c9603c', Jupiter: '#dcb68c', Saturn: '#e0c890', Uranus: '#9fd6dc', Neptune: '#4f78d8', Moon: '#b9b6b0' }[kind];
  const e = (dx, dy, rx, ry, fill, o = 1) => `<ellipse cx="${f1(x + dx * r)}" cy="${f1(y + dy * r)}" rx="${f1(rx * r)}" ry="${f1(ry * r)}" fill="${fill}" opacity="${o}"/>`;
  let s = '';
  if (kind === 'Jupiter') s = e(0, -0.62, 1.2, 0.13, '#b98058', 0.8) + e(0, -0.2, 1.2, 0.15, '#a8663f', 0.9) + e(0, 0.24, 1.2, 0.13, '#b87a50', 0.9) + e(0, 0.68, 1.2, 0.13, '#b98058', 0.7) + e(0.32, 0.42, 0.24, 0.13, '#b3472b');
  if (kind === 'Saturn') s = e(0, -0.4, 1.2, 0.12, '#c4a468', 0.7) + e(0, 0.35, 1.2, 0.12, '#c4a468', 0.7);
  if (kind === 'Earth') s = e(-0.38, -0.3, 0.42, 0.36, '#6fb06a') + e(-0.15, 0.42, 0.24, 0.4, '#6fb06a') + e(0.55, -0.1, 0.36, 0.5, '#79b572') + e(0, -0.93, 0.6, 0.16, '#f4f8fa') + e(0.1, 0.1, 0.8, 0.07, '#ffffff', 0.45) + e(-0.2, -0.55, 0.6, 0.06, '#ffffff', 0.45);
  if (kind === 'Mars') s = e(-0.2, 0.05, 0.7, 0.2, '#8f3d25', 0.75) + e(0.4, 0.35, 0.4, 0.16, '#8f3d25', 0.6) + e(0.25, -0.35, 0.35, 0.12, '#e08a5e', 0.7) + e(0, -0.95, 0.4, 0.15, '#f6ece4');
  if (kind === 'Moon') s = e(-0.3, -0.3, 0.36, 0.3, '#86837e', 0.8) + e(0.22, -0.2, 0.28, 0.24, '#86837e', 0.7) + e(-0.1, 0.25, 0.3, 0.2, '#918e88', 0.6) + e(0.45, 0.5, 0.12, 0.12, '#e4e1da', 0.9) + e(-0.5, 0.45, 0.09, 0.09, '#e4e1da', 0.8) + e(0.6, 0.05, 0.08, 0.08, '#e4e1da', 0.7);
  if (kind === 'Venus') s = e(0, -0.3, 1.1, 0.14, '#f3dfb4', 0.6) + e(0, 0.3, 1.1, 0.14, '#cfa866', 0.5);
  const ring = kind === 'Saturn' ? [0, 1].map((front) => `<path d="M ${f1(x - 2.1 * r)} ${f1(y)} A ${f1(2.1 * r)} ${f1(0.62 * r)} 0 0 ${front ? 0 : 1} ${f1(x + 2.1 * r)} ${f1(y)}" fill="none" stroke="#d8c08a" stroke-width="${f1(r * 0.34)}" opacity="0.85" transform="rotate(-20 ${f1(x)} ${f1(y)})"/>`) : ['', ''];
  return `${ring[0]}<defs><clipPath id="${id}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}"/></clipPath><radialGradient id="${id}s" cx="${0.5 + lit.x * 0.5}" cy="${0.5 + lit.y * 0.5}" r="0.95"><stop offset="0.25" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.78"/></radialGradient></defs><g clip-path="url(#${id})"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${base}"/>${s}<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="url(#${id}s)"/></g>${ring[1]}`;
}
const SIZE = { Mercury: 5, Venus: 7.5, Earth: 7.5, Mars: 7, Jupiter: 17, Saturn: 12.5, Uranus: 10, Neptune: 10 };
let planets = '', plabels = '';
for (const p of D.planets) {
  const path = PATHS[p.name].map(pos), q = path.at(-1), d = Math.hypot(SUN.x - q.x, SUN.y - q.y);
  planets += tail(path, p.color, 1.8, 0.5) + globe(p.name, q.x, q.y, SIZE[p.name], { x: (0.9 * (SUN.x - q.x)) / d, y: (0.9 * (SUN.y - q.y)) / d });
  plabels += T(q.x + p.label[0], q.y + p.label[1], p.name, { size: 14, fill: C.text, w: 600, a: p.label[2] || 'start' });
}

// Small drawings of the followed spacecraft, by the shape of their solar panels.
function icon(kind, x, y, col) {
  const r = (dx, dy, w, h, f = 'none') => `<rect x="${dx}" y="${dy}" width="${w}" height="${h}" fill="${f}" stroke="${col}" stroke-width="1.2"/>`;
  const cell = (x0, w, h, n) => r(x0, -h / 2, w, h, `${col}40`) + Array.from({ length: n - 1 }, (_, i) => `<line x1="${x0 + (w * (i + 1)) / n}" x2="${x0 + (w * (i + 1)) / n}" y1="${-h / 2}" y2="${h / 2}" stroke="${col}" stroke-width="0.8"/>`).join('');
  const boom = (a) => `<line x1="${-a}" x2="${a}" y1="0" y2="0" stroke="${col}" stroke-width="1.2"/>`;
  const body = r(-3.6, -4.6, 7.2, 9.2, col), dish = `<path d="M -4 -7.5 Q 0 -4 4 -7.5" fill="none" stroke="${col}" stroke-width="1.3"/>`;
  const s = {
    wings: boom(7) + cell(-19, 12, 7, 3) + cell(7, 12, 7, 3), long: boom(6) + cell(-22, 17, 5.4, 5) + cell(5, 17, 5.4, 5),
    square: boom(7) + cell(-16, 9, 9, 2) + cell(7, 9, 9, 2), small: boom(6) + cell(-13, 7, 5, 2) + cell(6, 7, 5, 2),
    round: boom(6) + [-13, 13].map((c) => `<circle cx="${c}" cy="0" r="7" fill="${col}40" stroke="${col}" stroke-width="1.2"/>` + [0, 60, 120].map((a) => `<line x1="${c - 7}" x2="${c + 7}" y1="0" y2="0" stroke="${col}" stroke-width="0.6" transform="rotate(${a} ${c} 0)"/>`).join('')).join(''),
    cross: boom(6) + cell(-20, 14, 5, 3) + cell(6, 14, 5, 3) + [-15.3, 10.7].map((c) => r(c, -7.5, 4.6, 15, `${col}40`)).join(''),
  }[kind];
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-14)">${s}${body}${dish}</g>`;
}

// The pop-out around Earth: the same positions, drawn 6 times larger.
const E = PATHS.Earth.at(-1), IN = { x: 742, y: 262, r: 92, au: 0.205 }, k = IN.r / IN.au;
const flat = ([au, lon]) => [au * Math.cos(rad(lon)), -au * Math.sin(rad(lon))];
const e0 = flat(E), inpos = (p) => { const v = flat(p); return { x: IN.x - 34 + (v[0] - e0[0]) * k, y: IN.y + 18 + (v[1] - e0[1]) * k }; };
const eq = pos(E), er = 15;
const ang = Math.atan2(IN.y - eq.y, IN.x - eq.x);
const cone = [1, -1].map((s) => { const a = ang + (s * Math.PI) / 2; return `<line x1="${f1(eq.x + er * Math.cos(a))}" y1="${f1(eq.y + er * Math.sin(a))}" x2="${f1(IN.x + IN.r * Math.cos(a))}" y2="${f1(IN.y + IN.r * Math.sin(a))}" stroke="${C.text}" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="2 4"/>`; }).join('');

let lines = '', dots = '', labels = '', inset = '', insetTails = '', leads = '';
for (const c of D.craft) {
  const path = PATHS[c.path || c.name], col = c.follow ? C.rust : C.steel, [lx, ly] = c.at;
  const q = pos(path.at(-1));
  const dot = (p, big) => (c.follow ? `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${big ? 11 : 8}" fill="${C.rust}" opacity="0.28"/>` : '') + `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${big ? 5.2 : c.follow ? 4.3 : 3.5}" fill="${c.follow ? C.rustText : C.steel}" stroke="${C.bg}" stroke-width="0.8"/>`;
  if (!(c.path === 'BepiColombo' || c.name === 'Juno')) lines += tail(path.map(pos), col, c.inset ? 1.4 : 2.4);
  if (c.inset) {
    dots += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="2" fill="${C.rustText}"/>`;
    const near = path.map(inpos), p = near.at(-1);
    insetTails += tail(near, C.rust, 2.4); inset += dot(p, true);
    leads += `<line x1="${f1(p.x)}" y1="${f1(p.y)}" x2="${lx - 48}" y2="${ly - 4}" stroke="${C.rust}" stroke-opacity="0.75" stroke-width="1.1"/>`;
  } else {
    dots += dot(q);
    const end = lx === 40 ? [lx + (c.reach || c.name.length * 8.2 + 6), ly - 5] : [lx - (c.icon && ly > 260 ? 48 : 8), ly - 5];
    if (c.name === 'Lucy') { end[0] = lx - 26; end[1] = ly + 6; }
    lines += `<line x1="${f1(q.x)}" y1="${f1(q.y)}" x2="${f1(end[0])}" y2="${f1(end[1])}" stroke="${col}" stroke-opacity="0.55" stroke-width="1"/>`;
  }
  if (c.icon) labels += icon(c.icon, lx - 24, ly - 4, C.rustText);
  labels += T(lx, ly, c.name, { size: c.follow ? 17.5 : 15, w: 700, fill: c.follow ? C.rustText : C.steel });
  (c.next || []).forEach((ln, i) => { labels += T(lx, ly + 18 + i * 17, ln, { size: 14.2, fill: c.follow ? C.text : C.muted }); });
}
const earthIn = inpos(E);
const popout = `${cone}<circle cx="${f1(eq.x)}" cy="${f1(eq.y)}" r="${er}" fill="none" stroke="${C.text}" stroke-opacity="0.6" stroke-width="1"/>
<clipPath id="pop"><circle cx="${IN.x}" cy="${IN.y}" r="${IN.r}"/></clipPath>
<circle cx="${IN.x}" cy="${IN.y}" r="${IN.r}" fill="#0b1017"/><g clip-path="url(#pop)">${tail(PATHS.Earth.map(inpos), '#6fa8dc', 2.4, 0.5)}${insetTails}${globe('Earth', earthIn.x, earthIn.y, 13, { x: -0.8, y: 0.3 })}</g>
${leads}${inset}<circle cx="${IN.x}" cy="${IN.y}" r="${IN.r}" fill="none" stroke="${C.text}" stroke-opacity="0.55" stroke-width="1.2"/>
${T(earthIn.x, earthIn.y + 29, 'Earth', { size: 14, w: 600, fill: C.text, a: 'middle' })}${T(IN.x, IN.y + IN.r + 18, 'Near Earth, magnified', { size: 13.5, fill: C.muted, a: 'middle' })}`;

// The panels under the map.
const TOPY = 938, PH = 138;
const box = (x, y, w, h, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.panel}" fill-opacity="0.94" stroke="${stroke}" stroke-opacity="0.5"/>`;
let panels = '';
for (const p of D.places) {
  const gx = p.x + 46, gy = TOPY + 84, n = p.globe === 'moon' ? 8 : 5;
  let art = '';
  if (p.globe === 'earth') art = `<line x1="${gx - 32}" x2="${gx + 32}" y1="${gy}" y2="${gy}" stroke="${C.steel}" stroke-opacity="0.6" stroke-dasharray="2 3"/>` + globe('Earth', gx, gy, 13) + [-30, 30].map((dx) => `<circle cx="${gx + dx}" cy="${gy}" r="7" fill="${C.steel}" opacity="0.25"/><circle cx="${gx + dx}" cy="${gy}" r="3.4" fill="${C.steel}"/>`).join('');
  else {
    const g = globe(p.globe === 'moon' ? 'Moon' : 'Mars', gx, gy, 21);
    art = `<circle cx="${gx}" cy="${gy}" r="31" fill="none" stroke="${C.steel}" stroke-opacity="0.45" stroke-dasharray="2 3"/>${g}` + Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI - 1; return `<circle cx="${f1(gx + 31 * Math.cos(a))}" cy="${f1(gy + 31 * Math.sin(a))}" r="3" fill="${C.steel}"/>`; }).join('');
  }
  panels += box(p.x, TOPY, p.w, PH, C.steel) + art + T(p.x + 14, TOPY + 26, p.title, { size: 16.5, w: 700, fill: C.steel, halo: false });
  p.lines.forEach((ln, i) => { panels += T(p.x + 94, TOPY + 53 + i * 20, ln, { size: 14.5, fill: C.soft, halo: false }); });
}
const wy = TOPY + PH + 14;
panels += box(40, wy, 1000, 158, C.rust) + T(56, wy + 28, D.waiting.title, { size: 17.5, w: 700, fill: C.rustText, halo: false });
D.waiting.items.forEach((it, i) => { const x = 74 + (i % 3) * 328, y = wy + 60 + Math.floor(i / 3) * 52;
  panels += `<path d="M ${x - 11} ${y - 13} l 5 9 h -10 z" fill="${C.rust}"/>` + T(x, y, it.name, { size: 17, w: 700, fill: C.text, halo: false }) + T(x, y + 20, it.next, { size: 15, fill: C.soft, halo: false }); });

const key = (x, col, s, line) => (line ? `<line x1="${x - 8}" x2="${x + 7}" y1="163" y2="163" stroke="${col}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` : `<circle cx="${x}" cy="163" r="5" fill="${col}"/>`) + T(x + 14, 168, s, { size: 14.5, fill: line ? C.soft : col, w: 600 });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}">
<defs><filter id="blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="20"/></filter>
<radialGradient id="sun"><stop offset="0" stop-color="#fffbe9"/><stop offset="0.16" stop-color="#ffe0a0"/><stop offset="0.3" stop-color="#f2a65b" stop-opacity="0.75"/><stop offset="1" stop-color="#d9825a" stop-opacity="0"/></radialGradient>
<linearGradient id="band" x1="0" y1="0" x2="1" y2="1"><stop offset="0.2" stop-color="#7fa6c4" stop-opacity="0"/><stop offset="0.45" stop-color="#d9825a" stop-opacity="0.10"/><stop offset="0.62" stop-color="#7fa6c4" stop-opacity="0.09"/><stop offset="0.85" stop-color="#7fa6c4" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/><rect width="${W}" height="${H}" fill="url(#band)"/>${stars}${rings}${glow}${belt}
<circle cx="${SUN.x}" cy="${SUN.y}" r="62" fill="url(#sun)"/>
${lines}${planets}${dots}${popout}${plabels}${labels}
${T(40, 50, 'THE BELT EQUATION', { size: 16, w: 600, ls: 3, fill: C.rust })}${T(1040, 50, 'beltequation.com/missions', { size: 16, font: MONO, fill: C.soft, a: 'end' })}
${T(39, 101, D.title, { size: 46, w: 700, fill: C.text, ls: -1 })}
${D.subtitle.map((s, i) => T(40, 130 + i * 22, s, { size: 17, fill: C.soft })).join('')}
${key(47, C.rustText, D.legend[0])}${key(407, C.steel, D.legend[1])}${key(748, C.rust, D.legend[2], true)}
${(D.notes || []).map((n) => T(n.x, n.y, n.text, { size: 13, fill: C.muted, a: n.a || 'start' })).join('')}
${panels}
${D.foot.map((s, i) => T(40, 1296 + i * 18, s, { size: 13, fill: C.muted, halo: false })).join('')}
</svg>`;
const out = new URL('../site/public/news/', import.meta.url); mkdirSync(out, { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL(`${slug}.png`, out)));
console.log('wrote', `site/public/news/${slug}.png`);
