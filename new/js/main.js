import { Museum, token } from './scene.js';
import { City } from './city/city.js';
import { registry } from './registry.js';
import { fillMenu, fillWork, fillPlaces, SITE } from './menu.js';

const $ = s => document.querySelector(s), body = document.body, root = document.documentElement, canvas = $('#stage'), journey = $('#journey'), pin = $('#pin'), menu = $('#menu');
const q = new URLSearchParams(location.search), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (x, a, b) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const set = (k, v) => { if (body.dataset[k] !== v) body.dataset[k] = v; };
document.querySelectorAll('[data-path]').forEach(a => { a.href = SITE + a.dataset.path; });
fillWork($('#work')); fillPlaces($('#places ul')); fillMenu(menu, () => menu.close());

// ---------- the journey: scroll position in, picture out ----------
// p runs 0..1 over the tall part of the page, and one camera makes one move: above the drawing, down into it while it grows into a city,
// a slow look across her projects, straight up, and back to the drawing. Only the camera moves: the city itself never changes for the view.
export const beats = { paper: 0, city: .52, flower: .82, back: 1 }, rooms = ['paper', 'city', 'flower'];
const s = { ink: 0, at: 0 };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || q.has('still'), touch = matchMedia('(pointer: coarse)').matches, film = q.has('film');
let city = null, asked = false, m = null, flat = false, time = 0, last = 0, frames = [], slow = 0, near = 0, far = 0, scrolled = false;
const span = () => journey.offsetHeight - pin.offsetHeight, where = () => clamp(scrollY / Math.max(1, span()));
const chase = (a, b, tau, dt) => { const v = a + (b - a) * (1 - Math.exp(-dt / tau)); return Math.abs(b - v) < .00004 ? b : v; };

const $bar = $('#bar'), W = { intro: $('.intro') }, $places = $('#places'), $title = $('#places-name'), tags = [...document.querySelectorAll('.place')].map(el => ({ el, k: el.dataset.k })), hint = $('#hint');
function show(el, o) { if (el._o === o) return; el._o = o; el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.classList.toggle('live', o > .6); }
let named = 0; // how clearly the names of the projects can be seen, 0 to 1
function words() {
  const p = s.at, hall = scrollY > span() + 1, still = calm || flat, room = still ? s.room : null;
  show(W.intro, still ? +(room === 'paper') : smooth(s.ink, .12, .3) * (1 - smooth(p, .035, .07))); named = hall ? 0 : still ? +(room === 'city') : smooth(p, .435, .465) * (1 - smooth(p, .60, .625));
  if ($places._o !== named) { $places._o = named; $places.style.opacity = named; $places.classList.toggle('live', named > .6); } if (named > 0 && !flat) { hang(); aside(); } wasNamed = named; if (!named) for (const t of tags) if (t.to) { t.to = null; t.el.style.transform = ''; }
  // the small name and the menu icon stay readable: on paper they are ink, over the city the icon sits on a disc of paper and the name steps out
  const inside = !flat && (still ? room !== 'paper' : p > .12 && p < .955);
  set('paint', inside && !hall ? 'city' : 'paper'); set('tone', 'ink'); set('name', hall || !inside && p > .9 ? 'on' : 'off');
  if (Math.abs(scrollY - lastY) > 3) { set('down', scrollY > lastY ? 'yes' : 'no'); lastY = scrollY; }
  set('bar', scrollY > span() + 12 ? 'solid' : 'clear'); hint.classList.toggle('on', !scrolled && s.ink > .8); canvas.classList.toggle('tap', s.ink > 1);
}

