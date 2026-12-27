// "Người trong cõi nhớ": a shuttered Hanoi door that opens on approach, and the remembered room behind it.
// Units are metres. Door plane z = 0, room towards -z, camera arrives from +z.
import { T, nghi, LoXo, kep, muot, moiTruong, truc } from './chung.js?v=3';
const SUN = 'vec3(-.10, -.36, 1.)', GOC_MO = [0, 25, 60, 102];
/* How much sun reaches a point: trace back to the window, through its bars and past the two leaves. */
const NANG = `
uniform vec2 moCua; // cos of each leaf angle
float khe(float x, float a, float b, float s){ return smoothstep(a - s, a + s, x) * smoothstep(b + s, b - s, x); }
float nang(vec3 p){
  float t = p.z + 4.8; if (t < 0.) return 0.;
  vec2 q = p.xy - vec2(-.10, -.36) * t; float s = .012 + .011 * t;
  float w = khe(q.x, -.25, 1.15, s) * khe(q.y, .92, 2.42, s); if (w < .001) return 0.;
  w *= 1. - .93 * khe(q.x, .43, .47, s); w *= 1. - .8 * (khe(q.y, 1.406, 1.434, s) + khe(q.y, 1.906, 1.934, s));
  float bar = abs(fract((q.x + .25) / .14 + .5) - .5) * .14; w *= mix(.72, 1., smoothstep(.007 - s * .4, .007 + s, bar));
  w *= mix(.35, 1., khe(q.x, -.02, .92, .03));
  if (p.z > 0.) { vec2 d = p.xy - vec2(-.10, -.36) * p.z; float e = .01 + .012 * p.z; w *= khe(d.y, 0., 2.33, e) * khe(d.x, -.65 + .65 * moCua.x, .65 - .65 * moCua.y, e); }
  return w; }`;
