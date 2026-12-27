// The writing desk at night: one lamp, a manuscript, and loose pages that fall through the air and settle.
import { T, neuLau, LoXo, kep, muot, moiTruong, taoKhoi, taoBui } from './chung.js?v=2';
const DEN = [-.367, 1.135, -.033], MASK = `float nang(vec3 p){ vec3 d = p - vec3(${DEN.join(',')}); float r = length(d) + .02; float c = dot(d / r, normalize(vec3(.028, -1., .052))); return smoothstep(.34, .80, c) * smoothstep(-.02, .05, r) * .055 / (r * r + .05); }`;
const _a = new T.Vector3(), _b = new T.Vector3(), _q = new T.Quaternion();

/* What the pages can land on: the highest point of the real furniture in every 1.5 cm square, plus the pages already lying there. */
const O = .015, X0 = -1.9, Z0 = -1.3, NX = 260, NZ = 230;
class DiaHinh {
  constructor() { this.goc = new Float32Array(NX * NZ); this.h = new Float32Array(NX * NZ); this.gam = new Float32Array(NX * NZ).fill(9); }
  o(x, z) { const i = Math.floor((x - X0) / O), j = Math.floor((z - Z0) / O); return i < 0 || j < 0 || i >= NX || j >= NZ ? -1 : j * NX + i; }
  cao(x, z, y = 9) { const k = this.o(x, z); return k < 0 || this.trong(k, y) ? 0 : this.h[k]; }
  /** same height, blended between neighbouring squares where the surface is continuous, so a sliding sheet feels no steps */
  em(x, z, y) {
    const c = this.cao(x, z, y), u = (x - X0) / O - .5, v = (z - Z0) / O - .5, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i + 1 >= NX || j + 1 >= NZ) return c; const fx = u - i, fz = v - j; let t = 0;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const k = (j + b) * NX + i + a, h = this.trong(k, y) ? 0 : this.h[k]; t += (Math.abs(h - c) < .014 ? h : c) * (a ? fx : 1 - fx) * (b ? fz : 1 - fz); } return Math.max(t, c - .001);
  }
  /** open space under the table top or the chair seat */
  trong(k, y) { const g = this.gam[k]; return g > .3 && g < 9 && y < g - .08; }
  /** write a mesh into the map, keeping the highest value */
  them(m, h, du = 0, gam = null) {
    m.updateWorldMatrix(true, false); const p = m.geometry.attributes.position, ix = m.geometry.index, n = p.count, W = new Float32Array(n * 3), v = new T.Vector3(); for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); W[i * 3] = v.x; W[i * 3 + 1] = v.y + du; W[i * 3 + 2] = v.z; const k = this.o(v.x, v.z); if (k >= 0) { if (W[i * 3 + 1] > h[k]) h[k] = W[i * 3 + 1]; if (gam && W[i * 3 + 1] < gam[k]) gam[k] = W[i * 3 + 1]; } }
    const N = ix ? ix.count : n; for (let t = 0; t < N; t += 3) {
      const A = (ix ? ix.getX(t) : t) * 3, B = (ix ? ix.getX(t + 1) : t + 1) * 3, C = (ix ? ix.getX(t + 2) : t + 2) * 3, ax = W[A], az = W[A + 2], bx = W[B], bz = W[B + 2], cx = W[C], cz = W[C + 2], D = (bx - ax) * (cz - az) - (cx - ax) * (bz - az); if (Math.abs(D) < 1e-10) continue;
      const i0 = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - X0) / O - .5)), i1 = Math.min(NX - 1, Math.floor((Math.max(ax, bx, cx) - X0) / O - .5)), j0 = Math.max(0, Math.ceil((Math.min(az, bz, cz) - Z0) / O - .5)), j1 = Math.min(NZ - 1, Math.floor((Math.max(az, bz, cz) - Z0) / O - .5));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = X0 + (i + .5) * O - ax, z = Z0 + (j + .5) * O - az, u = (x * (cz - az) - (cx - ax) * z) / D, w = ((bx - ax) * z - x * (bz - az)) / D; if (u < 0 || w < 0 || u + w > 1) continue; const y = W[A + 1] + u * (W[B + 1] - W[A + 1]) + w * (W[C + 1] - W[A + 1]), k = j * NX + i; if (y > h[k]) h[k] = y; if (gam && y < gam[k]) gam[k] = y; }
    }
  }
  /** shortest way out for a point inside something: up through the top when it is just under it, otherwise sideways */
  ra(x, y, z, r) {
    const d = this.em(x, z, y) - y; if (d <= 0) return false; r.x = 0; r.y = 1; r.z = 0; r.d = d; if (d < .02) return true;
    const i = Math.floor((x - X0) / O), j = Math.floor((z - Z0) / O), fx = (x - X0) / O - i, fz = (z - Z0) / O - j;
    for (let n = 1; n < 14 && (n - 1) * O < r.d; n++) { const thu = (a, c, m) => { if (m < r.d && a >= 0 && c >= 0 && a < NX && c < NZ && (this.trong(c * NX + a, y) ? 0 : this.h[c * NX + a]) < y) { r.d = m; r.x = Math.sign(a - i); r.y = 0; r.z = Math.sign(c - j); } }; thu(i + n, j, (n - fx) * O); thu(i - n, j, (n - 1 + fx) * O); thu(i, j + n, (n - fz) * O); thu(i, j - n, (n - 1 + fz) * O); }
    return true;
  }
}
/* A sheet of paper as thin, bendable material: 7 x 9 points held at paper's own lengths, resisting bending, each point feeling the air.
   Pressure is stronger on the leading edge, which is what makes a real sheet swing from side to side instead of dropping.
   Close to a surface the trapped air slows it down, so it glides the last centimetres and settles. */
