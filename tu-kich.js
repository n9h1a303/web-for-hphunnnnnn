// The shelf of plays: a row per play, its curtain lifting on hover.
import { mucLuc } from './man-dien.js';
const ds = document.getElementById('ds'), tinh = matchMedia('(prefers-reduced-motion: reduce)').matches, e = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
try {
  const L = await mucLuc(); if (!L.length) ds.append(e('p', 'trong', 'Chưa có vở nào trong tủ.'));
  for (const v of L) {
    const a = e('a', 'tap'); a.href = 'vo.html?id=' + encodeURIComponent(v.id); const h = e('div', 'tap-hinh'), im = e('img'); im.alt = ''; im.loading = 'lazy'; im.src = v.anhBia || `images/dien/${v.id}-trailer.webp`; im.onerror = () => im.remove(); h.append(im);
    if (v.doiChieu && !tinh) { const p = e('video'); Object.assign(p, { muted: true, loop: true, playsInline: true, preload: 'none' }); p.src = `images/dien/${v.id}.mp4`; h.append(p); const vao = () => p.play().then(() => a.classList.add('chay')).catch(() => {}), ra = () => { p.pause(); a.classList.remove('chay'); }; a.addEventListener('pointerenter', vao); a.addEventListener('pointerleave', ra); a.addEventListener('focus', vao); a.addEventListener('blur', ra); }
    const t = e('div', 'tap-chu'), h2 = e('h2', '', v.ten); if (v.nam) h2.append(' ', e('small', '', v.nam)); t.append(h2, e('p', '', v.tomTat || '')); if (v.cau) t.append(e('blockquote', '', `“${v.cau}”`)); t.append(e('span', 'di', 'Xem trích diễn')); a.append(h, t); ds.append(a);
  }
} catch { ds.append(e('p', 'trong', 'Chưa tải được danh sách. Bạn kiểm tra mạng rồi mở lại trang nhé.')); }