// Each name hangs over its place on a thin line. Near places keep their spot; a name that would cover another one moves to the nearest free spot.
let wasNamed = 0; const meet = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0; let sizes = '', room = 0;
function hang() { const c = city; if (!c) { for (const t of tags) { t.to = null; t.el.style.transform = ''; t.el.classList.add('away'); } return; } /* being planned again after the screen was turned */ const fresh = !wasNamed; const key = m.w + ':' + m.h + ':' + innerHeight + ':' + document.fonts.status; if (key !== sizes) { sizes = key; room = $places.clientHeight; for (const t of tags) { t.w = t.el.firstChild.offsetWidth; t.h = t.el.firstChild.offsetHeight; } }
  const icon = { x0: m.w - 76, x1: m.w, y0: 0, y1: 66 }, title = { x0: $title.offsetLeft - 8, x1: $title.offsetLeft + $title.offsetWidth + 8, y0: $title.offsetTop - 8, y1: $title.offsetTop + $title.offsetHeight + 8 }, used = [icon, title];
  for (const t of tags) { const p = c.plan.places.find(p => p.k === t.k); t.s = p ? c.spot(p) : { on: false, x: 0, y: 0, far: 1e9 }; } for (const t of [...tags].sort((a, b) => a.s.far - b.s.far)) { const q = t.s, seen = q.on && q.x > -t.w * .2 && q.x < m.w + t.w * .2 && q.y > 30 && q.y < m.h; t.el.classList.toggle('away', !seen); t.box = null; if (!seen) continue;
const at = ([dx, dy]) => { const x = clamp(q.x - t.w / 2 + dx, 12, m.w - 12 - t.w), y = Math.min(q.y - 12, room - 6) - t.h - dy; return { x, y, box: { x0: x - 5, x1: x + t.w + 5, y0: y - 5, y1: y + t.h + 5 } }; }, fits = o => { const a = at(o); return a.y > 5 && !used.some(u => meet(u, a.box)); };
    if (!t.to || !fits(t.to)) { t.to = [0, 0]; let best = 1e9; for (let b = 0; b <= 6; b++) for (const a of [0, .3, -.3, .55, -.55, .8, -.8]) { const o = [a * t.w, b * 12], c = Math.abs(o[0]) + o[1] * 1.3; if (c < best && fits(o)) { best = c; t.to = o; } } } // the nearest free spot, and it stays there as long as it is free
    t.off = !t.off || fresh || film ? [...t.to] : t.off.map((v, k) => v + (t.to[k] - v) * .2); used.push(t.box = at(t.to).box); const { x, y } = at(t.off); t.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; t.el.style.setProperty('--stem', Math.max(0, q.y - y - t.h).toFixed(1) + 'px'); t.el.style.setProperty('--root', clamp(q.x - x, 12, t.w - 12).toFixed(1) + 'px'); } }
// a name steps aside while another one shows its sentence there
function aside() { const on = tags.find(t => t.el.matches('.over,:hover,:focus-visible')), r = on?.el.lastChild.getBoundingClientRect(), f = $places.getBoundingClientRect(), b = r && { x0: r.left - f.left, x1: r.right - f.left, y0: r.top - f.top, y1: r.bottom - f.top }; for (const t of tags) t.el.classList.toggle('aside', !!(b && t !== on && t.box && meet(t.box, b))); }
// reaching a name with the keyboard brings the camera to the city
for (const t of tags) t.el.addEventListener('focus', () => { if (named < .6 && t.el.matches(':focus-visible')) { ride++; scrollTo(0, (calm || flat ? .5 : beats.city) * span()); near = far = where(); } });

let lastY = 0;
const view = { x: 0, y: 0, drag: 0 }; // small answer to the pointer, and a sideways look round the city
// one picture a frame. While nothing has grown it is the drawing alone; after that the city, which starts out as the very same drawing
let due = 0; // a new sharpness empties the picture, so it is only ever changed right before drawing
function draw() { if (due) { setSharp(due); due = 0; } const inside = city && City.grow(s.at) > 0; if (m.low && city) setSharp(inside || Math.abs(near - where()) > .0004 ? s.at > .66 ? sharp.top : sharp.wide : sharp.full); if (inside) city.frame(s.at, time, m.view); else m.frame(s.ink, time); }
function fitCity() { if (city) { city.safe = $('#frame').offsetHeight; city.resize(m.w, m.h, m.dpr); } }
let plot = 0; // a phone turned on its side gets a differently shaped drawing, so its city is grown anew
const sharp = { full: 2, wide: 2, top: 2 }; // how finely to draw: the page tries the two heaviest views once and settles on what this device can keep smooth
function setSharp(d) { if (m.dpr === d) return; m.dpr = d; m.resize(); fitCity(); }
async function grow() { asked = true; const mine = ++plot, c = new City(m, token, { low: m.low }), rest = () => new Promise(r => film ? setTimeout(r, 0) : requestAnimationFrame(() => setTimeout(r, 0))); c.bite = () => s.ink < 1 ? 6 : where() > .04 ? 60 : 12; /* small bites while the pen is drawing, large ones once somebody is waiting */ await c.build(rest); if (mine !== plot) return; c.safe = $('#frame').offsetHeight; sharp.full = sharp.wide = sharp.top = m.dpr; c.resize(m.w, m.h, m.dpr);
  c.mark('built'); for (const k of [.3, .52, .82]) { c.frame(k, 0, m.view); await rest(); } c.mark('warm');
  if (m.low && !film) { const own = m.dpr; city = c; for (const [name, k, from] of [['wide', .52, 1.5], ['top', .82, 1.25]]) for (const [d, limit] of name === 'top' ? [[1.25, 20], [1.1, 40], [1, 1e9]] : [[1.5, 18], [1.25, 30], [1, 1e9]]) { if (d > own || d > from) continue; setSharp(d); const ms = c.cost(k, 4); (sharp.tried ??= []).push([name, d, +ms.toFixed(1)]); sharp[name] = d; if (ms < limit) break; await rest(); } /* waiting for each picture to finish takes about twice as long as drawing in flow, hence the limits */ setSharp(own); } c.mark('tried');
  city = c; frames = []; draw(); return c; }
