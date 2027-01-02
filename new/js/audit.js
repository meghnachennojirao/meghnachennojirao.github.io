// An algorithmic check of everything that was built. Runs in the page (?audit) and in node (tools/audit.mjs).
import { KIND, GROUND_LIFT, standing } from './layout.js';
const v = (a, i) => [a[i * 4], a[i * 4 + 1], a[i * 4 + 2]], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

export function audit(L, registry) {
  const checks = [], ok = (name, pass, note) => checks.push({ name, pass: !!pass, note }), n = L.paper.length / 4, up = standing(L);
  const finite = a => { let b = 0; for (const x of a) if (!Number.isFinite(x)) b++; return b; };
  const bad = finite(L.paper) + finite(L.city) + finite(up) + finite(L.cells.flatMap(c => [c.x, c.z, c.h, c.rx, c.rz])) + finite(L.lanterns.flatMap(c => [...c.p, ...c.c])) + finite(L.dots.flatMap(c => c.p));
  ok('no broken numbers', bad === 0, `${n} ink points, ${bad} broken`);
  let born = 0; for (let i = 0; i < n; i++) if (L.paper[i * 4 + 2] > 1.02 || L.paper[i * 4 + 2] < 0) born++; ok('all ink is drawn by the end', born === 0, `${born} late points`);

  let w = [0, 0, 0], off = 0; for (const j of L.joints) { const a = [L.paper[j.child * 4], L.paper[j.child * 4 + 1], 0], b = [L.paper[j.parent * 4], L.paper[j.parent * 4 + 1], 0], d = [dist(a, b), dist(v(L.city, j.child), v(L.city, j.parent)), dist(v(up, j.child), v(up, j.parent)) / 100]; w = w.map((x, i) => Math.max(x, d[i])); if (Math.max(...d) > .012) off++; }
  ok('branches join their parents, lying and standing', off === 0, `${L.joints.length} joints, widest gap ${Math.max(...w).toFixed(4)}`);
  let tg = 0, tn = 0; for (const t of L.towers) { const s = L.strokes.find(s => s.id === `limb-${t.id}-0`), a = v(L.city, s.start); tg = Math.max(tg, dist(a, [t.x, t.h, t.z])); tn++; }
  ok('limbs start at the top of the cell body', tg < .02, `${tn} neurons, widest gap ${tg.toFixed(4)}`);
  let foot = 0; for (const t of L.towers) { const s = L.strokes.find(s => s.id === `limb-${t.id}-0`); foot = Math.max(foot, Math.abs(up[s.start * 4 + 1] - 2.3), Math.hypot(up[s.start * 4] - t.x * 100, up[s.start * 4 + 2] - t.z * 100)); } let low = 0; for (let i = 0; i < n; i++) if (up[i * 4 + 1] < 2.29) low++; ok('every neuron stands with its foot on the ground', foot < 1.5 && !low, `trunks start within ${foot.toFixed(2)} m of the ground at their cell body, ${low} points below it`);
  const homes = L.strokes.filter(s => s.id.startsWith('cell-')); let hm = homes.length !== L.cells.length ? 1 : 0, far = 0;
  homes.forEach((s, k) => { let x = 0, z = 0, c = L.cells[k]; for (let i = s.start; i < s.start + s.count - 1; i++) { x += L.paper[i * 4]; z += L.paper[i * 4 + 1]; } const d = Math.hypot(x / (s.count - 1) - c.x, z / (s.count - 1) - c.z); far = Math.max(far, d); if (d > .03) hm++; });
  ok('every house stands on its own drawn cell', hm === 0, `${L.cells.length} houses, widest shift ${far.toFixed(4)}`);
  let lap = 0; const all = [...L.cells.map(c => [c.x, c.z, Math.min(c.rx, c.rz)]), ...L.towers.map(c => [c.x, c.z, c.r * .8])]; for (let i = 0; i < all.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(all[i][0] - all[j][0], all[i][1] - all[j][1]) < (all[i][2] + all[j][2]) * .97) lap++;
  ok('no house stands inside another', lap === 0, `${lap} overlaps`);
  let hit = 0, tight = 9; for (const r of L.routes) for (const p of r.pts) for (const c of L.cells) { const d = Math.hypot(p.x - c.x, p.z - c.z) - Math.max(c.rx, c.rz); tight = Math.min(tight, d); if (d < .0475) hit++; }
  ok('main paths clear the houses', hit === 0, `tightest gap ${tight.toFixed(3)}, at least 0.0475 wanted`);
  let jump = 0; for (const r of L.routes) for (let i = 1; i < r.pts.length; i++) jump = Math.max(jump, Math.hypot(r.pts[i].x - r.pts[i - 1].x, r.pts[i].z - r.pts[i - 1].z));
  ok('main paths have no breaks', jump < .2, `longest step ${jump.toFixed(3)}`);
  const ends = ['mossy', 'schaffer'].map(id => L.routes.find(r => r.id === id).pts), link = Math.hypot(ends[0].at(-1).x - ends[1][0].x, ends[0].at(-1).z - ends[1][0].z); ok('DG to CA3 line meets the CA3 to CA1 line', link < .02, `gap ${link.toFixed(4)}`);

  let under = 0, min = 9; for (let i = 0; i < n; i++) { const y = L.city[i * 4 + 1]; if (y < GROUND_LIFT - .0005 && L.city[i * 4 + 3] !== KIND.soma) under++; min = Math.min(min, y); }
  const d = 20, N = .3, F = 160, step = d * d * (F - N) / (N * F) / 2 ** 24; // one step of a 24 bit depth buffer at the far side of the city
  ok('flat ink never fights the ground', under === 0 && step * 4 < GROUND_LIFT, `lowest ink ${min.toFixed(4)}, depth step ${step.toFixed(6)}`);
  const ids = new Set(registry.map(r => r.id)), un = [...L.towers.map(t => 'tower-' + t.id), ...L.towers.map(t => 'neuron-' + t.id), ...L.routes.map(r => 'tram-' + r.id)].filter(x => !ids.has(x));
  ok('everything is tagged and time stamped', un.length === 0 && ids.size === registry.length && registry.every(r => !Number.isNaN(Date.parse(r.built))), `${registry.length} tags`);
  return { pass: checks.every(c => c.pass), checks };
}
