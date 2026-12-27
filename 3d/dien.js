// The acting engine. A scene is plain data (see kich/*.json): who stands where, which movement, which lamp, at what second.
// Everything is a function of time, so a scene can be played, paused and dragged back and forth.
import { T, Kho, DuongAnh, DieuTiet, MUC, doMay, nghi, neuLau, kep, taoKhoi, taoBui } from './chung.js?v=6';
import { Chan } from './chan.js?v=6';
const GOC = new URL('.', import.meta.url).href, V3 = T.Vector3, Q4 = T.Quaternion, DO = Math.PI / 180, Y1 = new V3(0, 1, 0), X1 = new V3(1, 0, 0);
const em = x => x * x * (3 - 2 * x);
/** value of a key track [[second, number | array], ...] at t */
export function noi(K, t, macDinh = 0) {
  if (typeof K === 'number') return K; if (!K || !K.length) return macDinh; if (typeof K[0] === 'number') return K; let i = 0; while (i < K.length && K[i][0] <= t) i++;
  if (!i) return K[0][1]; if (i === K.length) return K[i - 1][1]; const [a, u] = K[i - 1], [b, v] = K[i], x = em((t - a) / Math.max(1e-3, b - a)); return Array.isArray(u) ? u.map((p, k) => p + (v[k] - p) * x) : u + (v - u) * x;
}
/* ---------- motion store ---------- */
class DongTac {
  async tai() { const [j, b] = await Promise.all([fetch(GOC + 'model/nguoi/dong-tac.json?v=6').then(r => r.json()), fetch(GOC + 'model/nguoi/dong-tac.bin?v=6').then(r => r.arrayBuffer())]); Object.assign(this, j); this.n = j.xuong.length; for (const c of Object.values(this.clip)) { c.q = new Int16Array(b, c.o, c.n * this.n * 4); c.t = new Int16Array(b, c.o + c.n * this.n * 8, c.n * 3); c.dai = (c.n - 1) / 30; } return this; }
  /** joint offsets at second s of a clip -> q (n*4), p (3) */
  lay(ten, s, q, p) {
    const c = this.clip[ten] || this.clip.dung; let f = c.loai === 'mot' ? kep(s / c.dai) * (c.n - 1) : ((s / c.dai) % 1 + 1) % 1 * (c.n - 1); const i = Math.min(c.n - 2, f | 0), x = f - i, N = this.n * 4, a = i * N, b = a + N;
    for (let k = 0; k < N; k++) q[k] = (c.q[a + k] * (1 - x) + c.q[b + k] * x) / 32767; for (let k = 0; k < 3; k++) p[k] = (c.t[i * 3 + k] * (1 - x) + c.t[i * 3 + 3 + k] * x) / 8000;
  }
}
/* hand shapes: how far thumb, index, middle, ring and little finger are closed */
const NGHI = [[.22, .20, .27, .34, .40], [.30, .34, .42, .48, .50], [.16, .12, .20, .28, .34], [.36, .46, .52, .54, .54], [.20, .28, .24, .32, .44]], NOI = [[.06, .03, .05, .08, .12], [.42, .36, .22, .18, .16], [.40, .04, .46, .58, .62], [.12, .10, .20, .32, .42], [.46, .62, .68, .70, .70], [.02, .10, .04, .06, .02], [.24, .22, .32, .40, .46]];
/* ---------- the living face ---------- */
const bam = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }, luot = (t, a, b) => em(kep((t - a) / Math.max(1e-3, b - a)));
const NET = ['nham', 'ha', 'cuoi', 'chum', 'be', 'meu', 'cau', 'lo', 'nhuong'], bo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
/** a spoken line -> mouth shapes. Vietnamese is one syllable a word, so words are the beat; commas and stops are breaths */
function khau(t0, t1, cau) {
  const W = cau.toLowerCase().split(/\s+/).filter(Boolean), L = []; let x = 0; for (const w of W) { const k = bo(w), v = (k.match(/[aeiouy]+/) || ['a'])[0], c = k.replace(/^[^a-z]+/, ''); const d = 1 + (/[,;:]/.test(w) ? .9 : /[.!?…]/.test(w) ? 1.5 : 0); L.push({ x, d: .92, moi: /^(m|b|p|v)/.test(c), dong: /(m|p)[^a-z]*$/.test(k), tron: /[ou]/.test(v) && !/a|e/.test(v), bet: /[iey]/.test(v) && !/a|o|u/.test(v), mo: /a/.test(v) ? 1 : /o|e/.test(v) ? .72 : .42 }); x += d; }
  const k = (t1 - t0) * .92 / Math.max(1, x), h = Math.min(k, .34); return { t0, t1, h, L };
}
/* ---------- one actor ---------- */
class Nguoi {
  constructor(g, dt, kho) {
    this.dt = dt; this.goc = new T.Group(); this.goc.add(g.scene); let nv; g.scene.traverse(o => { if (o.userData.nv) { nv = JSON.parse(o.userData.nv); this.khung = o; } });
    this.nv = nv; this.k = nv.chan / dt.chan; const id = new Map(dt.xuong.map((n, i) => [n, i])); this.x = []; const di = (o, cha) => { if (o.isBone) { this.x.push({ o, cha, i: id.has(o.name) ? id.get(o.name) : -1, T0: nv.T0[o.name] && new Q4(...nv.T0[o.name]), nghi: nv.cong?.[o.name] ? new Q4(...nv.cong[o.name]) : o.quaternion.clone(), w: new Q4(), ng: nv.ngon?.[o.name] && { a: new Q4(...nv.ngon[o.name][0]), b: new Q4(...nv.ngon[o.name][1]), f: +o.name[4], k: +o.name[5], s: o.name[6] === 'L' ? 0 : 1 } }); cha = this.x.length - 1; } o.children.forEach(c => di(c, cha)); }; di(this.khung, -1);
    this.hong = this.x[0].o; this.moi = []; this.so = [...nv.ten].reduce((a, c) => a * 31 + c.charCodeAt(0) & 1023, 7) / 1023; this.tay = ['LeftForeArm', 'RightForeArm'].map(n => this.x.find(b => b.o.name === n)); this.W = new Float32Array(NET.length); this.dau = this.x.find(b => b.o.name === 'Head').o; const N = dt.n * 4; this.qa = new Float32Array(N); this.qb = new Float32Array(N); this.pa = [0, 0, 0]; this.pb = [0, 0, 0];
    g.scene.traverse(o => { if (!o.isMesh) return; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; const m = o.material, n = m.name.slice(0, 3); m.envMapIntensity = .5; m.metalness = 0; if (m.map) m.map.anisotropy = kho.aniso;
      if (o.morphTargetDictionary) this.moi.push([o.morphTargetInfluences, NET.map(k => o.morphTargetDictionary[k] ?? -1)]);
      if (m.name === 'mat') { m.roughness = .07; m.envMapIntensity = 1.6; } if (m.name === 'rang') m.color.setRGB(.62, .58, .52); if (/^(toc|may|mi|mat|rang|luoi)/.test(m.name)) o.castShadow = false; if (o.name.startsWith('tocthem') && kho.muc !== MUC.cao && kho.muc !== MUC.vua) o.visible = false;
      if (n === 'toc' || m.name === 'mi' || m.name === 'may') { m.transparent = false; m.depthWrite = true; m.alphaTest = n === 'toc' ? .34 : .04; m.side = T.DoubleSide; m.roughness = .86; m.envMapIntensity = .15; if (n === 'toc') { m.color.setScalar(.8); m.roughness = .7; m.envMapIntensity = .25; } else { m.transparent = true; m.depthWrite = false; m.opacity = m.name === 'may' ? .8 : .9; } }

      if (m.name === 'da') { m.roughness = .56; m.color.setRGB(.92, .85, .79); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.directDiffuse *= vec3(1.08, 1., .95); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(.10, .028, .014) * dot(reflectedLight.directDiffuse, vec3(.5));'); }; } });
  }
  /** turn the written steps into timed segments: stand/sit clips and walks along a path */
  soan(buoc, cao, giay = 30, bac = null) {
    this.cao = cao; this.bac = bac; let x = 0, z = 0, h = 0; this.doan = []; const c0 = this.dt.clip;
    for (const b of buoc) {
      if (b.o) { [x, z] = b.o; if (b.o.length > 2) h = b.o[2] * DO; } const s = { t: b.t, lam: b.lam || 'dung', nhip: b.nhip ?? 1, lech: b.lech || 0, x, z, h, nhin: b.nhin, dong: b.dong, cui: b.cui || 0, nang: b.nang || 0, cat: !!b.cat, net: b.net };
      if (b.di) {
        const P = [[x, z], ...b.di], D = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 14; j++) { const u = j / 14, p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; D.push([0, 1].map(k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u ** 3))); } D.push(P.at(-1));
        let L = 0; const cd = [0]; for (let i = 1; i < D.length; i++) cd.push(L += Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1])); const lam = b.lam || 'di', c = c0[lam], v = b.toc || c.toc * this.k; const g = Math.min(.55, L / v * .4); Object.assign(s, { lam, D, cd, L, v, g, buoc: c.toc * c.dai * this.k, het: b.t + L / v + g - .3 }); this.doan.push(s);
        [x, z] = P.at(-1); h = Math.atan2(D.at(-1)[0] - D.at(-3)[0], D.at(-1)[1] - D.at(-3)[1]); if (b.huong != null) h = b.huong * DO; this.doan.push({ t: s.het, lam: b.roi || 'dung', nhip: b.roiNhip ?? 1, lech: b.lech || 0, x, z, h, nhin: b.nhin, cui: s.cui, nang: 0 }); continue;
      }
      const c = c0[s.lam]; if (c && c.loai === 'mot') { this.dt.lay(s.lam, 0, this.qa, this.pa); const [a, , e] = this.pa, sn = Math.sin(h), cs = Math.cos(h); x -= (a * cs + e * sn) * this.k; z -= (-a * sn + e * cs) * this.k; s.x = x; s.z = z; } this.doan.push(s);
    }
    /* turns: how far, from when to when. Nobody spins on the spot faster than the feet can follow, and a turn into a walk begins before the walk */
    const D = this.doan, r = [0, 0, 0]; for (let i = 1; i < D.length; i++) { const s = D[i], tr = D[i - 1]; if (s.cat) continue; this.viTri(tr, s.t, r); const a = r[2]; this.viTri(s, s.t + (s.D ? .12 : 0), r); const g = Math.atan2(Math.sin(r[2] - a), Math.cos(r[2] - a)), dai = Math.max(.6, Math.abs(g) / 2.3 + .2), t0 = Math.max(tr.t + (i > 1 && !tr.cat ? .3 : 0), s.t - (s.D && !tr.D ? dai * .72 : tr.D ? .25 : .1)); s.xoay = { g, t0, t1: t0 + dai }; }
    (this.chan || (this.chan = new Chan(this))).lap(giay);
  }
  /** heading at t: the written one, with every jump spread over its turn */
  huong(i, t, h) { const D = this.doan, s = D[i], x = s.xoay, y = D[i + 1]?.xoay; if (x) h -= x.g * (1 - em(kep((t - x.t0) / (x.t1 - x.t0)))); if (y) h += y.g * em(kep((t - y.t0) / (y.t1 - y.t0))); return h; }
  /** metres walked t seconds into a path: speeds up, keeps going, slows down */
  quang(s, t) { const x = kep(t - s.t, 0, s.L / s.v + s.g), T1 = s.L / s.v + s.g, g = s.g; return x < g ? s.v * x * x / (2 * g) : x > T1 - g ? s.L - s.v * (T1 - x) ** 2 / (2 * g) : s.v * (x - g / 2); }
  viTri(s, t, r) {
    if (!s.D) { r[0] = s.x; r[1] = s.z; r[2] = s.h; return; } const d = this.quang(s, t); let i = 1; while (i < s.cd.length - 1 && s.cd[i] < d) i++; const a = s.D[i - 1], b = s.D[i], u = (d - s.cd[i - 1]) / Math.max(1e-4, s.cd[i] - s.cd[i - 1]), n = s.D[Math.min(s.D.length - 1, i + 1)], l = s.D[Math.max(0, i - 2)];
    r[0] = a[0] + (b[0] - a[0]) * u; r[1] = a[1] + (b[1] - a[1]) * u; r[2] = Math.atan2((b[0] - l[0]) * (1 - u) + (n[0] - a[0]) * u, (b[1] - l[1]) * (1 - u) + (n[1] - a[1]) * u);
  }
  /** axes of the head bone that turn the eyes sideways and up-down */
  trucMat(b) { const h = this.x[b.cha].T0.clone().invert(); this.TN = X1.clone().applyQuaternion(h); return Y1.clone().applyQuaternion(h); }
  /** how much this person is talking at t, 0..1, easing in and out */
  noiT(t) { let m = 0; for (const K of this.loi || []) m = Math.max(m, Math.min(luot(t, K.t0 - .35, K.t0 + .15), 1 - luot(t, K.t1, K.t1 + .8))); return this.dn = m; }
  /** one finger's place in a chain of hand shapes: a new shape every o seconds, the fingers arriving one after another */
  hinh(t, o, i, f, D) { const tre = (5 - f) * .045, x = t / o + bam(i, 3), c = Math.floor(x), a = bam(c, i + 7) * .4, e = luot(t, (c - bam(i, 3) + a) * o + tre, (c - bam(i, 3) + a) * o + tre + Math.min(.55, o * .5)); return D[Math.floor(bam(c - 1, i) * D.length)][f - 1] * (1 - e) + D[Math.floor(bam(c, i) * D.length)][f - 1] * e; }
  /** fingers: loose shapes at rest, clear ones while talking, and they trail behind when the arm swings */
  ngon(b, t) {
    const g = b.ng, nho = this.cN || (this.cN = new Float32Array(12)), o = g.s * 6 + g.f; if (g.k === 1) nho[o] = this.khepNgon(g, t); b.o.quaternion.copy(g.a).slerp(g.b, kep(nho[o] * (g.k === 1 ? .9 : g.k === 2 ? 1.12 : .85), 0, .95));
  }
  /** how far one finger is closed at t, shared by its three joints */
  khepNgon(g, t) {
    const C = this.chan, i = this.so * 50 + g.s * 17, E = C.E[g.s], tre = .05 + (5 - g.f) * .022, e = C.tri(E, t - tre), v = (e - C.tri(E, t - tre - .12)) / .12, nang = em(kep((e + .8) / .9)), n = this.dn * (.35 + .65 * nang);
    return (n < .999 ? this.hinh(t, 2.3, i, g.f, NGHI) * (1 - n) : 0) + (n > .001 ? this.hinh(t, .95, i + 5, g.f, NOI) * n : 0) + kep(v * .13, -.16, .2) + Math.sin(t * 1.1 + i + g.f * .8) * .03;
  }
  /** the wrist gives way to the arm's swing and marks the beat of the words */
  coTay(b, s, t) {
    const C = this.chan, E = C.E[s], v = (C.tri(E, t - .03) - C.tri(E, t - .16)) / .13, i = this.so * 40 + s * 11; if (!b.truc) { const g = this.x.find(x => x.ng && x.ng.s === s && x.ng.f === 3 && x.ng.k === 1).ng, q = g.b.clone().multiply(g.a.clone().invert()); b.truc = new V3(q.x, q.y, q.z).multiplyScalar(q.w < 0 ? -1 : 1).normalize(); }
    const o = .8, k = Math.floor(t / o + i), u = t / o + i - k, nhip = (bam(k, i) - .35) * Math.sin(Math.PI * u) ** 2; b.w.multiply((this.Z || (this.Z = new Q4())).setFromAxisAngle(b.truc, kep(v * .16, -.3, .3) + Math.sin(t * .8 + i) * .05 + nhip * .38 * this.dn));
  }
  /** blinks, eye jumps, mouth and mood at second t; returns how hard a word is being said */
  mat(t, s, lx) {
    const W = this.W.fill(0), S = this.so * 91 + 3, net = s.net || this.net; if (net) for (const k in net) { const i = NET.indexOf(k); if (i >= 0) W[i] += net[k] * (.85 + .15 * Math.sin(t * .8 + S)); }
    for (let c = Math.floor(t / 3.3) - 1, i = 0; i < 2; i++, c++) for (const e of bam(c, S + 5) > .78 ? [0, .28] : [0]) { const u = t - (c * 3.3 + bam(c, S) * 2.7) - e; if (u > 0 && u < .26) W[0] = Math.max(W[0], u < .08 ? em(u / .08) : 1 - em((u - .1 > 0 ? u - .1 : 0) / .16)); }
    const o = 1.35, c = Math.floor(t / o), a = c * o + bam(c, S + 9) * .7, z = luot(t, a, a + .05), nhay = (k, h, i) => (bam(k, S + i) - .5) * h; this.lx = lx + nhay(c - 1, .16, 1) * (1 - z) + nhay(c, .16, 1) * z; this.ly = nhay(c - 1, .08, 2) * (1 - z) + nhay(c, .08, 2) * z; W[0] = Math.max(W[0], .06 + Math.max(0, this.ly) * 1.5);
    let noi = 0; for (const K of this.loi || []) if (t >= K.t0 - .15 && t <= K.t1) for (const w of K.L) {
      const b = K.t0 + w.x * K.h, u = (t - b) / K.h; if (u < -.25 || u > 1.1) continue; const m = Math.sin(Math.PI * kep((u + .12) / 1.1)) ** .8, i = w.x * 7.3 + S, mo = w.mo * (.75 + .4 * bam(i, 1)); W[1] += m * mo * .5; if (w.tron) W[3] += m * .32; if (w.bet) W[4] += m * .4; if (!w.tron && !w.bet) W[4] += m * .15;
      if ((w.moi && u < .12) || (w.dong && u > .82)) { W[1] *= .15; } noi = Math.max(noi, m * mo); if (bam(i, 2) > .72) { W[8] += m * .45; } }
    for (const [I, D] of this.moi) for (let k = 0; k < NET.length; k++) if (D[k] >= 0) I[D[k]] = kep(W[k]); return noi;
  }
  dang(s, t, q, p) { const w = s.D ? this.quang(s, t) / s.buoc * this.dt.clip[s.lam].dai : (s.dong ? 0 : Math.max(0, t - s.t)) * s.nhip; this.dt.lay(s.lam, w + s.lech, q, p); /* walks were recorded half a metre behind their own centre */ if (s.D) p[2] -= this.dt.clip[s.lam].t[2] / 8000; }
  /** where the body is and how every joint is turned, before the feet are set down */
  than(t) {
    const D = this.doan; let i = 0; while (i < D.length - 1 && D[i + 1].t <= t) i++; const s = D[i], tr = D[i - 1], qa = this.qa, qb = this.qb, pa = this.pa, pb = this.pb, r = this.r || (this.r = [0, 0, 0]), r2 = this.r2 || (this.r2 = [0, 0, 0]); this.dang(s, t, qa, pa); this.viTri(s, t, r); let cui = s.cui; const hd = this.huong(i, t, r[2]); this.dangDi = !!s.D;
    const mo = tr && !s.cat ? (this.dt.clip[s.lam]?.loai === 'mot' ? .7 : .85) : 0, f = mo ? kep((t - s.t) / mo) : 1; 
    if (f < 1) { const e = em(f); this.dang(tr, t, qb, pb); this.viTri(tr, t, r2); for (let k = 0; k < qa.length; k += 4) { const g = qa[k] * qb[k] + qa[k + 1] * qb[k + 1] + qa[k + 2] * qb[k + 2] + qa[k + 3] * qb[k + 3] < 0 ? -1 : 1; for (let j = 0; j < 4; j++) qa[k + j] = qa[k + j] * e + qb[k + j] * g * (1 - e); }
      const o = (p, h, k) => k ? p[2] * Math.cos(h) - p[0] * Math.sin(h) : p[0] * Math.cos(h) + p[2] * Math.sin(h), hx = r[0] + o(pa, hd, 0) * this.k, hz = r[1] + o(pa, hd, 1) * this.k, gx = r2[0] + o(pb, hd, 0) * this.k, gz = r2[1] + o(pb, hd, 1) * this.k; pa[1] = pa[1] * e + pb[1] * (1 - e); const X = hx * e + gx * (1 - e), Z = hz * e + gz * (1 - e); pa[0] = pa[2] = 0; r[0] = X; r[1] = Z; cui = cui * e + tr.cui * (1 - e); }
    r[2] = hd; this.cuiT = cui; this.iD = i; return s;
  }
  dat(t) {
    const s = this.than(t), r = this.r, qa = this.qa, pa = this.pa, cui = this.cuiT, C = this.chan, dung = s.dong || s.nang; let nh = s.nhin; if (!dung) { r[0] += C.tri(C.lx, t); r[1] += C.tri(C.lz, t); } const cao = this.cao(r[0], r[1]) + s.nang - (dung ? 0 : C.tri(C.ha, t));
    const g = this.goc; g.position.set(r[0], cao, r[1]); g.rotation.y = r[2]; this.hong.position.set(pa[0] * this.k, pa[1] * this.k, pa[2] * this.k);
    /* where to look: the head follows a point, softly */
    let ng = 0, lk = 0; if (nh) { const dx = nh[0] - r[0], dz = nh[1] - r[1]; let a = Math.atan2(dx, dz) - r[2]; a = Math.atan2(Math.sin(a), Math.cos(a)); this.mx = kep(a, -1.3, 1.3); ng = kep(a * .82, -.95, .95) * em(kep((t - s.t) / 1.1)); lk = kep(-Math.atan2((nh[2] ?? 1.5) - 1.5, Math.hypot(dx, dz)), -.4, .4); }
    { const D = this.doan, truoc = Math.max(-.6, Math.min(.6, this.huong(this.iD, t + .28, 0) - this.huong(this.iD, t, 0))); if (Math.abs(truoc) > .002) { ng = kep(ng + truoc * .9, -1.1, 1.1); nh = nh || [0, 0]; } }
    this.noiT(t); const tho = Math.sin(t * 1.55 + this.so * 9) * .010, noi = this.mat(t, s, nh ? kep(this.mx - ng, -.5, .5) : 0), gat = noi * .045 + Math.sin(t * .53 + this.so * 20) * .012; lk += gat; if (!nh) nh = this.kh || (this.kh = [0, 0]);
    const A = this.A || (this.A = new Q4()), B = this.B || (this.B = new Q4());
    for (const b of this.x) {
      const cw = b.cha < 0 ? null : this.x[b.cha].w;
      if (b.i < 0) { if (b.ng) this.ngon(b, t); else if (b.o.name === 'matL' || b.o.name === 'matR') b.o.quaternion.copy(b.nghi).premultiply(A.setFromAxisAngle(this.TM || (this.TM = this.trucMat(b)), this.lx || 0)).premultiply(B.setFromAxisAngle(this.TN, this.ly || 0)); else b.o.quaternion.copy(b.nghi); b.w.copy(b.o.quaternion); if (cw) b.w.premultiply(cw); continue; }
      const k = b.i * 4; b.w.set(qa[k], qa[k + 1], qa[k + 2], qa[k + 3]).normalize(); const n = b.o.name; if (cui) { const m = /^(Spine|Spine1|Left(Shoulder|Arm|ForeArm|Hand)|Right(Shoulder|Arm|ForeArm|Hand)|Neck)$/.test(n) ? cui : n === 'LowerBack' ? cui * .5 : n === 'Neck1' ? cui * .4 : 0; if (m) b.w.premultiply(A.setFromAxisAngle(X1, m)); } if (n === 'Spine1') b.w.premultiply(A.setFromAxisAngle(X1, tho));
      const y = n === 'Head' ? 1 : n === 'Neck1' ? .7 : n === 'Neck' ? .4 : n === 'Spine1' ? .18 : 0; if (y && nh) b.w.premultiply(A.setFromAxisAngle(X1, lk * y)).premultiply(A.setFromAxisAngle(Y1, ng * y));
      b.w.multiply(b.T0); if (n === 'LeftHand' || n === 'RightHand') this.coTay(b, n === 'LeftHand' ? 0 : 1, t); b.o.quaternion.copy(b.w); if (cw) b.o.quaternion.premultiply(B.copy(cw).invert());
    }
    if (!dung) { C.dat(0, t, r, cao); C.dat(1, t, r, cao); }
  }
}
/* ---------- the stage ---------- */
const DEN = 5, CONE = `uniform vec4 uDP[${DEN}], uDH[${DEN}]; uniform vec3 uDM[${DEN}];
  float nang(vec3 p){ return 0.; }
  vec3 mauSang(vec3 p){ vec3 s = vec3(0.); for (int i = 0; i < ${DEN}; i++) { vec3 d = p - uDP[i].xyz; float l = length(d); float c = dot(d / l, uDH[i].xyz); float k = smoothstep(uDH[i].w, mix(uDH[i].w, 1., .55), c); s += uDM[i] * k * uDP[i].w / (1. + l * l * .035); } return s; }`;
