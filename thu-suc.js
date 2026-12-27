// The prompt book: script page | stage page. The reader marks what the stage changed, then sees the answer.
import { DAU, daCo, dongDau } from './ho-chieu.js?v=1';
const $ = s => document.querySelector(s), KHO = 'kich-lqv-tu-doi-chieu', LOAI = { 'giữ': 'giu', 'đổi': 'doi', 'cắt': 'cat', 'thêm': 'them' }, TEN = { giu: 'Giữ', doi: 'Đổi', cat: 'Cắt', them: 'Thêm' };
const e = (t, c, x, ...con) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; n.append(...con); return n; };
const nut = (x, f, c) => { const b = e('button', c, x); b.type = 'button'; b.addEventListener('click', f); return b; };

/* The six passages of "Văn bản và sân khấu", cut into details. Right-hand text describes this site's own staging. */
const MAU = [
  { ten: 'Không gian ba cõi', vo: 'coi-nho', anh: 'coi-nho-1', dong: [
    ['doi', 'Một khoảng không gian mơ hồ, không rõ ngày hay đêm.', 'Phía trước sáng vàng ấm, phía sau xanh lam mờ, ngăn nhau bằng một tấm màn voan.'],
    ['giu', 'Phía trước là nơi đi lại vội vã của người đang sống.', 'Người sống di chuyển nhanh ở tiền sân khấu.'],
    ['giu', 'Phía sau cao hơn một bậc là vùng sáng dịu, nơi những người đã khuất lặng lẽ nhìn về trần thế.', 'Nền phía sau nâng cao một bậc; nhân vật Cõi Nhớ đứng tĩnh tại ở đó.'],
    ['them', '', 'Tiếng bước chân ồn ã chuyển dần sang tiếng nhạc nền thưa thớt.']] },
  { ten: 'Lời thoại triết lý', vo: 'coi-nho', anh: 'coi-nho-2', dong: [
    ['giu', 'Nhà văn: “Ta cứ ngỡ chết là hết. Không phải đâu… Con người ta tồn tại ở ba cõi.”', 'Nhà văn nói câu ấy bằng nhịp chậm, mắt hướng xuống khán đài.'],
    ['them', '', 'Các nhân vật cõi trần đóng băng chuyển động.'],
    ['them', '', 'Đèn toàn rạp thu hẹp, chỉ còn luồng sáng dịu rọi vào gương mặt Nhà văn.']] },
  { ten: 'Khoảng lặng ánh sáng', vo: 'coi-nho', anh: 'coi-nho-3', dong: [
    ['giu', 'Ánh sáng cõi trần thu hẹp dần.', 'Đèn hậu cảnh giảm dần trong 5–6 giây.'],
    ['giu', 'Chỉ còn vệt sáng ấm rọi thẳng vào khuôn mặt người đang sống lặng im.', 'Một vệt sáng nhỏ ở lại với Bích, đứng một mình ở tiền sân khấu.'],
    ['them', '', 'Nhân vật Cõi Nhớ lùi vào bóng mờ phía sau màn voan.'],
    ['them', '', 'Tiếng đồng hồ tích tắc vang lên chậm rãi rồi tắt hẳn.']] },
  { ten: 'Chiếc bàn họp', vo: 'toi-chung-ta', anh: 'toi-chung-ta-1', dong: [
    ['giu', 'Một chiếc bàn gỗ dài chia đôi căn phòng.', 'Chiếc bàn họp chạy ngang sân khấu như một ranh giới.'],
    ['giu', 'Nguyễn Chính và Trương ngồi ngay ngắn bên chồng sổ sách.', 'Phe bảo thủ ngồi cố định sau chồng hồ sơ giấy tờ.'],
    ['giu', 'Hoàng Việt đứng trước bản vẽ phương án sản xuất mới.', 'Hoàng Việt đứng tự do trước sơ đồ sản xuất.'],
    ['them', '', 'Đèn bàn nghiêm nghị phía Nguyễn Chính, vùng sáng rộng hơn phía Hoàng Việt.']] },
  { ten: 'Tuyên ngôn Đổi Mới', vo: 'toi-chung-ta', anh: 'toi-chung-ta-2', dong: [
    ['doi', 'Hoàng Việt: “Không thể cứ nhân danh một cái ‘chúng ta’ trừu tượng để bỏ mặc từng con người cụ thể!”', 'Lời Hoàng Việt và Nguyễn Chính ngắt nhau liên tiếp, nhịp đối đáp dồn dập.'],
    ['giu', 'Hoàng Việt bước vòng qua mép bàn họp, tiến thẳng ra khoảng trống phía trước.', 'Hoàng Việt rời chỗ, vòng qua mép bàn, đi về phía khán đài.'],
    ['them', '', 'Đèn rọi góc chéo mạnh lên, làm nổi khối gương mặt và cử chỉ.']] },
  { ten: 'Kỹ sư Lê Sơn', vo: 'toi-chung-ta', anh: 'toi-chung-ta-3', dong: [
    ['giu', 'Lê Sơn rời ghế góc phòng, bước sang đứng cạnh Hoàng Việt trước sơ đồ sản xuất.', 'Lê Sơn đi cắt ngang sân khấu sang đứng cùng Hoàng Việt.'],
    ['them', '', 'Vùng sáng mở rộng dần, bao trùm phía những người đổi mới.'],
    ['them', '', 'Tiếng máy xưởng ở hậu trường vang lên đều đặn, khỏe khoắn hơn.']] }
].map(c => ({ ...c, dong: c.dong.map(([loai, kich, dien]) => ({ loai, kich, dien, ghi: '' })) }));
const TENVO = { 'coi-nho': 'Người trong cõi nhớ', 'toi-chung-ta': 'Tôi và chúng ta' };