function update(dt) {
  time += dt; const target = where(); if (target > .012 && !film) scrolled = true; if (film && target > .012) scrolled = true;
  s.ink = Math.min(1.4, s.ink + dt / 5.2 * (target > .02 && s.ink < 1 ? 5 : 1)); m.u.uInk.value = s.ink;
  if (!asked && s.ink > .02) grow(); // the city is worked out while the pen is still drawing
  const open = s.ink > .97 && city ? target : Math.min(target, .03); near = chase(near, open, .16, dt); far = chase(far, near, .16, dt); s.at = far; // until the city is ready the drawing simply waits
  if (!drag.on) view.drag = chase(view.drag, 0, 1.6, dt);
  m.view.yaw = chase(m.view.yaw, view.x * 2.6 + view.drag, .35, dt); m.view.pitch = chase(m.view.pitch, view.y * .9, .35, dt);
  draw(); words();
}
// without motion: three finished pictures, one after the other
function pose() { const i = Math.min(2, Math.floor(where() * 2 + .5)), r = rooms[i]; s.ink = 1.4; s.room = r; s.at = beats[r]; scrolled = i > 0; if (m) m.u.uInk.value = 1.4;
  if (flat) { const f = `url(assets/still/${r}.webp)`; if ($('#still').style.backgroundImage !== f) $('#still').style.backgroundImage = f; } else if (s.shown !== r || !city || s.size !== m.w + 'x' + m.h) { time = 12; s.shown = r; s.size = m.w + 'x' + m.h; draw(); } words(); }

// ---------- hands ----------
// Up and down always scrolls the page, on every device. Sideways looks round the city. A tap is a bonus.
const drag = { on: false };
canvas.addEventListener('pointerdown', e => { if (drag.on || !e.isPrimary || e.button) return; Object.assign(drag, { on: true, id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), far: 0, look: view.drag }); canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (!drag.on || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.hypot(dx, e.clientY - drag.y));
  if (drag.far >= 8 && m && !calm && s.at > .3 && s.at < .72) view.drag = clamp(drag.look - dx * 30 / m.w, -14, 14); });
const end = e => { if (!drag.on || e.pointerId !== drag.id) return; drag.on = false; if (e.type === 'pointerup' && drag.far < 8 && performance.now() - drag.t < 600) tap(e); };
canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
const under = e => named > .6 && city && e?.clientX !== undefined ? tags.find(t => t.k === city.pick(e.clientX, e.clientY)) : null;
function tap(e) { const t = under(e); if (t) return t.el.click();  if (!m || calm) return glide(Math.min(1, (Math.floor(where() * 2 + .5) + 1) / 2)); if (s.ink >= 1) glide(Object.values(beats).find(b => b > s.at + .02) ?? 1); }
if (!touch) canvas.addEventListener('pointermove', e => { if (drag.on) return; const t = under(e); for (const q of tags) q.el.classList.toggle('over', q === t); }, { passive: true });
if (!touch) addEventListener('pointermove', e => { view.x = e.clientX / innerWidth * 2 - 1; view.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
// move the page itself, gently, and let go the moment the person scrolls
let ride = 0; function glide(to) { const y0 = scrollY, y1 = to * span(), T = calm ? 1 : Math.abs(y1 - y0) / span() * 26000, t0 = performance.now(), me = ++ride; const go = t => { if (me !== ride) return; const k = clamp((t - t0) / T); scrollTo(0, y0 + (y1 - y0) * (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2)); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
for (const e of ['wheel', 'pointerdown', 'keydown']) addEventListener(e, () => ride++, { passive: true, capture: true });
$('#open').addEventListener('click', () => menu.showModal()); $('#name').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'instant' }); });

