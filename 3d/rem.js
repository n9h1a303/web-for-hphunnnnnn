// Stage curtain: two velvet panels simulated as cloth (Verlet), hung from carriers on a track.
// The track only moves the top edge. Folds, lag, swing and settling come from mass, gravity and fabric length.
import { T, neuLau, LoXo, kep } from './chung.js?v=6';
const TAU = Math.PI * 2;
/* slope amplitude of a sine pleat whose arc length is `ratio` times its width */
const BANG = (() => { const b = []; for (let i = 0; i <= 400; i++) { const m = i * .05; let l = 0; for (let k = 0; k < 64; k++) l += Math.hypot(1, m * Math.cos((k + .5) / 64 * TAU)); b.push(l / 64); } return b; })();
const doc = r => { let a = 0, b = 400; while (b - a > 1) { const c = (a + b) >> 1; BANG[c] < r ? a = c : b = c; } return (a + kep((r - BANG[a]) / (BANG[b] - BANG[a]))) * .05; };
const ngau = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

class Vai {
  constructor(ben, W, H, [nx, ny]) {
    Object.assign(this, { ben, W, H, nx, ny }); this.gom = 1.12; this.dai = W * 1.62; this.nep = 17; const n = (nx + 1) * (ny + 1);
    this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3); this.lx = this.dai / nx; this.ly = H / ny; this.keo = new LoXo(0, 7, 5.4);
    this.dinh = new Float32Array((nx + 1) * 2); this.pha = new Float32Array(nx + 1); this.bien = new Float32Array(nx + 1);
    for (let i = 0; i <= nx; i++) { const s = i / nx * this.nep, a = Math.floor(s), f = s - a, e = f * f * (3 - 2 * f), k = ben * 31; this.pha[i] = TAU * (s + .62 * ((1 - e) * ngau(a + k) + e * ngau(a + 1 + k))); this.bien[i] = .55 + .75 * ((1 - e) * ngau(a * 3 + k) + e * ngau(a * 3 + 3 + k)); }
    this.tren(0); for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const k = (j * (nx + 1) + i) * 3; this.p[k] = this.dinh[i * 2]; this.p[k + 1] = H - j * this.ly; this.p[k + 2] = this.dinh[i * 2 + 1]; } this.q.set(this.p);
  }
  /* carriers: the leading one is pulled, it pushes the next ones into a stack */
  tren(mo) {
    const { nx, W, gom, dinh, nep } = this, dau = W - mo * (W - gom), x = new Float32Array(nx + 1);
    for (let i = 0; i <= nx; i++) { const s = i / nx, a = s * W, b = dau - (1 - s) * gom, k = .22, h = Math.max(k - Math.abs(a - b), 0) / k; x[i] = Math.min(a, b) - h * h * k * .25; }
    for (let i = 0; i <= nx; i++) { const a = Math.max(0, i - 3), b = Math.min(nx, i + 3), dx = (x[b] - x[a]) / (b - a) * nx, m = doc(this.dai / dx) * this.bien[i]; dinh[i * 2] = this.ben * (W - .16 - x[i]); const bd = Math.min(m * dx / (TAU * nep), .27); dinh[i * 2 + 1] = this.ben * .05 + bd * (Math.sin(this.pha[i]) + .16 * Math.sin(this.pha[i] * 2.31 + 1.7) + .22 * Math.sin(i / nx * 9.3 + this.ben)); }
  }
  buoc(mo, h, tay) {
    const { nx, ny, p, q, lx, ly, dinh } = this, w = nx + 1, g = 9.8 * h * h, can = Math.exp(-h * 1.7); this.keo.buoc(mo, h); this.tren(kep(this.keo.x, 0, 1.02));
    for (let i = 0; i <= nx; i++) { const k = i * 3; q[k] = p[k]; q[k + 2] = p[k + 2]; p[k] = dinh[i * 2]; p[k + 2] = dinh[i * 2 + 1]; }
    for (let j = 1; j <= ny; j++) { const giu = 26 * h * h * (1 - .55 * j / ny); for (let i = 0; i <= nx; i++) { const k = (j * w + i) * 3;
      for (let a = 0; a < 3; a++) { const v = (p[k + a] - q[k + a]) * can; q[k + a] = p[k + a]; p[k + a] += v; }
      p[k + 1] -= g; p[k] += (dinh[i * 2] - p[k]) * giu; p[k + 2] += (dinh[i * 2 + 1] - p[k + 2]) * giu;
      if (tay && tay.sau > .004) { const R = .52, dx = p[k] - tay.x, dy = p[k + 1] - tay.y, d2 = dx * dx + dy * dy; if (d2 < R * R) { const mat = .20 - tay.sau + R - Math.sqrt(R * R - d2), e = p[k + 2] - mat; if (e > 0) { const m = Math.min(e * .10, .006); p[k + 2] -= m; q[k + 2] -= m * .55; const f = 1 - d2 / (R * R); p[k] += kep(tay.vx, -1.5, 1.5) * h * h * 5 * f; } } }
      const lz = p[k + 2] - dinh[i * 2 + 1]; if (Math.abs(lz) > .42) { const s = (Math.abs(lz) - .42) * Math.sign(lz) * .35; p[k + 2] -= s; q[k + 2] -= s; } } }
    for (let it = 0; it < 5; it++) {
      for (let j = 1; j <= ny; j++) for (let i = 0; i <= nx; i++) { const b = (j * w + i) * 3, a = b - w * 3, dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz), e = (l - ly) / l, wa = j > 1 ? .5 : 0, wb = 1 - wa; p[a] += dx * e * wa; p[a + 1] += dy * e * wa; p[a + 2] += dz * e * wa; p[b] -= dx * e * wb; p[b + 1] -= dy * e * wb; p[b + 2] -= dz * e * wb; }
      for (let j = 1; j <= ny; j++) for (let i = 0; i < nx; i++) { const a = (j * w + i) * 3, b = a + 3, dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) + 1e-6, e = (l - lx) / l * (l > lx ? .45 : .06); p[a] += dx * e; p[a + 1] += dy * e; p[a + 2] += dz * e; p[b] -= dx * e; p[b + 1] -= dy * e; p[b + 2] -= dz * e; }
    }
  }
}
/* render mesh: Catmull-Rom refinement across the folds, with depth-in-fold occlusion per vertex */
class Tam {
  constructor(v, mat, matTua) {
    this.v = v; const m = this.m = v.nx * 2, ny = v.ny, n = (m + 1) * (ny + 1), g = this.g = new T.BufferGeometry(), uv = new Float32Array(n * 2), id = [];
    this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3); this.C = new Float32Array(n);
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= m; i++) { const k = j * (m + 1) + i; uv[k * 2] = i / m * v.dai; uv[k * 2 + 1] = v.H - j * v.ly; if (j < ny && i < m) { const a = k, b = k + 1, c = k + m + 1, d = c + 1; v.ben > 0 ? id.push(a, b, c, b, d, c) : id.push(a, c, b, b, c, d); } }
    const A = (n, a, s) => { const t = new T.BufferAttribute(a, s); t.setUsage(T.DynamicDrawUsage); g.setAttribute(n, t); return t; }; this.aP = A('position', this.P, 3); this.aN = A('normal', this.N, 3); this.aC = A('hoc', this.C, 1); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(id);
    this.mesh = new T.Mesh(g, mat); this.mesh.frustumCulled = false; 
    const t = this.gt = new T.BufferGeometry(), tu = new Float32Array((m + 1) * 4), ti = []; this.TP = new Float32Array((m + 1) * 6); this.TN = new Float32Array((m + 1) * 6); for (let i = 0; i <= m; i++) { tu.set([i / m * v.dai, 1, i / m * v.dai, 0], i * 4); if (i < m) { const a = i * 2; ti.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
    t.setAttribute('position', new T.BufferAttribute(this.TP, 3)); t.setAttribute('normal', new T.BufferAttribute(this.TN, 3)); t.setAttribute('uv', new T.BufferAttribute(tu, 2)); t.setIndex(ti); this.tua = new T.Mesh(t, matTua); this.tua.frustumCulled = false;
  }
  cap() {
    const { v, m, P, N, C, TP, TN } = this, w = v.nx + 1, M = m + 1, p = v.p;
    for (let j = 0; j <= v.ny; j++) { const r = j * w * 3; for (let i = 0; i <= m; i++) { const k = (j * M + i) * 3, a = i >> 1; if (!(i & 1)) { const s = r + a * 3; P[k] = p[s]; P[k + 1] = p[s + 1]; P[k + 2] = p[s + 2]; } else { const s0 = r + Math.max(0, a - 1) * 3, s1 = r + a * 3, s2 = s1 + 3, s3 = r + Math.min(v.nx, a + 2) * 3; for (let c = 0; c < 3; c++) P[k + c] = (-p[s0 + c] + 9 * p[s1 + c] + 9 * p[s2 + c] - p[s3 + c]) / 16; } } }
    const R = Math.round(m / v.nep / 2);
    for (let j = 0; j <= v.ny; j++) for (let i = 0; i <= m; i++) { const k = j * M + i, l = (i > 0 ? k - 1 : k) * 3, r = (i < m ? k + 1 : k) * 3, u = (j > 0 ? k - M : k) * 3, d = (j < v.ny ? k + M : k) * 3;
      const ax = (P[r] - P[l]) * v.ben, ay = (P[r + 1] - P[l + 1]) * v.ben, az = (P[r + 2] - P[l + 2]) * v.ben, bx = P[u] - P[d], by = P[u + 1] - P[d + 1], bz = P[u + 2] - P[d + 2]; let x = -(ay * bz - az * by), y = -(az * bx - ax * bz), z = -(ax * by - ay * bx); const L = Math.hypot(x, y, z) || 1; N[k * 3] = x / L; N[k * 3 + 1] = y / L; N[k * 3 + 2] = z / L;
      const e = (j * M + Math.max(0, i - R)) * 3, f = (j * M + Math.min(m, i + R)) * 3, D = (P[e + 2] + P[f + 2]) * .5 - P[k * 3 + 2], rong = Math.abs(P[f] - P[e]) + .04; C[k] = kep(.62 - D / rong * 1.1, .06, 1); }
    this.aP.needsUpdate = this.aN.needsUpdate = this.aC.needsUpdate = true;
    const b = v.ny * M; for (let i = 0; i <= m; i++) { const k = (b + i) * 3, u = k - M * 3, s = .15 / v.ly; for (let c = 0; c < 3; c++) { TP[i * 6 + c] = P[k + c]; TP[i * 6 + 3 + c] = P[k + c] + (P[k + c] - P[u + c]) * s; TN[i * 6 + c] = TN[i * 6 + 3 + c] = N[k + c]; } } this.gt.attributes.position.needsUpdate = this.gt.attributes.normal.needsUpdate = true;
  }
}
export default class Rem {
  constructor() { this.canh = new T.Scene(); this.nhom = new T.Group(); this.canh.add(this.nhom); this.tay = { x: 0, y: 0, vx: 0, vy: 0, luc: 0, sau: 0 }; this.du = 0; }
  async tai(kho, renderer) {
    const o = { lap: true, max: kho.muc.anh }, [map, nor, ro, sm, sn, sr] = await Promise.all([kho.tai('tex/velour_velvet_Diffuse.webp', { ...o, mau: true }), kho.tai('tex/velour_velvet_nor_gl.webp', { ...o, max: kho.muc.phu }), kho.tai('tex/velour_velvet_Rough.webp', { ...o, max: kho.muc.phu }), kho.tai('tex/old_wood_floor_Diffuse.webp', { ...o, mau: true }), kho.tai('tex/old_wood_floor_nor_gl.webp', { ...o, max: kho.muc.phu }), kho.tai('tex/old_wood_floor_Rough.webp', { ...o, max: kho.muc.phu })]);
    const H = 5.7, W = 6.1;
    /* velvet: pile fibres scatter light at grazing angles, dark when seen head-on */
    const nhung = this.nhung = new T.MeshPhysicalMaterial({ color: new T.Color(.165, .003, .007), roughness: .86, normalMap: nor, normalScale: new T.Vector2(.55, .55), sheen: 1, sheenRoughness: .36, sheenColor: new T.Color(.50, .022, .026), side: T.DoubleSide });
    nhung.onBeforeCompile = s => {
      s.uniforms.vaiMap = { value: map }; s.vertexShader = 'attribute float hoc; varying float vHoc; varying vec2 vV; varying vec3 vT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvHoc = hoc; vV = uv; vT = position;');
      s.fragmentShader = 'varying float vHoc; varying vec2 vV; varying vec3 vT; uniform sampler2D vaiMap;\n' + s.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float l = dot(texture2D(vaiMap, vV * 1.6).rgb, vec3(.33)); float lon = dot(texture2D(vaiMap, vV * .23 + .37).rgb, vec3(.33)); diffuseColor.rgb *= .55 + 1.1 * l; diffuseColor.rgb *= .8 + .5 * lon;
          float wy = fwidth(vV.y) + .002; float vien = smoothstep(.10 - wy, .10 + wy, vV.y) * smoothstep(.235 + wy, .235 - wy, vV.y); float loc = smoothstep(.5, .12, max(fwidth(vV.x) * 260., fwidth(vV.y) * 330.) / 3.14); float det = .55 + .45 * sin(vV.x * 260.) * sin(vV.y * 330.) * loc; float hs = sin(vV.x * 38.) * .5 + cos((vV.y - .167) * 60.) * .8, hw = fwidth(hs) + .12; float hoa = smoothstep(.22 - hw, .22 + hw, hs); 
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.16, .06, .012), vec3(.55, .30, .07), hoa) * det, vien);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .42, vien);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vien * .55;')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.sheenColor *= 1. - vien;')
        .replace('#include <opaque_fragment>', 'float dx = fract((vT.x + 6.1) / 2.44) * 2. - 1.; float day = 4.92 + .62 * dx * dx; float bong = vT.z > .3 && vT.y > 4.3 ? 1. : mix(.10, 1., smoothstep(day + .1, day - 1.15, vT.y)); outgoingLight *= mix(vHoc * vHoc, vHoc, .5) * bong;\n#include <opaque_fragment>');
    };
    [nor].forEach(t => { t.repeat.set(1.6, 1.6); });
    const tua = new T.MeshStandardMaterial({ color: new T.Color(.42, .20, .045), roughness: .5, metalness: .35, side: T.DoubleSide, alphaTest: .02, alphaToCoverage: kho.muc.msaa > 0 });
    tua.onBeforeCompile = s => { s.vertexShader = 'varying vec2 vV;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvV = uv;'); s.fragmentShader = 'varying vec2 vV;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat so = vV.x * 62.; float fw = fwidth(vV.x) * 62.; float f = abs(fract(so) - .5) * 2.; float ro = smoothstep(.55, .16, fw); float soi = mix(.62, 1. - f * f * .8, ro); float dai = .05 + .07 * fract(sin(floor(so) * 78.2) * 437.5) * ro; float khe = mix(1., smoothstep(.98, .98 - max(.25, fw * 2.), f), ro * step(vV.y, .8)); diffuseColor.a = khe * smoothstep(dai - fwidth(vV.y), dai + fwidth(vV.y), vV.y); diffuseColor.rgb *= soi * (.5 + .6 * vV.y);'); };
    this.vai = [-1, 1].map(b => new Vai(b, W, H, kho.muc.vai)); this.tam = this.vai.map(v => new Tam(v, nhung, tua)); this.tam.forEach(t => this.nhom.add(t.mesh, t.tua));
    this.nhom.add(this.dien(nhung, tua, W, H));
    const g = new T.PlaneGeometry(16, 9); g.rotateX(-Math.PI / 2); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 9, uv.getY(i) * 5); const san = new T.Mesh(g, new T.MeshStandardMaterial({ map: sm, normalMap: sn, roughnessMap: sr, roughness: .8, color: new T.Color(.42, .30, .23) })); san.position.set(0, -.012, 4.45); this.nhom.add(san);
    /* with the curtain open the front boards sink into the same dark as the stage behind, so the two floors meet without a line */
    this.uMo = { value: 0 }; san.material.onBeforeCompile = s => { s.uniforms.uMo = this.uMo; s.vertexShader = 'varying float vSau;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSau = position.z + 4.5;'); s.fragmentShader = 'varying float vSau; uniform float uMo;\n' + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= mix(1., .03 + .4 * smoothstep(.6, 5., vSau), uMo);\n#include <opaque_fragment>'); };
    /* front-of-house lighting: one key with shadow, footlights from below, cold rim */
    const chinh = new T.SpotLight(new T.Color(1, .80, .58), 300, 0, .40, .95, 2); chinh.position.set(-3.4, 7.4, 8.2); chinh.target.position.set(.3, 2.3, 0); const phu = new T.SpotLight(new T.Color(1, .66, .44), 62, 0, .5, 1, 2); phu.position.set(5.2, 5.6, 7.4); phu.target.position.set(1.2, 2, 0); this.nhom.add(chinh, chinh.target, phu, phu.target);
    for (const x of [-3.6, 0, 3.6]) { const l = new T.PointLight(new T.Color(1, .50, .22), 2.6, 6, 2); l.position.set(x, .12, 1.5); this.nhom.add(l); } this.nhom.add(new T.HemisphereLight(new T.Color(.45, .32, .34), new T.Color(.30, .10, .06), .32));
    this.den = [[chinh, 300], [phu, 62]]; for (let i = 0; i < 90; i++) { this.vai.forEach(v => v.buoc(0, 1 / 90)); await neuLau(); } this.tam.forEach(t => t.cap()); return this;
  }
  /* pelmet: overlapping swags whose folds hang between two points */
  dien(mat, matTua, W, H) {
    const G = new T.Group(), so = 5, rong = W * 2 / so + .5, nu = 56, nv = 44;
    for (let s = 0; s < so; s++) { const P = [], C = [], U = [], I = [], TP = [], TU = [], TI = [], cx = (s - (so - 1) / 2) * W * 2 / so;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, e = 2 * u - 1, vong = Math.pow(1 - e * e, .85), f = Math.sin(v * TAU * 5.2 + Math.sin(u * 5 + s) * .35), day = .10 + v * (.28 + .62 * vong), x = cx + e * rong / 2 * (1 - .05 * v * (1 - Math.abs(e)));
        P.push(x, H + .12 - day + f * .012, .30 + (s % 2) * .05 + vong * (.10 + .16 * Math.sin(v * Math.PI * .9)) + f * .052 * (.35 + vong)); C.push(kep(.68 + f * .36 - (j < 3 ? .3 : 0), .08, 1)); U.push(u * rong, .30 + (1 - v) * 1.1); if (i < nu && j < nv) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, c, b, b, c, d); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('hoc', new T.BufferAttribute(new Float32Array(C), 1)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(U), 2)); g.setIndex(I); g.computeVertexNormals(); const m = new T.Mesh(g, mat); G.add(m);
      const b = nv * (nu + 1); for (let i = 0; i <= nu; i++) { const k = (b + i) * 3; TP.push(P[k], P[k + 1] + .01, P[k + 2] + .006, P[k], P[k + 1] - .13, P[k + 2] + .006); TU.push(i / nu * rong, 1, i / nu * rong, 0); if (i < nu) { const a = i * 2; TI.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } } const t = new T.BufferGeometry(); t.setAttribute('position', new T.BufferAttribute(new Float32Array(TP), 3)); t.setAttribute('uv', new T.BufferAttribute(new Float32Array(TU), 2)); t.setIndex(TI); t.computeVertexNormals(); G.add(new T.Mesh(t, matTua)); }
    return G;
  }
  /** mo: 0 closed, 1 open. */
  buoc(mo, dt) {
    /* cloth that has come to rest needs no work until the track or a hand moves it */
    const k = this.vai[0].keo, dong = Math.abs(mo - k.x) > 6e-4 || Math.abs(k.v) > 6e-4 || this.tay.luc > .004 || this.tay.sau > .004; this.yen = dong ? 0 : (this.yen || 0) + dt; if (this.yen > 3.5) return;
    this.uMo.value = kep(this.vai[0].keo.x * 1.6); this.du = Math.min(this.du + dt, .05); const h = 1 / 90; let c = false; while (this.du >= h) { this.vai.forEach(v => v.buoc(mo, h, this.tay)); this.du -= h; c = true; } const t = this.tay; t.luc *= Math.exp(-dt * 2.6); t.sau += (t.luc * .16 - t.sau) * (1 - Math.exp(-dt * 6)); if (c) this.tam.forEach(t => t.cap()); }
  /** ray hit in curtain space */
  cham(x, y, dt) { const t = this.tay, k = 1 / Math.max(dt, .008); t.vx += (kep((x - t.x) * k, -5, 5) - t.vx) * .4; t.vy += (kep((y - t.y) * k, -5, 5) - t.vy) * .4; t.x = x; t.y = y; t.luc = Math.min(1, t.luc + Math.hypot(t.vx, t.vy) * .06); }
}