/* ---- own pages, kept as plain text so the whole table can be pasted or copied out ---- */
let vanBan = ''; try { vanBan = localStorage.getItem(KHO) || ''; } catch {}
function doc(vb) {
  const C = [], loi = []; let d;
  vb.split(/\r?\n/).forEach((x, i) => {
    x = x.trim(); if (!x) return; if (x[0] === '#') { C.push(d = { ten: x.replace(/^#+\s*/, '') || `Đoạn ${C.length + 1}`, dong: [] }); return; }
    const [n, kich = '', dien = '', ...g] = x.split('|').map(s => s.trim()), loai = LOAI[n.toLowerCase().normalize('NFC')];
    if (!loai || (!kich && loai !== 'them') || (!dien && loai !== 'cat')) return loi.push(i + 1); if (!d) C.push(d = { ten: 'Đoạn 1', dong: [] });
    d.dong.push({ loai, kich: loai === 'them' ? '' : kich, dien: loai === 'cat' ? '' : dien, ghi: g.join(' | ') });
  });
  return { C: C.filter(c => c.dong.length), loi };
}
let rieng = doc(vanBan).C, dang = 0, che = 'tim', danh = new Set(), cham = false; const tat = () => [...MAU, ...rieng];
function luu(vb) { vanBan = vb; rieng = doc(vb).C; $('#c-bang').value = vb; try { vb ? localStorage.setItem(KHO, vb) : localStorage.removeItem(KHO); return true; } catch { return false; } }

/* ---- the open book ---- */
const tron = n => { const s = (n * 7 + 3) % 5; return (a, b) => ((a * 3 + s) % 7) - ((b * 3 + s) % 7) || a - b; }; // stage lines in another order than the script, the same every time
function mo(i, giuChe) { dang = i; danh = new Set(); cham = false; if (!giuChe) che = 'tim'; ve(); }
function ve() {
  const T = tat(), c = T[dang] || T[dang = 0], tim = che === 'tim', M = [];
  for (const v of ['coi-nho', 'toi-chung-ta', undefined]) { const L = T.map((x, i) => [x, i]).filter(([x]) => x.vo === v); if (!L.length) continue; const g = e('div'); g.append(e('b', '', v ? TENVO[v] : 'Trang của bạn')); for (const [x, i] of L) { const b = nut(x.ten, () => { mo(i, true); $('#so-muc [aria-pressed=true]').focus({ preventScroll: true }); }); b.setAttribute('aria-pressed', i === dang); g.append(b); } M.push(g); }
  $('#so-muc').replaceChildren(...M); document.querySelectorAll('.so-che button').forEach(b => b.setAttribute('aria-pressed', b.dataset.che === che));
  const trai = e('div', 'tr-giay'), phai = e('div', 'tr-san'), S = $('#so-mo'); S.className = 'so-mo ' + che; trai.append(e('p', 'ten-doan', c.ten), e('h3', '', 'Trong kịch bản')); phai.append(e('h3', '', 'Trên sân khấu'));
  if (c.anh) { const a = e('a', 'so-anh'), im = e('img'); im.src = `images/dien/${c.anh}.webp`; im.alt = ''; im.width = 960; im.height = 540; a.href = `doi-chieu.html?vo=${c.vo}#${c.anh}`; a.append(im, e('span', '', 'Xem cảnh này diễn')); phai.append(a); }
  if (tim) {
    const dong = (d, i, ben) => { const k = ben + i, la = ben === 't' ? d.loai === 'cat' : d.loai !== 'giu', b = nut(ben === 't' ? d.kich : d.dien, () => { if (cham) return; danh.has(k) ? danh.delete(k) : danh.add(k); b.setAttribute('aria-pressed', danh.has(k)); }, 'but'); b.setAttribute('aria-pressed', danh.has(k)); if (cham) { b.setAttribute('aria-disabled', 'true'); b.classList.add(danh.has(k) === la ? 'dung' : 'sai'); b.append(e('small', d.loai, `${danh.has(k) === la ? 'Đúng' : 'Chưa đúng'}: ${ben === 't' && d.loai !== 'cat' ? 'không bị cắt' : { giu: 'giữ như kịch bản', doi: 'đã đổi', cat: 'bị cắt', them: 'sân khấu thêm' }[d.loai]}`)); } return b; };
    c.dong.forEach((d, i) => d.kich && trai.append(dong(d, i, 't'))); c.dong.map((d, i) => i).filter(i => c.dong[i].dien).sort(tron(dang)).forEach(i => phai.append(dong(c.dong[i], i, 'p')));
    S.replaceChildren(trai, phai);
  } else {
    const L = c.dong.map(d => { const r = e('div', 'dong ' + d.loai); r.append(e('p', 'kich', d.kich || 'Kịch bản không có'), e('b', 'dau-but', TEN[d.loai]), e('p', 'dien', d.dien || 'Không diễn')); if (!d.kich) r.firstChild.classList.add('trong'); if (!d.dien) r.lastChild.classList.add('trong'); if (d.ghi) r.append(e('p', 'ghi-chu', d.ghi)); return r; });
    S.replaceChildren(trai, phai, ...L);
  }
  const coCat = c.dong.some(d => d.loai === 'cat');
  $('#so-tin').textContent = !tim ? (c.vo ? 'Trang phải mô tả bản dựng 3D minh họa của trang web này, không phải vở diễn của đoàn kịch.' : '') : cham ? diem(c) : `Ở trang phải, đánh dấu những chi tiết sân khấu đã đổi hoặc thêm.${coCat ? ' Ở trang trái, gạch những dòng bị cắt.' : ''}`;
  $('#so-nut').replaceChildren(...!tim ? [] : cham ? [nut('Xem đáp án đối chiếu', () => doiChe('xem'), 'chinh'), nut('Làm lại', () => mo(dang), 'phu')] : [nut('Kiểm tra', () => { cham = true; ve(); $('#so-nut button').focus({ preventScroll: true }); thuong('diem-khac'); }, 'chinh')]);
}
function diem(c) { let d = 0, n = 0; c.dong.forEach((x, i) => { if (x.kich) { n++; d += danh.has('t' + i) === (x.loai === 'cat'); } if (x.dien) { n++; d += danh.has('p' + i) === (x.loai !== 'giu'); } }); return d === n ? `Bạn đúng cả ${n} chi tiết.` : `Bạn đúng ${d} trên ${n} chi tiết.`; }
function doiChe(k) { che = k; ve(); } document.querySelectorAll('.so-che button').forEach(b => b.addEventListener('click', () => doiChe(b.dataset.che)));

/* ---- writing own pages ---- */
const F = $('#chep-dong'), tin = $('#c-tin'), sach = s => s.replace(/\s*\|\s*/g, ' / ').replace(/\s+/g, ' ').trim();
const theoLoai = () => { const l = F.loai.value; $('#o-kich').hidden = l === 'them'; $('#o-dien').hidden = l === 'cat'; $('#c-kich').required = l !== 'them'; $('#c-dien').required = l !== 'cat'; }; F.addEventListener('change', theoLoai); theoLoai();
const moRieng = i => { mo(MAU.length + i); che = 'xem'; ve(); };
F.addEventListener('submit', ev => {
  ev.preventDefault(); const l = F.loai.value, ten = sach($('#c-ten').value).replace(/^#+\s*/, ''), kich = l === 'them' ? '' : sach($('#c-kich').value), dien = l === 'cat' ? '' : sach($('#c-dien').value); if (!ten || (l !== 'them' && !kich) || (l !== 'cat' && !dien)) { tin.textContent = 'Còn thiếu nội dung. Hãy điền đủ các ô rồi ghi lại.'; return; }
  const C = rieng.map(c => ({ ...c, dong: [...c.dong] })); let i = C.findIndex(c => c.ten === ten); if (i < 0) i = C.push({ ten, dong: [] }) - 1; C[i].dong.push({ loai: l, kich, dien, ghi: sach($('#c-ghi').value) });
  const nhan = Object.fromEntries(Object.entries(LOAI).map(([a, b]) => [b, a])), ok = luu(C.map(c => [`# ${c.ten}`, ...c.dong.map(d => [nhan[d.loai], d.kich, d.dien, d.ghi].join(' | ').replace(/[ |]+$/, d.dien || d.ghi ? '' : ' | '))].join('\n')).join('\n\n'));
  for (const x of ['kich', 'dien', 'ghi']) $('#c-' + x).value = ''; moRieng(i); tin.replaceChildren(`Đã ghi vào “${ten}”, hiện có ${rieng[i].dong.length} chi tiết. `, Object.assign(e('a', '', 'Mở trang ấy'), { href: '#so' })); if (!ok) tin.append(' Trình duyệt không cho lưu, nên trang này sẽ mất khi bạn đóng tab.'); (l === 'them' ? $('#c-dien') : $('#c-kich')).focus(); thuong('doi-chieu');
});
$('#chep-bang').addEventListener('submit', ev => {
  ev.preventDefault(); const { C, loi } = doc($('#c-bang').value), sai = loi.length ? ` Chưa đọc được dòng ${loi.slice(0, 8).join(', ')}${loi.length > 8 ? '…' : ''}.` : ''; if (!C.length) { tin.textContent = 'Chưa đọc được đoạn nào. Kiểm tra lại dấu | và chữ giữ, đổi, cắt, thêm ở đầu dòng.' + sai; return; }
  const ok = luu($('#c-bang').value); moRieng(0); tin.replaceChildren(`Sổ của bạn có ${C.length} đoạn.${sai} `, Object.assign(e('a', '', 'Mở trang đầu'), { href: '#so' })); if (!ok) tin.append(' Trình duyệt không cho lưu, nên các trang này sẽ mất khi bạn đóng tab.'); thuong('doi-chieu');
});
$('#xoa-so').addEventListener('click', () => { if (!vanBan && !$('#c-bang').value) return; if (!confirm('Xóa mọi trang bạn đã chép trên trình duyệt này?')) return; luu(''); mo(0); tin.textContent = 'Đã xóa các trang của bạn.'; }); $('#c-bang').value = vanBan;

/* ---- five questions, one at a time; each lights a footlight ---- */
const bao = (t, u) => [t, u], HOI = [
  ['Tôi và chúng ta ra đời năm nào?', ['1982', '1984', '1988'], 1, 'Vở ra đời năm 1984 và công diễn lần đầu năm 1985.', bao('Tiền Phong', 'https://tienphong.vn/lam-lai-vo-kich-kinh-dien-toi-va-chung-ta-cua-luu-quang-vu-post1747040.tpo')],
  ['Tại Hội diễn Sân khấu toàn quốc năm 1985, Lưu Quang Vũ có bao nhiêu vở dự thi?', ['4 vở', '8 vở', '12 vở'], 1, 'Tám vở, trong đó sáu vở giành huy chương vàng và hai vở đoạt huy chương bạc.', bao('Thông tấn xã Việt Nam', 'https://nvsk.vnanet.vn/print/nhung-dong-gop-cua-nha-viet-kich-luu-quang-vu-voi-san-khau-duong-dai-124743.vna')],
  ['Kịch bản Tôi và chúng ta dài gần 90 trang. Theo đạo diễn Trung Hiếu, dựng trọn sẽ dài khoảng bao lâu?', ['2 tiếng', '3 tiếng', '4 tiếng'], 2, 'Khoảng 4 tiếng. Để phát trên truyền hình, bản dựng năm 2025 phải cắt xuống không quá 2 tiếng.', bao('Tiền Phong', 'https://tienphong.vn/lam-lai-vo-kich-kinh-dien-toi-va-chung-ta-cua-luu-quang-vu-post1747040.tpo')],
  ['Lưu Quang Vũ mất năm nào?', ['1984', '1985', '1988'], 2, 'Ông mất ngày 29 tháng 8 năm 1988.', bao('Cục Văn thư và Lưu trữ nhà nước', 'https://luutru.gov.vn/cong-bo-gioi-thieu-tai-lieu/doi-net-ve-cuoc-doi-va-tac-pham-cua-nha-viet-kich-luu-quang-vu.htm')],
  ['Nhà hát nào đưa Người trong cõi nhớ trở lại sân khấu năm 2024?', ['Nhà hát Kịch Việt Nam', 'Nhà hát Chèo Việt Nam', 'Nhà hát Múa rối Việt Nam'], 0, 'Nhà hát Kịch Việt Nam diễn vở này cùng Bệnh sĩ trong chương trình Lưu Quang Vũ – Thói đời 2.', bao('Báo Đại Đoàn Kết', 'https://daidoanket.vn/tai-ngo-cac-vo-dien-cua-luu-quang-vu-10286903.html')]
]; let q = 0, tl = [];
function veHoi() {
  const g = $('#cau'), xong = q >= HOI.length, D = HOI.map((h, i) => { const l = e('li', tl[i] == null ? (i === q ? 'dang' : '') : tl[i] === h[2] ? 'sang' : 'tat'); l.append(e('span', 'an', `Câu ${i + 1}: ${tl[i] == null ? 'chưa trả lời' : tl[i] === h[2] ? 'đúng' : 'chưa đúng'}`)); return l; }); $('#den').replaceChildren(...D);
  if (xong) { const d = HOI.filter((h, i) => tl[i] === h[2]).length; g.replaceChildren(e('h3', '', d === 5 ? 'Đèn đã sáng đủ. Mời bạn vào rạp.' : `${d} trên 5 ngọn đèn đã sáng.`), Object.assign(e('div', 'hang-nut'), {}), ); g.lastChild.append(nut('Trả lời lại từ đầu', () => { q = 0; tl = []; veHoi(); g.querySelector('button').focus({ preventScroll: true }); }, 'phu')); const a = e('a', 'di', 'Đọc hồ sơ tác giả và bản dựng'); a.href = 'tu-lieu.html#ho-so'; g.lastChild.append(a); return; }
  const h = HOI[q], da = tl[q] != null, L = e('div', 'lua'); h[1].forEach((x, j) => { const b = nut(x, () => { if (tl[q] != null) return; tl[q] = j; veHoi(); $('#cau .chinh').focus({ preventScroll: true }); if (tl.filter(v => v != null).length === HOI.length) thuong('quiz'); }, da ? (j === h[2] ? 'dung' : j === tl[q] ? 'sai' : 'mo') : ''); if (da) b.setAttribute('aria-disabled', 'true'); L.append(b); });
  g.replaceChildren(e('h3', '', h[0]), L); if (da) { const p = e('p', 'giai', `${tl[q] === h[2] ? 'Đúng.' : 'Chưa đúng.'} ${h[3]} `), a = e('a', '', h[4][0]); a.href = h[4][1]; p.append(a); g.append(p, nut(q < HOI.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả', () => { q++; veHoi(); g.querySelector('button').focus({ preventScroll: true }); }, 'chinh')); }
}

/* ---- passport ---- */
function veDau(moi) { const C = daCo(), n = DAU.filter(d => d.id in C).length; $('#hc-dem').textContent = n === 4 ? 'Bạn đã có đủ bốn con dấu.' : n ? `Đã có ${n} trên 4 con dấu.` : 'Chưa có con dấu nào. Làm xong mỗi việc ở trang bên, bạn được đóng một dấu.'; $('#hc-trang').replaceChildren(...DAU.map(d => { const co = d.id in C, l = e('li', co ? 'co' : ''), o = e('div', 'con-dau ' + d.id + (moi === d.id ? ' moi' : '')); o.append(e('strong', '', d.ten)); if (co && C[d.id]) o.append(e('small', '', C[d.id])); const a = e('a', '', d.viec); a.href = d.href; l.append(o, co ? e('p', '', d.viec) : a); return l; })); }
let hen; function thuong(id) { if (!dongDau(id)) return; veDau(id); const b = $('#bao'), a = e('a', '', 'Xem hộ chiếu'); a.href = '#ho-chieu'; b.replaceChildren(`Đã đóng dấu “${DAU.find(d => d.id === id).ten}”. `, a); b.classList.add('hien'); clearTimeout(hen); hen = setTimeout(() => b.classList.remove('hien'), 6000); }
$('#bao').addEventListener('click', ev => ev.target.closest('a') && $('#bao').classList.remove('hien')); addEventListener('pageshow', () => veDau()); addEventListener('storage', () => veDau());
const xin = new URLSearchParams(location.search).get('doan'), k = MAU.findIndex(m => m.anh === xin); mo(Math.max(0, k)); veHoi(); veDau(); if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
