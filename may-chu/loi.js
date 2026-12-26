// The logic behind /api, free of the host so it can be tested on its own. store: see kho.js.
export const J = (x, ma = 200, h = {}) => new Response(JSON.stringify(x), { status: ma, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } }), loi = (ma, t) => J({ loi: t }, ma);
export const MA = /^[a-z0-9][a-z0-9-]{1,59}$/, chu = (x, n) => (typeof x === 'string' ? x : '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const TRUONG = { ghe: 60, 'vo-kich': 120, 'cach-gap': 120, 'cam-xuc': 300, 'cau-thoai': 600, 'phan-hoi': 6000, ten: 120, vai: 120, 'dong-y-trich-dan': 20 };
/** keep one verified form submission; anything beyond the known fields (address of the sender included) is dropped */
export async function nhanPhieu(store, data, id = crypto.randomUUID(), luc = new Date()) {
  const p = {}; for (const [k, n] of Object.entries(TRUONG)) { const v = Array.isArray(data?.[k]) ? data[k].join(', ') : data?.[k]; if (v) p[k] = chu(String(v), n); }
  if (!p['phan-hoi']) return null; const khoa = `ph/${luc.toISOString().replace(/[:.]/g, '-')}-${id.slice(0, 8)}`; await store.set(khoa, { ...p, luc: luc.toISOString(), daDoc: false, ghiChu: '' }); return khoa;
}
const NANG = ['canh', 'trailer', 'trich'];
/** the request comes from a page of this very site */
export const cungNoi = req => { const o = req.headers.get('origin'); try { return !o || new URL(o).host === new URL(req.url).host; } catch { return false; } };
const tomTat = V => V.an ? { id: V.id, an: true } : { id: V.id, ten: V.ten, nam: V.nam, tomTat: V.tomTat, cau: V.cau, thuTu: V.thuTu, ...(V.anhBia ? { anhBia: V.anhBia } : {}) };
/** public: GET /api/kich, /api/kich/:id */
export async function congKhai(req, store) {
  const id = new URL(req.url).pathname.replace(/^\/api\/kich\/?/, ''), h = { 'Cache-Control': 'no-cache' };
  if (req.method !== 'GET') return loi(405, 'Chỉ đọc'); if (!id) return J((await store.tatCa('vo/', NANG)).map(x => tomTat(x[1])), 200, h);
  if (!MA.test(id)) return loi(400, 'Mã vở không hợp lệ'); const V = await store.get('vo/' + id); return V ? J(V.an ? { id, an: true } : V, 200, h) : loi(404, 'Chưa có bản sửa');
}
export function kiemVo(V) {
  if (!V || typeof V !== 'object' || !MA.test(V.id || '')) return 'Mã vở chỉ gồm chữ thường không dấu, số và gạch nối.'; if (!chu(V.ten, 160)) return 'Vở kịch cần có tên.'; if (!['hop', 'coi'].includes(V.boi)) return 'Chưa chọn bối cảnh.'; if (!Array.isArray(V.canh) || V.canh.length > 12) return 'Danh sách cảnh không hợp lệ.';
  for (const K of [...V.canh, ...(V.trailer ? [V.trailer] : [])]) { if (!K || !MA.test(K.id || '') || !(K.giay >= 4 && K.giay <= 180) || !Array.isArray(K.nguoi) || K.nguoi.length > 8 || !Array.isArray(K.may) || !K.may.length || !Array.isArray(K.den) || K.den.length > 5) return `Cảnh “${chu(K?.ten, 80) || '?'}” còn thiếu phần cần thiết.`; if (K.nguoi.some(n => !/^[A-Za-z]{2,20}$/.test(n?.ai || '') || !Array.isArray(n.buoc) || !n.buoc.length)) return `Cảnh “${chu(K.ten, 80)}” có nhân vật chưa đủ dữ liệu.`; }
  if (V.anhBia && !/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(V.anhBia)) return 'Ảnh bìa không hợp lệ.'; return '';
}
const LON = 900_000;
/** admin: /api/quan-tri/... ; nguoi: signed-in user or null; layKho opens the store once the caller is let in */
export async function quanTri(req, layKho, nguoi) {
  const u = new URL(req.url), D = u.pathname.replace(/^\/api\/quan-tri\/?/, '').split('/').map(decodeURIComponent), ghi = req.method !== 'GET';
  if (!nguoi) return loi(401, 'Bạn cần đăng nhập.'); if (!nguoi.roles?.includes('admin')) return loi(403, 'Tài khoản này chưa được cấp quyền quản trị.');
  if (ghi) { if (!cungNoi(req) || req.headers.get('x-quan-tri') !== '1') return loi(403, 'Yêu cầu không hợp lệ.'); }
  let b = null; if (ghi && req.method !== 'DELETE') { const t = await req.text(); if (t.length > LON) return loi(413, 'Nội dung quá lớn (tối đa 900 KB).'); try { b = JSON.parse(t); } catch { return loi(400, 'Dữ liệu gửi lên bị hỏng.'); } }
  const store = await layKho();
  if (D[0] === 'phan-hoi') {
    if (!ghi) { return J((await store.tatCa('ph/')).map(([k, v]) => ({ khoa: k.slice(3), ...v }))); }
    if (!/^[0-9TZ-]{20,30}-[0-9a-f]{8}$/.test(D[1] || '')) return loi(400, 'Mã phản hồi không hợp lệ.'); const k = 'ph/' + D[1], v = await store.get(k); if (!v) return loi(404, 'Phản hồi này không còn.');
    if (req.method === 'DELETE') { await store.delete(k); return J({ xong: true }); } if (req.method === 'PATCH') { if ('daDoc' in b) v.daDoc = !!b.daDoc; if ('ghiChu' in b) v.ghiChu = chu(b.ghiChu, 2000); await store.set(k, v); return J({ khoa: D[1], ...v }); }
  }
  if (D[0] === 'vo') {
    if (!ghi && !D[1]) return J((await store.tatCa('vo/', NANG)).map(x => tomLuu(x[1])));
    if (D[1] === 'thu-tu' && req.method === 'PUT') { if (!Array.isArray(b) || b.length > 200 || b.some(x => !MA.test(x))) return loi(400, 'Thứ tự không hợp lệ.'); const co = new Set((await store.tatCa('vo/', NANG)).map(x => x[1].id)); if (b.some(x => !co.has(x))) return loi(409, 'Có vở chưa được lưu, hãy tải lại trang.'); await store.xep(b); return J({ xong: true }); }
    if (!MA.test(D[1] || '')) return loi(400, 'Mã vở không hợp lệ.'); const k = 'vo/' + D[1], cu = await store.get(k);
    if (!ghi) return cu ? J(cu) : loi(404, 'Chưa có bản sửa.'); if (req.method === 'DELETE') { await store.delete(k); return J({ xong: true }); }
    if (req.method === 'PUT') { if (b.id !== D[1]) return loi(400, 'Mã vở không khớp.'); const s = kiemVo(b); if (s) return loi(400, s); if (cu && b.ban !== cu.ban) return loi(409, 'Vở này vừa được sửa ở nơi khác. Hãy tải lại trang để lấy bản mới.'); const V = { ...b, ten: chu(b.ten, 160), tomTat: chu(b.tomTat, 1200), cau: chu(b.cau, 400), an: !!b.an, ban: (cu?.ban || 0) + 1, sua: new Date().toISOString() }; await store.set(k, V); return J(V); }
  }
  return loi(404, 'Không có mục này.');
}
const tomLuu = ({ id, ten, nam, tomTat, cau, thuTu, an, anhBia, sua }) => ({ id, ten, nam, tomTat, cau, thuTu, an: !!an, anhBia, sua });
