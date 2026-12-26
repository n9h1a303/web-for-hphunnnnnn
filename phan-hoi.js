// Reader feedback: pick a seat, fill the slip, send through Netlify Forms. Says plainly when something was not sent.
const $ = s => document.querySelector(s), f = $('#phieu'), tin = $('#tin'), KHO = 'phan-hoi-cua-toi';
const HANG = [9, 11, 13, 13, 15], ghe = $('#ghe'); HANG.forEach((n, h) => { const d = document.createElement('div'); d.className = 'hang'; for (let i = 1; i <= n; i++) { const l = document.createElement('label'), r = document.createElement('input'), s = document.createElement('span'), ten = `Hàng ${'ABCDE'[h]}, ghế ${i}`; r.type = 'radio'; r.name = 'ghe'; r.value = ten; s.className = 'an'; s.textContent = ten; const x = (i - (n + 1) / 2) / 8; l.style.setProperty('--x', x.toFixed(3)); l.append(r, s); d.append(l); } ghe.append(d); });
ghe.addEventListener('change', e => { $('#cho').textContent = 'Chỗ của bạn: ' + e.target.value.replace('Hàng', 'hàng') + '.'; $('.phong').classList.add('co-cho'); });
const doc = () => { try { return JSON.parse(localStorage.getItem(KHO)) || []; } catch { return []; } }, luu = L => { try { localStorage.setItem(KHO, JSON.stringify(L)); return true; } catch { return false; } };
function ve() { const L = doc(), u = $('#cua-ban ul'); u.replaceChildren(...L.map(o => { const li = document.createElement('li'), p = document.createElement('p'), s = document.createElement('small'); p.textContent = o.loi; s.textContent = [o.vo, o.ghe, o.ngay, o.gui ? 'đã gửi' : 'chưa gửi được'].filter(Boolean).join(' · '); li.append(p, s); return li; })); $('#cua-ban').hidden = !L.length; }
f.addEventListener('submit', async e => {
  e.preventDefault(); const nut = $('.gui'), d = new FormData(f); nut.disabled = true; tin.className = ''; tin.textContent = 'Đang gửi…'; let gui = false;
  const b = new URLSearchParams(); const cx = d.getAll('cam-xuc'); for (const [k, v] of d) if (k !== 'cam-xuc') b.append(k, v); b.append('cam-xuc', cx.join(', '));
  try { gui = (await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: b.toString() })).ok; } catch { }
  const giu = luu([{ loi: d.get('phan-hoi'), vo: d.get('vo-kich'), ghe: d.get('ghe'), ngay: new Date().toLocaleDateString('vi-VN'), gui }, ...doc()].slice(0, 20)); nut.disabled = false; ve();
  if (gui) { tin.className = 'duoc'; tin.textContent = 'Đã gửi. Cảm ơn bạn đã ngồi lại với vở kịch.'; f.reset(); $('.phong').classList.remove('co-cho'); $('#cho').textContent = 'Bạn chưa chọn ghế. Có thể bỏ qua bước này.'; }
  else { tin.className = 'loi'; tin.textContent = 'Chưa gửi được phản hồi' + (giu ? ', nhưng bản viết đã được giữ trên máy này. ' : '. Phần bạn viết vẫn còn trong phiếu. ') + 'Hãy kiểm tra mạng rồi bấm gửi lại.'; }
});
$('#xoa').addEventListener('click', () => { if (confirm('Xóa các phản hồi đã lưu trên máy này? Phản hồi đã gửi đi không bị ảnh hưởng.')) { try { localStorage.removeItem(KHO); } catch { } ve(); } }); ve();
