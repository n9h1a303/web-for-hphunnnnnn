// Home page: scroll position drives one show. Text timelines and camera read the same progress, so they stay in step.
import { gsap, ScrollTrigger, SplitText } from './3d/vendor/gsap.js?v=7';
gsap.registerPlugin(ScrollTrigger, SplitText);
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)], root = document.documentElement;
const giam = matchMedia('(prefers-reduced-motion: reduce)').matches, tinh = giam; if (tinh) root.classList.add('tinh');
const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), muot = (a, b, x) => { x = kep((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- gilded title ---------- */
const chu = $('#chu'), chan = $('.chan'), doc = () => root.clientWidth / caoMay < .98; let vang, caoMay = innerHeight;
/* the title takes the room that the lines below it leave free */
function xepChu() { if (!vang) return; const W = root.clientWidth, n = W < 1000 && !doc() && caoMay < 520, tren = n ? 46 : doc() ? 66 : 74, duoi = caoMay - chan.offsetTop + (doc() ? 26 : n ? 6 : 14), h = Math.min(caoMay - tren - duoi, doc() ? 900 : 640), w = Math.min(W * (doc() ? .94 : .86), doc() ? 720 : 1280); vang.xep(w, h, doc(), (W - w) / 2, tren + (caoMay - tren - duoi - h) / 2); }
addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && scrollY < caoMay) vang?.tro(e.clientX); }, { passive: true });

