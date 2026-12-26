// The director: one canvas, one scene lit at a time, blackouts between scenes, quality that follows the device.
import { T, Kho, DuongAnh, MUC, doMay, kep, muot, duongMay } from './chung.js';
import Rem from './rem.js'; import BanViet from './ban-viet.js'; import CanhCua from './canh-cua.js'; import PhongHop from './phong-hop.js';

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
export default class SanKhau {
  constructor(canvas, { chi = ['ban', 'cua', 'hop'] } = {}) {
    this.chi = chi; this.muc = MUC[doMay()] || MUC.vua; const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.toneMapping = T.NoToneMapping; r.info.autoReset = false; r.setClearColor(0x000000, 1); this.cv = canvas;
    this.cam = new T.PerspectiveCamera(40, 1, .05, 60); this.da = new DuongAnh(r, this.muc); this.kho = new Kho(r, this.muc); this.giay = 0; this.co = {}; this.ty = 1; this.cham = 0; this.toi = 0; this.doi = null; this.mo = 0;
    this.kichCo(); addEventListener('resize', () => this.kichCo()); addEventListener('pointermove', e => this.tay(e), { passive: true }); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dung = true; document.documentElement.classList.add('khong-3d'); });
  }
  kichCo() { const w = this.cv.clientWidth || innerWidth, h = this.cv.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.muc.dpr) * this.ty; this.w = w; this.h = h; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.H = h * d; this.da.co(Math.max(2, Math.round(w * d)), Math.max(2, Math.round(this.H))); this.cam.aspect = w / h; }
  /** first scene first; the others follow while the visitor reads */
  async tai() {
    const { kho, r, chi } = this, buoc = { ban: async () => { const b = new BanViet(); await b.tai(kho, r); this.co.ban = b; }, cua: async () => { const c = new CanhCua(); await c.tai(kho); c.canh = new T.Scene(); c.canh.add(c.nhom); c.phanChieu(r, c.canh); this.co.cua = c; }, hop: async () => { const h = new PhongHop(); await h.tai(kho, r); this.co.hop = h; } };
    if (chi.includes('ban')) { const m = new Rem(); await m.tai(kho, r); m.nhom.position.set(0, 0, Z_REM); this.co.rem = m; }
    const lam = async k => { await buoc[k](); this.am(k); }; await lam(chi[0]); this.con = (async () => { for (const k of chi.slice(1)) { await new Promise(q => (window.requestIdleCallback || setTimeout)(q, { timeout: 600 })); await lam(k); } })(); return this;
  }
  /** draw once in the dark so shaders and textures are ready before the scene is needed */
  am(k) { const s = this.co[k]; this.dat(k, .5); const t = this.da.phim.uniforms.toi.value; s.buoc(k === 'cua' ? .9 : .5, .016, this.giay, this.H); this.da.phim.uniforms.toi.value = 0; this.ve(k); this.da.phim.uniforms.toi.value = t; }
  dat(k, p) { const doc = this.cam.aspect < .85 ? 1 : 0, [x, y, f] = duongMay(this.duong?.[k]?.[doc] || MAY[k][doc], p, this.cam, this.tinh ? 0 : this.giay); this.cam.fov = f; this.cam.setViewOffset(this.w, this.h, -x * this.w, y * this.h, this.w, this.h); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld(); }
  ve(k) { const s = this.co[k === 'ket' ? 'ban' : k]; this.r.info.reset(); this.da.dung(s.canh, this.cam, s.khoi, this.giay, [s.vat, this.coRem ? this.co.rem.canh : null]); }
  /** canh: scene name, p: its progress, toi: stage light 0..1, mo: curtain, them: per-scene extra */
  khung(dt, { canh, p, toi = 1, mo = 1, moi = 0, loa = 0, doi = null, mau = null }) {
    if (this.dung) return; this.giay += dt; const s = this.co[canh === 'ket' ? 'ban' : canh], co = !!s; this.toi += ((co ? toi : 0) - this.toi) * (1 - Math.exp(-dt * 12)); const u = this.da.phim.uniforms; u.toi.value = this.toi; u.loa.value.setRGB(1.9 * loa, 1.25 * loa, .62 * loa); mau ? u.am.value.lerp(mau, 1 - Math.exp(-dt * 4)) : u.am.value.setRGB(1, 1, 1);
    if (!co) return; if (this.toi < .004 && toi < .004 && loa < .004) { if (!this.den) { this.den = true; this.dat(canh, p); this.ve(canh); } return; } this.den = false;
    this.dat(canh, p); this.coRem = (canh === 'ban' || canh === 'ket') && this.co.rem && this.cam.position.z > Z_REM - .6; if (this.coRem) { this.co.rem.buoc(mo, dt); }
    if (canh === 'cua') s.buoc(kep(p < .44 ? p * .68 : .30 + (p - .44) * 2.1), dt, this.giay, this.H); else if (canh === 'hop') s.buoc(moi, dt, this.giay, this.H, doi); else s.buoc(canh === 'ket' ? 1 : p, dt, this.giay, this.H);
    this.ve(canh); this.thich(dt);
  }
  /* sustained slow frames lower the internal resolution one notch at a time; it never climbs back during a visit */
  thich(dt) { if (dt > .2) return; this.cham += ((dt > .024 ? 1 : 0) - this.cham) * .02; if (this.cham > .55 && this.ty > .5) { this.ty *= .8; this.cham = 0; this.kichCo(); } }
  tay(e) { if (!this.coRem || !this.co.rem) return; const n = performance.now(), v = new T.Vector3(e.clientX / this.w * 2 - 1, 1 - e.clientY / this.h * 2, .5).unproject(this.cam).sub(this.cam.position); if (v.z >= 0) return; const k = (Z_REM - this.cam.position.z) / v.z; this.co.rem.cham(this.cam.position.x + v.x * k, this.cam.position.y + v.y * k, (n - (this.tc || 0)) / 1e3); this.tc = n; }
}
export { T, kep, muot };
