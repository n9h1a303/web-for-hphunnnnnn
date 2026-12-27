// The same show as pictures. Frames were taken from the real scenes; the scroll turns the reel.
// Two uses: the whole show on devices without usable 3D, and the stand-in wherever the 3D is not built yet.
const N = [24, 26, 34, 32, 12], DAU = N.map((_, i) => N.slice(0, i).reduce((a, b) => a + b, 0)), TONG = 128, MAN = N.flatMap((n, i) => Array(n).fill(i));
/* spread over the whole show first, then ever finer: wherever the visitor lands there is a picture close by */
const THU = []; for (const b of [8, 4, 2, 1]) for (let i = 0; i < TONG; i += b) if (!THU.includes(i)) THU.push(i);
export class Cuon {
  /** giu: how many decoded pictures to keep; nho: scale of the decoded picture; thua: load only every other picture unless they are asked for */
  constructor(cv, doc, { giu = 20, nho = 1, dpr = 1.25, thua = false } = {}) { Object.assign(this, { cv, giu, nho, dpr, thua, B: [], M: new Map(), giai: new Set(), lay: new Set(), t: 0, huong: 1, cuoi: -1, chay: false, luot: 0 }); this.g = cv.getContext('2d', { alpha: false }); this.doc = doc; cv.addEventListener('contextrestored', () => { this.cuoi = -1; this.ve(); }); }
  /** turned from upright to sideways: another reel */
  doi(doc) { if (doc === this.doc) return; this.doc = doc; this.luot++; this.B = []; this.xoaHinh(); this.lay.clear(); this.giai.clear(); this.tai(); }
  xoaHinh() { this.M.forEach(m => m.close?.()); this.M.clear(); this.cuoi = -1; }
  /** the 3D has taken over: keep the small files, drop the big decoded pictures */
  nghi() { if (!this.chay && !this.M.size) return; this.chay = false; this.xoaHinh(); }
  /** y = { i: act, p: progress } */
  dat({ i, p }) { const t = DAU[i] + Math.max(0, Math.min(N[i] - 1, Math.round(p * N[i] - .5))); if (t !== this.t) { this.huong = t > this.t ? 1 : -1; this.t = t; } if (!this.chay) { this.chay = true; this.tai(); } this.ma(); this.ve(); }
  /** what is missing around the visitor comes first */
  sau() { const co = i => i >= 0 && i < TONG && !this.B[i] && !this.lay.has(i); if (this.chay) for (const d of [0, 1, 2, 3, 4, 6, 8, -1, -2]) if (co(this.t + d * this.huong)) return this.t + d * this.huong; return (this.chay && !this.thua ? THU : THU.slice(0, 32)).find(co) ?? -1; }
  tai() { while (this.lay.size < 5) { const i = this.sau(), l = this.luot; if (i < 0) return; this.lay.add(i); fetch(new URL(`../images/cuon/${this.doc ? 'doc' : 'ngang'}-${String(i).padStart(3, '0')}.webp`, import.meta.url)).then(r => { if (!r.ok) throw Error('phim ' + r.status); return r.blob(); }).then(b => { if (l !== this.luot) return; this.B[i] = b; this.lay.delete(i); if (this.chay) this.ma(); this.tai(); }).catch(e => { if (l !== this.luot) return; this.loi = e; setTimeout(() => { this.lay.delete(i); if (this.chay) this.tai(); }, 1500); }); } }
  /** decode the picture of this moment and the next ones in the direction of the scroll, off the main thread */
  ma() {
    const gan = t => { for (let d = 0; d < TONG; d++) for (const i of [t + d * this.huong, t - d * this.huong]) if (this.B[i] && MAN[i] === MAN[Math.max(0, Math.min(TONG - 1, t))]) return i; return -1; };
    for (const d of [0, 1, 2, 3]) { if (this.giai.size >= 3) return; const i = gan(this.t + d * this.huong), l = this.luot; if (i < 0 || this.M.has(i) || this.giai.has(i)) continue; this.giai.add(i); this.moHinh(this.B[i]).then(m => { if (l !== this.luot || !this.chay) return m.close?.(); this.M.set(i, m); while (this.M.size > this.giu) { let xa = -1, k = -1; for (const j of this.M.keys()) if (Math.abs(j - this.t) > xa) { xa = Math.abs(j - this.t); k = j; } this.M.get(k).close?.(); this.M.delete(k); } this.ve(); }).catch(() => {}).finally(() => { this.giai.delete(i); if (this.chay && l === this.luot && !this.M.has(this.t)) setTimeout(() => this.ma()); }); }
  }
  async moHinh(b) { const w = Math.round((this.doc ? 640 : 1200) * this.nho); try { return await createImageBitmap(b, this.nho === 1 ? {} : { resizeWidth: w, resizeHeight: Math.round((this.doc ? 800 : 600) * this.nho), resizeQuality: 'medium' }); } catch { const u = URL.createObjectURL(b), im = new Image(); im.src = u; await im.decode(); URL.revokeObjectURL(u); return im; } }
  /** one whole frame at a time: mixing two leaves a ghost of the old one. The last picture stays until a nearer one is ready, so there is never a dark gap */
  ve() { if (this.hen) return; this.hen = requestAnimationFrame(() => { this.hen = 0; let i = -1, x = 1e9; for (const j of this.M.keys()) { const c = Math.abs(j - this.t) + (MAN[j] !== MAN[this.t] ? 200 : 0); if (c < x) { x = c; i = j; } } if (i < 0 || x >= 200 && this.cuoi >= 0) return; const { cv, g } = this, d = Math.min(devicePixelRatio || 1, this.dpr), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; this.cuoi = -1; } if (i === this.cuoi) return; this.cuoi = i; const m = this.M.get(i), mw = m.width, mh = m.height, s = Math.max(w / mw, h / mh); g.drawImage(m, (w - mw * s) / 2, (h - mh * s) / 2, mw * s, mh * s); this.xong?.(); }); }
}
export async function moPhim(cv, doc) {
  const m = cv.cloneNode(); cv.replaceWith(m); const c = new Cuon(m, doc, { giu: 28, dpr: 1.5 });
  await new Promise((r, j) => { c.xong = r; c.dat({ i: 0, p: 0 }); setTimeout(() => c.cuoi < 0 && j(c.loi || Error('phim cham')), 20000); });
  addEventListener('resize', () => { c.cuoi = -1; c.ve(); }); return { phim: true, dat(x) { c.dat(x.y); }, tat() { c.nghi(); } };
}