/* ---------- where are we in the show ---------- */
const MAN = ['mo-man', 'van-ban', 'coi-nho', 'chung-ta', 'ket'].map(id => $('#' + id)); let moc = [];
const do_ = () => { caoMay = $('.dinh').offsetHeight || innerHeight; moc = MAN.map(m => [m.offsetTop, m.offsetHeight]); };
/* progress of an act: 0 when its top reaches mid-screen, 1 when its bottom does */
function viTri(y) { const g = y + caoMay / 2; let i = moc.findIndex(([t, h]) => g < t + h); if (i < 0) i = 4; const [t, h] = moc[i]; return { i, p: kep((g - t) / h), dau: (g - t) / caoMay, cuoi: (t + h - g) / caoMay }; }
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
const NHIP = []; let dongY = false; /* true while the page is moving: only then do moving words get layers of their own */
/* reduced motion drops the hard slides; writing, fading and light stay, they do not make anyone dizzy */
function nhip(t, el, a, b, vao, ra) { const tinh = giam && /^#ct[13]$/.test(el); NHIP.push({ e: $(el), t, a, b, m: tinh ? .02 : el === '#cn2' ? .03 : 0, tat: tinh || !ra }); if (tinh) return; vao?.(a); ra?.(b - .035); }
/* whether a beat is visible depends only on the position, so scrolling back shows exactly what scrolling down did */
function hienNhip() { for (const n of NHIP) { const p = n.t.progress(); let o = p < n.a || p >= n.b ? 0 : 1; if (o && n.m) o = Math.min(o, (p - n.a) / n.m); if (o && n.tat) o = Math.min(o, (n.b - p) / .03); o = Math.max(0, o); if (o !== n.o) { n.o = o; n.e.style.opacity = o; n.e.style.visibility = o > 0 ? 'visible' : 'hidden'; } n.e.classList.toggle('chuyen', o > 0 && dongY); } hienDay(); }
/* the strip that a folded address bar uncovers, in the colour of the words on stage */
const day = document.createElement('div'), remToi = $('.toi-rem'); day.id = 'day'; $('main').before(day); let dayCua = null;
function hienDay() {
  const n = NHIP.find(n => n.o > 0), e = n?.e || (TL['mo-man']?.progress() < .5 ? remToi : null); let o = n ? n.o : e ? +getComputedStyle(e).opacity : 0; if (e && e !== dayCua) { const m = getComputedStyle(e).getPropertyValue('--day'); day.dataset.co = m ? 1 : ''; if (m) day.style.background = m; } dayCua = e; if (!day.dataset.co) o = 0; if (day.o !== o) day.style.opacity = day.o = o;
  /* measured only while the frame is really pinned */
  if (e && (day.y === undefined || !dongY)) { const d = e.closest('.dinh').getBoundingClientRect(), m = e.closest('.man').getBoundingClientRect(), y = m.top <= 1 && m.bottom >= d.bottom - 1 ? d.bottom : caoMay; if (day.y !== y) { day.y = y; day.style.top = y + 'px'; } }
}
/* out of a blur: two still copies, one sharp and one soft, trade places. Fading is free for a phone, blurring anew in every frame is not */
const DA = new Map(); function nhoe(els) { return (typeof els === 'string' ? $$(els) : els).map(e => { if (!DA.has(e)) { const ro = document.createElement('span'), m = document.createElement('span'); ro.className = 'ro'; ro.append(...e.childNodes); m.className = 'mo-nhoe'; m.setAttribute('aria-hidden', true); m.append(...[...ro.childNodes].map(c => c.cloneNode(true))); e.classList.add('nhoe'); e.append(ro, m); DA.set(e, { e, ro, mo: m }); } return DA.get(e); }); }
/* typing: characters appear one by one with the scroll, the caret stands at the last one */
const GO = []; function go(t, el, a, d) {
  const s = SplitText.create(el, { type: 'words,chars', charsClass: 'go', aria: 'none' }); const c = document.createElement('span'); c.className = 'con-tro'; el.style.position = 'relative'; el.append(c); const o = { n: 0, cu: -1, s: s.chars, c, el }; GO.push(o); t.to(o, { n: s.chars.length, duration: d, onUpdate() { goVe(o); } }, a);
}
function goVe(o) { const n = Math.round(o.n); if (n === o.cu) return; const a = Math.min(n, Math.max(0, o.cu)), b = Math.max(n, o.cu); for (let i = a; i < b && i < o.s.length; i++) o.s[i].classList.toggle('co', i < n); o.cu = n; const e = o.s[Math.min(n, o.s.length - 1)]; let l = e, x = 0, y = 0; while (l && l !== o.el) { x += l.offsetLeft; y += l.offsetTop; l = l.offsetParent; } o.c.style.transform = `translate(${x}px,${y}px)`; o.c.style.left = o.c.style.top = 0; o.c.style.opacity = n > 0 && n < o.s.length ? .85 : 0; }
function dungChu() {
  { const t = tl('van-ban'), g = (s, a, d) => $$(s + ' [data-go]').reduce((v, e, i, m) => { const k = e.textContent.length / m.reduce((q, z) => q + z.textContent.length, 0); go(t, e, a + v, d * k); return v + d * k; }, 0);
    nhip(t, '#vb1', .15, .38, () => g('#vb1', .155, .13)); nhip(t, '#vb2', .41, .63, () => g('#vb2', .415, .13)); nhip(t, '#vb3', .66, .885, () => { g('#vb3', .665, .10); t.fromTo('#vb3 .di', { opacity: 0 }, { opacity: 1, duration: .02 }, .77); }); }
  { const t = tl('coi-nho'), mo = (els, a, d, st, y = 0) => { const E = nhoe(els); t.fromTo(E.map(e => e.e), { y, scale: 1.06 }, { y: 0, scale: 1, duration: d, stagger: st, ease: 'sine.out' }, a).fromTo(E.map(e => e.ro), { opacity: 0 }, { opacity: 1, duration: d * .75, stagger: st, ease: 'sine.in' }, a + d * .25).fromTo(E.map(e => e.mo), { opacity: 0 }, { opacity: .9, duration: d * .45, stagger: st, ease: 'sine.out' }, a).to(E.map(e => e.mo), { opacity: 0, duration: d * .5, stagger: st, ease: 'sine.in' }, a + d * .5); };
    nhip(t, '#cn1', .12, .45, a => { mo('#cn1 h2 > span', a, .07, .035); mo('#cn1 p', a + .12, .05, 0, 14); }, r => { const E = nhoe('#cn1 h2 > span, #cn1 p'); t.to(E.map(e => e.e), { scale: 1.05, duration: .026, stagger: .003 }, r).to(E.map(e => e.ro), { opacity: 0, duration: .015, stagger: .003 }, r).to(E.map(e => e.mo), { opacity: .9, duration: .01, stagger: .003 }, r).to(E.map(e => e.mo), { opacity: 0, duration: .014, stagger: .003 }, r + .012); });
    const w = SplitText.create('#cn2 blockquote', { type: 'words', aria: 'none' }).words; nhip(t, '#cn2', .69, .915, a => { mo(w, a + .005, .035, .0045); mo('#cn2 .ten > span', a + .075, .02, .008); t.fromTo('#cn2 .di', { opacity: 0 }, { opacity: 1, duration: .02 }, a + .105); }); }
  { const t = tl('chung-ta'), nac = 'steps(9)';
    nhip(t, '#ct1', .11, .31, a => { t.fromTo('#ct1 .toi', { x: '-70vw' }, { x: 0, duration: .08, ease: 'power3.in' }, a).fromTo('#ct1 .ta', { x: '80vw' }, { x: 0, duration: .08, ease: 'power3.in' }, a).fromTo('#ct1 .toi', { x: 0 }, { x: '-1.4vw', duration: .012, yoyo: true, repeat: 1, immediateRender: false }, a + .08).fromTo('#ct1 .ta', { x: 0 }, { x: '1.4vw', duration: .012, yoyo: true, repeat: 1, immediateRender: false }, a + .08).fromTo('#ct1 .va', { scaleY: 0 }, { scaleY: 1, duration: .015 }, a + .085); }, r => t.to('#ct1 .toi', { x: '-80vw', duration: .034, ease: 'power2.in' }, r).to('#ct1 .ta', { x: '90vw', duration: .034, ease: 'power2.in' }, r).to('#ct1 .va', { scaleY: 0, duration: .01 }, r));
    nhip(t, '#ct2', .34, .60, a => t.fromTo('#ct2 .cu', { xPercent: -102 }, { xPercent: 0, duration: .03, ease: 'power2.out' }, a).fromTo('#ct2 > p', { yPercent: 102 }, { yPercent: 0, duration: .03, ease: 'power2.out' }, a + .02).fromTo('#ct2 .moi', { xPercent: 102 }, { xPercent: 0, duration: .03, ease: 'power2.out' }, a + .10), r => t.to('#ct2 .cu', { xPercent: -102, duration: .034, ease: 'power2.in' }, r).to('#ct2 .moi', { xPercent: 102, duration: .034, ease: 'power2.in' }, r).to('#ct2 > p', { yPercent: 102, duration: .03 }, r));
    nhip(t, '#ct3', .625, .90, a => { $$('#ct3 blockquote span').forEach((s, i) => t.fromTo(s, { x: i % 2 ? '60vw' : '-60vw', opacity: 0 }, { x: 0, duration: .055, ease: nac }, a + .008 + i * .026).to(s, { opacity: 1, duration: .006 }, a + .01 + i * .026)); t.fromTo('#ct3 p, #ct3 .di', { opacity: 0 }, { opacity: 1, duration: .02, stagger: .01 }, a + .17); }); }
  { const t = tl('mo-man'); t.to(tinh ? '#chu, .chan, .toi-rem' : '#chu', { autoAlpha: 0, y: tinh ? 0 : '-14vh', duration: .22 }, .30).to('.chan', { autoAlpha: 0, duration: .12 }, .28).to('.toi-rem', { autoAlpha: 0, duration: .2 }, .30); }
  for (const k in TL) TL[k].duration() < 1 && TL[k].set({}, {}, 1);
  if (!tinh) gsap.from('.tiet', { clipPath: 'inset(0 50%)', opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '#chuong-trinh', start: 'top 55%' } });
}

