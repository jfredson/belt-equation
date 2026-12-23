// Draws the interactive map on the Missions page. Everything is worked out from one fetched file,
// /data/solar-map.json (site/src/lib/solarMap.ts). Coordinates are in Earth-Sun distances, seen from above.
import type { Craft, Place, Event } from '../lib/solarMap';

interface Path { start: string; step: number; pts: number[] }
interface Data { start: string; end: string; checked: string; craft: Craft[]; places: Place[]; paths: Record<string, Path> }
type P = [number, number];
type View = 'all' | 'inner' | 'earth';

const DAY = 86400000;
const BG = '#070a0e', TEXT = '#f0ebe2', MUTED = '#9aa0a9', RUST = '#d9825a', RUSTT = '#ee9c74', STEEL = '#8fb5d2';
const PLANETS: [string, string, number, number][] = [
  ['Mercury', '#a79c8e', 0.387, 3.5], ['Venus', '#e0c58f', 0.723, 5], ['Earth', '#4f93d2', 1, 5.5], ['Mars', '#c9603c', 1.524, 5],
  ['Jupiter', '#d8b48a', 5.203, 10], ['Saturn', '#dcc48f', 9.58, 8], ['Uranus', '#9fd0d6', 19.2, 6.5], ['Neptune', '#5f86d6', 30.1, 6.5],
];
const EDGE = 3.4, FAR = 205, ROT = (120 * Math.PI) / 180, TAIL = 120;

export function start() {
  const root = document.getElementById('smap');
  if (!root) return;
  root.hidden = false;
  const load = () => fetch('/data/solar-map.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then((d: Data) => run(root, d))
    .catch((e) => {
      console.error('solar map:', e);
      document.getElementById('sm-status')!.textContent = 'The map could not be loaded. The missions are all listed below.';
    });
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '300px' });
  io.observe(root);
}

