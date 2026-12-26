// Home page: scroll position drives one show. Text timelines and camera read the same progress, so they stay in step.
import { gsap, ScrollTrigger, SplitText } from './3d/vendor/gsap.js';
gsap.registerPlugin(ScrollTrigger, SplitText);
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)], root = document.documentElement;
const tinh = matchMedia('(prefers-reduced-motion: reduce)').matches; if (tinh) root.classList.add('tinh');
const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), muot = (a, b, x) => { x = kep((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- gilded title ---------- */
const chu = $('#chu'), doc = () => innerWidth / innerHeight < .8; let D, hop, cx = -900, tx = -900, quet = 0, re = -9e9;
const sao = (x, y, r) => `M${x} ${y - r}Q${x + r * .07} ${y - r * .07} ${x + r * .72} ${y}Q${x + r * .07} ${y + r * .07} ${x} ${y + r}Q${x - r * .07} ${y + r * .07} ${x - r * .72} ${y}Q${x - r * .07} ${y - r * .07} ${x} ${y - r}Z`;
function veChu() {
  const o = D[doc() ? 'm' : 'a'], [x, y, w, h] = hop = o.vb; let i = 0, k = 0, m = '', p = '';
  for (const g of o.g) for (const s of g) if (s.l) { m += `<mask id="n${k}" maskUnits="userSpaceOnUse" x="${x - 60}" y="${y - 60}" width="${w + 120}" height="${h + 120}"><path class="net" style="--i:${k}" pathLength="1" d="${s.l}" fill="none" stroke="#fff" stroke-width="46"/></mask>`; p += `<path mask="url(#n${k++})" d="${s.d}"/>`; } else p += `<path class="g" style="--i:${i++}" d="${s.d}"/>`;
  const S = [...o.e.map(e => [...e, 34]), ...(doc() ? [[96, 62, 40], [640, 660, 40], [800, 330, 34]] : [[136, 62, 40], [1330, 362, 46], [640, 146, 30]])];
  $('svg', chu)?.remove(); chu.insertAdjacentHTML('beforeend', `<svg viewBox="${o.vb.join(' ')}" aria-hidden="true"><defs>
  <linearGradient id="vang" gradientUnits="userSpaceOnUse" x1="0" y1="${y}" x2="${w * .16}" y2="${y + h}"><stop offset="0" stop-color="#fff6dc"/><stop offset=".3" stop-color="#f7dda2"/><stop offset=".46" stop-color="#d9a552"/><stop offset=".56" stop-color="#ffeec4"/><stop offset=".78" stop-color="#e9bd70"/><stop offset=".9" stop-color="#cf9647"/><stop offset="1" stop-color="#f3d190"/></linearGradient>
  <linearGradient id="loe" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="90"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fffdf4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>${m}</defs>
  <g style="filter:drop-shadow(0 3px 1px rgb(60 14 4/.9)) drop-shadow(0 14px 22px rgb(0 0 0/.55))" fill="url(#vang)">${p}</g><g fill="url(#loe)">${p.replace(/mask="[^"]*"/g, '').replace(/class="g"/g, '')}</g><g fill="#fffaf0">${S.map(([a, b, r], n) => `<path class="sao" style="--t:${4.2 + n % 4 * .9}s;--w:${n * .73 % 4}s" d="${sao(a, b, r)}"/>`).join('')}</g></svg>`);
  quet = performance.now() + 3000; $('#loe').setAttribute('gradientTransform', 'translate(-2000)');
}
addEventListener('pointermove', e => { const s = $('svg', chu); if (!s || e.pointerType !== 'mouse' || scrollY > innerHeight) return; const m = s.getScreenCTM().inverse(); tx = m.a * e.clientX + m.e; re = performance.now(); }, { passive: true });
let tatLoe = true; function loe(t, dt) {
  if (!hop || tinh || scrollY > innerHeight) return; let x; if (t - re < 2500) { cx += (tx - cx) * (1 - Math.exp(-dt * 7)); x = cx; } else { const q = (t - quet) % 7000 / 2000; if (t < quet || q > 1.02) { if (!tatLoe) { tatLoe = true; $('#loe').setAttribute('gradientTransform', 'translate(-2000)'); } return; } cx = x = -300 + q * (hop[2] + 600); }
  tatLoe = false; $('#loe').setAttribute('gradientTransform', `translate(${(x - 150).toFixed(1)})`);
}

/* ---------- where are we in the show ---------- */
const MAN = ['mo-man', 'van-ban', 'coi-nho', 'chung-ta', 'ket'].map(id => $('#' + id)); let moc = [];
const do_ = () => { moc = MAN.map(m => [m.offsetTop, m.offsetHeight]); };
/* progress of an act: 0 when its top reaches mid-screen, 1 when its bottom does */
function viTri(y) { const g = y + innerHeight / 2; let i = moc.findIndex(([t, h]) => g < t + h); if (i < 0) i = 4; const [t, h] = moc[i]; return { i, p: kep((g - t) / h), dau: (g - t) / innerHeight, cuoi: (t + h - g) / innerHeight }; }
function kichBan(v) {
  const { i, p, dau, cuoi } = v;
  if (i === 0) { const q = kep((p - .26) / .74); return { canh: 'ban', p: q * .10, mo: muot(.10, .95, q) }; }
  if (i === 1) return { canh: 'ban', p: .10 + p * .90, mo: 1, toi: muot(0, .42, cuoi) };
  if (i === 2) return { canh: 'cua', p, toi: muot(0, .45, dau), loa: muot(.5, .02, cuoi) };
  if (i === 3) return { canh: 'hop', p, moi: muot(.43, .55, p), loa: muot(.45, 0, dau), toi: muot(0, .4, dau) * muot(0, .42, cuoi) };
  return { canh: 'ket', p, mo: 1 - muot(.12, .52, p), toi: muot(0, .4, dau) * (1 - .55 * muot(.6, .95, p)) };
}

/* ---------- text ---------- */
/* a beat is on stage between two moments of its act; `vao`/`ra` are its own way in and out */
const TL = {}; const tl = id => TL[id] = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
const NHIP = [];
function nhip(t, el, a, b, vao, ra) { NHIP.push({ e: $(el), t, a, b, m: tinh ? .02 : el === '#cn2' ? .03 : 0, tat: tinh || !ra }); if (tinh) return; vao?.(a); ra?.(b - .035); }
/* whether a beat is visible depends only on the position, so scrolling back shows exactly what scrolling down did */
function hienNhip() { for (const n of NHIP) { const p = n.t.progress(); let o = p < n.a || p >= n.b ? 0 : 1; if (o && n.m) o = Math.min(o, (p - n.a) / n.m); if (o && n.tat) o = Math.min(o, (n.b - p) / .03); o = Math.max(0, o); if (o !== n.o) { n.o = o; n.e.style.opacity = o; n.e.style.visibility = o > 0 ? 'visible' : 'hidden'; } } }
/* typing: characters appear one by one with the scroll, the caret stands at the last one */
const GO = []; function go(t, el, a, d) {
  const s = SplitText.create(el, { type: 'words,chars', charsClass: 'go', aria: 'none' }); const c = document.createElement('span'); c.className = 'con-tro'; el.style.position = 'relative'; el.append(c); const o = { n: 0, cu: -1, s: s.chars, c, el }; GO.push(o); t.to(o, { n: s.chars.length, duration: d, onUpdate() { goVe(o); } }, a);
}
function goVe(o) { const n = Math.round(o.n); if (n === o.cu) return; const a = Math.min(n, Math.max(0, o.cu)), b = Math.max(n, o.cu); for (let i = a; i < b && i < o.s.length; i++) o.s[i].classList.toggle('co', i < n); o.cu = n; const e = o.s[Math.min(n, o.s.length - 1)]; let l = e, x = 0, y = 0; while (l && l !== o.el) { x += l.offsetLeft; y += l.offsetTop; l = l.offsetParent; } o.c.style.transform = `translate(${x}px,${y}px)`; o.c.style.left = o.c.style.top = 0; o.c.style.opacity = n > 0 && n < o.s.length ? .85 : 0; }
function dungChu() {
  { const t = tl('van-ban'), g = (s, a, d) => tinh || $$(s + ' [data-go]').reduce((v, e, i, m) => { const k = e.textContent.length / m.reduce((q, z) => q + z.textContent.length, 0); go(t, e, a + v, d * k); return v + d * k; }, 0);
    nhip(t, '#vb1', .15, .38, () => g('#vb1', .155, .13)); nhip(t, '#vb2', .41, .63, () => g('#vb2', .415, .13)); nhip(t, '#vb3', .66, .885, () => { g('#vb3', .665, .10); t.fromTo('#vb3 .di', { opacity: 0 }, { opacity: 1, duration: .02 }, .77); }); }
  { const t = tl('coi-nho'), mo = (els, a, d, st, y = 0) => t.fromTo(els, { opacity: 0, filter: 'blur(22px)', y, scale: 1.06 }, { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1, duration: d, stagger: st, ease: 'sine.out' }, a);
    nhip(t, '#cn1', .12, .45, a => { mo('#cn1 h2 span', a, .07, .035); mo('#cn1 p', a + .12, .05, 0, 14); }, r => t.to('#cn1 h2 span, #cn1 p', { opacity: 0, filter: 'blur(26px)', scale: 1.05, duration: .026, stagger: .003 }, r));
    let w = '#cn2 blockquote'; if (!tinh) w = SplitText.create(w, { type: 'words', aria: 'none' }).words; nhip(t, '#cn2', .69, .915, a => { mo(w, a + .005, .035, .0045); mo('#cn2 .ten span', a + .075, .02, .008); t.fromTo('#cn2 .di', { opacity: 0 }, { opacity: 1, duration: .02 }, a + .105); }); }
  { const t = tl('chung-ta'), nac = 'steps(9)';
    nhip(t, '#ct1', .11, .31, a => { t.fromTo('#ct1 .toi', { x: '-70vw' }, { x: 0, duration: .08, ease: 'power3.in' }, a).fromTo('#ct1 .ta', { x: '80vw' }, { x: 0, duration: .08, ease: 'power3.in' }, a).fromTo('#ct1 .toi', { x: 0 }, { x: '-1.4vw', duration: .012, yoyo: true, repeat: 1, immediateRender: false }, a + .08).fromTo('#ct1 .ta', { x: 0 }, { x: '1.4vw', duration: .012, yoyo: true, repeat: 1, immediateRender: false }, a + .08).fromTo('#ct1 .va', { scaleY: 0 }, { scaleY: 1, duration: .015 }, a + .085); }, r => t.to('#ct1 .toi', { x: '-80vw', duration: .034, ease: 'power2.in' }, r).to('#ct1 .ta', { x: '90vw', duration: .034, ease: 'power2.in' }, r).to('#ct1 .va', { scaleY: 0, duration: .01 }, r));
    nhip(t, '#ct2', .34, .60, a => t.fromTo('#ct2 .cu', { xPercent: -102 }, { xPercent: 0, duration: .03, ease: 'power2.out' }, a).fromTo('#ct2 > p', { yPercent: 102 }, { yPercent: 0, duration: .03, ease: 'power2.out' }, a + .02).fromTo('#ct2 .moi', { xPercent: 102 }, { xPercent: 0, duration: .03, ease: 'power2.out' }, a + .10), r => t.to('#ct2 .cu', { xPercent: -102, duration: .034, ease: 'power2.in' }, r).to('#ct2 .moi', { xPercent: 102, duration: .034, ease: 'power2.in' }, r).to('#ct2 > p', { yPercent: 102, duration: .03 }, r));
    nhip(t, '#ct3', .625, .90, a => { $$('#ct3 blockquote span').forEach((s, i) => t.fromTo(s, { x: i % 2 ? '60vw' : '-60vw', opacity: 0 }, { x: 0, duration: .055, ease: nac }, a + .008 + i * .026).to(s, { opacity: 1, duration: .006 }, a + .01 + i * .026)); t.fromTo('#ct3 p, #ct3 .di', { opacity: 0 }, { opacity: 1, duration: .02, stagger: .01 }, a + .17); }); }
  { const t = tl('mo-man'); t.to(tinh ? '#chu, .chan, .toi-rem' : '#chu', { opacity: 0, y: tinh ? 0 : '-14vh', duration: .22 }, .30).to('.chan', { opacity: 0, duration: .12 }, .28).to('.toi-rem', { opacity: 0, duration: .2 }, .30); }
  for (const k in TL) TL[k].duration() < 1 && TL[k].set({}, {}, 1);
  if (!tinh) gsap.from('.tiet', { clipPath: 'inset(0 50%)', opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '#chuong-trinh', start: 'top 55%' } });
}

/* ---------- run ---------- */
let san = null, muotY = scrollY, truoc = 0, cu = -1; root.dataset.canh = '';
function khung(t) {
  requestAnimationFrame(khung); const dt = Math.min(.05, (t - truoc) / 1e3 || .016); truoc = t; muotY += (scrollY - muotY) * (tinh ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(scrollY - muotY) < .3) muotY = scrollY; const v = viTri(muotY); loe(t, dt);
  if (muotY !== cu) { MAN.forEach((m, i) => { const T = TL[m.id]; if (T) T.progress(i < v.i ? 1 : i > v.i ? 0 : v.p); }); hienNhip(); cu = muotY; }
  if (san && (muotY < moc[4][0] + moc[4][1] + innerHeight * .46 || san.co.rem?.vai[0].keo.x > .004)) san.khung(dt, kichBan(v));
}
addEventListener('resize', () => { do_(); cu = -1; if (D && hop && (doc() !== (hop === D.m.vb))) veChu(); GO.forEach(o => { o.cu = -1; goVe(o); }); });
$('#mo').addEventListener('click', () => scrollTo({ top: moc[1][0] + moc[1][1] * .16, behavior: tinh ? 'auto' : 'smooth' }));
fetch('3d/chu.json').then(r => r.json()).then(d => { D = d; veChu(); });
await document.fonts.ready; do_(); dungChu(); do_(); requestAnimationFrame(khung);
try { if (!document.createElement('canvas').getContext('webgl2')) throw 0; const { default: SanKhau } = await import('./3d/san-khau.js'); const s = new SanKhau($('#san')); s.tinh = tinh; await s.tai(); san = window.san = s; s.con.catch(e => { console.error(e); }); } catch (e) { root.classList.add('khong-3d'); if (e) console.error(e); }