/* ---------- run ---------- */
/* while a phone rebuilds its graphics, a still of the same moment stands in: never a black screen */
/* the closed curtain is kept in memory: asking the network for it again would leave a dark moment */
let che = null, remGiu = ''; const giuRem = () => fetch(`images/man-${doc() ? 'doc' : 'ngang'}.webp`).then(r => r.blob()).then(b => { URL.revokeObjectURL(remGiu); remGiu = URL.createObjectURL(b); }).catch(() => {});
const doiChe = async v => { const o = che, k = v.i + '|' + Math.round(v.p * 12); if (!o || o.k === k || o.rem && v.i === 0 && v.p < .3) return; o.k = k; o.rem = false; const { anhLuc } = await import('./3d/phim.js?v=7'), im = new Image(); im.src = anhLuc(v, doc()); await im.decode().catch(() => {}); if (che === o && o.k === k) o.e.style.backgroundImage = `url(${im.src})`; };
const moChe = dau => { if (che || !san && dau !== true) return; const e = document.createElement('div'); e.id = 'che'; const rem = !!remGiu && viTri(muotY).i === 0 && viTri(muotY).p < .3; if (rem) e.style.backgroundImage = `url(${remGiu})`; $('#san').after(e); che = { e, k: '', rem }; root.classList.remove('co-3d'); doiChe(viTri(muotY)); };
const dongChe = () => { const { e } = che; che = null; root.classList.add('co-3d'); setTimeout(() => { e.style.opacity = 0; setTimeout(() => e.remove(), 600); }, 250); };
/* is the scene of this act built? the curtain always comes first */
const dungXong = i => !!san && (!!san.phim || !san.lai && (!!san.du || i === 0 || !!san.so?.co?.includes(['', 'ban', 'cua', 'hop', 'ban'][i]) || !!san.s?.co?.[['', 'ban', 'cua', 'hop', 'ban'][i]]));
let san = null, muotY = scrollY, truoc = 0, cu = -1, cuS = '', yen = 0;
function khung(t) {
  requestAnimationFrame(khung); const dt = Math.min(.05, (t - truoc) / 1e3 || .016); truoc = t; muotY += (scrollY - muotY) * (tinh ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(scrollY - muotY) < .3) muotY = scrollY; const v = viTri(muotY); if (scrollY < caoMay) vang?.khung(dt);
  if (muotY !== cu) { if (!dongY) { dongY = true; root.classList.toggle('dang-mo', v.i === 0); } yen = 0; } else if (dongY && (yen += dt) > .4) { dongY = false; root.classList.remove('dang-mo'); hienNhip(); }
  if (muotY !== cu) { MAN.forEach((m, i) => { const T = TL[m.id]; if (T) T.progress(i < v.i ? 1 : i > v.i ? 0 : v.p); }); hienNhip(); cu = muotY; }
  if (che) dungXong(v.i) ? dongChe() : doiChe(v);
  /* opened in the middle of the show, or scrolled there before its scene is built: the still of that moment, not darkness */
  else if (v.i && v.i < 4 && !dungXong(v.i) && !root.classList.contains('khong-3d')) moChe(true);
  if (san) { const k = kichBan(v); k.y = v; k.nghi = muotY > moc[4][0] + moc[4][1] + caoMay * .46; const s = v.i + '|' + v.p + k.nghi; if (s !== cuS) { cuS = s; san.dat(k); } }
}
let cuW = 0, cuH = 0; function lai() { const W = root.clientWidth, H = $('.dinh').offsetHeight; if (W === cuW && H === cuH) return; cuW = W; cuH = H; do_(); cu = -1; cuS = ''; dayCua = null; day.y = undefined; xepChu(); GO.forEach(o => { o.cu = -1; goVe(o); }); }
addEventListener('resize', lai); addEventListener('orientationchange', () => setTimeout(lai, 300));
$('#mo').addEventListener('click', () => scrollTo({ top: moc[1][0] + moc[1][1] * .16, behavior: tinh ? 'auto' : 'smooth' }));
const taiChu = fetch('3d/chu.json').then(r => r.json()); await document.fonts.ready; do_(); dungChu(); requestAnimationFrame(khung);
taiChu.then(async d => { const { ChuVang } = await import('./chu-vang.js'); vang = new ChuVang(chu, d, false); do_(); xepChu(); lai(); });
/* 3D in its own worker; a device that cannot carry it plays the same show from pictures */
const phim = async l => { console.warn('chieu bang khung hinh:', l); const loi = [...(san?.loi || []), String(l)]; san?.tat?.(); const { moPhim } = await import('./3d/phim.js?v=7'); san = window.san = await moPhim($('#san'), doc()); san.loi = loi; cuS = ''; root.classList.add('co-3d'); };
try {
  const { doGL } = await import('./3d/muc.js?v=7'), gl = doGL(); if (/muc=phim/.test(location.search) || gl !== 'co') throw Error('khong co chip do hoa: ' + gl); const { moSan } = await import('./3d/cau.js?v=7'); const s = await moSan($('#san'), { tinh, k: { ...kichBan(viTri(scrollY)), y: null } }, l => phim(l).catch(() => { che?.e.remove(); che = null; root.classList.add('khong-3d'); }), moChe);
  /* a real graphics chip always plays the real show, only with fewer pixels */ san = window.san = s; giuRem(); cuS = ''; if (!che) root.classList.add('co-3d');
} catch (e) { await phim(e.message).catch(() => { che?.e.remove(); che = null; root.classList.add('khong-3d'); }); }
/* ?do=1 : a small read-out for checking a real phone */
if (/[?&]do=1/.test(location.search)) { const b = document.createElement('pre'); b.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99;margin:0;padding:8px 10px;background:#000c;color:#fff;font:12px/1.5 monospace;white-space:pre-wrap;max-width:92vw;pointer-events:none'; document.body.append(b); let n = 0, it = 0, tr = performance.now(), cu3 = [0, 0]; const v = () => { n++; requestAnimationFrame(v); }; v(); setInterval(() => { const t = performance.now(), o = san?.so || {}, s = san?.s, k = s ? s.so || 0 : o.khung || 0, l = s ? t : o.luc || 0; if (l > cu3[1]) { it = (k - cu3[0]) / (l - cu3[1]) * 1e3; cu3 = [k, l]; } b.textContent = `${san?.phim ? 'CHUOI ANH' : san ? '3D ' + (san.tho ? 'luong rieng' : 'luong chinh') + ' / ' + san.muc : 'dang tai'}\nchu ${(n / (t - tr) * 1e3).toFixed()} fps, 3D ${it.toFixed()}, net ${(s ? s.dt.ty : o.ty || 0).toFixed(2)}, do ${(san?.ms || 0).toFixed(1)} ms\n${innerWidth}x${innerHeight} @${devicePixelRatio}${san?.loi?.length ? '\n' + san.loi.join('\n') : ''}`; n = 0; tr = t; }, 1000); }
