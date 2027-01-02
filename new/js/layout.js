// Cajal's hippocampus figure (Histologie du Systeme Nerveux, 1911), redrawn by hand as data.
// Coordinates follow the plate: 1268 wide, 687 high. Every ink point holds three places:
// on the paper and in the city. Pure data, no DOM, so node can audit it.
import { tag, clearRegistry } from './registry.js';

const TAU = Math.PI * 2;
export const KIND = { contour: 0, fibre: 1, dendrite: 2, cell: 3, dash: 4, soma: 5 };
export const GROUND_LIFT = 0.006;

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// smooth curve through points, evenly spaced
function curve(pts, step) {
  if (pts.length === 2) pts = [pts[0], [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2], pts[1]];
  const d = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    for (let k = 0; k < 14; k++) {
      const t = k / 14, a = t * t, b = a * t;
      d.push([0, 1].map(c => .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * a + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * b)));
    }
  }
  d.push(pts[pts.length - 1]);
  const L = [0]; for (let i = 1; i < d.length; i++) L.push(L[i - 1] + Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]));
  const n = Math.max(2, Math.round(L[L.length - 1] / step)), out = []; let j = 0;
  for (let i = 0; i <= n; i++) {
    const s = L[L.length - 1] * i / n; while (j < L.length - 2 && L[j + 1] < s) j++;
    const t = (s - L[j]) / (L[j + 1] - L[j] || 1); out.push([lerp(d[j][0], d[j + 1][0], t), lerp(d[j][1], d[j + 1][1], t)]);
  }
  out.length_ = L[L.length - 1]; return out;
}
const normalAt = (p, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };

// ---- the plate, traced by eye from the 1911 figure ----------------------------------------
const DG_ROW = [[872, 96], [832, 97], [786, 92], [736, 86], [692, 95], [652, 118], [628, 150], [623, 190], [638, 228], [672, 255], [715, 268], [762, 272], [812, 266]];
const DG_RIM = [[890, 56], [850, 32], [790, 18], [710, 22], [640, 40], [580, 75], [552, 120], [546, 170], [556, 220], [585, 266], [640, 306], [700, 331], [770, 341], [828, 322], [858, 288]];
const CA1_ROW = [[518, 458], [556, 487], [604, 508], [652, 528], [706, 545], [760, 560], [815, 570], [872, 567], [924, 553], [972, 533]];
const CA3_ROW = [[986, 526], [1030, 498], [1068, 460], [1095, 418], [1110, 370], [1113, 318], [1102, 268], [1074, 220], [1032, 184], [980, 162], [920, 148], [858, 142]];
const PERFORANT = [[18, 136], [110, 112], [230, 84], [350, 65], [440, 52], [500, 52], [534, 72], [546, 112], [543, 170], [556, 232], [592, 284], [650, 322], [720, 346], [800, 352], [868, 338], [915, 300]];
const MOSSY = [[660, 168], [700, 160], [760, 166], [830, 176], [900, 172], [960, 182], [1016, 204], [1056, 244], [1078, 296], [1082, 346]];
const SCHAFFER = [[1082, 346], [1046, 372], [990, 400], [920, 422], [840, 434], [760, 434], [680, 424], [596, 400]];
const ALVEUS = [[1262, 106], [1226, 176], [1198, 250], [1184, 340], [1160, 420], [1112, 500], [1040, 570], [950, 614], [860, 634], [760, 636], [660, 624], [560, 596], [476, 552], [420, 500], [374, 456], [318, 432], [250, 440]];

