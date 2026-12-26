// The logic behind /api, free of Netlify so it can be tested on its own. store: get/set/delete/list over JSON.
const J = (x, ma = 200, h = {}) => new Response(JSON.stringify(x), { status: ma, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } }), loi = (ma, t) => J({ loi: t }, ma);
export const MA = /^[a-z0-9][a-z0-9-]{1,59}$/, chu = (x, n) => (typeof x === 'string' ? x : '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const TRUONG = { ghe: 60, 'vo-kich': 120, 'cach-gap': 120, 'cam-xuc': 300, 'cau-thoai': 600, 'phan-hoi': 6000, ten: 120, vai: 120, 'dong-y-trich-dan': 20 };
/** keep one verified form submission; anything beyond the known fields (address of the sender included) is dropped */
export async function nhanPhieu(store, data, id = crypto.randomUUID(), luc = new Date()) {
  const p = {}; for (const [k, n] of Object.entries(TRUONG)) { const v = Array.isArray(data?.[k]) ? data[k].join(', ') : data?.[k]; if (v) p[k] = chu(String(v), n); }
  if (!p['phan-hoi']) return null; const khoa = `ph/${luc.toISOString().replace(/[:.]/g, '-')}-${id.slice(0, 8)}`; await store.set(khoa, { ...p, luc: luc.toISOString(), daDoc: false, ghiChu: '' }); return khoa;
}
const tomTat = V => V.an ? { id: V.id, an: true } : { id: V.id, ten: V.ten, nam: V.nam, tomTat: V.tomTat, cau: V.cau, thuTu: V.thuTu, ...(V.anhBia ? { anhBia: V.anhBia } : {}) };
/** public: GET /api/kich, /api/kich/:id */
export async function congKhai(req, store) {
  const id = new URL(req.url).pathname.replace(/^\/api\/kich\/?/, ''), h = { 'Cache-Control': 'public, max-age=0, must-revalidate', 'Netlify-CDN-Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600' };
  if (req.method !== 'GET') return loi(405, 'Chỉ đọc'); if (!id) return J(((await store.get('muc-luc')) || []).map(tomTat), 200, h);
  if (!MA.test(id)) return loi(400, 'Mã vở không hợp lệ'); const V = await store.get('vo/' + id); return V ? J(V.an ? { id, an: true } : V, 200, h) : loi(404, 'Chưa có bản sửa');
}
export function kiemVo(V) {
  if (!V || typeof V !== 'object' || !MA.test(V.id || '')) return 'Mã vở chỉ gồm chữ thường không dấu, số và gạch nối.'; if (!chu(V.ten, 160)) return 'Vở kịch cần có tên.'; if (!['hop', 'coi'].includes(V.boi)) return 'Chưa chọn bối cảnh.'; if (!Array.isArray(V.canh) || V.canh.length > 12) return 'Danh sách cảnh không hợp lệ.';
  for (const K of [...V.canh, ...(V.trailer ? [V.trailer] : [])]) { if (!K || !MA.test(K.id || '') || !(K.giay >= 4 && K.giay <= 180) || !Array.isArray(K.nguoi) || K.nguoi.length > 8 || !Array.isArray(K.may) || !K.may.length || !Array.isArray(K.den) || K.den.length > 5) return `Cảnh “${chu(K?.ten, 80) || '?'}” còn thiếu phần cần thiết.`; if (K.nguoi.some(n => !/^[A-Za-z]{2,20}$/.test(n?.ai || '') || !Array.isArray(n.buoc) || !n.buoc.length)) return `Cảnh “${chu(K.ten, 80)}” có nhân vật chưa đủ dữ liệu.`; }
  if (V.anhBia && !/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(V.anhBia)) return 'Ảnh bìa không hợp lệ.'; return '';
}
const LON = 900_000;
/** admin: /api/quan-tri/... ; nguoi: signed-in user or null */
export async function quanTri(req, store, nguoi) {
  const u = new URL(req.url), D = u.pathname.replace(/^\/api\/quan-tri\/?/, '').split('/').map(decodeURIComponent), ghi = req.method !== 'GET';
  if (!nguoi) return loi(401, 'Bạn cần đăng nhập.'); if (!nguoi.roles?.includes('admin')) return loi(403, 'Tài khoản này chưa được cấp quyền quản trị.');
  if (ghi) { const o = req.headers.get('origin'); if ((o && new URL(o).host !== u.host) || req.headers.get('x-quan-tri') !== '1') return loi(403, 'Yêu cầu không hợp lệ.'); }
  let b = null; if (ghi && req.method !== 'DELETE') { const t = await req.text(); if (t.length > LON) return loi(413, 'Nội dung quá lớn (tối đa 900 KB).'); try { b = JSON.parse(t); } catch { return loi(400, 'Dữ liệu gửi lên bị hỏng.'); } }
  if (D[0] === 'phan-hoi') {
    if (!ghi) { const L = await store.list('ph/'), R = []; for (let i = 0; i < L.length; i += 40) R.push(...await Promise.all(L.slice(i, i + 40).map(async k => { const v = await store.get(k); return v && { khoa: k.slice(3), ...v }; }))); return J(R.filter(Boolean).sort((x, y) => x.luc < y.luc ? 1 : -1)); }
    if (!/^[0-9TZ-]{20,30}-[0-9a-f]{8}$/.test(D[1] || '')) return loi(400, 'Mã phản hồi không hợp lệ.'); const k = 'ph/' + D[1], v = await store.get(k); if (!v) return loi(404, 'Phản hồi này không còn.');
    if (req.method === 'DELETE') { await store.delete(k); return J({ xong: true }); } if (req.method === 'PATCH') { if ('daDoc' in b) v.daDoc = !!b.daDoc; if ('ghiChu' in b) v.ghiChu = chu(b.ghiChu, 2000); await store.set(k, v); return J({ khoa: D[1], ...v }); }
  }
  if (D[0] === 'vo') {
    const ml = (await store.get('muc-luc')) || []; if (!ghi && !D[1]) return J(ml);
    if (D[1] === 'thu-tu' && req.method === 'PUT') { if (!Array.isArray(b) || b.some(x => !MA.test(x))) return loi(400, 'Thứ tự không hợp lệ.'); const V = await Promise.all(b.map(i => store.get('vo/' + i))); if (V.some(x => !x)) return loi(409, 'Có vở chưa được lưu, hãy tải lại trang.'); await Promise.all(V.map((x, i) => store.set('vo/' + x.id, { ...x, thuTu: i + 1 }))); const m = V.map((x, i) => tomLuu({ ...x, thuTu: i + 1 })); await store.set('muc-luc', [...m, ...ml.filter(x => !b.includes(x.id))]); return J({ xong: true }); }
    if (!MA.test(D[1] || '')) return loi(400, 'Mã vở không hợp lệ.'); const k = 'vo/' + D[1], cu = await store.get(k);
    if (!ghi) return cu ? J(cu) : loi(404, 'Chưa có bản sửa.'); if (req.method === 'DELETE') { await store.delete(k); await store.set('muc-luc', ml.filter(x => x.id !== D[1])); return J({ xong: true }); }
    if (req.method === 'PUT') { if (b.id !== D[1]) return loi(400, 'Mã vở không khớp.'); const s = kiemVo(b); if (s) return loi(400, s); if (cu && b.ban !== cu.ban) return loi(409, 'Vở này vừa được sửa ở nơi khác. Hãy tải lại trang để lấy bản mới.'); const V = { ...b, ten: chu(b.ten, 160), tomTat: chu(b.tomTat, 1200), cau: chu(b.cau, 400), an: !!b.an, ban: (cu?.ban || 0) + 1, sua: new Date().toISOString() }; await store.set(k, V); await store.set('muc-luc', [...ml.filter(x => x.id !== V.id), tomLuu(V)]); return J(V); }
  }
  return loi(404, 'Không có mục này.');
}
const tomLuu = ({ id, ten, nam, tomTat, cau, thuTu, an, anhBia, sua }) => ({ id, ten, nam, tomTat, cau, thuTu, an: !!an, anhBia, sua });