const SAN = { hop: { model: 'san_hop', cao: () => 0 }, coi: { model: 'san_coi', voan: true, /* front edges of the real steps: [z, height, half width] */ bac: [[-.63, .18, 1.22], [-.93, .36, 99]], cao: (x, z) => { const b = kep((-.72 - z) / .34); return Math.abs(x) < 1.45 ? .18 * em(kep((-.36 - z) / .3)) + .18 * em(b) : .36 * em(b); } } };
/** the front curtain: two lit velvet halves that gather to the sides; mo = 0 closed, 1 open */
async function rem(kho) {
  const o = { lap: true, max: kho.muc.anh }, [map, nor, ro] = await Promise.all([kho.tai('tex/velour_velvet_Diffuse.webp', { ...o, mau: true }), kho.tai('tex/velour_velvet_nor_gl.webp', { ...o, max: kho.muc.phu }), kho.tai('tex/velour_velvet_Rough.webp', { ...o, max: kho.muc.phu })]), G = new T.Group(), mo = { value: 0 }, giay = { value: 0 };
  for (const b of [-1, 1]) {
    const M = new T.MeshStandardMaterial({ map: map.clone(), normalMap: nor.clone(), roughnessMap: ro.clone(), color: new T.Color(.62, .035, .05), side: T.DoubleSide }); for (const t of [M.map, M.normalMap, M.roughnessMap]) { t.repeat.set(5, 4); t.needsUpdate = true; }
    M.onBeforeCompile = s => { s.uniforms.uMo = mo; s.uniforms.uGiay = giay; s.vertexShader = `uniform float uMo, uGiay;
      vec3 vai(vec2 q){ float y = q.y, tre = uMo - .16 * sin(3.1416 * uMo) * (1. - y), a = 6.4 * tre * .86, x = a + q.x * (6.4 - a) - .12 * (1. - uMo); float A = mix(.085, .2, uMo) * (1.15 - .35 * y); float f = q.x * 52. + .9 * sin(q.x * 9. + 1.) ; float z = A * (sin(f) + .28 * sin(f * 2.1 + 1.7)) + .02 * sin(uGiay * .7 + q.x * 7.) * (1. - y); return vec3(${b}. * x, y * 5.6, z); }
` + s.vertexShader.replace('#include <beginnormal_vertex>', `vec3 p0 = vai(uv), p1 = vai(uv + vec2(.002, 0.)), p2 = vai(uv + vec2(0., .01)); vec3 objectNormal = normalize(cross(p1 - p0, p2 - p0));
#ifdef USE_TANGENT
 vec3 objectTangent = vec3(tangent.xyz);
#endif`).replace('#include <begin_vertex>', 'vec3 transformed = p0;'); }; M.customProgramCacheKey = () => 'rem' + b;
    const m = new T.Mesh(new T.PlaneGeometry(1, 1, 420, 24), M); m.frustumCulled = false; m.receiveShadow = true; G.add(m);
  }
  G.position.z = 3.05; G.dat = (x, g) => { mo.value = x; giay.value = g; G.visible = x < .995; }; return G;
}
export class SanDien {
  constructor(canvas) {
    this.cv = canvas; this.muc = MUC[doMay()] || MUC.vua; const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.toneMapping = T.NoToneMapping; r.info.autoReset = false; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setClearColor(0, 1);
    this.da = new DuongAnh(r, this.muc); this.kho = new Kho(r, this.muc); this.cam = new T.PerspectiveCamera(36, 16 / 9, .05, 60); this.ty = 1; this.ng = new Map(); this.bo = new Map(); this.giay = 0; this.goc = 'may'; this.t = 0; this.tin = null; this.ra = Math.min(devicePixelRatio || 1, this.muc.ra); this.nhap = new T.WebGLRenderTarget(8, 8, { depthBuffer: false });
    this.dk = new DieuTiet(this.ra, () => this.net(), () => { if (this.ra <= 1) return false; this.ra = Math.max(1, this.ra * .7); this.dk.tran = Math.min(this.dk.tran, this.ra); this.dk.ty = Math.min(this.dk.ty, this.ra); this.r.setPixelRatio(this.ra); this.net(); return true; });
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.hong = true; });
  }
  kichCo() { const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.r.setPixelRatio(this.ra); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.net(); }
  /** size of the picture behind the canvas; the canvas itself never changes while playing */
  net() { const d = this.dk.ty; this.H = this.h * d; this.da.co(Math.max(2, Math.round(this.w * d)), Math.max(2, Math.round(this.H))); }
  nguoi(ten) { if (!this.ng.has(ten)) this.ng.set(ten, Promise.all([this.kho.model('nguoi/' + ten), this.dt || (this.dt = new DongTac().tai())]).then(([g, d]) => new Nguoi(g, d, this.kho))); return this.ng.get(ten); }
  async boi(ten) {
    if (this.bo.has(ten)) return this.bo.get(ten); const p = (async () => {
      const C = SAN[ten], c = new T.Scene(), [m, b] = await Promise.all([this.kho.model(C.model), this.kho.sang(C.model)]), nen = { value: new T.Color() }, L = []; c.C = C; c.nen = nen; const V = await this.kho.thay(m.scene, { ...b, env: .35 });
      for (const o of V) { o.castShadow = o.receiveShadow = true; const M = o.material; if (/nhung/.test(M.name)) { o.castShadow = false; M.lightMap = null; M.onBeforeCompile = () => {}; M.customProgramCacheKey = () => 'nhung'; M.side = T.DoubleSide; M.roughness = 1; } else { M.onBeforeCompile = s => { s.uniforms.uNen = nen; s.fragmentShader = 'uniform vec3 uNen;\n' + s.fragmentShader.replace('#include <lights_fragment_begin>', T.ShaderChunk.lights_fragment_begin.replace(/irradiance \+= getHemisphereLightIrradiance\([^;]*;/, '')).replace('#include <lights_fragment_maps>', T.ShaderChunk.lights_fragment_maps.replace(/(vec3 lightMapIrradiance = [^;]*;)/, '$1\n lightMapIrradiance *= uNen;')); }; M.customProgramCacheKey = () => 'san'; } if (/bong_den|flame/i.test(M.name)) L.push(M); }
      c.bong = L; c.add(m.scene); c.hemi = new T.HemisphereLight(0xffffff, 0x5a4c42, 0); c.add(c.hemi);
      c.den = Array.from({ length: DEN }, (_, i) => { const s = new T.SpotLight(0xffffff, 0, 0, .5, .6, 1.6); c.add(s, s.target); if (i < (this.muc === MUC.cao ? 3 : (this.muc === MUC.vua || this.muc === MUC.dt) ? 2 : 1)) { s.castShadow = true; s.shadow.mapSize.setScalar(this.muc === MUC.cao ? 1536 : (this.muc === MUC.vua || this.muc === MUC.dt) ? 1024 : 512); s.shadow.camera.near = 1; s.shadow.camera.far = 18; s.shadow.bias = -.0006; s.shadow.normalBias = .02; s.shadow.radius = 3.5; } return s; });
      const u = c.u = { uDP: { value: c.den.map(() => new T.Vector4()) }, uDH: { value: c.den.map(() => new T.Vector4(0, -1, 0, .9)) }, uDM: { value: c.den.map(() => new V3()) } }; const k = c.khoi = taoKhoi(this.muc, CONE, u, { lo: [-6, .02, -4.7], hi: [6, 6, 4.5], huong: [0, 0, 1], mau: [1, 1, 1], day: .012, pha: [1, 1] });
      k.fragmentShader = k.fragmentShader.replace(', s = 0.;', '; vec3 s = vec3(0.);').replace('s += nang(p) *', 's += mauSang(p) *'); c.bui = taoBui(this.muc.bui, CONE.replace('float nang(vec3 p){ return 0.; }', '') + 'float nang(vec3 p){ return min(1.2, dot(mauSang(p), vec3(.33)) * .5); }', u, { lo: [-4.6, .1, -4], hi: [4.6, 4, 3.4], mau: [1, .86, .7], sang: 1.6 }); c.add(c.bui);
      if (C.voan) { const g = new T.PlaneGeometry(9.2, 5.2, 90, 8), M = c.voan = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { giay: { value: 0 }, mo: { value: .2 }, mau: { value: new T.Color() } }, vertexShader: 'varying vec2 vUv; varying vec3 n; uniform float giay; float f(vec2 p){ return .05 * sin(p.x * 5.3 + sin(p.x * 1.7) * 1.2 + giay * .22) + .022 * sin(p.x * 13. + p.y * .5 - giay * .3) + .03 * sin(p.x * .9 + giay * .4) * (1. - uv.y); } void main(){ vUv = uv; vec3 p = position; p.z += f(p.xy); float d = (f(p.xy + vec2(.02, 0.)) - f(p.xy)) / .02; n = normalize(vec3(-d, 0., 1.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
        fragmentShader: 'varying vec2 vUv; varying vec3 n; uniform float mo; uniform vec3 mau; void main(){ float g = .55 + .45 * abs(n.x) * 2.2; vec2 w = fract(vUv * vec2(1500., 850.)); float s = .9 + .1 * step(.5, w.x) * step(.5, w.y); float a = mo * (.55 + .9 * abs(n.x)) * s; gl_FragColor = vec4(mau * g, a); }' }); const v = new T.Mesh(g, M); v.position.set(0, 2.94, -1.12); v.renderOrder = 4; c.add(v); }
      return c;
    })(); this.bo.set(ten, p); return p;
  }
  /** load a scene and get it ready to play */
  async mo(K, boi) {
    const ma = this.ma = Symbol(), [c, ...N] = await Promise.all([this.boi(K.boi || boi), ...K.nguoi.map(n => this.nguoi(n.ai))]); if (ma !== this.ma) return false; if (this.canh) for (const n of this.dv || []) n.goc.removeFromParent();
    if (K.man && !c.rem) { c.rem = await rem(this.kho); if (ma !== this.ma) return false; c.add(c.rem); } if (c.rem) c.rem.visible = false;
    this.canh = null; this.K = K; this.dv = N; for (let i = 0; i < N.length; i++) { const n = N[i]; n.ten = K.nguoi[i].ten; n.soan(K.nguoi[i].buoc, c.C.cao, K.giay, c.C.bac); n.net = K.nguoi[i].net; n.loi = (K.loi || []).filter(l => l[2] === n.ten || l[2] === K.nguoi[i].ai).map(l => khau(l[0], l[1], l[3])); c.add(n.goc); n.goc.visible = true; await neuLau(); if (ma !== this.ma) return false; } this.kichCo();
    /* shaders and pictures go to the GPU in small pieces, then the first frames are drawn out of sight */
    if (c.rem) c.rem.visible = true; await this.kho.san([c]); if (c.rem) c.rem.visible = false; if (ma !== this.ma) return false; const x = new T.Scene(); x.add(new T.Mesh(this.da.tam.geometry, c.khoi)); await this.kho.san([x]); if (ma !== this.ma) return false; this.canh = c;
    const g = this.r.getContext(), px = new Uint8Array(4), giua = K.giay * .4, ve = () => { this.ngam = true; this.ve(giua); this.ngam = false; this.r.setRenderTarget(this.nhap); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); this.r.setRenderTarget(null); };
    ve(); await nghi(); if (ma !== this.ma) return false; if (!this.ms) { this.ms = this.dk.do(ve, 12); if (this.dk.ty < .7) { this.da.phim.uniforms.nhanh.value = 1; this.it = true; } await nghi(); if (ma !== this.ma) return false; } this.ve(this.t = 0); return true;
  }
  tam(d) { const n = d.theo && this.dv[this.K.nguoi.findIndex(x => x.ai === d.theo)]; return n ? [n.goc.position.x, n.goc.position.y + (d.cao ?? 1.1), n.goc.position.z] : noi(d.toi, this.t); }
  may(t) {
    const c = this.cam, doc = c.aspect < .95, K = this.K; let p, l, f;
    if (this.goc === 'ghe') { p = [0, 1.75, 10.2]; l = [0, 1.45, -.6]; f = 2 * Math.atan(4.7 / 10.6 / Math.max(c.aspect, .62)) / DO; f = Math.min(f, 52); }
    else if (this.goc === 'tren') { p = [0, 9.6, 3.4]; l = [0, 0, -.75]; f = doc ? 62 : 40; }
    else { const M = K.may; let i = M.length - 1; while (i && M[i].t > t) i--; const s = M[i], x = em(kep((t - s.t) / Math.max(.1, s.dai ?? ((M[i + 1]?.t ?? K.giay) - s.t)))), g = (a, b) => b ? a.map((v, k) => v + (b[k] - v) * x) : a; p = g(s.tu, s.den); l = s.theo ? (() => { const q = this.tam({ theo: s.theo, cao: s.cao ?? 1.35 }); return [q[0] + (s.lech?.[0] || 0), q[1] + (s.lech?.[1] || 0), q[2]]; })() : g(s.nhin, s.nhin2); f = s.f + ((s.f2 ?? s.f) - s.f) * x;
      if (c.aspect < 1.5) f = Math.min(66, 2 * Math.atan(Math.tan(f * DO / 2) * Math.min(1.9, (1.62 / c.aspect) ** .8)) / DO); p = [p[0] + Math.sin(this.giay * .5) * .012, p[1] + Math.sin(this.giay * .37) * .01, p[2]]; }
    if (this.lia) { const a = this.lia[0], e = this.lia[1], d = new V3(p[0] - l[0], p[1] - l[1], p[2] - l[2]).applyAxisAngle(Y1, a); d.y += e * d.length(); p = [l[0] + d.x, Math.max(.4, l[1] + d.y), l[2] + d.z]; }
    c.position.set(...p); c.lookAt(...l); c.fov = f; c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  ve(t, dt = 0) {
    if (!this.canh || this.hong) return; if (dt) this.dk.nhip(dt); const c = this.canh, K = this.K; this.t = t; this.giay += dt; for (const n of this.dv) n.dat(t); /* phones: shadows follow at half the rate, which the eye does not catch and the processor does */ this.r.shadowMap.autoUpdate = this.muc === MUC.cao || !dt; this.lan = !this.lan; if (this.lan) this.r.shadowMap.needsUpdate = true;
    const nen = noi(K.nen, t, [.05, .05, .06]); c.nen.value.setRGB(...nen).multiplyScalar(1.6); c.hemi.color.setRGB(...nen); c.hemi.intensity = 2.4;
    c.den.forEach((s, i) => { const d = K.den[i], v = d ? noi(d.luc, t, 0) : 0, u = c.u; s.intensity = v * 30; u.uDM.value[i].set(0, 0, 0); if (!d) return; const m = noi(d.mau, t, [1, 1, 1]), p = noi(d.tu, t), q = this.tam(d), a = noi(d.goc, t, 20) * DO; s.color.setRGB(...m); s.position.set(...p); s.target.position.set(...q); s.target.updateMatrixWorld(); s.angle = a; s.penumbra = d.mem ?? .7; if (s.castShadow && Math.abs(s.shadow.camera.fov - a * 2 / DO) > .5) s.shadow.needsUpdate = true;
      const h = new V3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(); u.uDP.value[i].set(...p, d.khoi ?? 1); u.uDH.value[i].set(h.x, h.y, h.z, Math.cos(a)); u.uDM.value[i].set(...m).multiplyScalar(v); });
    const db = noi(K.denBan, t, .6); for (const m of c.bong) { m.emissive.setRGB(1, .62, .28); m.emissiveIntensity = db * 6; }
    if (c.rem && K.man) c.rem.dat(noi(K.man, t, 1), this.giay);
    if (c.voan) { const v = noi(K.voan, t, .22), u = c.voan.uniforms; u.mo.value = v; u.giay.value = this.giay; u.mau.value.setRGB(...noi(K.voanMau, t, [.10, .11, .15])); }
    c.bui.u.giay.value = this.giay; c.bui.u.cao.value = this.H; c.khoi.uniforms.luong.value = noi(K.suong, t, 1) * .11; c.bui.u.luong.value = 1; this.may(t); this.da.phim.uniforms.toi.value = noi(K.toi, t, 1); this.r.info.reset(); c.khoi.uniforms.soBuoc.value = this.it ? Math.min(9, this.muc.buoc) : this.muc.buoc; this.da.dung(c, this.cam, c.khoi, this.giay, [], this.ngam ? this.nhap : null);
  }
  /** head positions on screen, for name tags */
  nhan() { return this.dv.map(n => { const v = n.dau.getWorldPosition(new V3()); v.y += .32; v.project(this.cam); return { ten: n.ten, x: (v.x * .5 + .5) * 100, y: (.5 - v.y * .5) * 100, hien: v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 }; }); }
}
