// One drawing per card, all made with the same brush as the opening scene: tapered ink, one soft tone, one accent.
// Classes: i ink, s soft tone, a accent, g card colour (to cut shapes out) ; add l for a line instead of a fill.
const TAU = Math.PI * 2, f1 = v => +v.toFixed(1), rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i, n > 1 ? i / (n - 1) : 0));
const pol = (cx, cy, r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
const smooth = (p, close) => { const n = p.length, at = i => close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${f1(p[0][0])} ${f1(p[0][1])}`; for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d + (close ? 'Z' : ''); };
const line = (p, k = 'i', w = 2, x = '') => `<path d="${Array.isArray(p) ? smooth(p) : p}" class="${k} l" stroke-width="${w}"${x}/>`;
const shape = (p, k = 'i', x = '') => `<path d="${Array.isArray(p) ? smooth(p, true) : p}" class="${k}"${x}/>`;
const dot = (x, y, r, k = 'i') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" class="${k}"/>`;
const ring = (x, y, r, k = 'i', w = 2, x2 = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" class="${k} l" stroke-width="${w}"${x2}/>`;
// a brush mark: thick where it starts, fine where it leaves the paper
function brush(p, w0, w1 = .6, k = 'i') {
  const L = [], R = [], n = p.length - 1; p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (w0 + (w1 - w0) * Math.pow(i / n, .75)) / 2, x = -(b[1] - a[1]) / l * w, y = (b[0] - a[0]) / l * w; L.push([q[0] + x, q[1] + y]); R.unshift([q[0] - x, q[1] - y]); });
  return `<path d="${smooth(L)}L${smooth(R).slice(1)}Z" class="${k}"/>`;
}
function bough(x, y, a, l, w, depth, R, tips, k = 'i', spread = .55) {
  const p = [[x, y]]; let d = a; const bend = (R() - .5) * .22; for (let i = 0; i < 5; i++) { d += bend + (R() - .5) * .16 - (d - a) * .22; const q = p[i]; p.push([q[0] + Math.cos(d) * l / 5, q[1] + Math.sin(d) * l / 5]); }
  const e = p[5]; let o = brush(p, w, depth ? w * .58 : .8, k); if (!depth) { tips.push(e); return o; }
  for (const s of [-1, 1]) o += bough(e[0], e[1], d + s * spread * (.65 + R() * .7), l * (.66 + R() * .2), w * .6, depth - 1, R, tips, k, spread); if (R() < .55) { const q = p[2 + (R() * 2 | 0)]; o += bough(q[0], q[1], d + (R() < .5 ? -1 : 1) * (.8 + R() * .4), l * .5, w * .42, Math.max(0, depth - 2), R, tips, k, spread); }
  return o;
}
function pyramidal(x, y, s, R, tips, k = 'i') { // after Cajal
  let o = shape([[x, y - 21 * s], [x + 6 * s, y - 6 * s], [x + 11 * s, y + 7 * s], [x + 4 * s, y + 13 * s], [x - 4 * s, y + 13 * s], [x - 11 * s, y + 7 * s], [x - 6 * s, y - 6 * s]], k);
  o += bough(x, y - 14 * s, -TAU / 4, 46 * s, 7 * s, 3, R, tips, k, .46);
  for (const a of [.35, .95, 2.2, 2.8]) o += bough(x + Math.cos(a) * 7 * s, y + 6 * s, a, 26 * s, 4.4 * s, 1, R, [], k, .5);
  return o + brush(range(7, i => [x + Math.sin(i * .9) * 2.4 * s, y + 12 * s + i * 12 * s]), 2.6 * s, 1, k);
}
// whole: the full drawing always shows, and its lines run on past the edges
const svg = (w, h, s, whole = 1) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid ${whole ? 'meet' : 'slice'}" aria-hidden="true" focusable="false"><g class="art">${s}</g></svg>`;

const make = {
  eeg() { // the cap seen from above, and its signals leaving to the right
    const cx = 205, cy = 190, r = 128, R = rng(5); let o = ring(cx, cy, r, 'i', 3) + line([[cx - 14, cy - r + 2], [cx, cy - r - 18], [cx + 14, cy - r + 2]], 'i', 3) + line([[cx - r + 1, cy - 20], [cx - r - 13, cy - 16], [cx - r - 12, cy + 16], [cx - r + 1, cy + 20]], 'i', 3) + line([[cx + r - 1, cy - 20], [cx + r + 13, cy - 16], [cx + r + 12, cy + 16], [cx + r - 1, cy + 20]], 'i', 3);
    for (let k = 1; k < 7; k++) o += shape(range(26, i => pol(cx + 36, cy + 34, k * 13.5 * (1 + .16 * Math.sin(i / 26 * TAU * 2 + k * .3) + .08 * Math.cos(i / 26 * TAU * 3)), i / 26 * TAU)), 's l', ` stroke-width="1.6" opacity="${1.05 - k * .12}"`);
    const el = [[0, 0], ...range(4, i => pol(0, 0, 52, i * TAU / 4)), ...range(4, i => pol(0, 0, 72, i * TAU / 4 + TAU / 8)), ...range(10, i => pol(0, 0, 104, i * TAU / 10 + TAU / 20))]; el.forEach(([x, y]) => { const hot = Math.hypot(x - 36, y - 34) < 42; o += dot(cx + x, cy + y, hot ? 8 : 5.5, hot ? 'a' : 'i'); });
    range(6, k => { const y = 62 + k * 51; o += line(range(170, i => { const x = 392 + i * 6.4, t = i / 85, burst = Math.exp(-Math.pow((t - .46) * 7, 2)); return [x, y + Math.sin(i * [.42, .9, 1.35, .7, 1.1, .55][k] + k) * (3.5 + 5 * Math.sin(i * .07 + k) ** 2) + Math.sin(i * 1.45) * burst * 21 * (k === 2 || k === 3 ? 1 : .35)]; }), k === 2 || k === 3 ? 'a' : 'i', k === 2 || k === 3 ? 3 : 2); });
    return svg(900, 380, o);
  },
  brain() { // coronal slices, one behind another, as on the page itself
    const half = (s, cx, cy, side) => { const p = []; for (let i = 0; i <= 64; i++) { const t = i / 64, a = -TAU / 4 + t * TAU / 2 * 1.0, fold = Math.pow(Math.abs(Math.sin(t * Math.PI * 6.5)), .45), r = (1 - .17 * (1 - fold)) * (1 + .05 * Math.sin(t * 9)); p.push([cx + side * (4 + Math.cos(a) * 112 * r) * s, cy + Math.sin(a) * 92 * r * s * (Math.sin(a) > 0 ? .9 : 1)]); } return p; };
    const inner = (s, cx, cy, side) => range(40, i => { const t = i / 39, a = -TAU / 4 + t * TAU / 2, r = .70 + .15 * Math.pow(Math.abs(Math.sin(t * Math.PI * 6.5)), 1.2); return [cx + side * (7 + Math.cos(a) * 112 * r) * s, cy + Math.sin(a) * 88 * r * s * .95]; });
    let o = ''; for (let k = 5; k > 0; k--) for (const d of [-1, 1]) o += shape(half(1.28 - k * .06, 330 + k * 37, 172 - k * 12, d), 'i l', ` stroke-width="1.5" opacity="${.62 - k * .09}"`);
    const cx = 318, cy = 180, s = 1.34; for (const d of [-1, 1]) { o += shape(half(s, cx, cy, d), 'g') + shape(half(s, cx, cy, d), 'i l', ' stroke-width="3.4"') + shape(inner(s, cx, cy, d), 's'); 
      o += shape([[cx + d * 5, cy - 26], [cx + d * 30, cy - 46], [cx + d * 39, cy - 30], [cx + d * 20, cy - 12], [cx + d * 7, cy + 2]], 'i') + shape([[cx + d * 9, cy + 12], [cx + d * 34, cy - 2], [cx + d * 47, cy + 15], [cx + d * 29, cy + 34], [cx + d * 10, cy + 32]], 'g');
      o += line(range(24, i => { const a = i * .36, r = 25 - i * .98; return [cx + d * (72 + Math.cos(a) * r), cy + 56 + Math.sin(a) * r * .74]; }), 'a', 6.5); }
    return svg(700, 360, o, 1);
  },
  cell() { // one white lock in dark hair, and the cells that should have travelled there
    let o = ''; const lock = (k, w) => range(36, i => { const t = (i - 12) / 11; return [-20 + t * 820, 8 + k * 9.4 + Math.sin(t * 3.4 + .5 + k * .012) * (62 - k * .5) + Math.sin(t * 7 + k * .09) * 7]; }); for (let k = 0; k < 30; k++) { const white = k > 11 && k < 17; o += line(lock(k), white ? 'i' : 's', white ? 5.4 : 2.6, white ? '' : ` opacity="${.5 + .5 * Math.abs(Math.sin(k * 1.7))}"`); }
    const path = lock(23).slice(12, 24); [1, 2.6, 4.1, 5.6, 7].forEach((q, j) => { const i = Math.floor(q), t = q - i, x = path[i][0] + (path[i + 1][0] - path[i][0]) * t, y = path[i][1] + (path[i + 1][1] - path[i][1]) * t; o += shape(range(9, n => pol(x + (n === 0 ? 7 : 0), y, 19 + (n % 2) * 5, n / 9 * TAU + j * .5)), 'a') + dot(x - 1, y, 7, 'g'); });
    const e = path[9]; o += ring(e[0], e[1], 22, 'a', 3, ' stroke-dasharray="6 9"'); return svg(760, 290, o, 1);
  },
  nav() { // a round labyrinth, one way in
    const cx = 200, cy = 124; let o = ''; [28, 47, 66, 85, 104].forEach((r, i) => { const g = [2.3, 5.1, .7, 3.6, 1.35][i], gap = 15 / r, a = g + gap, b = g + TAU - gap; const p = pol(cx, cy, r, a), q = pol(cx, cy, r, b); o += `<path d="M${p.map(f1)}A${r} ${r} 0 1 1 ${q.map(f1)}" class="i l" stroke-width="5"/>`; if (i < 4) { const w = g + [1.5, 2.6, 2, 2.9][i]; o += line(`M${pol(cx, cy, r, w).map(f1)}L${pol(cx, cy, r + 19, w).map(f1)}`, 'i', 5); } });
    const t = [[1.35, 122], [1.35, 95], [2.4, 95], [3.3, 95], [3.6, 88], [3.6, 76], [4.6, 75.5], [5.6, 75.5], [.7, 75.5], [.7, 57], [-.1, 56.5], [-.8, 56.5], [-1.18, 50], [-1.18, 38], [-2.2, 37.5], [-3.3, 37.5], [2.3, 37.5], [2.3, 14]]; let pa = 1.35; const pts = []; t.forEach(([a, r], i) => { while (a - pa > Math.PI) a -= TAU; while (a - pa < -Math.PI) a += TAU; const r0 = i ? t[i - 1][1] : r, n = Math.max(1, Math.ceil(Math.abs(a - pa) / .2)); for (let k = 1; k <= n; k++) pts.push(pol(cx, cy, r0 + (r - r0) * k / n, pa + (a - pa) * k / n)); pa = a; });
    o += line(pts, 'a', 3.4, ' stroke-dasharray="1 8"'); for (const [r, op] of [[19, .22], [13, .35]]) o += `<circle cx="${cx}" cy="${cy}" r="${r}" class="a" opacity="${op}"/>`; return svg(400, 248, o + dot(cx, cy, 7.5, 'a')).replace('"0 0 400', '"66 0 268'); },
  chrono() { // day and night on one dial
    const cx = 200, cy = 126, r = 92; let o = `<path d="M${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}Z" class="i"/>` + ring(cx, cy, r, 'i', 3.5); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; o += line(`M${pol(cx, cy, r + 9, a).map(f1)}L${pol(cx, cy, r + (i % 6 ? 15 : 23), a).map(f1)}`, 'i', i % 6 ? 2 : 4); }
    o += dot(cx - 26, cy - 40, 19, 'a') + `<path d="M${cx + 38} ${cy + 24}a21 21 0 1 0 14 36a26 26 0 0 1-14-36Z" class="g"/>` + [[-44, 36], [-20, 62], [4, 30], [-58, 18]].map(([x, y]) => dot(cx + x, cy + y, 2.3, 'g')).join('') + line(range(25, i => [cx - r + 8 + i * (2 * r - 16) / 24, cy - Math.sin(i / 24 * TAU) * 17]), 'a', 3.4); return svg(400, 252, o).replace('"0 0 400', '"66 0 268'); },
  fmri() { // a brain made of voxels, the busy ones larger and warm
    let o = ''; for (let y = -6; y <= 6; y++) for (let x = -9; x <= 9; x++) { const e = (x / 9.3) ** 2 + (y / 6.5) ** 2; if (e > 1 || (x === 0 && Math.abs(y) > 3)) continue; const act = Math.exp(-((x - 4) ** 2 + (y + 1.5) ** 2) / 5) + .8 * Math.exp(-((x + 5) ** 2 + (y - 2) ** 2) / 4), r = 2.4 + act * 5.2; o += dot(200 + x * 16, 118 + y * 16, r, act > .3 ? 'a' : e > .78 ? 'i' : 's'); } return svg(400, 236, o);
  },
  atlas() { // a book with a neuron growing out of it
    const tips = [], R = rng(91); let o = pyramidal(300, 208, 1.3, R, tips); o += tips.filter((_, i) => i % 2 === 0).map(t => dot(t[0], t[1], 4.6, 'a')).join('');
    const pg = (d, k) => `<path d="M300 292C${300 + d * 50} 262 ${300 + d * 130} 254 ${300 + d * 214} 272V${308 - k}C${300 + d * 130} ${290 - k} ${300 + d * 50} ${298 - k} 300 ${326 - k}Z"`; o = o + [-1, 1].map(d => pg(d, 0) + ' class="g"/>' + pg(d, 0) + ' class="i l" stroke-width="3.4"/>' + line([[300 + d * 30, 300], [300 + d * 90, 284], [300 + d * 180, 286]], 's', 3)).join(''); return svg(600, 346, o, 1);
  },
  triple() { // three networks, one lit at a time
    const cx = 200, cy = 126, r = 98, n = 36, at = i => pol(cx, cy, r, i / n * TAU - TAU / 4), R = rng(12); let o = ''; const chord = (a, b, k, w, op) => { const p = at(a), q = at(b); return `<path d="M${p.map(f1)}Q${f1(cx + (p[0] + q[0] - 2 * cx) * .16)} ${f1(cy + (p[1] + q[1] - 2 * cy) * .16)} ${q.map(f1)}" class="${k} l" stroke-width="${w}" opacity="${op}"/>`; };
    for (let i = 0; i < 26; i++) { const g = 12 + 12 * (i % 2); o += chord(g + R() * 11, g + R() * 11, 's', 2, .9); o += i < 10 ? chord(12 + R() * 11, 24 + R() * 11, 's', 1.4, .8) : ''; } for (let i = 0; i < 15; i++) o += chord(R() * 11, i < 7 ? R() * 11 : 12 + R() * 23, 'a', 2.4, .95);
    for (let i = 0; i < n; i++) { const p = at(i); o += dot(p[0], p[1], i < 12 ? 6.4 : 4.6, i < 12 ? 'a' : 'i'); } return svg(400, 252, o).replace('"0 0 400', '"66 0 268'); },
  react() { // a stopwatch caught in the act
    const cx = 200, cy = 136, r = 84, a0 = -TAU / 4, a1 = -.16; const p = pol(cx, cy, r - 13, a1); let o = `<path d="M${cx} ${cy}V${cy - r + 13}A${r - 13} ${r - 13} 0 0 1 ${p.map(f1)}Z" class="s"/>` + ring(cx, cy, r, 'i', 6); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; o += line(`M${pol(cx, cy, r - 8, a).map(f1)}L${pol(cx, cy, r - (i % 5 ? 13 : 20), a).map(f1)}`, 'i', i % 5 ? 1.4 : 3); }
    o += `<path d="M186 30h28v11h-28zM194 41h12v12h-12z" class="i"/>` + line(`M${pol(cx, cy, r + 7, -.8).map(f1)}L${pol(cx, cy, r + 21, -.8).map(f1)}`, 'i', 8) + brush([pol(cx, cy, -20, a1), pol(cx, cy, 20, a1), pol(cx, cy, r - 15, a1)], 7, 2, 'a') + dot(cx, cy, 7, 'a'); return svg(400, 244, o).replace('"0 0 400', '"66 0 268'); },
  bind() { // an action and its echo pull towards each other
    let o = ''; const L = 128, Rr = 272, y = 122; [14, 30, 50, 76, 112].forEach((h, i) => { for (const d of h ? [-1, 1] : [1]) o += line([[L, y], [L + 30, y + d * h * .72], [200, y + d * h], [Rr - 30, y + d * h * .72], [Rr, y]], 's', 2.6 - i * .3); }); for (let i = 0; i < 4; i++) { o += ring(L, y, 30 + i * 13, 'i', 2.2 - i * .45, ` stroke-dasharray="${f1((30 + i * 13) * 2.3)} 999" transform="rotate(${113 + i} ${L} ${y})"`) + ring(Rr, y, 30 + i * 13, 'a', 2.2 - i * .45, ` stroke-dasharray="${f1((30 + i * 13) * 2.3)} 999" transform="rotate(${-67 + i} ${Rr} ${y})"`); }
    return svg(400, 244, o + dot(L, y, 21, 'i') + dot(Rr, y, 21, 'a'));
  },
  flash() { // the moving disc is already ahead of the flash
    let o = line([[-10, 190], [140, 104], [330, 78], [620, 128]], 's', 2, ' stroke-dasharray="2 9"'); const at = t => { const q = 1 - t; return [q * q * 40 + 2 * q * t * 210 + t * t * 430, q * q * 176 + 2 * q * t * 58 + t * t * 92]; }; for (let i = 0; i < 9; i++) { const p = at(i / 9.4); o += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(15 + i * 1.9)}" class="i l" stroke-width="2" opacity="${f1(.15 + i * .085)}"/>`; } const e = at(1); o += dot(e[0], e[1], 35, 'i');
    const x = 322, y = 182; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; o += brush([pol(x, y, 20, a), pol(x, y, 28, a), pol(x, y, i % 2 ? 38 : 52, a)], 5, .8, 'a'); } return svg(560, 250, o + dot(x, y, 13, 'a'));
  },
  stroop() { const t = (x, y, s, k, w) => `<text x="${x}" y="${y}" font-size="${s}" class="word ${k}">${w}</text>`; return svg(400, 244, t(34, 112, 104, 'a', 'blue') + t(212, 196, 104, 'w', 'red') + t(52, 196, 62, 'i', '333')); },
  motion() { let o = ''; for (let k = 0; k < 9; k++) { const a0 = k / 9 * TAU, A = [], B = []; for (let i = 0; i <= 22; i++) { const r = 5 + Math.pow(i / 22, 1.25) * 262, a = a0 + Math.log(r) * .92; A.push(pol(200, 122, r, a)); B.unshift(pol(200, 122, r, a + .36)); } o += `<path d="${smooth(A)}L${smooth(B).slice(1)}Z" class="${k % 3 ? 'i' : 'a'}"/>`; } return svg(400, 244, o, 0); },
  word() { // a helix that spells
    let o = ''; const X = i => 44 + i * 9.4, y = (i, s) => 124 + s * Math.sin(i * .29) * 62, a = range(157, i => [X(i - 50), y(i - 50, 1)]), b = range(157, i => [X(i - 50), y(i - 50, -1)]); for (let i = -50; i < 107; i += 2) if (Math.abs(Math.sin(i * .29)) > .3) o += line(`M${X(i)} ${f1(y(i, 1))}V${f1(y(i, -1))}`, 's', 3); o += line(a, 'i', 7) + line(b, 'a', 7);
    'CELLS'.split('').forEach((c, j) => { const i = (j + .5) * Math.PI / .29, x = X(i); o += `<text x="${f1(x)}" y="141" font-size="48" text-anchor="middle" class="word i halo">${c}</text>`; }); return svg(600, 220, o, 1).replace('0 0 600 220', '0 14 600 220');
  },
  child() { // a swing under a big tree
    const R = rng(23), tips = []; let o = dot(560, 104, 48, 'a') + shape('M-20 306C150 262 330 274 480 290S700 276 790 262V420H-20Z', 's'); o += brush([[226, 320], [236, 276], [234, 232], [226, 184]], 42, 22) + bough(227, 190, -2.05, 74, 20, 3, R, tips, 'i', .6) + bough(227, 192, -1.3, 78, 18, 3, R, tips, 'i', .6) + brush([[230, 236], [272, 206], [330, 192], [396, 184], [452, 166]], 19, 8) + bough(448, 167, -.5, 56, 8, 1, R, tips, 'i', .5) + bough(318, 194, -1.15, 52, 9, 2, R, tips, 'i', .55); o += tips.map((t, i) => `<ellipse cx="${f1(t[0])}" cy="${f1(t[1])}" rx="9" ry="5" class="${i % 7 ? 'i' : 'a'}" transform="rotate(${i * 47} ${f1(t[0])} ${f1(t[1])})"/>`).join('');
    o += line('M352 190 394 306M378 184 420 299', 'i', 2.4) + line('M386 308 428 297', 'i', 6) + dot(414, 252, 10, 'i') + shape('M405 262 426 259 434 292 402 300Z', 'i') + brush([[404, 274], [394, 258], [384, 250]], 5, 3) + brush([[422, 268], [412, 256], [398, 246]], 5, 3) + brush([[430, 292], [450, 300], [462, 288]], 7, 4) + brush([[424, 296], [444, 306], [458, 300]], 7, 4) + brush([[410, 246], [398, 262], [392, 276]], 5, 2);
    o += [[604, 196], [636, 178], [664, 204]].map(([x, y]) => line([[x - 11, y - 4], [x - 4, y - 7], [x, y], [x + 5, y - 7], [x + 12, y - 5]], 'i', 2.4)).join(''); for (let i = 0; i < 26; i++) { const x = 30 + i * 28 + R() * 14; o += brush([[x, 312 + R() * 20], [x + 3, 300], [x + 8, 290 - R() * 10]], 3, .6); } return svg(760, 350, o, 0);
  },
  jasmine() { // a sprig of Arabian jasmine: rounded, layered petals
    const petal = (x, y, a, l, w, k) => { const c = Math.cos(a), s = Math.sin(a), m = (u, v) => [x + c * u - s * v, y + s * u + c * v], p = [m(2, 0), m(l * .35, w * .5), m(l * .78, w * .62), m(l, 0), m(l * .78, -w * .62), m(l * .35, -w * .5)]; return shape(p, k) + shape(p, 'i l', ' stroke-width="2.4"') + line([m(l * .28, 0), m(l * .6, 1)], 's', 1.8); };
    const bloom = (x, y, s, t) => range(8, i => petal(x, y, t + i * TAU / 8, 46 * s, 30 * s, 'h')).join('') + range(5, i => petal(x, y, t + .3 + i * TAU / 5, 27 * s, 20 * s, 'h')).join('') + dot(x, y, 5.5 * s, 'a'); const leaf = (x, y, a, l) => { const c = Math.cos(a), s = Math.sin(a), m = (u, v) => [x + c * u - s * v, y + s * u + c * v]; return shape([m(0, 0), m(l * .3, l * .22), m(l * .68, l * .2), m(l, 0), m(l * .68, -l * .2), m(l * .3, -l * .22)], 'i') + line([m(4, 0), m(l * .86, 0)], 'g', 1.8) + range(4, i => line([m(l * (.2 + i * .15), 0), m(l * (.32 + i * .15), l * .11)], 'g', 1.2) + line([m(l * (.2 + i * .15), 0), m(l * (.32 + i * .15), -l * .11)], 'g', 1.2)).join(''); };
    const bud = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})">${line([[x, y], [x, y + 20]], 'i', 3)}<path d="M${x} ${y - 32}c13 10 13 25 0 33c-13-8-13-23 0-33Z" class="h"/><path d="M${x} ${y - 32}c13 10 13 25 0 33c-13-8-13-23 0-33Z" class="i l" stroke-width="2.4"/></g>`;
    return svg(560, 350, brush([[40, 350], [130, 268], [240, 208], [360, 176], [500, 104]], 9, 3) + leaf(150, 254, .55, 120) + leaf(196, 226, -2.35, 118) + leaf(330, 184, .95, 124) + leaf(408, 154, -.9, 96) + bud(486, 112, 42) + bud(452, 128, -14) + bloom(282, 158, 1.28, .2) + bloom(404, 226, .95, .5), 0);
  },
  peace() { // stones that settled, and water that did too
    let o = ''; for (let i = 0; i < 6; i++) o += `<ellipse cx="280" cy="258" rx="${120 + i * 46}" ry="${16 + i * 11}" class="s l" stroke-width="${3 - i * .35}" opacity="${1 - i * .12}"/>`; o += ring(280, 130, 104, 'a', 7, ' stroke-dasharray="560 200" stroke-linecap="round" transform="rotate(118 280 130)"'); const st = (x, y, a, b, k, t) => shape(range(10, i => { const q = i / 10 * TAU; return [x + Math.cos(q + t) * a * (1 + .05 * Math.sin(q * 3 + t)), y + Math.sin(q + t) * b * (1 + .06 * Math.cos(q * 2 + t))]; }), k); return svg(560, 320, o + st(280, 232, 86, 27, 'i', .2) + st(272, 187, 60, 20, 'i', 1) + st(287, 151, 42, 16, 'i', .5) + st(280, 122, 25, 12, 'i', .1) + line([[226, 224], [262, 216], [300, 217]], 'g', 2.4) + line([[240, 181], [262, 176], [286, 177]], 'g', 2.2) + line([[262, 147], [280, 143], [296, 145]], 'g', 2), 1);
  },
  tnf() { // TNF is a trimer: three identical parts, about to dock on three receptors
    let o = ''; for (let i = -26; i < 58; i++) { const x = -10 + i * 25, y = 268 + Math.sin(i * .42) * 9; o += dot(x, y, 8.5, 's') + dot(x, y + 48, 8.5, 's') + line(`M${x - 3} ${f1(y + 8)}v14M${x + 3} ${f1(y + 8)}v14M${x - 3} ${f1(y + 40)}v-13M${x + 3} ${f1(y + 40)}v-13`, 's', 1.8); }
    [300, 360, 420].forEach((x, i) => { const y = 262 + Math.sin(x / 25 * .42) * 9; o += `<path d="M${x} ${y + 62}V${y - 30}" class="i l" stroke-width="13"/><path d="M${x - 17} ${y - 58}c0 20 7 28 17 28s17-8 17-28" class="i l" stroke-width="9"/>`; });
    for (let k = 0; k < 3; k++) { const a = -TAU / 4 + k * TAU / 3, [x, y] = pol(360, 112, 37, a); o += shape(range(9, i => pol(x, y, 43 * (1 + .09 * Math.sin(i * 2.4 + k)), i / 9 * TAU)), 'a'); } for (let k = 0; k < 3; k++) { const a = -TAU / 4 + k * TAU / 3, [x, y] = pol(360, 112, 39, a); for (let j = 0; j < 3; j++) o += line(range(8, i => pol(x, y, 10 + j * 9.5, a - 1.5 + i * .43)), 'g', 2.6); } return svg(720, 340, o, 1);
  },
  about() { const tips = [], R = rng(77); let o = pyramidal(300, 300, 2.1, R, tips); return svg(600, 470, o + tips.map((t, i) => dot(t[0], t[1], i % 3 ? 4 : 7, i % 3 ? 'i' : 'a')).join('')); },
  git() { const c = (p, k) => p.map(([x, y]) => dot(x, y, 10, 'g') + ring(x, y, 10, k, 5)).join(''); return svg(400, 244, line('M60 176H340', 'i', 5) + line('M104 176C150 176 140 118 186 118H300', 'i', 5) + line('M186 118C224 118 214 66 254 66H322', 'a', 5) + c([[104, 176], [180, 176], [262, 176], [186, 118], [262, 118]], 'i') + c([[254, 66]], 'a') + dot(322, 66, 12, 'a')); },
};
const kept = {}; export const art = k => kept[k] ??= make[k]();
export const artNames = Object.keys(make);