function run(root: HTMLElement, D: Data) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const canvas = $<HTMLCanvasElement>('sm-canvas'), g = canvas.getContext('2d')!, panel = $('sm-panel');
  const slider = $<HTMLInputElement>('sm-date'), out = $('sm-out'), play = $<HTMLButtonElement>('sm-play'), next = $<HTMLButtonElement>('sm-next');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const t0 = Date.parse(D.start), t1 = Date.parse(D.end);
  const clamp = (t: number) => Math.min(t1, Math.max(t0, t));
  let now = clamp(Math.floor(Date.now() / DAY) * DAY);
  let picked: string | null = null, showOthers = true, view: View = 'all', from: View = 'all', mix = 1, W = 0, H = 0, playing = 0;

  const span = Object.fromEntries(Object.entries(D.paths).map(([k, p]) => [k, { a: Date.parse(p.start), b: Date.parse(p.start) + (p.pts.length / 2 - 1) * p.step * DAY }]));
  /** Where a path puts something at a time, or nothing when the path does not cover it. */
  function on(name: string | null, t: number): P | null {
    if (!name) return null;
    const p = D.paths[name], s = span[name];
    if (!p || t < s.a || t > s.b) return null;
    const u = (t - s.a) / (p.step * DAY), i = Math.min(Math.floor(u), p.pts.length / 2 - 2), f = u - i, last = p.pts.length / 2 - 1;
    const at = (j: number, k: number) => p.pts[2 * j + k] / 1e4;
    const one = (k: number) => {
      const b = at(i, k), c = at(i + 1, k);
      if (p.step === 1 || i === 0 || i + 2 > last) return b + (c - b) * f;
      const a = at(i - 1, k), d = at(i + 2, k);
      return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
    };
    return [one(0), one(1)];
  }
  const inStay = (c: Craft, t: number, k: 'from' | 'full') => !!c.stay && t >= Date.parse(c.stay[k]) && (!c.stay.until || t <= Date.parse(c.stay.until));
  function where(c: Craft, t: number): { p: P; stay: boolean } | null {
    if (inStay(c, t, 'full')) { const p = on(c.stay!.body, t); if (p) return { p, stay: true }; }
    const p = on(c.path, t);
    if (p) return { p, stay: false };
    if (inStay(c, t, 'from')) { const q = on(c.stay!.body, t); if (q) return { p: q, stay: true }; }
    return null;
  }

  // ---- from positions to the screen
  const rnd = (() => { let s = 20261231; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; })();
  const bell = () => (rnd() + rnd() + rnd()) / 3;
  const stars = Array.from({ length: 260 }, () => [rnd(), rnd(), 0.3 + rnd() ** 3 * 1.1, 0.08 + rnd() * 0.4]);
  const tints = ['#d9825a', '#e0a070', '#b89a6a', '#f0d6b0', '#7fa6c4'];
  const belt = Array.from({ length: 2600 }, () => { const r = 2.08 + bell() * 1.36, a = rnd() * 6.2832; return { p: [r * Math.cos(a), r * Math.sin(a)] as P, s: 0.5 + rnd() ** 4 * 1.4, c: tints[Math.floor(rnd() * 5)], o: 0.2 + rnd() * 0.5 }; });
  const swarm = Array.from({ length: 560 }, (_, i) => ({ r: 5.2 + (bell() - 0.5) * 1.5, a: ((i % 2 ? 60 : -60) + (bell() - 0.5) * 62) * (Math.PI / 180), s: 0.5 + rnd() ** 3 * 0.7, o: 0.2 + rnd() * 0.4 }));

  let earth: P = [1, 0];
  function proj(v: View, [x, y]: P): P {
    const R = Math.min(W, H) / 2 - 12;
    let dx = x, dy = y, k: number;
    if (v === 'earth') { dx -= earth[0]; dy -= earth[1]; k = R / 0.24; }
    else if (v === 'inner') k = R / 1.95;
    else { const r = Math.hypot(x, y) || 1e-9; k = (r <= EDGE ? (r / EDGE) * 0.69 * R : R * (0.69 + (0.31 * Math.log(r / EDGE)) / Math.log(FAR / EDGE))) / r; }
    const c = Math.cos(-ROT), s = Math.sin(-ROT);
    return [W / 2 + (dx * c - dy * s) * k, H / 2 - (dx * s + dy * c) * k];
  }
  function scr(p: P): P {
    const b = proj(view, p);
    if (mix >= 1) return b;
    const a = proj(from, p), e = mix * mix * (3 - 2 * mix);
    return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
  }
  const inside = ([x, y]: P, m = 0) => x > -m && y > -m && x < W + m && y < H + m;
  const disc = (x: number, y: number, r: number, c: string, o = 1) => { g.globalAlpha = o; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); g.globalAlpha = 1; };

  function trail(name: string, col: string, w: number, max: number) {
    let prev: P | null = null;
    g.strokeStyle = col; g.lineCap = 'round';
    for (let d = TAIL; d >= 0; d -= D.paths[name].step <= 2 ? 1 : 2) {
      const p = on(name, now - d * DAY), q = p && scr(p);
      if (q && prev) { const f = 1 - d / TAIL; g.globalAlpha = max * f * f; g.lineWidth = w * (0.35 + 0.65 * f); g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(q[0], q[1]); g.stroke(); }
      prev = q || null;
    }
    g.globalAlpha = 1;
  }

  let hits: { id: string; x: number; y: number }[] = [];
  let queued = false;
  const draw = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; paint(); }); } };

  function paint() {
    if (!W) return;
    earth = on('Earth', now)!;
    hits = [];
    g.globalAlpha = 1; g.fillStyle = BG; g.fillRect(0, 0, W, H);
    for (const [x, y, r, o] of stars) disc(x * W, y * H, r, TEXT, o);
    // Orbits as rings: true circles only in the widest view, so they are drawn point by point.
    g.strokeStyle = TEXT; g.lineWidth = 1;
    for (const [, , r] of PLANETS) {
      g.globalAlpha = 0.13; g.beginPath();
      for (let a = 0; a <= 180; a++) { const q = scr([r * Math.cos((a * Math.PI) / 90), r * Math.sin((a * Math.PI) / 90)]); if (a) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }
      g.stroke();
    }
    for (const b of belt) { const q = scr(b.p); if (inside(q)) disc(q[0], q[1], b.s, b.c, b.o); }
    const j = on('Jupiter', now)!, ja = Math.atan2(j[1], j[0]);
    for (const b of swarm) { const q = scr([b.r * Math.cos(ja + b.a), b.r * Math.sin(ja + b.a)]); if (inside(q)) disc(q[0], q[1], b.s, STEEL, b.o); }

    const sun = scr([0, 0]), glow = g.createRadialGradient(sun[0], sun[1], 0, sun[0], sun[1], 34);
    glow.addColorStop(0, '#fffbe9'); glow.addColorStop(0.16, '#ffe0a0'); glow.addColorStop(0.32, 'rgba(242,166,91,.7)'); glow.addColorStop(1, 'rgba(217,130,90,0)');
    g.fillStyle = glow; g.fillRect(sun[0] - 34, sun[1] - 34, 68, 68);

    const labels: { t: string; x: number; y: number; c: string; r: number; must: boolean; bold: boolean }[] = [];
    const small = W < 560;
    for (const [n, c, , size] of PLANETS) {
      const p = on(n, now)!, q = scr(p), r = view === 'earth' && n === 'Earth' ? 9 : size;
      trail(n, c, 1.6, 0.5);
      if (!inside(q, 20)) continue;
      disc(q[0], q[1], r, c);
      // The night side, facing away from the Sun.
      const a = Math.atan2(q[1] - sun[1], q[0] - sun[0]);
      g.globalAlpha = 0.5; g.fillStyle = '#000'; g.beginPath(); g.arc(q[0], q[1], r, a - Math.PI / 2, a + Math.PI / 2); g.fill(); g.globalAlpha = 1;
      if (n === 'Saturn') { g.strokeStyle = '#d8c08a'; g.lineWidth = 2; g.beginPath(); g.ellipse(q[0], q[1], r * 2, r * 0.6, -0.3, 0, 6.2832); g.stroke(); }
      hits.push({ id: `planet:${n}`, x: q[0], y: q[1] });
      labels.push({ t: n, x: q[0], y: q[1], c: TEXT, r: r + 4, must: picked === `planet:${n}`, bold: false });
    }
    if (view === 'earth' && mix >= 1 && showOthers) {
      const d = Math.hypot(...earth), q = [0.99, 1.01].map((k) => scr([earth[0] * (1 + (k - 1) / d), earth[1] * (1 + (k - 1) / d)]));
      q.forEach((s, i) => { disc(s[0], s[1], 3, STEEL); hits.push({ id: `place:${i ? 'Far side of Earth' : 'Sunward of Earth'}`, x: s[0], y: s[1] }); });
    }
    const drawn = D.craft.filter((c) => c.follow || showOthers || c.name === picked).sort((a, b) => Number(a.follow) - Number(b.follow));
    for (const c of drawn) {
      const w = where(c, now);
      if (!w) continue;
      const col = c.follow ? RUST : STEEL, me = picked === c.name;
      if (!w.stay && c.path) trail(c.path, col, me ? 3.2 : 2.2, 0.95);
      let q = scr(w.p);
      // At a planet, stand beside it so that neither hides the other.
      const pl = w.stay && PLANETS.find((x) => x[0] === c.stay!.body);
      if (pl) { const same = D.craft.filter((x) => x.stay?.body === pl[0]), a = 0.6 + same.indexOf(c) * 1.3; q = [q[0] + (pl[3] + 7) * Math.cos(a), q[1] - (pl[3] + 7) * Math.sin(a)]; }
      if (!inside(q, 6)) continue;
      if (c.follow) disc(q[0], q[1], 7.5, RUST, 0.28);
      disc(q[0], q[1], c.follow ? 4 : 3.2, c.follow ? RUSTT : STEEL);
      if (me) { g.strokeStyle = TEXT; g.lineWidth = 1.6; g.beginPath(); g.arc(q[0], q[1], 11, 0, 6.2832); g.stroke(); }
      hits.push({ id: c.name, x: q[0], y: q[1] });
      if (me || !small || view === 'earth') labels.push({ t: c.name, x: q[0], y: q[1], c: c.follow ? RUSTT : STEEL, r: me ? 14 : 9, must: me, bold: c.follow });
    }
    // Names go where there is room, the chosen one first; one that would sit on another is left off.
    const rank = (l: (typeof labels)[0]) => (l.must ? 0 : l.bold ? 1 : l.c === TEXT ? 2 : 3);
    const used: number[][] = hits.map((h) => [h.x - 5, h.y - 5, h.x + 5, h.y + 5]);
    for (const l of labels.sort((a, b) => rank(a) - rank(b))) {
      g.font = `${l.bold ? 700 : 600} ${small ? 12 : 13}px ui-sans-serif, system-ui, sans-serif`;
      const w = g.measureText(l.t).width, spots = [[l.r, -7], [-l.r - w, -7], [-w / 2, -l.r - 14], [-w / 2, l.r], [l.r, -20], [l.r, 6], [-l.r - w, -20], [-l.r - w, 6]];
      const free = (b: number[]) => b[0] > 2 && b[1] > 2 && b[2] < W - 2 && b[3] < H - 2 && !used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]);
      let box = spots.map(([dx, dy]) => [l.x + dx, l.y + dy, l.x + dx + w, l.y + dy + 14]).find(free);
      if (!box && l.must) { const x = Math.min(W - w - 4, Math.max(4, l.x + l.r)); box = [x, l.y - 7, x + w, l.y + 7]; }
      if (!box) continue;
      used.push(box);
      g.textBaseline = 'top'; g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = BG; g.strokeText(l.t, box[0], box[1]); g.fillStyle = l.c; g.fillText(l.t, box[0], box[1]);
    }
  }

  // ---- words
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const say = (t: number) => { const d = new Date(t), n = d.getUTCDate(), s = n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'; return `${MONTHS[d.getUTCMonth()]} ${n}${s}, ${d.getUTCFullYear()}`; };
  const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
  const link = (text: string, href: string) => { const a = el('a', text) as HTMLAnchorElement; a.href = href; if (!href.startsWith('#')) a.rel = 'noopener'; return a; };
  const row = (label: string, text: string) => { const p = el('p'); p.append(el('span', label, 'lab'), text); return p; };
  const listOf = (items: { name: string; url: string }[]) => { const u = el('ul'); for (const i of items) { const li = el('li'); li.append(link(i.name, i.url)); u.append(li); } return u; };
  const far = (p: P) => { const r = Math.hypot(...p); return `${r < 10 ? r.toFixed(2) : Math.round(r)} times as far as Earth is on average, or ${r * 92.956 >= 1000 ? `${((r * 92.956) / 1000).toFixed(1)} billion` : `${Math.round(r * 92.956)} million`} miles`; };

  function describe(): Node[] {
    if (!picked) return [el('h3', 'Pick a spacecraft'), el('p', 'Tap one on the map or in the list below to see what it is doing. Move the slider to see where each one is planned to be.'), el('p', 'Orange marks the missions I\'m following, and blue marks the others. The tails show the last four months.')];
    if (picked.startsWith('place:')) {
      const p = D.places.find((x) => x.name === picked!.slice(6))!;
      return [el('h3', p.name), ...(p.note ? [el('p', p.note)] : []), el('span', 'Working here when last checked', 'lab'), listOf(p.list)];
    }
    if (picked.startsWith('planet:')) {
      const n = picked.slice(7), here = D.craft.filter((c) => c.stay?.body === n && where(c, now)?.stay), nodes: Node[] = [el('h3', n)];
      if (here.length) nodes.push(el('span', 'In orbit on this date', 'lab'), listOf(here.map((c) => ({ name: c.name, url: c.href }))));
      for (const p of D.places.filter((x) => x.near === n)) nodes.push(el('span', p.name === n ? 'Working here when last checked' : p.name, 'lab'), listOf(p.list));
      if (nodes.length === 1) nodes.push(el('p', 'No working spacecraft is here on this date.'));
      return nodes;
    }
    const c = D.craft.find((x) => x.name === picked)!, w = where(c, now), h = el('h3');
    h.append(link(c.name, c.href));
    const nodes: Node[] = [h, el('p', c.note)];
    if (w?.stay) nodes.push(row('On this date', `At ${c.stay!.at}.`));
    if (w) nodes.push(row('Distance from the Sun', `${far(w.p)}.`));
    else {
      const gone = !!c.stay?.until && now > Date.parse(c.stay.until), end = c.path ? span[c.path].b : 0;
      nodes.push(row('Not on the map on this date', gone && c.stay!.after ? c.stay!.after : end && now > end ? `The path published for it stops on ${say(end)}, and I don't guess where it is after that.` : 'It has no published path for this date.'));
    }
    const up = c.events.find((e) => Date.parse(e.date) >= now);
    if (up) nodes.push(row('Next', `${up.what}, ${up.words}${up.done ? '' : ' (planned)'}.`));
    if (c.follow) { const p = el('p'); p.append(link('All its dates and sources', c.href)); nodes.push(p); }
    return nodes;
  }

  const events: Event[] = D.craft.flatMap((c) => c.events).filter((e) => !e.done && Date.parse(e.date) >= t0 && Date.parse(e.date) <= t1).sort((a, b) => a.date.localeCompare(b.date) || a.craft.localeCompare(b.craft));
  let step = -1;
  const upcoming = () => (step >= 0 && events[step] && Date.parse(events[step].date) === now ? step + 1 : events.findIndex((e) => Date.parse(e.date) > now));

  function refresh(words = true) {
    slider.value = String(Math.round((now - t0) / DAY));
    slider.setAttribute('aria-valuetext', say(now)); out.textContent = say(now);
    const i = upcoming(); next.disabled = i < 0 || i >= events.length;
    root.querySelectorAll<HTMLButtonElement>('[data-pick]').forEach((b) => {
      const c = D.craft.find((x) => x.name === b.dataset.pick);
      b.setAttribute('aria-pressed', String(b.dataset.pick === picked));
      if (c) b.classList.toggle('off', !where(c, now));
    });
    if (words) panel.replaceChildren(...describe());
    draw();
  }
  const pick = (id: string | null) => { picked = id; refresh(); };
  /** Read the panel out when something is chosen, and stay quiet while the date is dragged or played. */
  const quiet = (q: boolean) => panel.setAttribute('aria-live', q ? 'off' : 'polite');
  const setView = (v: View) => {
    if (v === view) return;
    from = view; view = v; mix = calm.matches ? 1 : 0;
    root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    const t = performance.now(), go = (n: number) => { mix = Math.min(1, Math.max(0, (n - t) / 600)); paint(); if (mix < 1) requestAnimationFrame(go); };
    if (mix < 1) requestAnimationFrame(go); else draw();
  };
  const stop = () => { if (playing) cancelAnimationFrame(playing); playing = 0; play.textContent = 'Play'; quiet(false); };

  root.querySelectorAll<HTMLButtonElement>('[data-pick]').forEach((b) => b.addEventListener('click', () => { quiet(false); pick(b.dataset.pick === picked ? null : b.dataset.pick!); }));
  root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view as View)));
  $<HTMLInputElement>('sm-others').addEventListener('change', (e) => { showOthers = (e.target as HTMLInputElement).checked; draw(); });
  slider.addEventListener('input', () => { stop(); quiet(true); now = t0 + Number(slider.value) * DAY; refresh(); });
  next.addEventListener('click', () => { stop(); const i = upcoming(); if (i < 0 || !events[i]) return; step = i; now = Date.parse(events[i].date); pick(events[i].craft); });
  play.addEventListener('click', () => {
    if (playing) { stop(); return; }
    if (now >= t1) now = t0;
    quiet(true); play.textContent = 'Pause';
    let last = performance.now(), exact = now, words = last;
    const go = (n: number) => {
      exact = Math.min(t1, exact + ((n - last) / 1000) * 45 * DAY); last = n; // forty-five days a second: the whole range in about forty seconds
      now = Math.round(exact / DAY) * DAY;
      const w = n - words > 250; if (w) words = n;
      refresh(w);
      if (exact >= t1) { stop(); refresh(); } else playing = requestAnimationFrame(go);
    };
    playing = requestAnimationFrame(go);
  });

  const nearest = (e: MouseEvent) => {
    const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    return hits.map((h) => ({ id: h.id, d: Math.hypot(h.x - x, h.y - y) })).filter((h) => h.d < 22).sort((a, c) => a.d - c.d);
  };
  // Tapping again in a crowded spot moves on to the next thing under the finger.
  canvas.addEventListener('click', (e) => {
    const near = nearest(e); quiet(false);
    if (!near.length) { pick(null); return; }
    const i = near.findIndex((h) => h.id === picked);
    pick(near[(i + 1) % near.length].id);
  });
  canvas.addEventListener('mousemove', (e) => { canvas.style.cursor = nearest(e).length ? 'pointer' : 'default'; });

  new ResizeObserver(() => {
    const r = Math.min(2, devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * r; canvas.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); paint();
  }).observe(canvas);
  $('sm-status').remove();
  refresh();
}
