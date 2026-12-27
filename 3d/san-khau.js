// The director: one canvas, one scene lit at a time, blackouts between scenes, quality that follows the device.
import { T, Kho, DuongAnh, DieuTiet, MUC, nghi, kep, muot, duongMay } from './chung.js?v=8';
import Rem from './rem.js?v=8'; import BanViet from './ban-viet.js?v=8'; import CanhCua from './canh-cua.js?v=8'; import PhongHop from './phong-hop.js?v=8';

const Z_REM = 5.2;
/* [progress, camera, look-at, frame shift x/y (+x puts the subject on the right), fov] : landscape, then portrait */
const MAY = {
  ban: [[
    [0, [0, 2.0, 12.4], [0, 2.28, 5], [0, 0], 40], [.10, [0, 1.9, 11.2], [0, 1.9, 4], [0, 0], 40], [.26, [-.55, 1.62, 3.3], [.0, .80, 0], [-.17, .02], 34], [.42, [-.62, 1.50, 1.75], [-.02, .80, 0], [-.19, .02], 34],
    [.58, [-.18, 1.42, .92], [-.04, .765, .06], [.20, .0], 36], [.72, [-.12, 1.40, .78], [-.02, .765, .07], [.21, .0], 36], [.88, [-.25, 1.36, 1.05], [-.05, .90, .0], [0, .16], 36], [1, [-.36, 1.22, .55], [-.37, 1.05, -.05], [0, .1], 34]],
  [
    [0, [0, 2.0, 12.4], [0, 2.28, 5], [0, 0], 56], [.10, [0, 1.9, 11.2], [0, 1.9, 4], [0, 0], 56], [.26, [-.7, 1.75, 3.6], [0, .72, 0], [0, .21], 44], [.42, [-.7, 1.62, 2.6], [0, .74, 0], [0, .22], 44],
    [.58, [-.2, 1.62, 1.15], [-.08, .765, .02], [0, .22], 46], [.72, [-.15, 1.58, 1.05], [-.08, .765, .02], [0, .23], 46], [.88, [-.3, 1.5, 1.5], [-.1, .88, 0], [0, .22], 46], [1, [-.36, 1.25, .7], [-.37, 1.05, -.05], [0, .15], 44]]],
  cua: [[
    [0, [.9, 1.45, 7.4], [.1, 1.25, 0], [.20, 0], 36], [.20, [.75, 1.42, 6.2], [.08, 1.22, 0], [.21, 0], 36], [.40, [.55, 1.4, 5.0], [.05, 1.22, 0], [.20, 0], 36], [.50, [.30, 1.42, 4.1], [.02, 1.25, 0], [.06, 0], 38],
    [.70, [.12, 1.46, 2.3], [.03, 1.28, -1], [0, .02], 40], [.86, [.05, 1.50, .55], [.05, 1.15, -3], [0, .05], 40], [1, [.0, 1.50, -.35], [.10, 1.22, -4], [0, .05], 40]],
  [
    [0, [.6, 1.5, 8.6], [0, 1.1, 0], [0, .16], 46], [.20, [.5, 1.45, 7.6], [0, 1.1, 0], [0, .17], 46], [.40, [.35, 1.42, 6.4], [0, 1.1, 0], [0, .17], 46], [.50, [.2, 1.42, 5.2], [0, 1.15, 0], [0, .10], 46],
    [.70, [.08, 1.46, 3.0], [0, 1.25, -1], [0, .05], 48], [.86, [.02, 1.5, .8], [.05, 1.15, -3], [0, .10], 52], [1, [0, 1.5, -.1], [.1, 1.2, -4], [0, .10], 54]]],
  hop: [[
    [0, [0, 1.62, 5.2], [0, 1.45, -1], [0, 0], 40], [.18, [0, 1.60, 4.7], [0, 1.45, -1], [0, 0], 40], [.36, [-1.05, 1.50, 3.0], [-.30, .92, .2], [-.05, .04], 38], [.54, [.95, 1.62, 2.6], [.12, 1.02, -.6], [.05, .04], 38],
    [.72, [.10, 1.9, .6], [.1, 2.0, -3.9], [.21, 0], 42], [.88, [.0, 1.95, -.2], [.1, 2.0, -3.9], [.22, 0], 42], [1, [0, 1.9, 1.4], [0, 1.6, -3], [0, 0], 42]],
  [
    [0, [0, 1.7, 5.3], [0, 1.3, -1], [0, .10], 62], [.18, [0, 1.7, 5.0], [0, 1.3, -1], [0, .10], 62], [.36, [-.9, 1.6, 3.3], [-.25, .80, .3], [0, .16], 50], [.54, [.9, 1.7, 2.9], [.1, .85, -.3], [0, .16], 50],
    [.72, [.1, 1.8, 1.0], [.1, 1.95, -3.9], [0, .20], 58], [.88, [.05, 1.85, .4], [.1, 1.95, -3.9], [0, .21], 58], [1, [0, 1.9, 1.6], [0, 1.6, -3], [0, .1], 58]]],
  ket: [[[0, [0, 1.9, 11.0], [0, 2.1, 4], [0, 0], 40], [1, [0, 2.0, 12.4], [0, 2.28, 5], [0, 0], 40]], [[0, [0, 1.9, 11.0], [0, 2.1, 4], [0, 0], 56], [1, [0, 2.0, 12.4], [0, 2.28, 5], [0, 0], 56]]],
};
/* Knows nothing about the page: it is told its size, tier and which moment to show, so it can live in a worker. */
export default class SanKhau {
  constructor(canvas, { chi = ['ban', 'cua', 'hop'], muc = 'vua', w = 300, h = 150, dpr = 1, tinh = false, duong = null, hong = () => {} } = {}) {
    Object.assign(this, { chi, tinh, duong, cv: canvas, muc: MUC[muc] || MUC.vua, giay: 0, co: {}, toi: 0 }); const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, depth: false, powerPreference: 'high-performance' }); r.toneMapping = T.NoToneMapping; r.info.autoReset = false; r.setClearColor(0x000000, 1);
    this.cam = new T.PerspectiveCamera(40, 1, .05, 60); this.da = new DuongAnh(r, this.muc); this.kho = new Kho(r, this.muc); this.nhap = new T.WebGLRenderTarget(8, 8, { depthBuffer: false }); this.ra = Math.min(dpr, this.muc.ra); this.dt = new DieuTiet(this.ra, () => this.net(), () => { if (this.ra <= 1) return false; this.ra = Math.max(1, this.ra * .7); this.dt.tran = Math.min(this.dt.tran, this.ra); this.dt.ty = Math.min(this.dt.ty, this.ra); this.r.setPixelRatio(this.ra); this.net(); return true; }); this.kichCo(w, h);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dung = true; hong('mat'); });
  }
  kichCo(w, h) { if (w === this.w && h === this.h || !w || !h) return; this.w = w; this.h = h; this.r.setPixelRatio(this.ra); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.net(); if (this.k) this.khung(0, this.k); }
  /** size of the picture behind the canvas */
  net() { const t = this.dt?.ty || this.ra; this.H = this.h * t; this.da.co(Math.max(2, Math.round(this.w * t)), Math.max(2, Math.round(this.H))); }
  /** the curtain first; the scenes follow while the visitor reads */
  async tai() {
    const { kho, r, chi } = this, buoc = { ban: async () => { const b = new BanViet(); await b.tai(kho, r); return b; }, cua: async () => { const c = new CanhCua(); await c.tai(kho); c.canh = new T.Scene(); c.canh.add(c.nhom); await c.phanChieu(r, c.canh, kho); return c; }, hop: async () => { const h = new PhongHop(); await h.tai(kho, r); return h; } };
    const lam = async k => { const s = await buoc[k](); await this.am(k, s); this.co[k] = s; this.bao?.(k); }, sau = [...chi];
    if (chi.includes('ban')) { const m = new Rem(); await m.tai(kho, r); m.nhom.position.set(0, 0, Z_REM); await kho.san([m.canh]); this.co.rem = m; this.thu(() => { this.coRem = true; this.dat('ban', 0); this.da.phim.uniforms.toi.value = 1; this.ve('ban', null, true); }); } else { await lam(sau.shift()); this.thu(() => { this.dat(chi[0], .5); this.ve(chi[0]); }); }
    this.con = (async () => { /* whoever scrolls ahead gets the scene they are standing in first */ while (sau.length) { await nghi(); const c = this.k2?.canh; await lam(sau.splice(Math.max(0, sau.indexOf(c === 'ket' ? 'ban' : c)), 1)[0]); } this.xongHet = true; this.dt.moi(); })(); return this;
  }
  /** measure this device on the real picture, out of sight */
  thu(ve) { const g = this.r.getContext(), px = new Uint8Array(4), ra = this.nhap; this.ms = this.dt.do(() => { this.ngam = true; ve(); this.ngam = false; this.r.setRenderTarget(ra); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); this.r.setRenderTarget(null); }); if (this.dt.ty < .7) { this.da.phim.uniforms.nhanh.value = 1; this.it = true; } }
  /** draw once out of sight so everything is ready before the scene is needed */
  async am(k, s) { await this.kho.san([s.canh, s.vat].filter(Boolean)); if (s.khoi) { const c = new T.Scene(), m = new T.Mesh(this.da.tam.geometry, s.khoi); c.add(m); await this.kho.san([c]); } this.dat(k, .5); s.buoc(k === 'cua' ? .9 : .5, .016, this.giay, this.H); this.ngam = true; this.ve(k, s); this.ngam = false; await nghi(); }
  dat(k, p) { const doc = this.cam.aspect < .98 ? 1 : 0, [x, y, f] = duongMay(this.duong?.[k]?.[doc] || MAY[k][doc], p, this.cam, this.tinh ? 0 : this.giay); this.cam.fov = f; this.cam.setViewOffset(this.w, this.h, -x * this.w, y * this.h, this.w, this.h); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld(); }
  ve(k, s = this.co[k === 'ket' ? 'ban' : k], kin = false) { const b = k === 'ban' || k === 'ket' ? this.co.rem?.canh : null; this.r.info.reset(); if (s?.khoi) s.khoi.uniforms.soBuoc.value = this.it ? Math.min(9, this.muc.buoc) : this.muc.buoc; this.da.dung(kin ? null : s?.canh, this.cam, kin ? null : s?.khoi, this.giay, [kin ? null : s?.vat, this.coRem || kin ? b : null], this.ngam ? this.nhap : null); }
  /** canh: scene name, p: its progress, toi: stage light 0..1, mo: curtain, them: per-scene extra */
  khung(dt, k) {
    if (this.dung) return; const { canh, p, toi = 1, mo = 1, moi = 0, loa = 0, doi = null, mau = null } = this.k = k, rem = canh === 'ban' || canh === 'ket' ? this.co.rem : null, s = this.co[canh === 'ket' ? 'ban' : canh], co = !!(s || rem); if (dt && this.xongHet) this.dt.nhip(this.that || dt); this.giay += dt; this.toi += ((co ? toi : 0) - this.toi) * (1 - Math.exp(-dt * 12)); const u = this.da.phim.uniforms; u.toi.value = this.toi; u.loa.value.setRGB(1.9 * loa, 1.25 * loa, .62 * loa); mau ? u.am.value.lerp(_m.setRGB(...mau), 1 - Math.exp(-dt * 4)) : u.am.value.setRGB(1, 1, 1);
    if (!co) return; this.so = (this.so || 0) + 1; if (this.toi < .004 && toi < .004 && loa < .004) { if (!this.den) { this.den = true; this.dat(canh, p); this.ve(canh); } return; } this.den = false;
    this.dat(canh, p); this.coRem = !!rem && this.cam.position.z > Z_REM - .6; if (this.coRem) rem.buoc(mo, dt);
    if (canh === 'cua') s.buoc(kep(p < .44 ? p * .68 : .30 + (p - .44) * 2.1), dt, this.giay, this.H); else if (canh === 'hop') s.buoc(moi, dt, this.giay, this.H, doi); else s?.buoc(canh === 'ket' ? 1 : p, dt, this.giay, this.H);
    /* behind a closed curtain there is nothing to draw */
    this.ve(canh, s, !s || this.coRem && mo < .002 && rem.vai[0].keo.x < .002);
  }
  /** own clock: keeps showing the last moment it was told about */
  chay() {
    let tr = 0, gan = 0, raf = !!globalThis.requestAnimationFrame; const hen = () => raf ? requestAnimationFrame(vong) : setTimeout(() => vong(performance.now()), 16);
    const vong = t => { gan = performance.now(); hen(); const that = (t - tr) / 1e3; tr = t; const k = this.k2; if (!k || k.nghi && !(this.co.rem?.vai[0].keo.x > .004)) { this.dt.moi(); return; } this.that = that; this.khung(Math.max(0, Math.min(.05, that || .016)), k); }; hen();
    /* some browsers offer this clock in a worker but never ring it */
    if (raf && !globalThis.document) setTimeout(() => { if (!gan) { raf = false; hen(); } }, 700);
  }
  /** a finger or pointer at x, y brushes the cloth */
  tay(x, y) { if (!this.coRem || !this.co.rem) return; const n = performance.now(), v = new T.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.cam).sub(this.cam.position); if (v.z >= 0) return; const k = (Z_REM - this.cam.position.z) / v.z; this.co.rem.cham(this.cam.position.x + v.x * k, this.cam.position.y + v.y * k, (n - (this.tc || 0)) / 1e3); this.tc = n; }
}
const _m = new T.Color();