// cards come up once, left to right
const seen = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.setProperty('--d', i * .07 + 's'); e.target.classList.add('in'); seen.unobserve(e.target); }), { rootMargin: '0px 0px -7% 0px' });
document.querySelectorAll('.card, .bio').forEach(c => seen.observe(c));

// ---------- clock ----------
function loop(t) {
  requestAnimationFrame(loop); const raw = t - last, dt = Math.min(.05, raw / 1000 || .016); last = t;
  if (document.hidden || menu.open) return; if (scrollY > journey.offsetHeight) { words(); return; } // nothing to draw once the picture has left the screen
  if (calm || flat) return pose(); update(dt); if ((!asked || city) && raw < 70) frames.push(raw); /* a single hiccup says nothing about the device */ if (frames.length > 60) { const a = frames.reduce((x, y) => x + y) / frames.length; frames = []; // drop sharpness before smoothness
    slow = a > 23 ? slow + 1 : 0; if (slow > 1 && m.dpr > 1.1) { slow = 0; const d = Math.max(1, m.dpr - .25); for (const k of ['full', 'wide', 'top']) if (sharp[k] === m.dpr) sharp[k] = d; due = d; } }
}
function zones() { const f = $('#frame').offsetHeight, box = el => ({ top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight, left: el.offsetLeft, right: el.offsetLeft + el.offsetWidth }); return { intro: box(W.intro), bar: $('#bar').offsetHeight, safe: f }; }
function goFlat() { flat = true; body.classList.add('is-still'); $('#still').hidden = false; canvas.style.display = 'none'; }

async function start() {
  const at = q.has('at') ? +q.get('at') : beats[q.get('room')]; // ?at=0.5 or ?room=city opens part way, for checks and for sharing
  if (at > 0) { const y = at * span(); scrollTo(0, y); }
  try { if (q.has('flat')) throw new Error('asked for the flat version'); m = new Museum(canvas, { lowPower: q.has('low') || touch || (navigator.hardwareConcurrency || 8) <= 4 }); } catch (e) { if (!q.has('flat')) console.info('No 3D here, showing the still version.', e.message); goFlat(); }
  if (m) {
    const por = () => pin.clientWidth < pin.clientHeight; let was = por(), w = pin.clientWidth, h = pin.clientHeight; m.zones = zones(); m.build(was);
    const fit = () => { m.zones = zones(); if (pin.clientWidth !== w || pin.clientHeight !== h) { w = pin.clientWidth; h = pin.clientHeight; if (por() !== was) { was = por(); m.build(was); m.warm(); if (asked) { city = null; near = far = Math.min(far, .03); grow(); } } else m.resize(); fitCity(); } else m.compose(); };
    addEventListener('resize', fit); const ro = new ResizeObserver(fit); for (const el of [$('#bar'), W.intro]) ro.observe(el); document.fonts.ready.then(fit); document.fonts.addEventListener?.('loadingdone', fit);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); goFlat(); }); m.warm();
  }
  if (where() > .03) { s.ink = 1.4; m && (m.u.uInk.value = 1.4); } if (m && (film || calm || where() > .03)) await grow(); if (s.ink > 1) near = far = where();
  if (q.has('menu')) menu.showModal();
  window.museum = { m, s, sharp, tags, get named() { return named; }, get city() { return city; }, registry, update: d => calm || flat ? pose() : update(d), glide, tap, span, beats, jump(p) { scrollTo(0, p * span()); near = far = p; s.ink = 1.4; if (m) m.u.uInk.value = 1.4; }, audit: async () => { const a = (await import('./audit.js')).audit(m.layout, registry), b = (await import('./city/audit.js')).auditCity(city?.plan, registry, m.layout, city); return { pass: a.pass && b.pass, checks: [...a.checks, ...b.checks] }; } };
  if (q.has('audit') && m) window.museum.audit().then(r => { console.table(r.checks); });
  if (film) { window.museum.update(0); return; }
  requestAnimationFrame(t => { last = t; loop(t); });
}
start();
