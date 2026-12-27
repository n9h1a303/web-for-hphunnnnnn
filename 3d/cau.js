// Between a page and its 3D: a worker when the browser can draw from one, the page itself otherwise. Same calls either way.
import { doMay } from './muc.js?v=8';
/** resolves once the first scene is on screen; rejects when this device cannot show it. A lost 3D context is rebuilt, lighter each time; `hong` is called only when that fails too. B.lai is true while the picture is gone, B.co holds the scenes already built */
export function moSan(cv, o = {}, hong = () => {}) {
  const co = () => [cv.clientWidth || innerWidth, cv.clientHeight || innerHeight], thuTho = !!cv.transferControlToOffscreen && !/tho=0/.test(location.search), B = { so: {}, cv, k: o.k, loi: [] }; let muc = doMay(), [w, h] = co(), lan = 0, dangLai = false, xongDau; const dau = new Promise(r => xongDau = r); delete o.k;
  const mat = async l => {
    B.loi.push(String(l).slice(0, 160)); if (dangLai) return; dangLai = B.lai = true; B.tat?.(); B.gui = null;
    try {
      /* phones take the 3D memory back while the page is in the background: wait until someone is looking */
      if (document.hidden) await new Promise(r => document.addEventListener('visibilitychange', function f() { if (!document.hidden) { document.removeEventListener('visibilitychange', f); r(); } })); else lan++;
      if (lan > 2) throw Error(l); if (lan) muc = 'nhe'; await new Promise(r => setTimeout(r, 300)); moi(); await dung(!!B.tho); dangLai = B.lai = false; xongDau(B);
    } catch (e) { hong(String(e?.message || e)); }
  };
  const moi = () => { const m = cv.cloneNode(); quan.unobserve(cv); cv.replaceWith(m); cv = B.cv = m; quan.observe(cv); [w, h] = co(); };
  const dung = async tho => {
    B.muc = muc; B.du = false; B.so = {}; B.co = new Set();
    if (tho) {
      const t = new Worker(new URL('./tho.js?v=8', import.meta.url), { type: 'module' }), off = cv.transferControlToOffscreen(); B.gui = (m, c) => t.postMessage(m, c); B.tat = () => { t.onmessage = null; t.terminate(); };
      await new Promise((r, j) => { const hen = setTimeout(() => j(Error('cham')), 45000); let xong = false; t.onerror = e => { e.preventDefault?.(); j(Error(e.message || 'tho')); }; t.onmessage = ({ data: d }) => { if (d.so) B.so = d.so; if ('xong' in d) { xong = true; clearTimeout(hen); B.ms = d.xong; r(); } if (d.du) B.du = true; if (d.co) B.co.add(d.co); if (d.hong) { console.warn('3D:', d.hong); xong ? mat(d.hong) : (clearTimeout(hen), j(Error(d.hong))); } }; B.gui({ mo: { ...o, muc, w, h, dpr: devicePixelRatio || 1, canvas: off } }, [off]); if (B.k) B.gui({ k: B.k }); }).catch(e => { B.tat(); throw e; }); B.tho = true;
    } else {
      const { default: SanKhau } = await import('./san-khau.js?v=8'), s = B.s = new SanKhau(cv, { ...o, muc, w, h, dpr: devicePixelRatio || 1, hong: mat }); B.tat = () => { s.dung = true; }; B.gui = m => { if (m.k) s.k2 = m.k; if (m.co) s.kichCo(...m.co); if (m.tay) s.tay(...m.tay); }; if (B.k) s.k2 = B.k; await s.tai(); s.chay(); B.ms = s.ms; B.tho = false; s.con.then(() => B.du = true).catch(e => mat(String(e)));
    }
  };
  B.dat = k => { B.k = k; B.gui?.({ k }); };
  /* phone browsers fire resize whenever their address bar slides; only a real change of the canvas matters */
  let cho; const quan = new ResizeObserver(() => { clearTimeout(cho); cho = setTimeout(() => { const [a, b] = co(); if (a === w && b === h) return; [w, h] = [a, b]; B.gui?.({ co: [w, h] }); }, 60); }); quan.observe(cv);
  let gan = 0; addEventListener('pointermove', e => { if (e.timeStamp - gan < 12) return; gan = e.timeStamp; B.gui?.({ tay: [e.clientX, e.clientY] }); }, { passive: true });
  /* Safari 16 has the worker canvas but no 3D in it: the page itself can still draw */
  return Promise.race([dau, dung(thuTho).catch(e => { B.loi.push(String(e.message)); if (!thuTho) throw e; console.warn('3D ve lai luong chinh:', e.message); moi(); return dung(false); }).then(() => B)]);
}
export { doMay };
