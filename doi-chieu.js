// Script on the left, a plan of the stage on the right: figures walk the paths the text describes.
const $$ = (s, g = document) => [...g.querySelectorAll(s)], tinh = matchMedia('(prefers-reduced-motion: reduce)').matches, e = x => x < .5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2;
function dien(san) {
  cancelAnimationFrame(san.q); const N = $$('.nv[data-d]', san).map(g => ({ g, p: g.previousElementSibling, nhanh: g.classList.contains('nhanh') })); N.forEach(n => n.l = n.p.getTotalLength());
  const dat = t => { N.forEach(n => { const x = e(Math.min(1, t / (n.nhanh ? 1.5 : 3))), q = n.p.getPointAtLength(n.l * x); n.g.setAttribute('transform', `translate(${q.x} ${q.y})`); n.p.style.strokeDasharray = `${n.l * x} ${n.l}`; }); };
  san.classList.remove('sang-den'); if (tinh) { dat(9); san.classList.add('sang-den'); return; } dat(0); const t0 = performance.now() + 500; requestAnimationFrame(() => requestAnimationFrame(() => san.classList.add('sang-den')));
  const k = () => { const t = Math.max(0, (performance.now() - t0) / 1e3); dat(t); if (t < 3.1) san.q = requestAnimationFrame(k); }; k();
}
const io = new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting && !x.target.xong) { x.target.xong = 1; dien(x.target); } }), { threshold: .55 }); $$('.san').forEach(s => io.observe(s));
$$('.dien').forEach(b => b.addEventListener('click', () => dien(b.closest('.san'))));
const B = $$('.vo-chon button');
function chon(vo, ghi) { B.forEach(b => b.setAttribute('aria-pressed', b.dataset.vo === vo)); $$('.vo').forEach(v => v.hidden = v.id !== 'vo-' + vo); document.body.dataset.vo = vo; if (ghi) history.replaceState(null, '', '?vo=' + vo); }
B.forEach(b => b.addEventListener('click', () => { const f = () => chon(b.dataset.vo, true); document.startViewTransition && !tinh ? document.startViewTransition(f) : f(); }));
const q = new URLSearchParams(location.search).get('vo'), h = location.hash.slice(1).replace(/-\d$/, ''); chon([q, h].includes('toi-chung-ta') ? 'toi-chung-ta' : 'coi-nho'); if (location.hash) document.querySelector(CSS.escape ? '#' + CSS.escape(location.hash.slice(1)) : location.hash)?.scrollIntoView();
