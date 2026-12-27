// Shared 3D pieces: texture and model loading, baked-light materials, the render pipeline and its device tiers.
import * as T from './vendor/three.js?v=7';
const GOC = new URL('.', import.meta.url).href;

/* ---------- device tier ---------- */
export { doMay } from './muc.js?v=7';
/* anh: colour textures, phu: relief and roughness, nen: baked light. A phone draws about 500 px wide, and has little graphics memory: too much at once and it restarts its graphics, wiping the page's canvases */
export const MUC = {
  cao: { ra: 1.5, msaa: 4, buoc: 36, anh: 1024, bui: 900, vai: [168, 26], phu: 1024, nen: 2048 },
  vua: { ra: 2, msaa: 2, buoc: 20, anh: 768, bui: 420, vai: [120, 20], phu: 768, nen: 2048 },
  /* phones and tablets: the edge filter does the work of msaa, whose buffers are what a phone runs out of */
  dt: { ra: 1.25, msaa: 0, buoc: 14, anh: 512, bui: 300, vai: [120, 20], phu: 256, nen: 1024, cham: 16 },
  nhe: { ra: 1.1, msaa: 0, buoc: 12, anh: 384, bui: 180, vai: [84, 14], phu: 256, nen: 1024, cham: 16 },
};
/* long jobs are cut into short slices so the picture on screen keeps moving while the next scene is being built */
let batDau = 0; export const nghi = (ms = 0) => new Promise(r => setTimeout(() => { batDau = performance.now(); r(); }, ms));
export const neuLau = (ms = 5) => performance.now() - batDau > ms ? nghi() : null;
/** Watches real frame times and sets how many pixels are drawn. The size of the canvas never changes, only the picture behind it, so nothing flashes. */
export class DieuTiet {
  constructor(tran, doi, nhoRa) { this.nhoRa = nhoRa; this.tran = this.ty = tran; this.san = .5; this.doi = doi; this.moi(); this.tot = this.khong = 0; }
  moi() { this.F = []; this.tong = 0; }
  dat(ty) { ty = Math.max(this.san, Math.min(this.tran, ty)); this.moi(); if (Math.abs(ty - this.ty) < .02) return false; this.ty = ty; this.doi(ty); return true; }
  /** time a few finished frames at two sizes and pick the size this GPU can hold; returns the time of one frame at that size */
  do(ve, dich = 10) {
    const thu = ty => { this.ty = ty; this.doi(ty); ve(); ve(); /* the quickest frame counts: slow ones are the browser warming up, not the device */ let it = 1e9; const a = performance.now(); for (let n = 0; n < 3 || (n < 8 && performance.now() - a < 60); n++) { const b = performance.now(); ve(); it = Math.min(it, performance.now() - b); } return Math.max(.3, it); };
    const x = Math.min(1, this.tran), y = x * .6, a = thu(x), b = a > 120 ? a : thu(y), k = Math.max(1e-3, (a - b) / (x * x - y * y)), c = Math.max(0, a - k * x * x); this.ms = [a, b]; this.ty = 0; /* time that does not shrink with the picture belongs to the processor: blurring would not buy it back */ this.dat(Math.sqrt(Math.max(dich - c, dich * .45) / k)); return c + k * this.ty * this.ty;
  }
  /** one finished frame. Goes down at once, by as much as is missing; goes up rarely, because each change rebuilds the buffers and that is itself a hitch */
  nhip(dt) {
    if (dt > .2) return this.moi(); this.F.push(dt); this.tong += dt; if (this.F.length < 16 || this.tong < .3) return;
    /* the slowest sixth is loading and other people's work, not the size of the picture */
    const F = this.F.sort((a, b) => a - b), m = Math.ceil(F.length * .84); let tb = 0; for (let i = 0; i < m; i++) tb += F[i]; tb /= m; this.moi(); if (this.nghi > 0) { this.nghi--; return; }
    if (tb > .0182) {
      this.tot = 0; if (this.leo > 0) { this.tran = Math.max(this.san, this.ty / 1.12); this.leo = 0; return this.dat(this.tran); }
      /* fewer pixels did not help twice running: the screen itself is slow (power saving), so give the sharpness back.
         Before that, try a smaller canvas: on some browsers handing the finished picture to the page is the slow part */
      if (this.truoc && tb > this.truoc * .94) { if (++this.khong >= 2) { this.khong = 0; if (this.nhoRa?.()) { this.truoc = tb; return this.moi(); } this.truoc = 0; this.nghi = 60; return this.dat(this.goc); } } else { this.khong = 0; if (!this.truoc) this.goc = this.ty; }
      this.truoc = tb; this.ha = true; this.dat(this.ty * Math.max(.7, Math.min(.92, Math.sqrt(.0155 / tb))));
    } else { this.truoc = this.khong = 0; if (this.leo > 0) this.leo--; if (++this.tot > (this.ha ? 24 : 6) && this.ty < this.tran) { this.tot = 0; this.leo = 12; this.dat(this.ty * 1.12); } }
  }
}

