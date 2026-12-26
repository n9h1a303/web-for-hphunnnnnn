// Script on the left; on the right the same passage, staged.
import { dungMan } from './man-dien.js';
const $$ = (s, g = document) => [...g.querySelectorAll(s)], tinh = matchMedia('(prefers-reduced-motion: reduce)').matches;
const B = $$('.vo-chon button');
function chon(vo, ghi) { B.forEach(b => b.setAttribute('aria-pressed', b.dataset.vo === vo)); $$('.vo').forEach(v => v.hidden = v.id !== 'vo-' + vo); document.body.dataset.vo = vo; if (ghi) history.replaceState(null, '', '?vo=' + vo); }
B.forEach(b => b.addEventListener('click', () => { const f = () => chon(b.dataset.vo, true); document.startViewTransition && !tinh ? document.startViewTransition(f) : f(); }));
const q = new URLSearchParams(location.search).get('vo'), h = location.hash.slice(1).replace(/-\d$/, ''); chon([q, h].includes('toi-chung-ta') ? 'toi-chung-ta' : 'coi-nho'); if (location.hash) document.querySelector(CSS.escape ? '#' + CSS.escape(location.hash.slice(1)) : location.hash)?.scrollIntoView();
dungMan($$('.san[data-canh]'));
