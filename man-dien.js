// The small theatre: one 3D stage shared by every frame on the page; it moves to the frame being watched.
import * as Tieng from './3d/tieng.js?v=3';
const GOC = new URL('.', import.meta.url).href, tinh = matchMedia('(prefers-reduced-motion: reduce)').matches, kho = new Map(), vua = navigator.connection?.saveData;
const mang = !/^(localhost|127\.|\[::1)/.test(location.hostname) || location.port === '8092', json = r => { if (!r.ok) throw Object.assign(Error('HTTP ' + r.status), { ma: r.status }); return r.json(); };
/** the play as edited in the admin page, or the one shipped with the site */
export const taiVo = id => { if (!kho.has(id)) kho.set(id, (async () => { if (mang) { const V = await fetch('/api/kich/' + encodeURIComponent(id)).then(json).catch(() => null); if (V?.an) throw Error('an'); if (V) return V; } return fetch(GOC + 'kich/' + encodeURIComponent(id) + '.json').then(json); })()); return kho.get(id); };
/** every play on show, in order */
export async function mucLuc() { const [a, b] = await Promise.all([fetch(GOC + 'kich/muc-luc.json').then(json), mang ? fetch('/api/kich').then(json).catch(() => []) : []]), M = new Map(a.map(x => [x.id, x])); for (const x of b) M.set(x.id, { ...M.get(x.id), ...x }); return [...M.values()].filter(x => !x.an).sort((x, y) => (x.thuTu ?? 99) - (y.thuTu ?? 99)); }
export const anhCanh = K => K.anh || `${GOC}images/dien/${K.id}.webp`;
/** a play without its own trailer borrows its first scene */
export const trailer = V => V.trailer || (V.canh?.[0] && { ...V.canh[0], kieu: 'trailer', man: [[.4, 0], [4, 1]], toi: [[0, 1], [V.canh[0].giay - 3, 1], [V.canh[0].giay - 2, 0]], chu: [[V.canh[0].giay - 1.9, V.canh[0].giay + 1, V.ten, V.nam ? String(V.nam) : '']] });
export const datVo = (id, V) => kho.set(id, Promise.resolve(V));
const co3d = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
let san, dang, tieng = false; const gio = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`, tao = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
let matLan = 0; const laySan = () => san || (san = import('./3d/dien.js?v=3').then(m => { const s = new m.SanDien(tao('canvas', 'san-3d')); /* phones take 3D memory back when the page is left: build the stage again and carry on from the same second */ s.cv.addEventListener('webglcontextlost', () => { san = null; const d = dang; if (!d || d.s !== s) return; const c = d.chay; d.dung(); s.cv.remove(); d.s = null; const lai = () => { if (document.hidden) return document.addEventListener('visibilitychange', lai, { once: true }); if (dang === d && matLan++ < 3) d.mo(c); }; setTimeout(lai, 300); }); return s; }).catch(e => { san = null; throw e; }));
const GOC_NHIN = [['may', 'Máy quay'], ['ghe', 'Ghế khán giả'], ['tren', 'Từ trên xuống']];
export class ManDien {
  /** el: <figure data-vo data-canh>; K: scene data */
  constructor(el, K, boi, anh) {
    Object.assign(this, { el, K, boi, t: 0, goc: 'may', chay: false }); el.classList.add('man'); const o = this.o = tao('div', 'man-khung'); o.style.setProperty('--anh', `url("${anh}")`);
    this.nhan = tao('div', 'man-nhan'); this.phu = tao('p', 'man-phu'); this.phu.setAttribute('aria-live', 'off'); this.chu = tao('div', 'man-chu'); this.bao = tao('p', 'man-bao'); this.bao.setAttribute('role', 'status');
    this.lon = tao('button', 'man-lon'); this.lon.type = 'button'; this.lon.append(tao('span', '', 'Xem diễn')); this.lon.setAttribute('aria-label', `Xem diễn: ${K.ten}`); o.append(this.nhan, this.chu, this.phu, this.bao, this.lon);
    const d = this.d = tao('div', 'man-dk'); this.nut = tao('button', 'man-nut', 'Diễn'); this.nut.type = 'button'; this.keo = tao('input', 'man-keo'); Object.assign(this.keo, { type: 'range', min: 0, max: K.giay, step: .1, value: 0 }); this.keo.setAttribute('aria-label', 'Thời điểm trong cảnh'); this.dong = tao('span', 'man-gio', `0:00 / ${gio(K.giay)}`);
    this.am = tao('button', 'man-am', 'Bật tiếng'); this.am.type = 'button'; this.am.setAttribute('aria-pressed', false); this.to = tao('button', 'man-to', 'Toàn màn hình'); this.to.type = 'button'; d.append(this.nut, this.keo, this.dong, this.am, this.to);
    const g = tao('div', 'man-goc'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Góc nhìn'); this.gocs = GOC_NHIN.map(([k, t]) => { const b = tao('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', k === 'may'); b.onclick = () => { this.goc = k; this.gocs.forEach(x => x.setAttribute('aria-pressed', x === b)); if (dang !== this) this.mo(true); else this.ve1(); }; g.append(b); return b; });
    this.ds = tao('ol', 'man-moc'); this.moc = (K.ghi || []).map(([t, s]) => { const li = tao('li'), b = tao('button'); b.type = 'button'; b.append(tao('time', '', gio(t)), tao('span', '', s)); b.onclick = async () => { this.t = t + .01; await this.mo(true); }; li.append(b); this.ds.append(li); return { t, b }; });
    if (K.kieu === 'trailer') { g.hidden = this.ds.hidden = true; } el.prepend(o, d, g, this.ds); if (!document.fullscreenEnabled) this.to.hidden = true;
    this.lon.onclick = () => this.mo(true); this.nut.onclick = () => this.chay ? this.dung() : this.mo(true); this.keo.oninput = async () => { this.t = +this.keo.value; const c = this.chay; if (dang !== this) await this.mo(false); this.chay = c; this.xong = false; this.ve1(); };
    this.am.onclick = () => { tieng = !tieng; tieng ? Tieng.bat() : Tieng.tat(); document.querySelectorAll('.man-am').forEach(b => { b.setAttribute('aria-pressed', tieng); b.textContent = tieng ? 'Tắt tiếng' : 'Bật tiếng'; }); };
    this.to.onclick = () => document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen().catch(() => {}); let x0 = null, y0 = 0; this.lia = [0, 0];
    o.addEventListener('pointerdown', e => { if (e.target === this.lon || dang !== this) return; x0 = e.clientX; y0 = e.clientY; o.setPointerCapture(e.pointerId); }); o.addEventListener('pointermove', e => { if (x0 == null) return; this.lia[0] = Math.max(-.7, Math.min(.7, -(e.clientX - x0) / 420)); this.lia[1] = Math.max(-.15, Math.min(.4, (e.clientY - y0) / 700)); this.giu = true; if (!this.chay) this.ve1(); }); const tha = () => { x0 = null; this.giu = false; if (!this.chay) { this.lia = [0, 0]; this.ve1(); } }; o.addEventListener('pointerup', tha); o.addEventListener('pointercancel', tha);
    new ResizeObserver(() => { if (dang === this && this.s) { this.s.kichCo(); this.ve1(); } }).observe(o); if (!co3d) this.hong();
  }
  hong() { this.el.classList.add('man-tat'); this.bao.textContent = 'Thiết bị này chưa hiện được sân khấu 3D. Các chỉ dẫn bên dưới mô tả đủ diễn biến của cảnh.'; }
  async mo(chay) {
    if (!co3d) return; if (dang && dang !== this) dang.roi(); dang = this; this.muon = chay; if (!this.san) { this.bao.textContent = 'Đang dựng sân khấu…'; this.el.classList.add('man-tai'); }
    try { const s = await laySan(); if (dang !== this) return; if (this.s !== s || s.K !== this.K) { this.s = s; this.o.prepend(s.cv); s.goc = this.goc; if (!await s.mo(this.K, this.boi) || dang !== this) return; } } catch (e) { console.error(e); this.el.classList.remove('man-tai'); this.bao.textContent = 'Chưa tải được sân khấu. Bạn kiểm tra mạng rồi bấm “Xem diễn” lại nhé.'; dang = null; return; }
    this.san = true; this.bao.textContent = ''; this.el.classList.remove('man-tai'); this.el.classList.add('man-mo'); if (this.t >= this.K.giay - .05) this.t = 0; this.xong = false; this.ve1(); if (this.muon) this.dien();
  }
  dien() { if (this.chay) return; this.chay = true; this.nut.textContent = 'Dừng'; let c = performance.now(); const k = n => { if (!this.chay || dang !== this) return; const dt = Math.min(.1, (n - c) / 1e3); c = n; const t0 = this.t; this.t = Math.min(this.K.giay, this.t + dt); if (tieng) Tieng.phat(this.K, t0, this.t); if (!this.giu) { this.lia[0] *= .94; this.lia[1] *= .94; } this.ve1(dt); if (this.t >= this.K.giay) return this.het(); this.q = requestAnimationFrame(k); }; this.q = requestAnimationFrame(k); }
  dung() { this.chay = false; cancelAnimationFrame(this.q); this.nut.textContent = 'Diễn'; }
  het() { this.dung(); this.xong = true; this.nut.textContent = 'Diễn lại'; this.lon.firstChild.textContent = 'Diễn lại'; this.el.classList.remove('man-mo'); this.el.dispatchEvent(new Event('het')); }
  roi() { this.dung(); this.san = false; this.el.classList.remove('man-mo', 'man-tai'); this.bao.textContent = ''; }
  ve1(dt = 0) {
    const s = this.s, t = this.t, K = this.K; if (!s || s.K !== K || dang !== this) return; s.goc = this.goc; s.lia = this.lia; s.ve(t, dt); this.keo.value = t; this.keo.style.setProperty('--x', t / K.giay * 100 + '%'); this.keo.setAttribute('aria-valuetext', `${gio(t)} trên ${gio(K.giay)}`); this.dong.textContent = `${gio(t)} / ${gio(K.giay)}`;
    const l = (K.loi || []).find(x => t >= x[0] && t < x[1]); if (l !== this.l) { this.l = l; this.phu.replaceChildren(...(l ? [tao('b', '', l[2]), tao('span', '', l[3])] : [])); }
    const c = (K.chu || []).find(x => t >= x[0] && t < x[1]); if (c !== this.c) { this.c = c; this.chu.replaceChildren(...(c ? [tao('strong', '', c[2]), ...(c[3] ? [tao('span', '', c[3])] : [])] : [])); }
    let m = -1; this.moc.forEach((x, i) => { if (x.t <= t) m = i; }); if (m !== this.m) { this.m = m; this.moc.forEach((x, i) => i === m ? x.b.setAttribute('aria-current', 'step') : x.b.removeAttribute('aria-current')); }
    const da = [], hien = K.kieu !== 'trailer' && this.goc !== 'may' || (t > 1 && t < 5.5), N = s.nhan(); while (this.nhan.children.length < N.length) this.nhan.append(tao('span')); [...this.nhan.children].forEach((e, i) => { const n = N[i]; e.hidden = !n || !hien || !n.hien || n.ten.startsWith('Người sống'); if (e.hidden) return; if (e.textContent !== n.ten) { e.textContent = n.ten; e.w = 0; } const w = e.w ||= e.offsetWidth, x = Math.max(w / 2 + 4, Math.min(s.w - w / 2 - 4, n.x * s.w / 100)); let y = n.y * s.h / 100; /* people standing close: lift one name above the other */ for (let k = 0; k < 4; k++) { const v = da.find(q => Math.abs(q[0] - x) < (q[2] + w) / 2 + 8 && Math.abs(q[1] - y) < 21); if (!v) break; y = v[1] - 22; } da.push([x, y, w]); e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; });
  }
}
/** turn every <figure data-vo data-canh> into a stage; the one in the middle of the screen plays by itself once */
export async function dungMan(L) {
  const tim = (V, c) => c === 'trailer' ? trailer(V) : V.canh.find(k => k.id === c), M = await Promise.all(L.map(async el => { let V = await taiVo(el.dataset.vo).catch(() => null), K = V && tim(V, el.dataset.canh); if (!K) { V = await fetch(GOC + 'kich/' + el.dataset.vo + '.json').then(json); K = tim(V, el.dataset.canh); } return new ManDien(el, K, V.boi, anhCanh(K)); }));
  const io = new IntersectionObserver(E => E.forEach(e => { const m = M.find(x => x.o === e.target); if (e.isIntersecting) { if (!m.tu && !tinh && !vua && !dang?.chay) { m.tu = true; m.mo(true); } } else if (m.chay && !document.fullscreenElement) m.dung(); }), { threshold: .6 }); M.forEach(m => io.observe(m.o));
  document.addEventListener('visibilitychange', () => { if (document.hidden && dang?.chay) dang.dung(); }); return M;
}