/* ---------- loading ---------- */
export class Kho {
  constructor(renderer, muc) {
    this.r = renderer; this.muc = muc; this.anh = new Map(); this.dem = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }); this.cam = new T.PerspectiveCamera(); this.aniso = Math.min(muc === MUC.nhe ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
    this.gltf = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder);
    this.tiLe = fetch(GOC + 'light/scale.json').then(r => r.json());
  }
  /** Decode off the main thread. mau = colour data, lap = tiling. */
  tai(duong, { mau = false, lap = false, kenh = 0, max = 0 } = {}) {
    const k = duong + mau; if (this.anh.has(k)) return this.anh.get(k);
    const p = fetch(GOC + duong).then(r => { if (!r.ok) throw new Error(duong + ' ' + r.status); return r.blob(); }).then(async b => {
      let im = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
      if (max && im.width > max) { const n = await createImageBitmap(im, { resizeWidth: max, resizeHeight: max, resizeQuality: 'medium' }); im.close(); im = n; }
      const t = new T.Texture(im); t.flipY = false; t.colorSpace = mau ? T.SRGBColorSpace : T.NoColorSpace; t.channel = kenh;
      if (lap) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = this.aniso; }
      t.needsUpdate = true; /* once on the graphics chip, the copy in ordinary memory is not needed */ t.onUpdate = () => { t.onUpdate = null; im.close(); }; return t;
    });
    this.anh.set(k, p); return p;
  }
  async sang(ten) { const s = await this.tiLe, t = await this.tai(`light/${ten}.webp`, { mau: true, kenh: 1, max: this.muc.nen }); t.generateMipmaps = false; t.minFilter = T.LinearFilter; return { t, k: s[ten] }; }
  /** pictures that came inside a model: smaller where the tier asks for it, and freed once uploaded */
  gon(t, max) {
    if (!t?.image?.close) return t; return t.gon ||= (async () => { const im = t.image; if (im.width > max) { const k = max / Math.max(im.width, im.height); t.image = await createImageBitmap(im, { resizeWidth: Math.round(im.width * k), resizeHeight: Math.round(im.height * k), resizeQuality: 'medium' }); im.close(); t.needsUpdate = true; } t.onUpdate = () => { t.onUpdate = null; t.image.close(); }; return t; })();
  }
  /** compile shaders without blocking and send textures to the GPU one at a time */
  async san(L, them = []) {
    const V = new Set(them); for (const s of L) s.traverse(o => { for (const m of [o.material].flat()) if (m) { for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'lightMap', 'emissiveMap']) if (m[k]) V.add(m[k]); } });
    for (const s of L) { await neuLau(); const cu = this.r.getRenderTarget(); this.r.setRenderTarget(this.dem); const p = this.r.compileAsync(s, this.cam); this.r.setRenderTarget(cu); await p; }
    for (const t of V) if (t.image && !t.xong) { t.xong = true; await nghi(this.muc.cham); this.r.initTexture(t); } await nghi();
  }
  /** an empty reflection of the right size, so that shaders are only built once */
  get rong() { return this._rong || (this._rong = moiTruong(this.r, new T.Scene(), new T.Vector3())); }
  model(ten) { return this.gltf.loadAsync(GOC + `model/${ten}.glb?v=7`); }
  /** Turn a Blender material into the web one: tiled PBR maps by name, plus the baked light. */
  async vatLieu(m, bake) {
    const u = m.userData, n = new T.MeshStandardMaterial({ name: m.name });
    if (u.tex) {
      const o = { lap: true, max: this.muc.anh };
      [n.map, n.normalMap, n.roughnessMap] = await Promise.all([this.tai(`tex/${u.tex}_Diffuse.webp`, { ...o, mau: true }), this.tai(`tex/${u.tex}_nor_gl.webp`, { ...o, max: this.muc.phu }), this.tai(`tex/${u.tex}_Rough.webp`, { ...o, max: this.muc.phu })]);
      n.color.setRGB(...u.tint); n.normalScale.setScalar(u.nstr); n.roughness = 1; n.metalness = 0;
    } else if (u.file) { n.map = await this.tai(`tex/${u.file.replace(/\.\w+$/, '')}.webp`, { mau: true }); n.map.anisotropy = this.aniso; n.map.generateMipmaps = true; n.roughness = u.r; n.metalness = 0; }
    else if (u.c) { n.color.setRGB(...u.c); n.roughness = u.r; n.metalness = u.m; }
    else { const { anh, phu } = this.muc; await Promise.all([this.gon(m.map, anh), this.gon(m.normalMap, phu), this.gon(m.roughnessMap, phu), this.gon(m.metalnessMap, phu)]); n.map = m.map; n.normalMap = m.normalMap; n.roughnessMap = m.roughnessMap; n.metalnessMap = m.metalnessMap; n.color.copy(m.color); n.roughness = m.roughness; n.metalness = m.metalness; if (n.map) n.map.anisotropy = this.aniso; n.transparent = m.transparent; n.opacity = m.opacity; n.alphaTest = m.alphaTest; }
    if (/glass/i.test(m.name)) { n.transparent = true; n.opacity = .16; n.roughness = .06; n.metalness = 0; n.depthWrite = false; } if (/flame/i.test(m.name)) { n.emissive.setRGB(1, .5, .16); n.emissiveIntensity = 9; }
    n.side = m.side; n.lightMap = bake.t; n.lightMapIntensity = bake.k * Math.PI; n.envMapIntensity = bake.env ?? 1; n.envMap = this.rong;
    batSang(n, bake.dong, bake.doi); return n;
  }
  /** Replace every material under root, sharing converted ones. */
  async thay(root, bake) {
    const c = new Map(), v = []; root.traverse(o => { if (o.isMesh) v.push(o); });
    await Promise.all(v.map(async o => { if (!c.has(o.material)) c.set(o.material, this.vatLieu(o.material, bake)); o.material = await c.get(o.material); o.matrixAutoUpdate = true; }));
    return v;
  }
}
/** Reflections fade where baked light is absent; optional extra light states are blended in (dong = shared uniforms). */
function batSang(m, dong, doi) {
  m.onBeforeCompile = s => {
    if (dong) Object.assign(s.uniforms, dong); if (doi) Object.assign(s.uniforms, doi);
    const them = dong ? `
      vec3 dA = texture2D(uSangA, vLightMapUv).rgb * uHeSo.x, dB = texture2D(uSangB, vLightMapUv).rgb * uHeSo.y;
      vec3 vq = (vGoc - vec3(0., 1.1, .2)) / vec3(1.55, 1.65, 3.2); lightMapIrradiance *= .004 + 1.35 * exp(-dot(vq, vq)); lightMapIrradiance += mix(dA, dB, uHeSo.z) * 3.14159265 * smoothstep(3.4, 2., abs(vGoc.x));` : doi ? `
      lightMapIrradiance = lightMapIrradiance * uTron.x + texture2D(uSangB, vLightMapUv).rgb * 3.14159265 * uTron.y;` : '';
    if (dong) s.vertexShader = 'varying vec3 vGoc;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvGoc = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', `${dong ? 'varying vec3 vGoc; uniform sampler2D uSangA, uSangB; uniform vec3 uHeSo;' : doi ? 'uniform sampler2D uSangB; uniform vec2 uTron;' : ''}\nfloat gSang = 1.;\nvoid main() {`)
      .replace('#include <lights_fragment_maps>', T.ShaderChunk.lights_fragment_maps.replace(/(vec3 lightMapIrradiance = [^;]*;)/, `$1${them}\n gSang = mix(clamp(dot(lightMapIrradiance, vec3(.33)) * 1.6, .03, 1.), .8, metalness * step(.5, metalness));`))
      .replace('#include <lights_fragment_end>', 'radiance *= gSang;\n#include <lights_fragment_end>');
  };
  m.customProgramCacheKey = () => dong ? 'dong' : doi ? 'doi' : 'tinh';
}
export function moiTruong(renderer, scene, vt, { near = .1, far = 40, size = 256 } = {}) {
  const rt = new T.WebGLCubeRenderTarget(size, { type: T.HalfFloatType, generateMipmaps: false }), c = new T.CubeCamera(near, far, rt); c.position.copy(vt); scene.add(c); c.updateMatrixWorld(true); c.update(renderer, scene); scene.remove(c);
  const p = new T.PMREMGenerator(renderer), e = p.fromCubemap(rt.texture); p.dispose(); rt.dispose(); return e.texture;
}