const NGANG = 7, DOC = 9, SO = NGANG * DOC, RONG = .21, DAI = .297, DAY = .0015, BUOC = 1 / 180, CAN = .003, R = { x: 0, y: 0, z: 0, d: 0 };
const NOI = [], UON = [], TAM = [], CANH = [];
for (let j = 0; j < DOC; j++) for (let i = 0; i < NGANG; i++) {
  const k = j * NGANG + i, dx = RONG / (NGANG - 1), dz = DAI / (DOC - 1), noi = (a, c) => { if (i + a >= 0 && i + a < NGANG && j + c < DOC) NOI.push([k * 3, (k + a + c * NGANG) * 3, Math.hypot(a * dx, c * dz)]); }; noi(1, 0); noi(0, 1); noi(1, 1); noi(-1, 1);
if (i + 2 < NGANG) UON.push([k * 3, (k + 1) * 3, (k + 2) * 3, dx * dx, 0]); if (j + 2 < DOC) UON.push([k * 3, (k + NGANG) * 3, (k + 2 * NGANG) * 3, dz * dz, 1]);
  if (i + 1 < NGANG) CANH.push([k * 3, (k + 1) * 3]); if (j + 1 < DOC) CANH.push([k * 3, (k + NGANG) * 3]);
  if (i + 1 < NGANG && j + 1 < DOC) TAM.push([k * 3, (k + 1) * 3, (k + NGANG) * 3, (k + NGANG + 1) * 3]);
}
/* the same tables as flat numbers: the solver runs through them thousands of times a second */
const nI = Int32Array.from(NOI.flatMap(x => [x[0], x[1]])), nL = Float64Array.from(NOI.map(x => x[2])), uI = Int32Array.from(UON.flatMap(x => [x[0], x[1], x[2]])), uD = Float64Array.from(UON.map(x => x[3])), uT = Int32Array.from(UON.map(x => x[4])), cI = Int32Array.from(CANH.flat());
class To {
  static K = { can: 25, truot: .22, mui: .12, quay: .24, ghim: 2, uon: .4, ri: .1, quan: 1.4, gio: .16, dem: 26 };
  constructor(i, mat, bong, dia) {
    const g = new T.PlaneGeometry(RONG, DAI, NGANG - 1, DOC - 1); g.rotateX(-Math.PI / 2); g.attributes.position.setUsage(T.DynamicDrawUsage); g.attributes.normal.setUsage(T.DynamicDrawUsage);
    this.i = i; this.hat = 50; this.dia = dia; this.D = Float32Array.from(g.attributes.position.array); this.P = new Float32Array(SO * 3); this.Q = new Float32Array(SO * 3); this.V = new Float32Array(SO * 3); this.N = new Float32Array(SO * 3); this.H = new Float32Array(SO * 3); this.G = new Float32Array(SO * 3); this.cong = [0, 0]; this.c = new T.Vector3(); this.m = new T.Mesh(g, mat.clone()); this.m.material.onBeforeCompile = mat.onBeforeCompile; this.m.frustumCulled = false; this.mau = mat.color.clone(); this.che = 1; this.b = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), bong.clone()); this.b.renderOrder = 2; this.lai();
  }
  lai() {
    const i = this.i, r = n => { const x = Math.sin((i + 1 + this.hat * 7) * n) * 9871.3; return x - Math.floor(x); }, den = [[.16, .17], [-.12, .60], [.72, .75], [-.88, .55], [1.02, -.1], [-.30, 1.15]][i % 6];
    _a.set(den[0] + (r(3.1) - .5) * .5, 2.2, den[1] + (r(5.7) - .5) * .5); _q.setFromEuler(new T.Euler((r(1.3) - .5) * .7, r(2.9) * 6, (r(7.1) - .5) * .7)); this.cong = r(6.3) < .5 ? [To.K.quan * (1.5 + 1.3 * r(2.2)), .1] : [.1, To.K.quan * (.8 + .8 * r(2.2))]; /* old paper keeps the curl it was rolled with, along one direction */ const vx = (r(4.4) - .5) * .5, vz = (r(8.2) - .5) * .5;
    for (let k = 0; k < SO * 3; k += 3) { const x = this.D[k], z = this.D[k + 2]; _b.set(x, this.cong[0] * x * x + this.cong[1] * z * z, z).applyQuaternion(_q).add(_a); this.P[k] = this.G[k] = _b.x; this.P[k + 1] = this.G[k + 1] = _b.y; this.P[k + 2] = this.G[k + 2] = _b.z; this.V[k] = vx; this.V[k + 1] = 0; this.V[k + 2] = vz; }
    this.pha = r(9.7) * 20; this.cho = i * .6; this.nam = this.tuoi = this.tua = 0; this.ngu = false; this.duoi = undefined; this.hinh(1);
  }
  phap() { const P = this.P, N = this.N; for (let j = 0; j < DOC; j++) for (let i = 0; i < NGANG; i++) { const k = (j * NGANG + i) * 3, a = (j * NGANG + Math.max(0, i - 1)) * 3, b = (j * NGANG + Math.min(NGANG - 1, i + 1)) * 3, c = (Math.max(0, j - 1) * NGANG + i) * 3, d = (Math.min(DOC - 1, j + 1) * NGANG + i) * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[d] - P[c], wy = P[d + 1] - P[c + 1], wz = P[d + 2] - P[c + 2], x = wy * uz - wz * uy, y = wz * ux - wx * uz, z = wx * uy - wy * ux, l = Math.sqrt(x * x + y * y + z * z) || 1; N[k] = x / l; N[k + 1] = y / l; N[k + 2] = z / l; } }
  /** a contact moves the point out of the surface without giving it any speed */
  day(k) { const { P, Q } = this, x = R.x * R.d, y = R.y * R.d, z = R.z * R.d; P[k] += x; P[k + 1] += y; P[k + 2] += z; Q[k] += x; Q[k + 1] += y; Q[k + 2] += z; }
  buoc() {
    if (this.ngu) return; const h = BUOC, K = To.K, { P, Q, V, N } = this; if (this.cho > 0) { this.cho -= h; return; } this.tuoi += h; this.G.set(P); this.phap();
    let cx = 0, cy = 0, cz = 0, mx = 0, my = 0, mz = 0; for (let k = 0; k < SO * 3; k += 3) { cx += P[k]; cy += P[k + 1]; cz += P[k + 2]; mx += V[k]; my += V[k + 1]; mz += V[k + 2]; } cx /= SO; cy /= SO; cz /= SO; mx /= SO; my /= SO; mz /= SO;
    const t = this.tuoi + this.pha, gx = K.gio * (Math.sin(t * 1.1) + .6 * Math.sin(t * 2.3 + 1.7)), gz = K.gio * (Math.sin(t * .9 + 4) + .6 * Math.sin(t * 1.9 + .4)), rx = mx - gx, rz = mz - gz, ml = Math.hypot(rx, my, rz) || 1; let NX = 0, NY = 0, NZ = 0; for (let k = 0; k < SO * 3; k += 3) { NX += N[k]; NY += N[k + 1]; NZ += N[k + 2]; } const nl = Math.hypot(NX, NY, NZ) || 1; NX /= nl; NY /= nl; NZ /= nl;
    /* direction the sheet is slipping in its own plane; the shorter that slip, the weaker the leading edge */
    const mn = rx * NX + my * NY + rz * NZ, sx = rx - mn * NX, sy = my - mn * NY, sz = rz - mn * NZ, sl = Math.hypot(sx, sy, sz) || 1, luc = Math.sqrt(sl / ml) / sl / .13, quay = Math.min(1, K.quay + K.ghim * Math.max(0, 1 - NY * NY - .06)); // the wider the swing, the more the air resists it: swings, never tumbles
    const ri = K.ri + Math.min(.25, this.tua * .4); for (let u = 0; u < uI.length; u += 3) for (let n = 0, a = uI[u], b = uI[u + 1], c = uI[u + 2]; n < 3; n++) { const x = ((V[a + n] + V[c + n]) / 2 - V[b + n]) * ri; V[b + n] += x; V[a + n] -= x / 2; V[c + n] -= x / 2; }
    for (let k = 0; k < SO * 3; k += 3) {
      const nx = N[k], ny = N[k + 1], nz = N[k + 2], cao = P[k + 1] - this.dia.cao(P[k], P[k + 2], P[k + 1]), yen = Math.min(1, Math.max(0, cao / .12)), xa = yen * (1 - quay), ax = V[k] + (mx - V[k]) * xa - gx * yen, ay = V[k + 1] + (my - V[k + 1]) * xa, az = V[k + 2] + (mz - V[k + 2]) * xa - gz * yen, vn = ax * nx + ay * ny + az * nz, v = Math.hypot(ax, ay, az);
      const mui = Math.max(0, 1 + yen * K.mui * Math.max(-1, Math.min(1, ((P[k] - cx) * sx + (P[k + 1] - cy) * sy + (P[k + 2] - cz) * sz) * luc))), f = Math.min(.5, K.can * (v + .12) * mui * h) * vn, tr = K.truot * h;
      V[k] -= f * nx + (ax - vn * nx) * tr; V[k + 1] -= f * ny + (ay - vn * ny) * tr + 9.8 * h; V[k + 2] -= f * nz + (az - vn * nz) * tr;
      if (V[k + 1] < 0 && cao < .15) V[k + 1] *= Math.exp(-h * K.dem * Math.exp(-Math.max(0, cao) / .03));
      Q[k] = P[k]; Q[k + 1] = P[k + 1]; Q[k + 2] = P[k + 2]; P[k] += V[k] * h; P[k + 1] += V[k + 1] * h; P[k + 2] += V[k + 2] * h;
    }
    /* paper's real bending stiffness against its weight, with its own slight curl as the resting shape, and inner friction so it never rattles */
    for (let u = 0, w = 0; u < uI.length; u += 3, w++) { const a = uI[u], b = uI[u + 1], c = uI[u + 2], d = this.cong[uT[w]] * uD[w], s = K.uon; for (let n = 0; n < 3; n++) { const x = ((P[a + n] + P[c + n]) / 2 - P[b + n] - N[b + n] * d) * s; P[b + n] += x; P[a + n] -= x / 2; P[c + n] -= x / 2; } }
    const H = this.H; H.fill(0); let cham = 0;
    for (let lan = 0; lan < 5; lan++) {
      for (let u = 0, w = 0; u < nI.length; u += 2, w++) { const a = nI[u], b = nI[u + 1], l0 = nL[w], x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, s = .5 * (l - l0) / l; P[a] += x * s; P[a + 1] += y * s; P[a + 2] += z * s; P[b] -= x * s; P[b + 1] -= y * s; P[b + 2] -= z * s; }
      for (const q of TAM) { const x = (P[q[0]] + P[q[1]] + P[q[2]] + P[q[3]]) / 4, y = (P[q[0] + 1] + P[q[1] + 1] + P[q[2] + 1] + P[q[3] + 1]) / 4, z = (P[q[0] + 2] + P[q[1] + 2] + P[q[2] + 2] + P[q[3] + 2]) / 4; if (this.dia.ra(x, y - DAY, z, R)) { R.d = Math.min(R.d, CAN); for (const k of q) this.day(k); } }
      for (let u = 0; u < cI.length; u += 2) { const a = cI[u], b = cI[u + 1]; if (this.dia.ra((P[a] + P[b]) / 2, (P[a + 1] + P[b + 1]) / 2 - DAY, (P[a + 2] + P[b + 2]) / 2, R)) { R.d = Math.min(R.d, CAN); this.day(a); this.day(b); } }
      for (let k = 0; k < SO * 3; k += 3) if (this.dia.ra(P[k], P[k + 1] - DAY, P[k + 2], R)) { H[k] = R.x; H[k + 1] = R.y; H[k + 2] = R.z; R.d = Math.min(R.d, CAN); this.day(k); if (R.y) { P[k] += (Q[k] - P[k]) * .02; P[k + 2] += (Q[k + 2] - P[k + 2]) * .02; } cham++; }
    }
    /* resting contact: a point this close to the surface is held, not dropped again every step */
    for (let k = 0; k < SO * 3; k += 3) if (!H[k] && !H[k + 1] && !H[k + 2]) { const c = P[k + 1] - DAY - this.dia.em(P[k], P[k + 2], P[k + 1]); if (c < .0009 && c > -.001) H[k + 1] = .999; }
    const tat = cham ? Math.exp(-h * (.8 + this.tua * this.tua * 5 + this.tua ** 4 * 4)) : 1; let nang = 0; if (cham) this.tua += h;
    for (let k = 0; k < SO * 3; k++) V[k] = (P[k] - Q[k]) / h * tat;
    /* a contact stops the sheet, it never throws it back */
    for (let k = 0; k < SO * 3; k += 3) { const v = V[k] * H[k] + V[k + 1] * H[k + 1] + V[k + 2] * H[k + 2]; if (v && (H[k] || H[k + 1] === 1 || v < 0)) {  V[k] -= v * H[k]; V[k + 1] -= v * H[k + 1]; V[k + 2] -= v * H[k + 2]; } nang += V[k] ** 2 + V[k + 1] ** 2 + V[k + 2] ** 2; }
    this.nam = cham && nang / SO < .0009 ? this.nam + h : 0; if (this.nam > .4 || this.tua > 6) { this.ngu = true; this.hinh(1); this.dia.them(this.m, this.dia.h, .0012); }
  }
  /** put the drawn sheet between the last two physics steps, so motion stays even at any screen rate */
  hinh(a) { const p = this.m.geometry.attributes.position, { P, G: Q } = this; let x = 0, y = 0, z = 0, th = 9; for (let k = 0; k < SO * 3; k += 3) { th = Math.min(th, P[k + 1]); x += p.array[k] = Q[k] + (P[k] - Q[k]) * a; y += p.array[k + 1] = Q[k + 1] + (P[k + 1] - Q[k + 1]) * a; z += p.array[k + 2] = Q[k + 2] + (P[k + 2] - Q[k + 2]) * a; } this.c.set(x / SO, y / SO, z / SO); this.thap = th; p.needsUpdate = true; this.m.geometry.computeVertexNormals(); }
  dat(a = 1) { if (!this.ngu) this.hinh(a); const p = this.c, q = this.m.geometry.attributes.position.array, cuoi = (SO - NGANG) * 3; this.b.rotation.y = Math.atan2(q[cuoi] - q[0], q[cuoi + 2] - q[2]); const d = this.dia, duoi = Math.min(d.cao(p.x, p.z, p.y), p.y), san = this.ngu ? this.duoi : duoi; if (!this.ngu) this.duoi = duoi; const cao = Math.max(0, p.y - san), k = cao / Math.max(.2, DEN[1] - san - cao * .5), x = p.x + (p.x - DEN[0]) * k * .8, z = p.z + (p.z - DEN[2]) * k * .8, e = .30 + cao * .55; let tron = 0; for (const [a, c] of [[-.5, -.65], [.5, -.65], [-.5, .65], [.5, .65]]) tron += Math.abs(d.goc[Math.max(0, d.o(x + a * e, z + c * e))] - san) < .03 ? .25 : 0; this.b.position.set(x, Math.min(san, this.thap - DAY) + .0009, z); this.b.scale.set(e, 1, e * 1.3); this.b.material.opacity = (tron < 1 ? 0 : .62) * Math.exp(-cao * 3.2); this.m.visible = this.b.visible = this.cho <= 0;
    /* below the desk top the lamp is hidden by it: find where the ray from the bulb crosses the table's height */
    let che = 1; if (p.y < .74) { const f = (DEN[1] - .765) / (DEN[1] - p.y), X = DEN[0] + (p.x - DEN[0]) * f, Z = DEN[2] + (p.z - DEN[2]) * f, m = Math.max(Math.abs(X) - .74, Math.abs(Z) - .37); che = .22 + .78 * muot(-.06, .06, m); } this.che += (che - this.che) * .15; this.m.material.color.copy(this.mau).multiplyScalar(this.che); }
}
export default class BanViet {
  constructor() { this.canh = new T.Scene(); this.vat = new T.Scene(); this.to = []; this.dia = new DiaHinh(); this.du = 0; this.tha = false; this.sang = new LoXo(0, 60, 9); }
  async tai(kho, renderer) {
    const [m, l, t1, t2] = await Promise.all([kho.model('ban'), kho.sang('ban'), kho.tai('tex/trang1.webp', { mau: true }), kho.tai('tex/trang2.webp', { mau: true })]);
    this.uDen = { uTron: { value: new T.Vector2(1, 0) }, uSangB: { value: l.t } }; await kho.thay(m.scene, { ...l, doi: this.uDen, env: .8 }); this.canh.add(m.scene); this.bong = []; m.scene.traverse(o => { if (o.isMesh && /bong_den/.test(o.material.name)) { o.material.emissive.setRGB(1, .62, .28); this.bong.push(o.material); } if (o.isMesh && /men_trang/.test(o.material.name)) { o.material.emissive.setRGB(1, .7, .4); this.trong = o.material; } });
    const vat = []; m.scene.traverse(o => o.isMesh && vat.push(o)); for (const o of vat) { await neuLau(); this.dia.them(o, this.dia.goc, 0, /^san/.test(o.name) || /^san/.test(o.material.name) ? null : this.dia.gam); } this.dia.h.set(this.dia.goc);
    this.khoi = taoKhoi(kho.muc, MASK, {}, { lo: [-1.5, .77, -1.1], hi: [.8, 1.15, 1.1], huong: [0, 1, 0], mau: [1, .68, .36], day: .42, pha: [.8, 1.3] }); this.bui = taoBui(Math.round(kho.muc.bui * .5), MASK, {}, { lo: [-1.2, .78, -.8], hi: [.7, 1.75, .9], mau: [1, .78, .5], sang: 2.6, co: .5 }); this.canh.add(this.bui);
    const g = [t1, t2].map(t => new T.MeshStandardMaterial({ map: t, roughness: .9, side: T.DoubleSide, color: new T.Color(.92, .88, .78) }));
    /* thin paper lets part of the light through, so the side facing away from the lamp glows instead of going black */
    for (const x of g) { x.onBeforeCompile = o => { o.fragmentShader = o.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_SPOT_LIGHTS > 0
      { vec3 L = spotLights[0].position + vViewPosition; float r = length(L); L /= r; float c = dot(L, spotLights[0].direction); reflectedLight.directDiffuse += diffuseColor.rgb * spotLights[0].color * max(0., -dot(normal, L)) * smoothstep(spotLights[0].coneCos, spotLights[0].penumbraCos, c) * pow(max(r, .2), -.8) * .13; }
      #endif`); }; }
    const b = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: {}, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; uniform float opacity; void main(){ vec2 d = abs(u); float a = smoothstep(1., .25, d.x) * smoothstep(1., .25, d.y); gl_FragColor = vec4(0., 0., 0., a * opacity); }' });
    for (let i = 0; i < 6; i++) { const t = new To(i, g[i % 2], b, this.dia); t.b.material.uniforms = { opacity: { value: 0 } }; Object.defineProperty(t.b.material, 'opacity', { set(v) { this.uniforms.opacity.value = v; }, get() { return this.uniforms.opacity.value; }, configurable: true }); t.dat(); this.to.push(t); this.vat.add(t.b, t.m); }
    const s = this.spot = new T.SpotLight(new T.Color(1, .72, .42), 4.5, 0, 1.18, .7, .8); s.position.set(...DEN); s.target.position.set(DEN[0] + .03, .7, DEN[2] + .06); this.vien = new T.DirectionalLight(new T.Color(.42, .56, 1), .28); this.vien.position.set(2.8, 3.6, -2.6); this.vat.add(s, s.target, this.vien, new T.HemisphereLight(new T.Color(.42, .38, .38), new T.Color(.46, .34, .24), .42));
    await kho.san([this.canh, this.vat], [l.t]); this.bui.visible = false; const e = moiTruong(renderer, this.canh, new T.Vector3(.1, 1.02, .1)); this.bui.visible = true; m.scene.traverse(o => { if (o.isMesh) { o.material.envMap = e; o.material.needsUpdate = true; } }); return this;
  }
  /** p: 0 stage just revealed, 1 leaving the desk */
  buoc(p, dt, giay, cao) {
    const d = this.sang.buoc(p > -.5 ? 1 : 0, dt), chap = 1 - .035 * Math.max(0, Math.sin(giay * 7.3) * Math.sin(giay * 2.1 + 1) - .55) * 2; this.k = d * chap; this.uDen.uTron.value.x = this.k; this.spot.intensity = 4.5 * this.k; this.khoi.uniforms.luong.value = this.bui.u.luong.value = this.k; this.bong.forEach(m => m.emissiveIntensity = 14 * this.k); if (this.trong) this.trong.emissiveIntensity = .9 * this.k;
    this.bui.u.giay.value = giay; this.bui.u.cao.value = cao;
    if (p < .04 && this.tha) { this.tha = false; this.dia.h.set(this.dia.goc); this.to.forEach(t => { t.lai(); t.dat(); }); } if (p > .16) this.tha = true; if (!this.tha) this.to.forEach(t => t.m.visible = t.b.visible = false);
    if (this.tha) { this.du = Math.min(this.du + dt, .05); while (this.du >= BUOC) { this.to.forEach(t => t.buoc()); this.du -= BUOC; } this.to.forEach(t => t.dat(t.cho > 0 ? 1 : this.du / BUOC)); }
  }
}