const FIBRES = [ // id, points, half width
  ['ec-1', [[14, 168], [70, 128], [180, 104], [300, 78], [420, 60], [500, 62], [528, 88], [534, 140], [536, 196], [560, 252], [606, 300], [670, 334], [740, 354], [820, 352], [890, 326], [916, 286]], 1],
  ['ec-2', [[18, 300], [28, 210], [62, 158], [140, 122], [280, 92], [410, 68], [490, 72], [520, 100], [526, 156], [532, 206], [562, 268], [618, 316], [690, 346], [770, 360], [850, 350], [912, 312]], .9],
  ['ec-3', [[36, 462], [34, 330], [44, 220], [90, 160], [180, 126], [320, 92], [430, 78], [496, 84], [514, 120], [520, 176], [540, 236], [586, 294], [650, 334], [730, 362], [820, 364], [900, 338], [950, 296]], 1],
  ['ec-4', [[66, 468], [64, 350], [70, 240], [112, 168], [200, 128]], 1],
  ['arch-1', [[258, 392], [260, 300], [282, 200], [330, 128], [396, 98], [470, 106], [546, 122]], 1],
  ['arch-2', [[310, 404], [318, 310], [356, 216], [412, 152], [462, 128], [500, 140], [524, 190], [540, 246], [580, 306], [650, 346], [740, 372], [840, 372], [930, 340]], 1],
  ['arch-3', [[352, 392], [374, 300], [416, 214], [466, 168], [520, 160], [556, 166]], 1],
  ['arch-4', [[372, 404], [396, 306], [440, 228], [486, 192], [516, 186], [522, 214], [534, 246]], 1],
  ['sch-1', [[1082, 346], [1058, 300], [1010, 330], [950, 384], [880, 416], [800, 428], [700, 420], [600, 396]], .9],
  ['sch-2', [[966, 148], [992, 114], [1014, 110], [1026, 132], [1018, 210], [996, 300], [940, 372], [860, 410], [760, 418], [660, 410], [596, 386]], 1],
  ['sch-3', [[1094, 250], [1126, 232], [1124, 202], [1094, 190], [1046, 214], [1012, 280], [980, 346], [910, 398], [820, 420]], 1],
  ['dg-ax-1', [[787, 92], [776, 112], [784, 136], [830, 146], [900, 150], [960, 162]], 1],
  ['dg-ax-2', [[626, 152], [652, 164], [690, 160], [750, 162], [820, 168], [890, 166], [950, 176]], 1],
  ['dg-ax-3', [[770, 272], [770, 234], [800, 208], [850, 190], [910, 184], [960, 186]], 1],
  ['ca1-ax-1', [[553, 490], [538, 536], [552, 580], [596, 608], [650, 622]], .9],
  ['ca1-ax-2', [[665, 548], [658, 596], [690, 622], [740, 634]], .9],
  ['ca1-ax-3', [[801, 580], [806, 612], [840, 634]], .9],
  ['ca1-ax-4', [[1000, 556], [1040, 566], [1090, 528], [1130, 480]], .9],
  ['ca3-ax-1', [[1108, 318], [1150, 320], [1180, 314]], .8],
  ['ca3-ax-2', [[1100, 406], [1150, 408], [1172, 380]], .9],
];
const CONTOURS = [
  ['rim-dentate', DG_RIM, 1.3],
  ['fimbria-top', [[890, 56], [960, 58], [1030, 78], [1092, 100], [1148, 88], [1196, 44], [1236, 12], [1268, 10]], 1.3],
  ['fimbria-in', [[1010, 108], [1070, 120], [1128, 124], [1152, 146], [1132, 186], [1122, 214]], 1.1],
  ['outer', [[420, 606], [520, 632], [640, 652], [760, 662], [880, 656], [990, 630], [1080, 586], [1150, 510], [1196, 420], [1222, 330], [1230, 270], [1246, 218]], 1.3],
  ['alveus-in', [[1252, 92], [1210, 140], [1190, 200], [1180, 300], [1160, 400], [1110, 490], [1030, 562], [930, 604], [800, 620], [660, 608], [540, 572], [450, 512], [400, 450]], 1],
];
// id, region, soma, size, branches from the soma (apical first), basal reach, trees standing in the city
const NEURONS = [
  ['ec-a', 'EC', [18, 352], 7, [[[18, 352], [26, 300], [36, 240], [34, 184]], [[26, 300], [44, 262], [56, 236]]], 36],
  ['ec-b', 'EC', [92, 330], 9, [[[92, 330], [96, 280], [108, 220], [114, 176]], [[92, 330], [66, 282], [44, 232]], [[96, 280], [128, 252], [140, 214]]], 42],
  ['ec-c', 'EC', [306, 220], 10, [[[306, 220], [316, 180], [330, 130], [336, 92]], [[316, 180], [360, 150], [402, 142]], [[330, 130], [366, 112], [384, 84]], [[310, 200], [296, 170], [292, 146]]], 40],
  ['sub-a', 'SUB', [452, 356], 11, [[[452, 356], [478, 334], [516, 312]], [[452, 356], [470, 322], [492, 296]], [[452, 356], [432, 334], [428, 316]]], 36],
  ['ca1-a', 'CA1', [553, 485], 11, [[[553, 485], [570, 430], [586, 380], [592, 320], [594, 268]], [[586, 380], [632, 352], [662, 318]], [[570, 430], [540, 400], [520, 372]]], 44],
  ['ca1-b', 'CA1', [665, 543], 11, [[[665, 543], [678, 490], [692, 430], [682, 384], [662, 336]], [[692, 430], [726, 396], [744, 346]], [[682, 384], [704, 356], [706, 324]]], 46],
  ['ca1-c', 'CA1', [801, 577], 12, [[[801, 577], [803, 528], [800, 474], [772, 420], [758, 362]], [[800, 474], [832, 424], [872, 384], [886, 346]], [[772, 420], [738, 392], [716, 366]], [[832, 424], [838, 380], [828, 346]]], 50],
  ['ca1-d', 'CA1', [970, 530], 12, [[[970, 530], [944, 482], [906, 428], [866, 382]], [[944, 482], [948, 428], [928, 378], [890, 352]], [[970, 530], [984, 474], [1002, 430]], [[906, 428], [870, 420], [838, 396]]], 42],
  ['ca3-a', 'CA3', [1098, 405], 12, [[[1098, 405], [1046, 394], [996, 384], [950, 388]], [[1046, 394], [1000, 360], [946, 346], [906, 352]], [[996, 384], [964, 406], [938, 412]]], 42],
  ['ca3-b', 'CA3', [1101, 248], 12, [[[1101, 248], [1056, 276], [1020, 300], [960, 322]], [[1056, 276], [1040, 312], [1046, 346]], [[1056, 276], [1018, 262], [980, 262]]], 40],
  ['ca3-c', 'CA3', [963, 157], 13, [[[963, 157], [944, 196], [912, 232], [878, 258]], [[944, 196], [948, 236], [936, 282]], [[944, 196], [920, 196], [890, 210]], [[948, 236], [974, 262], [992, 268]]], 44],
  ['dg-a', 'DG', [618, 151], 9, [[[618, 151], [590, 124], [566, 96]], [[618, 151], [584, 148], [558, 160]], [[590, 124], [586, 98], [600, 70]], [[584, 148], [572, 176], [558, 198]], [[590, 124], [564, 128], [552, 136]]], 0],
  ['dg-b', 'DG', [787, 84], 9, [[[787, 84], [780, 56], [758, 26]], [[787, 84], [800, 54], [812, 22]], [[780, 56], [784, 36], [786, 20]], [[800, 54], [826, 40], [846, 34]], [[787, 84], [760, 62], [736, 44]], [[800, 54], [798, 34], [800, 20]]], 0],
  ['dg-c', 'DG', [770, 280], 9, [[[770, 280], [752, 304], [728, 334]], [[770, 280], [784, 306], [792, 338]], [[752, 304], [758, 322], [756, 340]], [[784, 306], [808, 318], [822, 326]], [[770, 280], [744, 292], [712, 312]], [[784, 306], [774, 324], [772, 342]]], 0],
  ['ca3-d', 'CA3', [1106, 322], 9, [[[1106, 322], [1066, 316], [1030, 322], [996, 310]], [[1066, 316], [1036, 296], [1016, 286]]], 30],
];
// thin pale axon trees that fill the plate between the big cells
const PLEXUS = [
  [[134, 440], [140, 350], [178, 306], [202, 250], [206, 196]], [[178, 306], [160, 250], [172, 200], [160, 160]], [[140, 350], [112, 290], [118, 226]], [[204, 420], [202, 350], [216, 300], [246, 286]],
  [[282, 400], [290, 320], [282, 262]],   [[738, 622], [744, 548], [760, 500], [740, 462]], [[1060, 520], [1036, 470], [1010, 420]],
  [[870, 340], [890, 300], [878, 262], [900, 248]], [[890, 300], [916, 268], [930, 262]], [[652, 164], [668, 146], [690, 142]], [[668, 176], [682, 196], [680, 206]],
];

