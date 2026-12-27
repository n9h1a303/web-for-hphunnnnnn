// Feet that stay where they are put. Once per scene the whole walk is planned ahead: every foot is either planted on one spot of the floor
// or in the air on its way to the next spot. While playing, the legs are bent to reach those spots.
import { T, kep } from './chung.js?v=5';
const V3 = T.Vector3, Q4 = T.Quaternion, Y1 = new V3(0, 1, 0), em = x => x * x * (3 - 2 * x), goc = a => Math.atan2(Math.sin(a), Math.cos(a)), HZ = 30, DO = Math.PI / 180;
const u1 = new V3(), u2 = new V3(), u3 = new V3(), q1 = new Q4(), q2 = new Q4();
export class Chan {
  constructor(nv) {
    this.nv = nv; const x = nv.x, tim = n => x.find(b => b.o.name === n);
    this.C = ['Left', 'Right'].map(n => { const up = tim(n + 'UpLeg'), leg = tim(n + 'Leg'), foot = tim(n + 'Foot'), toe = tim(n + 'ToeBase'); return { up, leg, foot, toe, khop: x[up.cha], l1: leg.o.position.length(), l2: foot.o.position.length() }; });
    this.tay = ['LeftForeArm', 'RightForeArm'].map(tim); this.hip = x[0]; this.p = { h: new V3(), k: new V3(), a: new V3(), b: new V3() }; this.v0 = new V3(); this.v1 = new V3();
  }
  /** joints of one leg, from the turned bones, in the actor's own frame */
  khop(c, hx, hy, hz, w) { const p = this.p; p.h.copy(c.up.o.position).applyQuaternion(q1.copy(w.hip).multiply(c.khop.nghi)); p.h.x += hx; p.h.y += hy; p.h.z += hz; p.k.copy(c.leg.o.position).applyQuaternion(w.up).add(p.h); p.a.copy(c.foot.o.position).applyQuaternion(w.leg).add(p.k); p.b.copy(c.toe.o.position).applyQuaternion(w.foot).add(p.a); return p; }
  /** height of the real floor under a foot */
  nen(x, z) { const B = this.nv.bac; if (!B) return this.nv.cao(x, z); let y = 0; for (const [e, h, w] of B) if (z < e && Math.abs(x) < w) y = h; return y; }
  /** keep a landing foot whole on one step instead of half over its edge */
  ne(o, x, z, h) { for (const [e, , w] of this.nv.bac || []) if (Math.abs(o[x]) < w) { const [a, b] = Math.cos(o[h]) > .2 ? [.03, .20] : [.06, .09]; if (o[z] > e - a && o[z] < e + b) o[z] = o[z] < e + (b - a) / 2 ? e - a : e + b; } }
  /** which way a foot points, read from its sideways axis so that it holds even when the heel is right up */
  huongChan(c, w) { u3.set(1, 0, 0).applyQuaternion(q2.copy(c.foot.T0).invert()).applyQuaternion(w); return Math.atan2(-u3.z, u3.x); }
  quay(b, q, r) { const k = b.i * 4; return r.set(q[k], q[k + 1], q[k + 2], q[k + 3]).normalize().multiply(b.T0); }
  /** plan the scene: giay seconds long */
  lap(giay) {
    const nv = this.nv, n = this.n = Math.ceil(giay * HZ) + 2, F = () => new Float32Array(n), R = [0, 1].map(() => ({ x: F(), y: F(), z: F(), h: F(), dx: F(), dy: F(), dz: F(), hx: F(), hy: F(), hz: F() })), B = { x: F(), z: F(), h: F() }, di = new Uint8Array(n), cat = new Uint8Array(n), w = this.w || (this.w = { hip: new Q4(), up: new Q4(), leg: new Q4(), foot: new Q4() });
    this.sl = [0, 1].map(() => ({ x: F(), y: F(), z: F(), h: F() })); this.ha = F(); this.lx = F(); this.lz = F(); this.E = [F(), F()]; let tr = null, san = 1e9;
    for (let i = 0; i < n; i++) {
      const s = nv.than(i / HZ), r = nv.r, q = nv.qa, p = nv.pa, k = nv.k, cs = Math.cos(r[2]), sn = Math.sin(r[2]); B.x[i] = r[0]; B.z[i] = r[1]; B.h[i] = r[2]; cat[i] = tr && s !== tr && s.cat ? 1 : 0; tr = s; di[i] = nv.dangDi ? 1 : 0; this.quay(this.hip, q, w.hip);
      for (let f = 0; f < 2; f++) { const c = this.C[f], o = R[f]; this.quay(c.up, q, w.up); this.quay(c.leg, q, w.leg); this.quay(c.foot, q, w.foot); const j = this.khop(c, p[0] * k, p[1] * k, p[2] * k, w), X = v => r[0] + v.x * cs + v.z * sn, Z = v => r[1] - v.x * sn + v.z * cs;
        o.x[i] = X(j.b); o.y[i] = j.b.y; o.z[i] = Z(j.b); const ax = X(j.a), az = Z(j.a); o.h[i] = this.huongChan(c, w.foot) + r[2]; o.dx[i] = ax - o.x[i]; o.dy[i] = j.a.y - j.b.y; o.dz[i] = az - o.z[i]; o.hx[i] = X(j.h); o.hy[i] = j.h.y + nv.cao(r[0], r[1]); o.hz[i] = Z(j.h); san = Math.min(san, j.b.y);
        this.E[f][i] = u1.set(0, 1, 0).applyQuaternion(this.quay(this.tay[f], q, q2)).y; }
    }
    san += .004; /* a swinging foot passes only a finger's width above the floor, so what tells it apart is speed */
    const nhanh = [0, 1].map(f => { const A = new Uint8Array(n), o = R[f]; for (let i = 1; i < n - 1; i++) { if (!di[i] || cat[i] || cat[i + 1]) continue; const v = Math.hypot(o.x[i + 1] - o.x[i - 1], o.z[i + 1] - o.z[i - 1]) * HZ / 2, g = Math.hypot(B.x[i + 1] - B.x[i - 1], B.z[i + 1] - B.z[i - 1]) * HZ / 2; A[i] = v > .32 + .5 * g ? 1 : 0; } return A; });
    const bay = (f, i) => nhanh[f][i], G = [0, 1].map(() => ({ x: 0, z: 0, h: 0, bay: null, xong: -99 })), dat = (g, f, i) => { g.x = R[f].x[i]; g.z = R[f].z[i]; g.h = R[f].h[i]; g.bay = null; };
    for (let i = 0; i < n; i++) {
      if (!i || cat[i]) { dat(G[0], 0, i); dat(G[1], 1, i); }
      const het = j => { for (let e = i + 1; e <= j && e < n; e++) if (cat[e]) return e - 1; return Math.min(j, n - 1); };
      const nhac = (f, j, buoc) => { const g = G[f]; g.bay = { i, j: Math.max(i + 1, j), x: g.x, z: g.z, h: g.h, buoc }; };
      for (let f = 0; f < 2; f++) { const g = G[f]; if (g.bay || !bay(f, i)) continue; let j = i; while (j < n - 1 && bay(f, j)) j++; if (j - i < 4 && j < n - 1 && di[j]) continue; const e = het(di[j] ? j : Math.max(j, i + 9)); nhac(f, e, 0); const b = g.bay, m = het(e + 2); b.x1 = R[f].x[m]; b.z1 = R[f].z[m]; b.h1 = R[f].h[m]; this.ne(b, 'x1', 'z1', 'h1'); }
      /* standing or turning: a foot left too far behind lifts and steps, one at a time */
      if (!G[0].bay && !G[1].bay) {
        const vh = goc(B.h[Math.min(n - 1, i + 6)] - B.h[i]), L = [0, 1].map(f => { const g = G[f], m = het(i + 9), d = Math.hypot(R[f].x[m] - g.x, R[f].z[m] - g.z), a = Math.abs(goc(R[f].h[m] - g.h)), yen = i - Math.max(G[0].xong, G[1].xong) > 9 && Math.abs(vh) < .02; return Math.max(d / (yen ? .055 : .085), a / ((yen ? 11 : 17) * DO)) + (vh > .02 ? !f : vh < -.02 ? f : 0) * .35; });
        let f = L[1] > L[0] ? 1 : 0; if (L[f] > 1.35 || (L[f] > 1 && Math.abs(vh) < .02)) { const g = G[f], dai = Math.round(11 + 9 * kep(Math.hypot(R[f].x[i] - g.x, R[f].z[i] - g.z) / .5)); let som = 0; for (let e = i; e < Math.min(n, i + dai + 2); e++) if (bay(f, e)) som = 1;
          if (!som) { const e = het(i + dai), m = het(e + (Math.abs(vh) > .02 ? 7 : 3)); nhac(f, e, 1); Object.assign(g.bay, { x1: R[f].x[m], z1: R[f].z[m], h1: R[f].h[m] }); this.ne(g.bay, 'x1', 'z1', 'h1'); } }
      }
      for (let f = 0; f < 2; f++) {
        const g = G[f], b = g.bay, o = R[f], s = this.sl[f]; let y = san;
        if (b) { const u = kep((i - b.i) / (b.j - b.i)), e = em(u), c0 = this.nen(b.x, b.z), c1 = this.nen(b.x1, b.z1), bac = Math.sin(Math.PI * u) * Math.min(.14, Math.abs(c1 - c0) * .8);
          if (b.buoc) { const e = em(kep(u * 1.3 - .15)); g.x = b.x + (b.x1 - b.x) * e; g.z = b.z + (b.z1 - b.z) * e; y += Math.sin(Math.PI * u) ** .7 * (.035 + .09 * Math.min(.5, Math.hypot(b.x1 - b.x, b.z1 - b.z))); }
          else { g.x = o.x[i] + (b.x - o.x[b.i]) * (1 - e) + (b.x1 - o.x[b.j]) * e; g.z = o.z[i] + (b.z - o.z[b.i]) * (1 - e) + (b.z1 - o.z[b.j]) * e; y = Math.max(san + .025 * Math.sin(Math.PI * u), o.y[i]) * Math.min(1, u * 5, (1 - u) * 5) + san * (1 - Math.min(1, u * 5, (1 - u) * 5)); }
          g.h = b.h + goc(b.h1 - b.h) * e; y += c0 + (c1 - c0) * em(kep(c1 > c0 ? u * 1.9 : u * 1.5 - .5)) + bac; if (i >= b.j) { g.x = b.x1; g.z = b.z1; g.h = b.h1; g.bay = null; g.xong = i; y = san + c1; } }
        else y += this.nen(g.x, g.z);
        s.x[i] = g.x; s.y[i] = y; s.z[i] = g.z; s.h[i] = g.h;
        /* how far the hips must sink for this leg to reach */
        const a = goc(g.h - o.h[i]), cs = Math.cos(a), sn = Math.sin(a), ax = g.x + o.dx[i] * cs + o.dz[i] * sn, az = g.z - o.dx[i] * sn + o.dz[i] * cs, L = (this.C[f].l1 + this.C[f].l2) * .997, d2 = (ax - o.hx[i]) ** 2 + (az - o.hz[i]) ** 2; this.ha[i] = Math.max(this.ha[i], Math.min(.16, o.hy[i] - (y + o.dy[i]) - Math.sqrt(Math.max(.05, L * L - d2))));
        const kia = G[1 - f]; if (b?.buoc && !kia.bay) { const k = .16 * Math.sin(Math.PI * kep((i - b.i) / (b.j - b.i))); this.lx[i] += (kia.x - g.x) * k * .5; this.lz[i] += (kia.z - g.z) * k * .5; }
      }
    }
    const min = (A, k, max) => { let S = A.slice(); if (max) for (let i = 0; i < n; i++) for (let j = -k; j <= k; j++) { const e = i + j; if (e >= 0 && e < n) S[i] = Math.max(S[i], A[e]); } for (let i = 0; i < n; i++) { let t = 0, m = 0; for (let j = -k; j <= k; j++) { const e = Math.min(n - 1, Math.max(0, i + j)); t += S[e]; m++; } A[i] = t / m; } }; min(this.ha, 4, 1); min(this.lx, 3); min(this.lz, 3); this.cat = cat; return this;
  }
  /** value of a planned track at second t */
  tri(A, t) { const f = kep(t * HZ, 0, this.n - 1.001), i = f | 0, u = this.cat[i + 1] ? 0 : f - i; return A[i] + (A[i + 1] - A[i]) * u; }
  /** bend one leg so that its foot stands on the planned spot; r = actor's place and heading, y = its height */
  dat(f, t, r, y) {
    const c = this.C[f], s = this.sl[f], w = { hip: this.hip.w, up: c.up.w, leg: c.leg.w, foot: c.foot.w }, H = this.nv.hong.position, p = this.khop(c, H.x, H.y, H.z, w), cs = Math.cos(r[2]), sn = Math.sin(r[2]), dx = this.tri(s.x, t) - r[0], dz = this.tri(s.z, t) - r[1], i = kep(t * HZ, 0, this.n - 1.001) | 0, h0 = s.h[i], hd = h0 + (this.cat[i + 1] ? 0 : goc(s.h[i + 1] - h0) * (t * HZ - i > 1 ? 1 : t * HZ - i));
    const tho = this.huongChan(c, w.foot), lech = goc(hd - r[2] - tho), xoay = q1.setFromAxisAngle(Y1, lech); u1.copy(p.a).sub(p.b).applyQuaternion(xoay); c.foot.w.premultiply(xoay); const A = u1; A.x += dx * cs - dz * sn; A.y += this.tri(s.y, t) - y; A.z += dx * sn + dz * cs;
    const D = u2.copy(A).sub(p.h), d = Math.min(D.length(), (c.l1 + c.l2) * .9995); D.normalize(); /* the knee keeps pointing between where the body faces and where the foot points */
    const D0 = this.v0.copy(p.a).sub(p.h).normalize(), K = u3.copy(p.k).sub(p.h); K.addScaledVector(D0, -K.dot(D0)); const F = this.v1.set(0, 0, 1).applyAxisAngle(Y1, tho); F.addScaledVector(D0, -F.dot(D0)).normalize(); K.addScaledVector(F, Math.max(0, .06 - K.dot(F))).applyQuaternion(q2.setFromUnitVectors(D0, D)).applyAxisAngle(D, -kep(lech, -1, 1) * .5); K.addScaledVector(D, -K.dot(D)); K.normalize();
    const co = kep((c.l1 * c.l1 + d * d - c.l2 * c.l2) / (2 * c.l1 * d), -1, 1), g = K.multiplyScalar(c.l1 * Math.sqrt(1 - co * co)).addScaledVector(D, c.l1 * co), t1 = p.k.sub(p.h).normalize(), t2 = p.a.sub(p.h).addScaledVector(t1, -c.l1).normalize(), n1 = p.b.copy(g).normalize(); c.up.w.premultiply(q2.setFromUnitVectors(t1, n1)); D.multiplyScalar(d).sub(g).normalize(); c.leg.w.premultiply(q2.setFromUnitVectors(t2, D));
    c.up.o.quaternion.copy(q2.copy(c.khop.w).invert()).multiply(c.up.w); c.leg.o.quaternion.copy(q2.copy(c.up.w).invert()).multiply(c.leg.w); c.foot.o.quaternion.copy(q2.copy(c.leg.w).invert()).multiply(c.foot.w); c.toe.w.copy(c.toe.o.quaternion).premultiply(c.foot.w);
  }
}
