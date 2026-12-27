// The gilded title. Letters are written once on a canvas, then become an ordinary picture: it costs nothing, and it stays when a phone restarts its graphics, which empties every canvas.
const bz = (a, b, c, d) => x => { let lo = 0, hi = 1, t = x; for (let i = 0; i < 18; i++) { t = (lo + hi) / 2; 3 * a * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + t ** 3 < x ? lo = t : hi = t; } return 3 * b * t * (1 - t) ** 2 + 3 * d * t * t * (1 - t) + t ** 3; };
const VIET = bz(.45, .05, .2, 1), NET = bz(.5, 0, .15, 1), kep = x => Math.min(1, Math.max(0, x)), LE = 60, tao = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const SAO = 'M50 0Q53.5 46.5 86 50Q53.5 53.5 50 100Q46.5 53.5 14 50Q46.5 46.5 50 0Z';
export class ChuVang {
  constructor(goc, D, tinh) { Object.assign(this, { goc, D, tinh, t0: 0 }); this.cx = this.tx = this.re = -9e9; this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.classList.add('do'); this.svg.setAttribute('aria-hidden', true); goc.append(this.svg); }
  /** lay out for a box of w x h css pixels; doc = portrait lettering */
  xep(w, h, doc, x, y) {
    const o = this.D[doc ? 'm' : 'a'], V = o.vb, k = Math.min(w / V[2], h / V[3]), d = Math.min(devicePixelRatio || 1, 2), key = [doc, k.toFixed(3), d].join(); const dat = () => { if (this.hop) { const l = x + (w - V[2] * k) / 2, t = y + (h - V[3] * k) / 2; this.hop.style.transform = `translate(${l}px,${t}px)`; this.trai = l; this.k = k; } }; if (key === this.key) return dat(); this.key = key; this.hop?.remove(); this.url?.forEach(u => URL.revokeObjectURL(u)); this.url = []; this.anh = null;
    const s = this.s = k * d, W = (V[2] + LE * 2) * s, H = (V[3] + LE * 2) * s, hop = this.hop = document.createElement('div'); hop.className = 'vang'; hop.setAttribute('aria-hidden', true); this.V = V; this.d = d;
    const lop = c => { const g = c.getContext('2d'); g.setTransform(s, 0, 0, s, (LE - V[0]) * s, (LE - V[1]) * s); return g; }, cv = this.cv = tao(W, H); cv.style.cssText = `left:${-LE * k}px;top:${-LE * k}px;width:${W / d}px;height:${H / d}px`; this.A = [s, 0, 0, s, (LE - V[0]) * s, (LE - V[1]) * s]; this.g = lop(cv); this.sg = tao(W, H); this.gs = lop(this.sg); this.sg.style.cssText = cv.style.cssText;
    /* the same gold as before, across the whole lockup */
    const vang = this.vang = this.g.createLinearGradient(0, V[1], V[2] * .16, V[1] + V[3]); for (const [a, c] of [[0, '#fff6dc'], [.3, '#f7dda2'], [.46, '#d9a552'], [.56, '#ffeec4'], [.78, '#e9bd70'], [.9, '#cf9647'], [1, '#f3d190']]) vang.addColorStop(a, c);
    this.net = []; let i = 0, n = 0; const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); this.svg.append(p);
    for (const g of o.g) for (const e of g) { p.setAttribute('d', e.d); const b = p.getBBox(), m = { p: new Path2D(e.d), x: b.x, y: b.y, w: b.width, h: b.height }; if (e.l) { p.setAttribute('d', e.l); m.l = new Path2D(e.l); m.dai = p.getTotalLength(); m.luc = n++ * 230 + 1500; m.lau = 1500; } else { m.luc = i++ * 85 + 300; m.lau = 950; } this.net.push(m); } p.remove();
    /* finished picture: all shadows below, all gold above */
    const tron = this.tron = tao(W, H), g = lop(tron), bong = (mau, y, r) => { g.shadowColor = mau; g.shadowOffsetY = y * s; g.shadowBlur = r * s; g.fillStyle = '#3c0e04'; this.net.forEach(m => g.fill(m.p)); }; bong('rgb(0 0 0 / .55)', 14, 44); bong('rgb(60 14 4 / .9)', 3, 2); g.shadowColor = 'transparent'; g.fillStyle = vang; this.net.forEach(m => g.fill(m.p));
    const den = this.den = tao(W, H), h2 = lop(den); h2.fillStyle = '#fff'; this.net.forEach(m => h2.fill(m.p));
    /* both finished pictures leave the graphics memory as soon as they are drawn */
    const giu = (c, xong) => c.toBlob(async b => { if (!b || this.hop !== hop) return; const u = URL.createObjectURL(b), im = new Image(); this.url.push(u); im.src = u; try { await im.decode(); } catch { return; } if (this.hop === hop) { xong(im); c.width = c.height = 1; } });
    giu(tron, im => { this.tron = this.anh = im; if (this.xong) this.ket(); }); giu(den, im => this.den = im);
    hop.append(cv, this.sg); [...o.e.map(e => [...e, 34]), ...(doc ? [[96, 62, 40], [640, 660, 40], [800, 330, 34]] : [[136, 62, 40], [1330, 362, 46], [640, 146, 30]])].forEach(([a, b, r], n) => { if (doc) r *= 1.8; /* the lettering is small on a phone, the stars must not be */ hop.insertAdjacentHTML('beforeend', `<svg class="sao" viewBox="0 0 100 100" style="left:${(a - V[0] - r) * k}px;top:${(b - V[1] - r) * k}px;width:${2 * r * k}px;--t:${4.2 + n % 4 * .9}s;--w:${n * .73 % 4}s"><path d="${SAO}"/></svg>`); });
    this.goc.append(hop); dat(); this.het = Math.max(...this.net.map(m => m.luc + m.lau)); if (!this.t0) this.t0 = performance.now(); this.xong = false; this.tat = true; if (this.tinh) this.ket();
  }
  ket() { this.xong = true; this.tam = null; if (this.anh) { this.anh.alt = ''; this.anh.style.cssText = this.cv.style.cssText; if (this.cv.isConnected) this.cv.replaceWith(this.anh); return; } const g = this.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(this.tron, 0, 0); g.restore(); }
  viet(t) {
    if (t > this.het) return this.ket(); const { g, s, cv, V } = this, A = (LE - V[0]) * s, B = (LE - V[1]) * s; g.setTransform(...this.A); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.restore();
    /* letters: the finished picture seen through a window that opens from the left */
    g.save(); g.beginPath(); for (const m of this.net) if (!m.l) { const q = VIET(kep((t - m.luc) / m.lau)); if (q > 0) g.rect(m.x - m.w * .06, m.y - m.h * .06 - 4, m.w * 1.12 * q + (q === 1 ? 6 : 0), m.h * 1.12 + 40); } g.clip(); g.shadowColor = 'rgb(0 0 0 / .5)'; g.fillStyle = this.vang; const L = this.net.filter(m => !m.l && t > m.luc); for (const m of L) g.fill(m.p); g.restore();
    /* long strokes follow the pen */
    for (const m of this.net) if (m.l && t > m.luc) { const q = NET(kep((t - m.luc) / m.lau)); if (q >= 1) { g.fillStyle = this.vang; g.fill(m.p); continue; } const x = Math.floor((m.x - 4) * s + A), y = Math.floor((m.y - 4) * s + B), w = Math.ceil((m.w + 8) * s), h = Math.ceil((m.h + 8) * s), c = this.tam ||= tao(1, 1); if (c.width < w) c.width = w; if (c.height < h) c.height = h; const o = c.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, c.width, c.height); o.setTransform(s, 0, 0, s, A - x, B - y); o.lineWidth = 46; o.setLineDash([m.dai * q, m.dai * 2]); o.strokeStyle = '#fff'; o.stroke(m.l); o.globalCompositeOperation = 'source-in'; o.fillStyle = this.vang; o.fill(m.p); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0, w, h, x, y, w, h); g.restore(); }
    /* the soft shadow gathers under them as they settle */
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; g.globalAlpha = kep((t - 700) / (this.het - 900)) ** 2; g.drawImage(this.tron, 0, 0); g.restore();
  }
  tro(x) { this.tx = (x - this.trai) / this.k + this.V[0]; this.re = performance.now(); }
  /** one frame; does nothing at all between sweeps */
  khung(dt) {
    if (!this.hop) return; const n = performance.now(), t = n - this.t0; if (!this.xong) this.viet(t); if (this.tinh) return; let x;
    if (n - this.re < 2500) { if (this.cx < -9e8) this.cx = this.tx; this.cx += (this.tx - this.cx) * (1 - Math.exp(-dt * 7)); x = this.cx; } else { const q = (t - 3000) % 7000 / 2000; if (t < 3000 || q > 1.02) { if (!this.tat) this.xoa(); return; } this.cx = x = -300 + q * (this.V[2] + 600); }
    /* the light: a slanted band, cut out by the letters */
    this.gs.setTransform(...this.A); this.xoa(); this.tat = false; const { gs: g, V, s } = this, l = g.createLinearGradient(x - 150, 0, x + 150, 90); l.addColorStop(0, 'rgb(255 255 255 / 0)'); l.addColorStop(.5, '#fffdf4'); l.addColorStop(1, 'rgb(255 255 255 / 0)');
    const a = this.a = [x - 190 - V[3] * .3 - 30, 400 + V[3] * .3 + 60]; g.save(); g.beginPath(); g.rect(a[0], V[1] - LE, a[1], V[3] + LE * 2); g.clip(); g.fillStyle = l; g.fillRect(a[0], V[1] - LE, a[1], V[3] + LE * 2); g.globalCompositeOperation = 'destination-in'; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.den, 0, 0); g.restore();
  }
  xoa() { const V = this.V, a = this.a; if (a) this.gs.clearRect(a[0] - 2, V[1] - LE, a[1] + 4, V[3] + LE * 2); this.a = null; this.tat = true; }
}
