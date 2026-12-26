// Cloudflare Worker: serves /api/*; every other address is a plain file (see wrangler.jsonc, .assetsignore).
import { congKhai, quanTri, nhanPhieu, J, loi, cungNoi } from './loi.js';
import { kho } from './kho.js';
import { aiDo, dungMat, duMat, moPhien, xoaPhien } from './phien.js';
const han = async (r, req) => !r || (await r.limit({ key: req.headers.get('cf-connecting-ip') || 'khong-ro' })).success;
async function api(req, env) {
  const d = new URL(req.url).pathname, mk = env.QUAN_TRI_MAT_KHAU;
  if (d === '/api/kich' || d.startsWith('/api/kich/')) return congKhai(req, await kho(env.DB));
  if (d.startsWith('/api/quan-tri/')) return quanTri(req, () => kho(env.DB), await aiDo(req, mk));
  if (d === '/api/ai') return J({ vao: !!await aiDo(req, mk) });
  if (req.method !== 'POST') return loi(405, 'Không đọc được theo cách này.'); if (!cungNoi(req)) return loi(403, 'Yêu cầu không hợp lệ.');
  if (d === '/api/ra') return J({ xong: true }, 200, { 'Set-Cookie': xoaPhien });
  if (d === '/api/vao') {
    if (!duMat(mk)) return loi(503, mk ? 'Đã nhận được mật khẩu trên Cloudflare, nhưng nó ngắn hơn 12 ký tự. Hãy đặt mật khẩu dài hơn.' : 'Web chưa nhận được secret QUAN_TRI_MAT_KHAU từ Cloudflare.'); if (!await han(env.HAN_VAO, req)) return loi(429, 'Bạn thử quá nhiều lần. Chờ một phút rồi thử lại.');
    const t = await req.text(); let thu = ''; try { if (t.length < 2000) thu = String(JSON.parse(t).mk ?? ''); } catch { } return await dungMat(mk, thu) ? J({ vao: true }, 200, { 'Set-Cookie': await moPhien(mk) }) : loi(401, 'Mật khẩu chưa đúng.');
  }
  if (d === '/api/phan-hoi') {
    if (!await han(env.HAN_GUI, req)) return loi(429, 'Bạn gửi hơi nhanh. Chờ một phút rồi gửi lại.'); const t = await req.text(); if (t.length > 60_000) return loi(413, 'Phản hồi quá dài.');
    const b = Object.fromEntries(new URLSearchParams(t)); if (b['dung-dien']) return J({ xong: true }); return await nhanPhieu(await kho(env.DB), b) ? J({ xong: true }) : loi(400, 'Phản hồi đang để trống.');
  }
  return loi(404, 'Không có mục này.');
}
export default { async fetch(req, env) {
  if (!new URL(req.url).pathname.startsWith('/api/')) return new Response('<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Không tìm thấy trang</title><body style="font:1.1rem/1.6 sans-serif;background:#100b09;color:#f4e8cf;padding:12vh 8vw"><h1>Không tìm thấy trang này</h1><p><a style="color:inherit" href="/">Về trang chủ</a></p>', { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  try { return await api(req, env); } catch (e) { console.error(e); return loi(500, 'Máy chủ gặp lỗi. Bạn thử lại sau ít phút.'); }
} };