const REGION = {
  CA1: { h: [.42, 1.05] }, CA3: { h: [.3, .72] }, DG: { h: [.17, .4] }, EC: { h: [.16, .34] }, SUB: { h: [.2, .4] },
};

export function buildLayout({ portrait = false, detail = 1 }) {
  clearRegistry();
  const R = rng(1911);
  const step = detail < 1 ? 9 : 7;
  // On a phone the plate is re-set before anything grows: the long left side is tucked in, the height is stretched.
  const warp = portrait
    ? ([x, y]) => [x < 520 ? x * .46 : 239 + (x - 520) * .84, y * 1.34]
    : ([x, y]) => [x, y];
  const box = portrait ? { w: 867, h: 921 } : { w: 1268, h: 687 };
  const view = portrait ? { x0: 168, x1: 846, y0: 0, y1: 905 } : { x0: -30, x1: 1290, y0: -8, y1: 690 };
  const ox = (view.x0 + view.x1) / 2, oy = (view.y0 + view.y1) / 2;
  const world = (x, y) => [(x - ox) / 100, (y - oy) / 100];

  const paper = [], city = [], strokes = [], joints = [], dots = [], lanterns = [], cells = [], towers = [];

  // one stroke of ink. pts: {x, y, w, c?:[x,y,z]} ; birth runs from b0 to b1 along it
  function ink(id, pts, kind, b0, b1, parent = null) {
    const start = paper.length / 4, n = pts.length;
    pts.forEach((p, i) => {
      const [X, Z] = world(p.x, p.y), c = p.c || [X, GROUND_LIFT, Z];
      paper.push(X, Z, lerp(b0, b1, i / (n - 1)), p.w / 100);
      city.push(c[0], c[1], c[2], kind);
    });
    strokes.push({ id, start, count: n, kind });
    if (parent) joints.push({ id, child: start, parent });
    return start;
  }
  const wobble = (pts, amp) => { let a = R() * 9, b = R() * 9; return pts.map((p, i) => { const n = normalAt(pts, i), k = (Math.sin(i * .31 + a) + Math.sin(i * .83 + b) * .5) * amp; return [p[0] + n[0] * k, p[1] + n[1] * k]; }); };
  function line(id, raw, w, kind, b0, b1, { amp = .9, offset = 0, s = step * 1.5, taper = true } = {}) {
    let p = curve(raw.map(warp), s); if (offset) p = p.map((q, i) => { const n = normalAt(p, i); return [q[0] + n[0] * offset, q[1] + n[1] * offset]; });
    p = wobble(p, amp); const n = p.length - 1;
    return ink(id, p.map((q, i) => ({ x: q[0], y: q[1], w: w * (taper ? .45 + .55 * Math.pow(Math.sin(Math.PI * clamp(i / n, .03, .97)), .4) : 1) * (.85 + R() * .3) })), kind, b0, b1);
  }

  // 1. outlines and long fibres: the first sweeps of the pen
  CONTOURS.forEach(([id, p, w], i) => { line('contour-' + id, p, w * 1.5, KIND.contour, .02 + i * .035, .2 + i * .04); tag('contour-' + id, 'outline', '2027-01-01T21:20+02:00', 1); });
  FIBRES.forEach(([id, p, w], i) => { line('fibre-' + id, p, w * 1.3, KIND.fibre, .05 + i * .012, .28 + i * .014); tag('fibre-' + id, 'fibre', '2027-01-01T21:20+02:00', 1); });
  const bundle = (id, path, offs, w, b0) => { offs.forEach((o, i) => line(`${id}-${i}`, path, w, KIND.fibre, b0 + i * .012, b0 + .22 + i * .012, { offset: o, amp: 1.3 })); tag(id, 'bundle', '2027-01-01T21:20+02:00', 1, { parts: offs.length }); };
  bundle('bundle-perforant', PERFORANT, [0, -8, 9], 1.15, .06);
  bundle('bundle-schaffer', SCHAFFER, [0, 11], 1.05, .2);
  bundle('bundle-alveus', ALVEUS, [0, 4.5, -4.5, 9], 1.35, .1);
  bundle('bundle-mossy', MOSSY, [0], 1.1, .24);

  // 2. tram routes follow the real circuit: EC > DG > CA3 > CA1 > back out
  const routeDefs = [['perforant', PERFORANT, 'EC to DG'], ['mossy', MOSSY, 'DG to CA3'], ['schaffer', SCHAFFER, 'CA3 to CA1'], ['alveus', ALVEUS.slice(5), 'CA1 back to EC']];
  const routes = routeDefs.map(([id, p, label]) => {
    const q = curve(p.map(warp), 8);
    tag('tram-' + id, 'tram route', '2027-01-01T21:30+02:00', 1, { label });
    return { id, label, px: q, pts: q.map(([x, y]) => { const [X, Z] = world(x, y); return { x: X, z: Z }; }) };
  });
  const routeDist = (x, y) => { let m = 1e9; for (const r of routes) for (const q of r.px) m = Math.min(m, Math.hypot(q[0] - x, q[1] - y)); return m; };

  // 3. the big black neurons. In the city each stands on its own tower, like a winter tree
  const somas = NEURONS.map(n => ({ p: warp(n[2]), r: n[3] }));
  const addLantern = (q, b) => { const [X, Z] = world(q.x, q.y); lanterns.push({ p: [X, Z], c: q.c, b, s: R() }); };
  NEURONS.forEach(([id, region, at, r, branches, basal], ni) => {
    const S = warp(at), k = portrait ? .93 : 1, place = p => [S[0] + (p[0] - at[0]) * k, S[1] + (p[1] - at[1]) * k];
    const tip = place(branches[0][branches[0].length - 1]), al = Math.hypot(tip[0] - S[0], tip[1] - S[1]), A = [(tip[0] - S[0]) / al, (tip[1] - S[1]) / al];
    let Lx = [-A[1], A[0]]; if (Lx[0] < 0 || (Math.abs(Lx[0]) < .15 && Lx[1] > 0)) Lx = [-Lx[0], -Lx[1]];
    const [SX, SZ] = world(...S), H = { EC: .62, SUB: .6, CA1: .95, CA3: .8, DG: .5 }[region] * (.92 + R() * .16);
    const rise = portrait ? 1.28 : 1, grow = { EC: 1.05, SUB: 1.5, CA1: 1.12, CA3: 1.15, DG: 1.5 }[region];
    const b0 = .34 + (ni / NEURONS.length) * .3;
    const stand = (x, y, d) => { const u = (x - S[0]) * A[0] + (y - S[1]) * A[1], v = (x - S[0]) * Lx[0] + (y - S[1]) * Lx[1]; return [SX + v / 100 * grow * .95, H + Math.max(0, u) / 100 * grow * rise - Math.max(0, -u) / 100 * .25, SZ + d / 100]; };
    const P = (x, y, w, d) => ({ x, y, w, d, c: stand(x, y, d) });
    const first = strokes.length;
    // soma: a teardrop of solid ink
    const body = []; for (let i = -4; i <= 6; i++) { const t = i / 4, w = i < 0 ? Math.sqrt(1 - t * t * .96) : Math.pow(1 - i / 6.3, .8); body.push({ x: S[0] + A[0] * t * r * 1.5, y: S[1] + A[1] * t * r * 1.5, w: r * .78 * w, c: [SX, H * (.15 + .6 * (i + 4) / 10), SZ] }); }
    ink('soma-' + id, body, KIND.soma, b0 - .02, b0 + .03);
    towers.push({ id, region, x: SX, z: SZ, r: r * .0145 * (portrait ? 1.05 : 1), h: H, b: b0 });

    const tipsOf = [];
    function limb(name, pts, w0, w1, t0, t1, parent, spines) { // pts already {x,y,d}
      const n = pts.length - 1, out = pts.map((p, i) => P(p.x, p.y, lerp(w0, w1, Math.pow(i / n, .7)) * (.82 + R() * .36), p.d));
      const start = ink(name, out, KIND.dendrite, t0, t1, parent);
      if (spines) for (let i = 1; i < n; i++) if (R() < spines) { // Cajal's small thorns
        const s = R() < .5 ? -1 : 1, q = out[i], nn = normalAt(pts.map(p => [p.x, p.y]), i), l = 3.5 + R() * 4.5, t = lerp(t0, t1, i / n) + .015;
        const e = P(q.x + nn[0] * s * l, q.y + nn[1] * s * l, .8, q.d + (R() - .5) * 4);
        ink(name + '-thorn', [{ ...q, w: 1.2 }, e], KIND.dendrite, t, t + .01, start + i);
      }
      return { out, start };
    }
    function twig(from, startIndex, ang, len, w, t0, lvl, slope) {
      const n = Math.max(3, Math.round(len / step)), pts = [{ x: from.x, y: from.y, d: from.d }]; let a = ang, bend = (R() - .5) * .16;
      for (let i = 0; i < n; i++) { a += bend + (R() - .5) * .34; const q = pts[i]; pts.push({ x: q.x + Math.cos(a) * len / n, y: q.y + Math.sin(a) * len / n, d: q.d + slope * len / n }); }
      const L = limb(`twig-${id}`, pts, w * 1.3, .75, t0, t0 + .05, startIndex, .12);
      if (lvl > 0) { const c = 1 + (R() < .6); for (let k = 0; k < c; k++) { const i = Math.max(1, Math.floor(n * (.35 + R() * .45))); twig(L.out[i], L.start + i, a + (R() < .5 ? -1 : 1) * (.5 + R() * .5), len * (.45 + R() * .25), w * .7, t0 + .025, lvl - 1, slope + (R() - .5) * 1.1); } }
      else if (R() < .8) addLantern(L.out[L.out.length - 1], t0 + .06);
    }
    const mains = []; // earlier limbs, so that side limbs start exactly on them
    branches.forEach((br, bi) => {
      const raw = br.map(place); let from = null;
      if (bi) { // find the nearest earlier ink point to start from
        let best = 1e9; for (const m of mains) m.out.forEach((q, i) => { const d = Math.hypot(q.x - raw[0][0], q.y - raw[0][1]); if (d < best) { best = d; from = { q, i: m.start + i, w: q.w }; } });
        raw[0] = [from.q.x, from.q.y];
      }
      const c = curve(raw, step), slope = (R() - .5) * (bi ? 1.2 : .5), d0 = from ? from.q.d : 0;
      const pts = wobble(c, .8).map((p, i) => ({ x: i ? p[0] : c[0][0], y: i ? p[1] : c[0][1], d: d0 + slope * i * step }));
      const big = region === 'DG' ? .55 : region === 'EC' ? .8 : 1, w0 = from ? Math.max(2, from.w * .85) : r * .46 * big, t0 = b0 + .02 + (from ? .07 : 0);
      const L = limb(`limb-${id}-${bi}`, pts, w0, region === 'DG' ? 1.1 : 1.5, t0, t0 + .12, from && from.i, region === 'DG' ? .1 : .3);
      mains.push(L); tipsOf.push(L.out[L.out.length - 1]);
      const n = pts.length, gap = region === 'DG' ? 4 : 5;
      for (let i = 2 + Math.floor(R() * 2); i < n - 1; i += gap + Math.floor(R() * 3)) {
        const ii = Math.floor(i), a = pts[Math.max(0, ii - 1)], b = pts[ii + 1], h = Math.atan2(b.y - a.y, b.x - a.x), s = R() < .5 ? -1 : 1;
        twig(L.out[ii], L.start + ii, h + s * (.65 + R() * .6), (region === 'DG' ? 18 : 30) + R() * (region === 'DG' ? 12 : 30), L.out[ii].w * .55 + .25, t0 + .12 * ii / n + .02, R() < .55 ? 1 : 0, (R() - .5) * 1.8);
      }
      for (const s of [-.4, .35]) { const q = L.out[n - 1], a = pts[n - 3]; twig(q, L.start + n - 1, Math.atan2(q.y - a.y, q.x - a.x) + s, 16 + R() * 16, .9, t0 + .13, 0, (R() - .5) * 1.5); }
    });
    // basal dendrites stay low: in the city they are the roots and lanes round the tower
    if (basal) for (let i = 0; i < 5; i++) {
      const a = Math.atan2(-A[1], -A[0]) + (i - 2) * .5 + (R() - .5) * .25, n = Math.round(basal / step) + 1, pts = [{ x: S[0], y: S[1] }]; let h = a;
      const len = basal * (.7 + R() * .5); for (let j = 0; j < n; j++) { h += (R() - .5) * .4; const q = pts[j]; pts.push({ x: q.x + Math.cos(h) * len / n, y: q.y + Math.sin(h) * len / n }); }
      const o = pts.map((p, j) => ({ ...p, w: lerp(r * .32, .9, Math.pow(j / n, .6)) })), st = ink(`basal-${id}-${i}`, o, KIND.contour, b0 + .02, b0 + .09);
      for (let j = 1; j < n; j++) if (R() < .35) { const q = o[j], g = h + (R() < .5 ? -1 : 1) * (.7 + R() * .5), l = 8 + R() * 12; ink(`basal-${id}-twig`, [{ ...q, w: 1 }, { x: q.x + Math.cos(g) * l * .5, y: q.y + Math.sin(g) * l * .5, w: .8 }, { x: q.x + Math.cos(g + .3) * l, y: q.y + Math.sin(g + .3) * l, w: .5 }], KIND.contour, b0 + .07, b0 + .09, st + j); }
    }
    tag('neuron-' + id, 'neuron', '2027-01-01T21:25+02:00', 1, { region, parts: strokes.length - first });
  });
  PLEXUS.forEach((p, i) => { const q = curve(p.map(warp), step * 1.2), o = wobble(q, 1.6), b = .4 + i * .02, st = line; const s0 = ink('plexus-' + i, o.map((v, j) => ({ x: v[0], y: v[1], w: lerp(1.5, .8, j / o.length) })), KIND.fibre, b, b + .14);
    for (let j = 2; j < o.length - 1; j += 4 + Math.floor(R() * 4)) { const n = normalAt(o, j), s = R() < .5 ? -1 : 1, l = 9 + R() * 20; ink('plexus-twig', [{ x: o[j][0], y: o[j][1], w: .7 }, { x: o[j][0] + n[0] * s * l * .5 + 2, y: o[j][1] + n[1] * s * l * .5 - 3, w: .6 }, { x: o[j][0] + n[0] * s * l, y: o[j][1] + n[1] * s * l - 8, w: .4 }], KIND.fibre, b + .14 * j / o.length, b + .14 * j / o.length + .03, s0 + j); } });
  tag('plexus', 'thin axon trees', '2027-01-01T21:25+02:00', 1, { parts: PLEXUS.length });

  // 4. rows of small cells. Each oval is also the footprint of one building
  const keep = [];
  function cell(x, y, rx, ry, rot, region, b, peak = 1) {
    if (somas.some(s => Math.hypot(s.p[0] - x, s.p[1] - y) < s.r * 1.45 + Math.max(rx, ry) + 1)) return;
    if (routeDist(x, y) < Math.max(rx, ry) + 5) return;
    if (keep.some(c => Math.hypot(c[0] - x, c[1] - y) < (c[2] + Math.min(rx, ry)) * 1.02)) return;
    keep.push([x, y, Math.min(rx, ry)]);
    const [X, Z] = world(x, y), [a, z] = REGION[region].h, seed = R();
    cells.push({ region, x: X, z: Z, rx: rx / 100, rz: ry / 100, rot, h: lerp(a, z, Math.pow(seed, 1.3)) * peak, seed, b });
    const n = 9, o = [], ph = R() * TAU, gap = R() * .12; for (let i = 0; i <= n; i++) { const t = ph + TAU * (1 - gap) * i / n, cx = Math.cos(t) * rx * 1.06, cy = Math.sin(t) * ry * 1.06; o.push({ x: x + cx * Math.cos(rot) - cy * Math.sin(rot), y: y + cx * Math.sin(rot) + cy * Math.cos(rot), w: region === 'CA1' ? 1.35 : 1.15 }); }
    ink('cell-' + region, o, KIND.cell, b, b + .03);
  }
  function row(path, region, offs, gap, rx, ry, b0, b1, peakFn = () => 1) {
    const p = curve(path.map(warp), 2), n = Math.floor(p.length_ / gap);
    offs.forEach((o, oi) => { for (let i = 0; i <= n; i++) { const t = clamp((i + (oi % 2) * .5) / n), j = Math.round(t * (p.length - 1)), m = normalAt(p, j), q = p[j], jx = (R() - .5) * 3, k = .88 + R() * .24; cell(q[0] + m[0] * (o + jx), q[1] + m[1] * (o + jx), rx * k, ry * k, Math.atan2(m[1], m[0]) - Math.PI / 2, region, lerp(b0, b1, t) + oi * .01, peakFn(t)); } });
  }
  const g = portrait ? .93 : 1;
  row(CA1_ROW, 'CA1', [-9, 12].map(v => v * g), 18 * g, 7.1, 9.4, .26, .5, t => .62 + .5 * Math.exp(-Math.pow((t - .55) * 3, 2)));
  row(CA3_ROW, 'CA3', [-9, 10].map(v => v * g), 18.5 * g, 7, 8.6, .46, .72);
  row(DG_ROW, 'DG', [-7, 10].map(v => v * g), 16.5 * g, 6.5, 7, .36, .62);
  for (let i = 0; i < 130; i++) { // loose houses: the outer dentate, the subiculum and the entorhinal side
    const z = i % 4, c = z < 2 ? DG_RIM : null; let x, y, reg;
    if (c) { const p = curve(c.map(warp), 4), j = Math.floor(R() * p.length), m = normalAt(p, j), o = -(12 + R() * 20); x = p[j][0] + m[0] * o; y = p[j][1] + m[1] * o; reg = 'DG'; }
    else if (z === 2) { [x, y] = warp([400 + R() * 120, 250 + R() * 200]); reg = 'SUB'; } else { [x, y] = warp([20 + R() * 360, 190 + R() * 150]); reg = 'EC'; }
    if (z === 3 || z === 2 && i > 70) continue; cell(x, y, 5.6 + R() * 1.4, 6 + R() * 1.4, R() * 3, reg, .55 + R() * .2, .8);
  }
  for (const reg of ['CA1', 'CA3', 'DG', 'SUB']) tag('houses-' + reg, 'district', '2027-01-01T21:30+02:00', 1, { parts: cells.filter(c => c.region === reg).length });
  towers.forEach(t => { tag('tower-' + t.id, 'tower', '2027-01-01T21:30+02:00', 1); });

  // 5. stipple and dashes: the last, patient part of the drawing
  const dot = (x, y, s, b) => { const [X, Z] = world(x, y); dots.push({ p: [X, Z], s: s / 100, b, seed: R() }); };
  { const p = curve(DG_RIM.map(warp), 3), q = curve(DG_ROW.map(warp), 3), n = detail < 1 ? 900 : 1250;
    for (let i = 0; i < n; i++) { const t = R(), a = p[Math.round(t * (p.length - 1))], b = q[Math.round(t * (q.length - 1))], k = .05 + Math.pow(R(), .8) * 1.15; dot(lerp(a[0], b[0], k) + (R() - .5) * 7, lerp(a[1], b[1], k) + (R() - .5) * 7, .9 + R() * .8, .5 + t * .3 + R() * .18); }
    const c = curve(CA3_ROW.map(warp), 3); for (let i = 0; i < n * .28; i++) { const t = R(), j = Math.round(t * (c.length - 1)), m = normalAt(c, j), o = (R() + R() - 1) * 26; dot(c[j][0] + m[0] * o, c[j][1] + m[1] * o, .9 + R() * .6, .66 + t * .2 + R() * .1); } }
  tag('stipple', 'dots', '2027-01-01T21:25+02:00', 1, { parts: dots.length });
  let nd = 0; const dash = (x, y, a, l, w, b) => { nd++; [x, y] = warp([x, y]); const c = Math.cos(a) * l / 2, s = Math.sin(a) * l / 2, k = (R() - .5) * l * .15; ink('dash', [{ x: x - c, y: y - s, w: w * .5 }, { x: x - s * .1 + k * .3, y: y + c * .1 + k * .3, w }, { x: x + c, y: y + s, w: w * .4 }], KIND.dash, b, b + .015); };
  const many = detail < 1 ? .7 : 1;
  for (let i = 0; i < 150 * many; i++) { const t = R(), y = lerp(330, 470, Math.pow(t, .7)), sp = lerp(40, 190, t); const x = 330 + (R() - .5) * 2 * sp - t * 70; if (x < 8) continue; dash(x, y, 1.75 - (x - 300) * .0016 + (R() - .5) * .3 - t * .25, 11 + R() * 14, 1.5 + R() * 1.1, .4 + R() * .35); }
  for (let i = 0; i < 130 * many; i++) { const u = R(), e = R(); // fan of white matter into the alveus
    const a = curve([[250, 446], [330, 430], [392, 452], [436, 510], [500, 560], [600, 604]], 6), j = Math.floor(u * (a.length - 1)), m = normalAt(a, j), wd = lerp(44, 14, u); dash(a[j][0] + m[0] * e * wd, a[j][1] + m[1] * e * wd, Math.atan2(-m[0], m[1]) + (R() - .5) * .2, 22 + R() * 24, 1.4 + R() * 1.1, .42 + u * .25 + R() * .1); }
  for (let i = 0; i < 110 * many; i++) { const t = R(), e = R(), a = [lerp(1060, 1255, t), lerp(104, 26, Math.pow(t, 1.5))], b = [lerp(1140, 1262, t), lerp(250, 100, t)]; dash(lerp(a[0], b[0], e), lerp(a[1], b[1], e) + 6, -1.0 + e * -.35 + (1 - t) * .5 * (1 - e) + (R() - .5) * .3, 9 + R() * 10, 1.3 + R() * .6, .6 + R() * .3); }
  for (let i = 0; i < 70 * many; i++) { const t = R(); dash(lerp(430, 830, t), lerp(628, 664, Math.sqrt(t)) + R() * 26 * (1.1 - t), .12 - t * .1 + (R() - .5) * .5, 6 + R() * 8, 1.2 + R() * .5, .7 + R() * .25); }
  tag('dashes', 'white matter dashes', '2027-01-01T21:25+02:00', 1, { parts: nd });
  tag('lanterns', 'lights on dendrite tips', '2027-01-01T21:30+02:00', 1, { parts: lanterns.length });

  const rect = { x0: world(view.x0, 0)[0], x1: world(view.x1, 0)[0], z0: world(0, view.y0)[1], z1: world(0, view.y1)[1] };
  const full = { x0: world(0, 0)[0], x1: world(box.w, 0)[0], z0: world(0, 0)[1], z1: world(0, box.h)[1] };
  return { portrait, paper: new Float32Array(paper), city: new Float32Array(city), strokes, joints, dots, lanterns, cells, towers, routes, rect, full, boxOf: { ox, oy, w: box.w, h: box.h } };
}

// Where each pen point stands in the city, in metres, and what it becomes: 1 part of a neuron, -1 a fibre that carries signals, 0 the rest.
const TALL = .17; // how high a neuron stands, as a share of what the plate would give it: about 55 metres for the largest
export function standing(L) { const n = L.paper.length / 4;
    const up = new Float32Array(n * 4); for (const s of L.strokes) { const limb = /^(soma|limb|twig|basal)-/.test(s.id), t = limb && L.towers.find(t => s.id.includes('-' + t.id)), high = s.id.startsWith('basal') ? () => 0 : s.id.startsWith('soma') ? y => Math.max(0, y / t.h - .15) * .5 : t ? y => Math.max(.02, y - t.h) : y => y; /* the trunk grows out of the ground, and the cell body is its foot */ for (let i = s.start; i < s.start + s.count; i++) up.set([L.city[i * 4] * 100, high(L.city[i * 4 + 1]) * 100 * TALL + 2.3, L.city[i * 4 + 2] * 100, limb ? 1 : s.kind === 1 ? -1 : 0], i * 4); }
  return up; }
