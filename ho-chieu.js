// Stage passport: which of the four stamps this browser has earned, and when.
const KHO = 'kich-lqv-ho-chieu'; let nho = null;
export const DAU = [
  { id: 'ho-so', ten: 'Người đọc hồ sơ', viec: 'Đọc hồ sơ tác giả và bản dựng', href: 'tu-lieu.html#ho-so' },
  { id: 'diem-khac', ten: 'Con mắt tinh tường', viec: 'Tìm khác biệt trong một đoạn kịch', href: '#so' },
  { id: 'doi-chieu', ten: 'Nhà phê bình tập sự', viec: 'Chép một trang đối chiếu của bạn', href: '#chep' },
  { id: 'quiz', ten: 'Người giữ ký ức', viec: 'Trả lời đủ năm câu hỏi', href: '#trac-nghiem' }
];
/** {id: date} */
export function daCo() {
  if (!nho) nho = {};
  try { const o = JSON.parse(localStorage.getItem(KHO)); if (Array.isArray(o)) o.forEach(i => nho[i] ??= ''); else if (o) Object.assign(nho, o); } catch {}
  return nho;
}
export function dongDau(id) {
  if (id in daCo()) return false;
  nho[id] = new Date().toLocaleDateString('vi-VN'); try { localStorage.setItem(KHO, JSON.stringify(nho)); } catch {}
  return true;
}