/* ---------- springs: every moving part has mass ---------- */
export class LoXo {
  constructor(x = 0, cung = 30, can = 7) { this.x = x; this.v = 0; this.k = cung; this.c = can; }
  buoc(dich, dt) { const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { this.v += (this.k * (dich - this.x) - this.c * this.v) * h; this.x += this.v * h; } return this.x; }
}
/** Mesh compression moves a node's origin to the middle of its box; this gives a part back its real axis (hinge, shaft). */
export function truc(o, x, y, z) { const g = new T.Group(), cha = o.parent; o.updateWorldMatrix(true, false); const m = o.matrixWorld.clone(); g.position.set(x, y, z); cha.add(g); g.updateWorldMatrix(true, false); g.add(o); o.matrixAutoUpdate = true; g.matrixWorld.clone().invert().multiply(m).decompose(o.position, o.quaternion, o.scale); return g; }
export const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const muot = (a, b, x) => { x = kep((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- pipeline: scene > volumetric light > bloom > film ---------- */
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export class DuongAnh {
  constructor(renderer, muc) {
    this.r = renderer; this.muc = muc; const hf = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false };
    this.canh = new T.WebGLRenderTarget(4, 4, { ...hf, depthBuffer: true, samples: muc.msaa, stencilBuffer: false, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) });
    this.tich = new T.WebGLRenderTarget(4, 4, hf); this.anh = new T.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); this.no = [0, 1, 2, 3, 4].map(() => new T.WebGLRenderTarget(4, 4, hf));
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.tam = new T.Mesh(new T.PlaneGeometry(2, 2)); this.tam.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(this.tam);
    const M = (f, u) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
    this.xuong = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float loc;
      vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(30.)); if (loc > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(loc, loc * 3., l); } return c; }
      void main(){ gl_FragColor = vec4((s(vec2(0)) * 4. + s(vec2(1)) + s(vec2(-1)) + s(vec2(1,-1)) + s(vec2(-1,1))) / 8., 1.); }`, { t: { value: null }, px: { value: new T.Vector2() }, loc: { value: 0 } });
    this.len = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
      vec3 s(float x, float y){ return texture2D(t, vUv + vec2(x, y) * px).rgb; }
      void main(){ gl_FragColor = vec4((s(-2.,0.) + s(2.,0.) + s(0.,2.) + s(0.,-2.) + 2. * (s(1.,1.) + s(-1.,1.) + s(1.,-1.) + s(-1.,-1.))) / 12., 1.); }`, { t: { value: null }, px: { value: new T.Vector2() } });
    this.len.blending = T.AdditiveBlending; this.len.transparent = true;
    this.phim = M(`#include <tonemapping_pars_fragment>
      varying vec2 vUv; uniform sampler2D canh, tich, no, sau; float z(vec2 u){ return .05 / max(1. - texture2D(sau, u).r, 1e-5); } uniform float nhoe, giay, toi, hatN, nhanh; uniform vec2 px; uniform vec3 am, loa;
      void main(){
        vec2 c = vUv - .5; float r2 = dot(c, c);
        vec3 col = texture2D(canh, vUv).rgb;
        if (nhanh < .5) { col.r = mix(col.r, texture2D(canh, vUv + c * r2 * .006).r, .8); col.b = mix(col.b, texture2D(canh, vUv - c * r2 * .006).b, .8); }
        float z0 = z(vUv), tw = 0.; vec3 tv = vec3(0.);
        if (nhanh > .5) { for (int i = 0; i < 4; i++) { vec2 u = vUv + (vec2(float(i % 2), float(i / 2)) * 2. - 1.) * px * 1.5; float w = 1. / (.02 + abs(z(u) - z0) / z0); tv += texture2D(tich, u).rgb * w; tw += w; } }
        else for (int i = 0; i < 9; i++) { vec2 u = vUv + vec2(float(i % 3) - 1., float(i / 3) - 1.) * px * 2.; float w = 1. / (.02 + abs(z(u) - z0) / z0); tv += texture2D(tich, u).rgb * w; tw += w; }
        col += tv / tw;
        col += texture2D(no, vUv).rgb * nhoe; col *= am * mix(1., smoothstep(1., .1, r2 * 1.8), .8) * toi; col += loa * exp(-r2 * 3.);
        gl_FragColor = sRGBTransferOETF(vec4(AgXToneMapping(col), 1.));
      }`, { canh: { value: null }, tich: { value: null }, no: { value: null }, sau: { value: null }, nhoe: { value: .06 }, giay: { value: 0 }, toi: { value: 1 }, hatN: { value: .028 }, nhanh: { value: muc.msaa ? 0 : 1 }, toneMappingExposure: { value: 1.25 }, loa: { value: new T.Color(0, 0, 0) }, px: { value: new T.Vector2() }, am: { value: new T.Color(1, 1, 1) } });
    /* edge filter (FXAA family) on the finished picture, then a light grain that also hides banding */
    this.min = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float giay, hatN;
      float L(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){
        vec3 m = texture2D(t, vUv).rgb; float a = L(texture2D(t, vUv + vec2(-1., -1.) * px).rgb), b = L(texture2D(t, vUv + vec2(1., -1.) * px).rgb), c = L(texture2D(t, vUv + vec2(-1., 1.) * px).rgb), d = L(texture2D(t, vUv + vec2(1., 1.) * px).rgb), l = L(m);
        float mi = min(l, min(min(a, b), min(c, d))), ma = max(l, max(max(a, b), max(c, d))); vec3 k = m;
        if (ma - mi > max(.022, ma * .09)) {
          vec2 v = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); v = clamp(v / (min(abs(v.x), abs(v.y)) + max((a + b + c + d) * .03, .008)), -8., 8.) * px;
          vec3 r = .5 * (texture2D(t, vUv + v * (1. / 3. - .5)).rgb + texture2D(t, vUv + v * (2. / 3. - .5)).rgb), s = r * .5 + .25 * (texture2D(t, vUv - v * .5).rgb + texture2D(t, vUv + v * .5).rgb); float ls = L(s); k = ls < mi || ls > ma ? r : s; }
        float g = h(gl_FragCoord.xy + fract(giay) * 61.7) - .5; k += g * hatN * (1. - L(k) * .7); gl_FragColor = vec4(k, 1.);
      }`, { t: { value: null }, px: { value: new T.Vector2() }, giay: { value: 0 }, hatN: { value: .028 } }); this.min.toneMapped = false;
  }
  co(w, h) {
    this.canh.setSize(w, h); this.tich.setSize(Math.ceil(w / 2), Math.ceil(h / 2)); this.anh.setSize(w, h); this.phim.uniforms.px.value.set(1 / w, 1 / h); this.min.uniforms.px.value.set(1 / w, 1 / h);
    this.no.forEach((n, i) => n.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
  }
  ve(m, rt) { this.tam.material = m; this.r.setRenderTarget(rt); this.r.render(this.sc, this.cam); }
  /** khoi: optional ShaderMaterial that marches light through the air (receives depth and inverse matrices). */
  dung(scene, camera, khoi, giay, them = [], dich = null) {
    const r = this.r; r.setRenderTarget(this.canh); if (scene) r.render(scene, camera); else r.clear();
    r.autoClear = false; for (const s of them) if (s) r.render(s, camera); r.autoClear = true;
    if (khoi) { const u = khoi.uniforms; u.sau.value = this.canh.depthTexture; u.nguoc.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse); u.mat.value.setFromMatrixPosition(camera.matrixWorld); u.giay.value = giay; this.ve(khoi, this.tich); }
    else { r.setRenderTarget(this.tich); r.clear(); }
    let t = this.canh.texture; const x = this.xuong.uniforms, l = this.len.uniforms;
    this.no.forEach((n, i) => { x.t.value = t; x.loc.value = i ? 0 : .55; x.px.value.set(1 / (n.width * 2), 1 / (n.height * 2)); this.ve(this.xuong, n); t = n.texture; });
    const ac = r.autoClear; r.autoClear = false; for (let i = this.no.length - 1; i > 0; i--) { l.t.value = this.no[i].texture; l.px.value.set(.5 / this.no[i].width, .5 / this.no[i].height); this.ve(this.len, this.no[i - 1]); } r.autoClear = ac;
    const p = this.phim.uniforms; p.canh.value = this.canh.texture; p.sau.value = this.canh.depthTexture; p.tich.value = this.tich.texture; p.no.value = this.no[0].texture; p.giay.value = giay; this.ve(this.phim, this.anh); const e = this.min.uniforms; e.t.value = this.anh.texture; e.giay.value = giay; this.ve(this.min, dich);
  }
}

/* ---------- light in the air: shared builders. `mask` is GLSL defining float nang(vec3 p), 0..1+ light reaching p ---------- */
const V4 = a => `vec3(${a.map(x => Number(x).toFixed(4)).join(', ')})`;
export function taoKhoi(muc, mask, uniforms, { lo, hi, huong, mau, day = .11, pha = [.35, 1.9] }) {
  return new T.ShaderMaterial({ depthTest: false, depthWrite: false, defines: { BUOC: muc.buoc }, uniforms: { sau: { value: null }, nguoc: { value: new T.Matrix4() }, mat: { value: new T.Vector3() }, giay: { value: 0 }, luong: { value: 1 }, soBuoc: { value: muc.buoc }, ...uniforms }, vertexShader: VS,
    fragmentShader: `varying vec2 vUv; uniform sampler2D sau; uniform mat4 nguoc; uniform vec3 mat; uniform float giay, luong, soBuoc; ${mask}
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      void main(){
        float d = texture2D(sau, vUv).r; vec4 w = nguoc * vec4(vUv * 2. - 1., d * 2. - 1., 1.); vec3 e = w.xyz / w.w - mat; float L = length(e); vec3 v = e / L;
        vec3 a = (${V4(lo)} - mat) / v, b = (${V4(hi)} - mat) / v, n = min(a, b), f = max(a, b); float t0 = max(max(n.x, n.y), max(n.z, 0.)), t1 = min(min(f.x, f.y), min(f.z, L));
        if (t1 <= t0 || luong <= .002) { gl_FragColor = vec4(0.); return; }
        float h = (t1 - t0) / soBuoc, j = ign(gl_FragCoord.xy + fract(giay * 7.) * 47.), s = 0.;
        for (int i = 0; i < BUOC; i++) { if (float(i) >= soBuoc) break; vec3 p = mat + v * (t0 + (float(i) + j) * h); s += nang(p) * (.75 + .25 * sin(p.x * 2.3 + giay * .13 + sin(p.y * 2.1 - giay * .1) * 1.4) * sin(p.z * 1.9 + p.y * 1.7 - giay * .09)); }
        float c = dot(v, normalize(${V4(huong)})); gl_FragColor = vec4(${V4(mau)} * s * h * ${day.toFixed(4)} * mix(${pha[0].toFixed(3)}, ${pha[1].toFixed(3)}, pow(.5 + .5 * c, 6.)) * luong, 1.); }` });
}
export function taoBui(n, mask, uniforms, { lo, hi, mau, sang = 5, co = 1 }) {
  const g = new T.BufferGeometry(), p = new Float32Array(n * 3), r = new Float32Array(n * 4); for (let i = 0; i < n; i++) { p.set([Math.random(), Math.random(), Math.random()], i * 3); r.set([Math.random(), Math.random(), Math.random(), Math.random() ** 3], i * 4); }
  g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('r', new T.BufferAttribute(r, 4)); const u = { giay: { value: 0 }, cao: { value: 800 }, luong: { value: 1 }, ...uniforms };
  const h = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u,
    vertexShader: `attribute vec4 r; uniform float giay, cao, luong; varying float a; varying float mo; ${mask}
      void main(){ vec3 lo = ${V4(lo)}, b = ${V4(hi)} - lo; float t = giay * (.35 + r.w * .3);
        vec3 p = position * b + vec3(sin(t * .31 + r.x * 40.), -t * .035 * (1. + r.y), cos(t * .27 + r.z * 40.)) * vec3(.22, 1., .22) + vec3(t * .012, 0., t * .02);
        p += .06 * vec3(sin(t * .9 + p.y * 3. + r.y * 9.), sin(t * .7 + p.z * 2.6 + r.z * 9.), sin(t * .8 + p.x * 3.3 + r.x * 9.)); p = mod(p, b) + lo; vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; float d = -v.z;
        float c = (.0016 + .0034 * r.w) * ${co.toFixed(2)} * cao / d, nh = clamp((.9 - d) / .9, 0., 1.) * cao * .018; gl_PointSize = max(c + nh, 1.4); mo = nh / (c + nh + .001);
        a = nang(p) * luong * (.25 + .75 * r.w) * (.6 + .4 * sin(giay * (1. + r.x * 2.) + r.y * 30.)) * pow(c / (c + nh), 1.5) * min(c / 1.4, 1.) * smoothstep(.12, .4, d); if (a < .003) gl_Position = vec4(2.); }`,
    fragmentShader: `varying float a, mo; void main(){ float d = length(gl_PointCoord - .5) * 2.; float k = mix(exp(-d * d * 4.), smoothstep(1., .8, d) * .7, mo); if (d > 1.) discard; gl_FragColor = vec4(${V4(mau)} * ${sang.toFixed(2)} * a * k, 1.); }` }));
  h.frustumCulled = false; h.renderOrder = 5; h.u = u; return h;
}
/** Camera track: keys are [p, position, look-at, frame shift (x, y), fov]. Eases into every key so the picture rests where there is text to read. */
export function duongMay(K, p, cam, t) {
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], x = kep((p - a[0]) / (b[0] - a[0])), s = .3 * x + .7 * x * x * (3 - 2 * x), l = (u, v) => u + (v - u) * s;
  cam.position.set(l(a[1][0], b[1][0]) + Math.sin(t * .31) * .010, l(a[1][1], b[1][1]) + Math.sin(t * .43) * .007, l(a[1][2], b[1][2])); cam.lookAt(l(a[2][0], b[2][0]), l(a[2][1], b[2][1]), l(a[2][2], b[2][2])); return [l(a[3][0], b[3][0]), l(a[3][1], b[3][1]), l(a[4], b[4])];
}
export { T };