export default class CanhCua {
  constructor() { this.nhom = new T.Group(); this.goc = [new LoXo(0, 5.2, 3.1), new LoXo(0, 4.3, 2.9)]; this.num = new LoXo(0, 90, 13); this.moDich = 0; this.den = 1; }
  async tai(kho) {
    const [ng, tr, M, ph, vo, ...W] = await Promise.all([kho.model('cua_ngoai'), kho.model('cua_trong'), kho.sang('cua_M'), kho.sang('phong'), kho.sang('voan'), ...GOC_MO.map(a => kho.sang('cua_W' + a))]);
    this.W = W; this.dong = { uSangA: { value: W[0].t }, uSangB: { value: W[1].t }, uHeSo: { value: new T.Vector3(W[0].k, W[1].k, 0) } };
    this.voan = tr.scene.getObjectByName('voan'); this.voan.removeFromParent();
    await Promise.all([kho.thay(ng.scene, { t: M.t, k: M.k * .42, dong: this.dong, env: .55 }), kho.thay(tr.scene, { ...ph, env: .9 })]);
    ng.scene.traverse(o => { if (o.isMesh && /xanh/.test(o.material.name)) o.material.color.multiply(new T.Color(1.05, .80, .70)); });
    this.uVoan = { gio: { value: 0 } }; vo.t.channel = 1;
    const mv = new T.MeshBasicMaterial({ map: vo.t, color: new T.Color().setScalar(vo.k), transparent: true, opacity: .8, side: T.DoubleSide, depthWrite: false });
    mv.onBeforeCompile = s => { s.uniforms.gio = this.uVoan.gio; s.vertexShader = 'uniform float gio;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wv = modelMatrix * vec4(position, 1.); float ha = smoothstep(2.5, .2, wv.y); transformed.y += 0.;
      vec3 dw = vec3(sin(gio * .7 + wv.y * 2.) * .02, 0., (sin(gio * .9 + wv.x * 3. + wv.y * 1.5) * .5 + .5) * .16 + sin(gio * 2.1 + wv.x * 9.) * .012) * ha * ha; transformed += (inverse(modelMatrix) * vec4(dw, 0.)).xyz;`); };
    this.voan.traverse(o => { if (o.isMesh) { o.material = mv; o.frustumCulled = false; } });
    this.trong = tr.scene; this.nhom.add(ng.scene, tr.scene, this.voan);
    const sky = new T.Mesh(new T.PlaneGeometry(4.2, 4), new T.ShaderMaterial({ uniforms: {}, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 u; void main(){ float la = 0.; vec2 p = u * vec2(9., 8.); for (int i = 0; i < 4; i++) { p = mat2(1.6, 1.2, -1.2, 1.6) * p + 1.7; la += sin(p.x) * sin(p.y) / pow(1.7, float(i)); }
      vec3 c = mix(vec3(2.6, 1.55, .72), vec3(9., 6.6, 3.9), smoothstep(.15, .95, u.y)); c *= mix(.55, 1.15, smoothstep(-.9, .7, la + u.y * 1.6 - .5)); gl_FragColor = vec4(c, 1.); }` }));
    sky.position.set(.45, 1.7, -5.7); this.nhom.add(sky); this.troi = sky;
    this.la = [['canh_trai', -.65], ['canh_phai', .65]].map(([n, x]) => truc(ng.scene.getObjectByName(n), x, 0, .008));
    this.moCua = { value: new T.Vector2(1, 1) }; this.bui(kho.muc.bui);
    this.khoi = new T.ShaderMaterial({ depthTest: false, depthWrite: false, defines: { BUOC: kho.muc.buoc }, uniforms: { sau: { value: null }, nguoc: { value: new T.Matrix4() }, mat: { value: new T.Vector3() }, giay: { value: 0 }, moCua: this.moCua, luong: { value: 1 }, soBuoc: { value: kho.muc.buoc } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D sau; uniform mat4 nguoc; uniform vec3 mat; uniform float giay, luong, soBuoc; ${NANG}
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      void main(){
        float d = texture2D(sau, vUv).r; vec4 w = nguoc * vec4(vUv * 2. - 1., d * 2. - 1., 1.); vec3 e = w.xyz / w.w - mat; float L = length(e); vec3 v = e / L;
        vec3 lo = vec3(-2.6, -.17, -4.7), hi = vec3(2.6, 3.2, 3.6), a = (lo - mat) / v, b = (hi - mat) / v, n = min(a, b), f = max(a, b); float t0 = max(max(n.x, n.y), max(n.z, 0.)), t1 = min(min(f.x, f.y), min(f.z, L));
        if (t1 <= t0) { gl_FragColor = vec4(0.); return; }
        float h = (t1 - t0) / soBuoc, j = ign(gl_FragCoord.xy + fract(giay * 7.) * 47.), s = 0., mu = 0.;
        for (int i = 0; i < BUOC; i++) { if (float(i) >= soBuoc) break; vec3 p = mat + v * (t0 + (float(i) + j) * h); float khoi = .75 + .25 * sin(p.x * 3.1 + giay * .13 + sin(p.y * 2.7 - giay * .1) * 1.4) * sin(p.z * 2.3 + p.y * 1.9 - giay * .09); float g = nang(p); s += g * khoi; mu += p.z < 0. ? exp(-length(p - vec3(.45, 1.7, -4.7)) * .8) : 0.; }
        float c = dot(v, normalize(-${SUN})), pha = mix(.35, 1.9, pow(.5 + .5 * c, 6.));
        gl_FragColor = vec4((vec3(1., .66, .34) * s * h * .11 * pha + vec3(1., .72, .42) * mu * h * .035) * luong, 1.); }` });
    return this;
  }
  bui(n) {
    const g = new T.BufferGeometry(), p = new Float32Array(n * 3), r = new Float32Array(n * 4); for (let i = 0; i < n; i++) { p.set([Math.random(), Math.random(), Math.random()], i * 3); r.set([Math.random(), Math.random(), Math.random(), Math.pow(Math.random(), 3)], i * 4); }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('r', new T.BufferAttribute(r, 4));
    this.uBui = { giay: { value: 0 }, cao: { value: 800 }, moCua: this.moCua };
    this.hat = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: this.uBui,
      vertexShader: `attribute vec4 r; uniform float giay, cao; varying float a; varying float mo; ${NANG}
      void main(){ vec3 b = vec3(5., 3., 7.6); float t = giay * (.35 + r.w * .3);
        vec3 p = position * b + vec3(sin(t * .31 + r.x * 40.), -t * .035 * (1. + r.y), cos(t * .27 + r.z * 40.)) * vec3(.22, 1., .22) + vec3(t * .012, 0., t * .02);
        p += .06 * vec3(sin(t * .9 + p.y * 3. + r.y * 9.), sin(t * .7 + p.z * 2.6 + r.z * 9.), sin(t * .8 + p.x * 3.3 + r.x * 9.));
        p = mod(p, b) + vec3(-2.5, 0., -4.7); vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; float d = -v.z;
        float co = (.0016 + .0034 * r.w) * cao / d, nh = clamp((.9 - d) / .9, 0., 1.) * cao * .018; gl_PointSize = max(co + nh, 1.4); mo = nh / (co + nh + .001);
        a = nang(p) * (.25 + .75 * r.w) * (.6 + .4 * sin(giay * (1. + r.x * 2.) + r.y * 30.)) * pow(co / (co + nh), 1.5) * min(co / 1.4, 1.) * smoothstep(.12, .4, d); if (a < .003) gl_Position = vec4(2.); }`,
      fragmentShader: `varying float a, mo; void main(){ float d = length(gl_PointCoord - .5) * 2.; float k = mix(exp(-d * d * 4.), smoothstep(1., .8, d) * .7, mo); if (d > 1.) discard; gl_FragColor = vec4(vec3(1., .78, .5) * 5. * a * k, 1.); }` }));
    this.hat.frustumCulled = false; this.hat.renderOrder = 5; this.nhom.add(this.hat);
  }
  /** Capture what the brass and glaze should reflect, once, from the baked scene itself. */
  async phanChieu(renderer, scene, kho) {
    const nen = new T.Mesh(new T.SphereGeometry(30, 24, 12), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 p; void main(){ vec3 d = normalize(p); float l = pow(max(dot(d, normalize(vec3(-.55, .55, .62))), 0.), 24.); gl_FragColor = vec4(mix(vec3(.012, .016, .03), vec3(.05, .075, .15), smoothstep(-.1, .8, d.y)) + vec3(.8, 1.05, 1.6) * l, 1.); }' })); scene.add(nen); await kho.san([scene], this.W.map(w => w.t));
    this.hat.visible = false; const eN = moiTruong(renderer, scene, new T.Vector3(0, 1.3, 1.1)); scene.remove(nen); await nghi(); const eT = moiTruong(renderer, scene, new T.Vector3(.1, 1.3, -2)); this.hat.visible = true;
    this.nhom.traverse(o => { if (o.isMesh && o.material.isMeshStandardMaterial) { let a = o, t = false; while (a) { if (a === this.trong) t = true; a = a.parent; } o.material.envMap = t ? eT : eN; o.material.needsUpdate = true; } });
  }
  /** p: 0 far away, 1 on the threshold. */
  buoc(p, dt, giay, cao) {
    const mo = muot(.30, .74, p); this.num.buoc(p > .24 && mo < .9 ? 1 : 0, dt);
    const d = [mo * 90, muot(.34, .8, p) * 89].map(a => a * Math.PI / 180); const g = this.goc.map((s, i) => { s.buoc(d[i], dt); if (s.x < 0) { s.x = 0; s.v *= -.2; } if (s.x > 1.8) { s.x = 1.8; s.v *= -.25; } return s.x; });
    this.la[0].rotation.y = g[0]; this.la[1].rotation.y = -g[1];
    this.moCua.value.set(Math.max(0, Math.cos(g[0])), Math.max(0, Math.cos(g[1])));
    const a = (g[0] + g[1]) * 90 / Math.PI; let i = 0; while (i < 2 && a > GOC_MO[i + 1]) i++; const u = this.dong; u.uSangA.value = this.W[i].t; u.uSangB.value = this.W[i + 1].t; u.uHeSo.value.set(this.W[i].k, this.W[i + 1].k, kep((a - GOC_MO[i]) / (GOC_MO[i + 1] - GOC_MO[i])));
    this.uVoan.gio.value = giay; this.uBui.giay.value = giay; this.uBui.cao.value = cao; return a;
  }
}
