import * as T from '../vendor/three/three.module.min.js';
import { buildLayout, standing } from './layout.js';
import { tag } from './registry.js';
import * as S from './shaders.js';

// HSLA tokens in tokens.css are the only source of colour
export function token(name) {
  const m = getComputedStyle(document.documentElement).getPropertyValue(name).match(/hsla?\(([^)]+)\)/)[1].split(',').map(parseFloat);
  const [h, s, l] = [m[0] / 360, m[1] / 100, m[2] / 100], q = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h * 12) % 12; return l - q * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return new T.Vector3(f(0), f(8), f(4));
}
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;

// The drawing on its sheet of paper. Its pen lines are kept as plain numbers, so the city can take over the very same lines.
export class Museum {
  constructor(canvas, { lowPower = false } = {}) {
    this.canvas = canvas; this.low = lowPower; this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false }); this.r.sortObjects = true; this.maxDpr = lowPower ? 1.5 : 2; this.dpr = Math.min(devicePixelRatio || 1, this.maxDpr);
    this.cam = new T.PerspectiveCamera(30, 1, .3, 160); this.scene = new T.Scene(); this.view = { yaw: 0, pitch: 0 }; const c = n => ({ value: token(n) });
    this.u = { uInk: { value: 0 }, uTime: { value: 0 }, uPaper: c('--gl-paper'), uFibre: c('--gl-paper-fibre'), uInkCol: c('--gl-ink'), uLamp: c('--gl-lamp'), uMinPx: { value: .5 }, tNoise: { value: bakeNoise() } }; this.uProj = { value: 1 };
  }
  build(portrait) {
    if (this.group) { this.scene.remove(this.group); this.group.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); this.ink.tPts.value.dispose(); this.ink.tUp.value.dispose(); } this.group = new T.Group(); this.scene.add(this.group);
    const L = this.layout = buildLayout({ portrait, detail: this.low ? .8 : 1 }), n = L.paper.length / 4, rows = Math.ceil(n / 256), tx = a => { const d = new Float32Array(256 * rows * 4); d.set(a); const t = new T.DataTexture(d, 256, rows, T.RGBAFormat, T.FloatType); t.needsUpdate = true; return { value: t }; };
    // where each pen point stands in the city, in metres, and what it becomes: 1 part of a neuron, -1 a fibre that carries signals, 0 the rest
    const up = standing(L);
    const pt = new Float32Array(n * 6), lines = [], limbs = []; for (const s of L.strokes) { const ix = /^(soma|limb|twig|basal)-/.test(s.id) ? limbs : lines; for (let i = 0; i < s.count; i++) { const k = s.start + i, e = i === 0 ? -1 : i === s.count - 1 ? 1 : 0; pt.set([k, -1, e, k, 1, e], k * 6); if (e < 1) ix.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2); } }
    const a = new T.BufferAttribute(pt, 3), geo = ix => { const g = new T.BufferGeometry(); g.setAttribute('aPt', a); g.setAttribute('position', a); g.setIndex(ix); return g; }, dots = new T.BufferGeometry(); dots.setAttribute('position', new T.Float32BufferAttribute(L.dots.flatMap(d => [d.p[0], .006, d.p[1]]), 3)); dots.setAttribute('iS', new T.Float32BufferAttribute(L.dots.flatMap(d => [d.s, d.b, 0]), 3));
    const low = this.low ? '#define LOW\n' : '', I = this.ink = { tPts: tx(L.paper), tUp: tx(up), up, lines: geo(lines), limbs: geo(limbs), dots }, mat = (vs, fs, opt) => new T.ShaderMaterial({ vertexShader: low + '#define SCL 1.\n' + S.INK_HEAD + vs, fragmentShader: low + S.INK_HEAD + fs, uniforms: { ...this.u, uProj: this.uProj, tPts: I.tPts, tUp: I.tUp }, side: T.DoubleSide, ...opt }), put = (m, name, o) => { m.name = name; m.frustumCulled = false; m.renderOrder = o; this.group.add(m); };
    const g = new T.PlaneGeometry(200, 200); g.rotateX(-Math.PI / 2); put(new T.Mesh(g, new T.ShaderMaterial({ vertexShader: S.groundVS, fragmentShader: low + S.groundFS, uniforms: this.u })), 'paper', -5); const wet = { transparent: true, depthWrite: false }; put(new T.Mesh(I.limbs, mat(S.strokeVS, S.strokeFS, wet)), 'ink-neurons', 4); put(new T.Mesh(I.lines, mat(S.strokeVS, S.strokeFS, wet)), 'ink', 5); put(new T.Points(dots, mat(S.dotVS, S.dotFS, wet)), 'stipple', 4.5);
    tag('ground', 'sheet of paper', '2027-01-02T03:20+02:00', 2); this.resize();
  }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; this.w = w; this.h = h;
    this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 44 : 34; this.cam.updateProjectionMatrix();
    this.uProj.value = h * this.dpr / 2 / Math.tan(this.cam.fov * Math.PI / 360); this.u.uMinPx.value = .5 * Math.max(1, this.dpr * .75); this.compose();
  }
  // The camera's place is worked out from where the words really are, so no pen line ever runs under them.
  // z = { intro: text box in px, bar: height of the top bar, safe: height that is never under the browser's own bar }
  compose(z = this.zones) {
    if (!z || !this.layout) return; this.zones = z; const { w, h } = this, L = this.layout.rect, tv = Math.tan(this.cam.fov * Math.PI / 360), W = L.x1 - L.x0, D = L.z1 - L.z0, por = this.layout.portrait, safe = z.safe; let u, cx, cy;
    if (por) { const top = z.intro.bottom + 14, room = safe - top - 14; u = Math.min(w / W, room / D); cx = w / 2; cy = top + Math.min(room / 2, u * D / 2 + (room - u * D) * .38); }
    else { const top = z.bar * .82; u = Math.min((safe - top - 10) / D, w * .97 / W);
      // shrink a little at a time until no stroke comes near the words
      const P = this.layout.paper, box = z.intro; for (let n = 0; n < 30; n++) { cx = Math.max(w / 2, w - u * W / 2 - w * .03); cy = top + u * D / 2 + Math.max(0, (safe - top - u * D) * .3); let hit = false; for (let i = 0; i < P.length && !hit; i += 8) { const X = cx + (P[i] - (L.x0 + L.x1) / 2) * u, Y = cy + (P[i + 1] - (L.z0 + L.z1) / 2) * u; hit = X < box.right + 18 && Y > box.top - 16; } if (!hit) break; u *= .975; } cy = top + u * D / 2 + Math.max(0, (safe - top - u * D) * .3); }
    this.shots = { paper: { t: [(L.x0 + L.x1) / 2 - (cx - w / 2) / u, 0, (L.z0 + L.z1) / 2 - (cy - h / 2) / u], r: h / 2 / tv / u } };
  }
  frame(ink, time) { const { t, r } = this.shots.paper; this.u.uInk.value = ink; this.u.uTime.value = time; this.cam.position.set(t[0], r, t[2]); this.cam.rotation.set(-Math.PI / 2, 0, 0, 'YXZ'); this.cam.updateMatrixWorld(); this.r.render(this.scene, this.cam); }
  warm() { this.frame(1.4, 0); this.frame(0, 0); }
}
export function bakeNoise() { // smooth value noise, 64 cells across, tiles without a seam
  const n = 512, c = 64, k = n / c, d = new Uint8Array(n * n * 4), g = new Float32Array(c * c); let s = 7; for (let i = 0; i < g.length; i++) { s = (s * 16807) % 2147483647; g[i] = s / 2147483647; }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = Math.floor(x / k), Y = Math.floor(y / k), f = ((x % k) + .5) / k, h = ((y % k) + .5) / k, a = f * f * (3 - 2 * f), b = h * h * (3 - 2 * h), at = (i, j) => g[(j % c) * c + i % c];
    const v = lerp(lerp(at(X, Y), at(X + 1, Y), a), lerp(at(X, Y + 1), at(X + 1, Y + 1), a), b), o = (y * n + x) * 4; d[o] = d[o + 1] = d[o + 2] = v * 255; d[o + 3] = 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
