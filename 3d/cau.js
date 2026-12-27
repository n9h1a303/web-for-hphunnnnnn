// Between a page and its 3D: a worker when the browser can draw from one, the page itself otherwise. Same calls either way.
import { doMay } from './muc.js';
/** resolves once the first scene is on screen; rejects when this device cannot show it */
export function moSan(cv, o = {}, hong = () => {}) {
  const muc = doMay(), co = () => [cv.clientWidth || innerWidth, cv.clientHeight || innerHeight], thuTho = cv.transferControlToOffscreen && !/tho=0/.test(location.search), B = { so: {}, cv, k: o.k }; let [w, h] = co(); delete o.k;
  const dung = async tho => {
    if (tho) {
      const t = new Worker(new URL('./tho.js', import.meta.url), { type: 'module' }), off = cv.transferControlToOffscreen(); B.gui = (m, c) => t.postMessage(m, c);
      await new Promise((r, j) => { const hen = setTimeout(() => j(Error('cham')), 45000); let xong = false; t.onerror = e => { e.preventDefault?.(); j(Error(e.message || 'tho')); }; t.onmessage = ({ data: d }) => { if (d.so) B.so = d.so; if ('xong' in d) { xong = true; clearTimeout(hen); B.ms = d.xong; r(); } if (d.du) B.du = true; if (d.hong) { console.error('3D:', d.hong); xong ? hong(d.hong) : (clearTimeout(hen), j(Error(d.hong))); } }; B.gui({ mo: { ...o, muc, w, h, dpr: devicePixelRatio || 1, canvas: off } }, [off]); if (B.k) B.gui({ k: B.k }); }).catch(e => { t.terminate(); throw e; }); B.tho = true; B.tat = () => t.terminate();
    } else {
      const { default: SanKhau } = await import('./san-khau.js'), s = B.s = new SanKhau(cv, { ...o, muc, w, h, dpr: devicePixelRatio || 1, hong }); B.gui = m => { if (m.k) s.k2 = m.k; if (m.co) s.kichCo(...m.co); if (m.tay) s.tay(...m.tay); }; if (B.k) s.k2 = B.k; await s.tai(); s.chay(); B.ms = s.ms; B.tho = false; B.tat = () => { s.dung = true; }; s.con.then(() => B.du = true).catch(e => hong(String(e)));
    }
  };
  B.dat = k => { B.k = k; B.gui?.({ k }); };
  /* phone browsers fire resize whenever their address bar slides; only a real change of the canvas matters */
  let cho; new ResizeObserver(() => { clearTimeout(cho); cho = setTimeout(() => { const [a, b] = co(); if (a === w && b === h) return; [w, h] = [a, b]; B.gui?.({ co: [w, h] }); }, 60); }).observe(cv);
  let gan = 0; addEventListener('pointermove', e => { if (e.timeStamp - gan < 12) return; gan = e.timeStamp; B.gui?.({ tay: [e.clientX, e.clientY] }); }, { passive: true });
  return dung(!!thuTho).catch(e => { /* Safari 16 has the worker canvas but no 3D in it: the page itself can still draw */ if (!thuTho) throw e; console.warn('3D ve lai luong chinh:', e.message); const m = cv.cloneNode(); cv.replaceWith(m); cv = B.cv = m; return dung(false); }).then(() => B);
}
export { doMay };
