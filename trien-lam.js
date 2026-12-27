// Lighting desk: the same line of dialogue under three kinds of stage light, in the real 3D sets.
const $ = s => document.querySelector(s), lab = $('.lab'), cau = $('#cau'), tinh = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CAU = { 'coi-nho': '“Con người chỉ thực sự tan biến khi không còn sống trong lòng người khác nữa.”', 'toi-chung-ta': '“Nếu từng người thợ không được sống bằng sức lao động thật của mình thì cái ‘chúng ta’ ấy chỉ là vỏ rỗng!”' };
const DEN = {
  am: { mau: [1.08, .98, .84], doi: [.28, 1], nhan: 'Luồng sáng vàng ấm dịu làm nổi bật chất thơ, sự bao dung và nỗi khắc khoải về tình người.', tieng: 'Âm thanh nền gợi ý: tiếng gió nhẹ và tiếng đàn thưa thớt tạo khoảng lặng sâu lắng.' },
  'trang-nghiem': { mau: [.26, .54, 1.22], doi: [1, .04], nhan: 'Ánh sáng xanh trầm khắc sâu chiều sâu triết lý và tính phản tư, buộc khán giả đối diện trực tiếp với câu hỏi về thời gian.', tieng: 'Âm thanh nền gợi ý: sự tĩnh lặng tuyệt đối, chỉ còn nhịp đồng hồ chậm rãi.' },
  'kich-tinh': { mau: [1.35, .30, .22], doi: [.55, .8], nhan: 'Sắc đỏ trầm tương phản mạnh đẩy cao nhịp kịch tính, hợp với trường đoạn tranh luận nảy lửa trong Tôi và chúng ta.', tieng: 'Âm thanh nền gợi ý: tiếng máy xưởng dồn dập và nhịp đối thoại ngắt câu quyết liệt.' } };
let vo = 'coi-nho', den = 'am', san, mau = null, doi = [.28, 1], toi = 1, hien = vo;
const chu = () => { $('#nhan').textContent = DEN[den].nhan; $('#tieng').textContent = DEN[den].tieng; };
const dat = () => { lab.dataset.den = den; chu(); mau = DEN[den].mau; };
document.querySelector('.ban-den').addEventListener('change', e => { if (e.target.name === 'den') { den = e.target.value; dat(); } else { vo = e.target.value; toi = 0; lab.classList.add('doi-canh'); setTimeout(() => { hien = vo; lab.dataset.vo = vo; cau.textContent = CAU[vo]; toi = 1; lab.classList.remove('doi-canh'); }, tinh ? 0 : 650); } });
{ const f = new FormData($('.ban-den')); vo = hien = f.get('vo') || vo; den = f.get('den') || den; lab.dataset.vo = vo; cau.textContent = CAU[vo]; dat(); }
let thay = true; new IntersectionObserver(([x]) => thay = x.isIntersecting).observe(lab);
try {
  const { doGL } = await import('./3d/muc.js?v=7'), gl = doGL(); if (gl === 'khong') throw 0; const { moSan } = await import('./3d/cau.js?v=7');
  const c = [.0, 1.50, -.35], n = [.10, 1.22, -4], duong = { cua: [[[0, c, n, [0, .17], 46], [1, c, n, [0, .17], 46]], [[0, [0, 1.5, -.1], n, [0, .14], 56], [1, [0, 1.5, -.1], n, [0, .14], 56]]], hop: [[[0, [.95, 1.62, 2.9], [.12, 1.05, -.6], [0, .08], 40], [1, [.95, 1.62, 2.9], [.12, 1.05, -.6], [0, .08], 40]], [[0, [.9, 1.7, 3.1], [.1, .9, -.3], [0, .15], 54], [1, [.9, 1.7, 3.1], [.1, .9, -.3], [0, .15], 54]]] };
  const khong = () => document.documentElement.classList.add('khong-3d'), k = () => ({ canh: hien === 'coi-nho' ? 'cua' : 'hop', p: 1, toi, moi: den === 'trang-nghiem' ? 0 : 1, doi: [...doi], mau, nghi: !thay }); dat();
  san = window.san = await moSan($('#lab'), { chi: ['cua', 'hop'], duong, tinh, k: k() }, khong); if (gl === 'mem' && san.ms > 90) { san.tat(); throw Error('may qua yeu'); }
  let tr = 0, cu = ''; (function vong(t) { requestAnimationFrame(vong); const dt = Math.min(.05, (t - tr) / 1e3 || .016); tr = t; DEN[den].doi.forEach((x, i) => { doi[i] += (x - doi[i]) * (1 - Math.exp(-dt * 4)); if (Math.abs(x - doi[i]) < .002) doi[i] = x; }); const m = k(), s = JSON.stringify(m); if (s !== cu) { cu = s; san.dat(m); } })(0);
} catch (x) { document.documentElement.classList.add('khong-3d'); if (x) console.error(x); }
