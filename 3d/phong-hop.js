// "Tôi và chúng ta": the meeting room of the factory. Cold window light on the ledgers, then the sun comes in on the
// side of the drawings and the gear train behind them starts to turn.
import { T, LoXo, kep, moiTruong, truc, taoKhoi, taoBui } from './chung.js?v=5';
/* trace back along the sun to the right-hand window, through its steel panes */
const MASK = `float khe(float x, float a, float b, float s){ return smoothstep(a - s, a + s, x) * smoothstep(b + s, b - s, x); }
float nang(vec3 p){ float t = 4.3 - p.x; if (t < 0.) return 0.; vec2 q = p.yz + vec2(.52, .30) * t; float s = .012 + .009 * t; float w = khe(q.x, 1.35, 3.55, s) * khe(q.y, -2.6, 1.4, s); if (w < .001) return 0.;
  float a = abs(fract((q.y + 2.6) / .5 + .5) - .5) * .5, b = abs(fract((q.x - 1.35) / .55 + .5) - .5) * .55; return w * mix(.45, 1., smoothstep(.013 - s * .4, .013 + s, a)) * mix(.45, 1., smoothstep(.012 - s * .4, .012 + s, b)); }`;
export default class PhongHop {
  constructor() { this.canh = new T.Scene(); this.vat = new T.Scene(); this.tron = new LoXo(0, 5, 3.6); this.toc = new LoXo(0, 1.1, 1.7); this.goc = 0; }
  async tai(kho, renderer) {
    const [m, A, B, R] = await Promise.all([kho.model('hop'), kho.sang('hop_A'), kho.sang('hop_B'), fetch(new URL('model/banhrang.json', import.meta.url)).then(r => r.json())]);
    this.kA = 1; this.kB = B.k / A.k; this.uDen = { uTron: { value: new T.Vector2(1, 0) }, uSangB: { value: B.t } }; this.B = B; this.A = A;
    this.rang = R.map(r => { const o = truc(m.scene.getObjectByName(r.n), ...r.p); return { ...r, o }; });
    const rg = new T.Group(); this.rang.forEach(r => rg.add(r.o)); await Promise.all([kho.thay(m.scene, { ...A, doi: this.uDen, env: .8 }), kho.thay(rg, { t: null, k: 0, env: 1 })]); rg.traverse(o => { if (o.isMesh) { o.material.lightMap = null; o.material.onBeforeCompile = () => {}; o.material.customProgramCacheKey = () => 'rang'; } }); this.canh.add(m.scene); this.vat.add(rg);
    /* phase of every gear so teeth meet gaps: same relation the model was checked with */
    const noi = [[0, 1], [1, 2], [0, 3]], ph = { 0: 0 }, w = { 0: 1 }; for (const [a, b] of noi) { const p = R[a].p, q = R[b].p, t = Math.atan2(q[1] - p[1], q[0] - p[0]); ph[b] = t + Math.PI + ((t - ph[a]) * R[a].z - Math.PI) / R[b].z; w[b] = -w[a] * R[a].z / R[b].z; } this.rang.forEach((r, i) => { r.ph = ph[i]; r.w = w[i]; });
    this.lanh = new T.SpotLight(new T.Color(.55, .72, 1), 60, 0, .9, 1, 2); this.lanh.position.set(-4, 3.2, .4); this.lanh.target.position.set(.2, 2, -3.9); this.am = new T.SpotLight(new T.Color(1, .66, .36), 150, 0, .8, 1, 2); this.am.position.set(3.9, 3.3, .6); this.am.target.position.set(0, 2, -3.9); this.nen = new T.HemisphereLight(new T.Color(.5, .52, .56), new T.Color(.3, .26, .2), .25); this.vat.add(this.lanh, this.lanh.target, this.am, this.am.target, this.nen);
    this.khoi = taoKhoi(kho.muc, MASK, {}, { lo: [-4.1, .02, -3.5], hi: [4.15, 3.6, 3.6], huong: [1, .52, .30], mau: [1, .66, .36], day: .036 }); this.bui = taoBui(kho.muc.bui, MASK, {}, { lo: [-3.4, .05, -3.2], hi: [3.8, 3.2, 3.4], mau: [1, .76, .48], sang: 5 }); this.canh.add(this.bui);
    this.troi = [-1, 1].map(s => { const t = new T.Mesh(new T.PlaneGeometry(9, 5), new T.MeshBasicMaterial({ side: T.DoubleSide })); t.rotation.y = -s * Math.PI / 2; t.position.set(s * 5.6, 2.6, -.6); this.canh.add(t); return t.material; });
    const nua = []; m.scene.traverse(o => { if (o.isMesh) { const n = o.material.name; if (/bong_den|troi/.test(n)) nua.push(o.material); } }); this.den = nua;
    await kho.san([this.canh, this.vat], [B.t]); this.bui.visible = false; this.uDen.uTron.value.set(.7, .7 * this.kB); const e = moiTruong(renderer, this.canh, new T.Vector3(0, 1.6, .6)); this.bui.visible = true; for (const g of [m.scene, rg]) g.traverse(o => { if (o.isMesh) { o.material.envMap = e; if (g === rg) { o.material.envMapIntensity = .45; o.material.metalness = Math.max(o.material.metalness, .35); } o.material.needsUpdate = true; } }); return this;
  }
  /** moi: 0 the old order (cold), 1 the new one (sun). doi: override the mix of the two lights for the lighting lab */
  buoc(moi, dt, giay, cao, doi) {
    const x = kep(this.tron.buoc(moi, dt), 0, 1.1), a = doi ? doi[0] : 1 - .72 * x, b = doi ? doi[1] : x; this.uDen.uTron.value.set(a, b * this.B.k);
    this.lanh.intensity = 26 * a; this.am.intensity = 62 * b; this.nen.intensity = .05 + .08 * b; this.troi[0].color.setRGB(.55, .72, 1).multiplyScalar(1.5 * a); this.troi[1].color.setRGB(.05 + 3.4 * b, .07 + 2.4 * b, .12 + 1.35 * b); this.khoi.uniforms.luong.value = this.bui.u.luong.value = b; this.bui.u.giay.value = giay; this.bui.u.cao.value = cao;
    this.den.forEach(m => { if (/bong/.test(m.name)) { m.emissive.setRGB(1, .66, .32); m.emissiveIntensity = 2 + 10 * b; } else { m.emissive.setRGB(...(/lanh/.test(m.name) ? [.55, .72, 1] : [1, .70, .40])); m.emissiveIntensity = /lanh/.test(m.name) ? 2.6 * a : .25 + 5 * b; } });
    this.goc += this.toc.buoc(moi > .4 ? .34 : 0, dt) * dt; this.rang.forEach(r => r.o.rotation.z = r.ph + r.w * this.goc);
  }
}
