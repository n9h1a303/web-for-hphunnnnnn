// The same show as pictures: for devices without usable 3D. Frames were taken from the real scenes; the scroll turns the reel.
const N = [24, 26, 34, 32, 12], DAU = N.map((_, i) => N.slice(0, i).reduce((a, b) => a + b, 0)), TONG = 128;
/** the picture of one moment of the show; y = { i: act, p: progress } */
export const anhLuc = ({ i, p }, doc) => new URL(`../images/cuon/${doc ? 'doc' : 'ngang'}-${String(DAU[i] + Math.max(0, Math.min(N[i] - 1, Math.round(p * N[i] - .5)))).padStart(3, '0')}.webp`, import.meta.url).href;
export async function moPhim(cv, doc) {
  const m = cv.cloneNode(); cv.replaceWith(m); const g = m.getContext('2d', { alpha: false }), A = new Array(TONG), co = [doc ? 640 : 1200, doc ? 800 : 600]; let k, hen = 0, cuoi = '';
  const lay = async i => { if (A[i]) return; const r = await fetch(new URL(`../images/cuon/${doc ? 'doc' : 'ngang'}-${String(i).padStart(3, '0')}.webp`, import.meta.url)); if (!r.ok) throw Error('phim ' + r.status); const u = URL.createObjectURL(await r.blob()), im = new Image(); im.src = u; await im.decode(); URL.revokeObjectURL(u); A[i] = im; ve(true); };
  const gan = i => { for (let d = 0; d < TONG; d++) { if (A[i - d]) return A[i - d]; if (A[i + d]) return A[i + d]; } }, kich = () => { const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(m.clientWidth * d), h = Math.round(m.clientHeight * d); if (m.width !== w || m.height !== h) { m.width = w; m.height = h; cuoi = ''; } };
  const to = (im, a) => { const s = Math.max(m.width / co[0], m.height / co[1]); g.globalAlpha = a; g.drawImage(im, (m.width - co[0] * s) / 2, (m.height - co[1] * s) / 2, co[0] * s, co[1] * s); };
  function ve(moi) { if (!k || hen) return; hen = requestAnimationFrame(() => { hen = 0; kich(); const { i, p } = k.y, x = Math.max(0, Math.min(N[i] - 1, p * N[i] - .5)), a = Math.round(x), khoa = `${i}|${a}`; if (!moi && khoa === cuoi) return; cuoi = khoa; /* one whole frame at a time: mixing two leaves a ghost of the old one */ const u = gan(DAU[i] + a); if (u) to(u, 1); }); }
  m.addEventListener('contextrestored', () => ve(true)); await lay(0); (async () => { const thu = []; for (const b of [8, 4, 2, 1]) for (let i = 0; i < TONG; i += b) if (!thu.includes(i)) thu.push(i); let j = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (j < thu.length) await lay(thu[j++]).catch(() => {}); })); })();
  addEventListener('resize', () => ve(true)); return { phim: true, dat(x) { k = x; ve(); }, tat() {} };
}
