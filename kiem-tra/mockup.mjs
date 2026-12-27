// Mockups drawn from the real pages: numbered pictures and the measured size, type and colour of every numbered part.
//   node kiem-tra/mockup.mjs            take all pictures and write docs/mockup
//   node kiem-tra/mockup.mjs MH-07      only one screen
//   node kiem-tra/mockup.mjs --kiem     measure again and compare with docs/mockup/so-do.json, writing nothing
import fs from 'node:fs'; import path from 'node:path'; import { goi } from './d1-gia.mjs'; import { moMay } from './may-thu.mjs'; import { MAN, KHUNG } from './man-hinh.mjs';
const { chromium } = await import('playwright').catch(() => { console.error('Chưa có playwright. Chạy: npm install --no-save playwright && npx playwright install chromium'); process.exit(2); });
const RA = path.resolve(import.meta.dirname, '../docs/mockup'), A = process.argv.slice(2), kiem = A.includes('--kiem'), chon = A.filter(x => /^MH-/.test(x)), { U, may, env, dat } = await moMay(), SO = path.join(RA, 'so-do.json');
for (const [vo, cach, cam, ten, vai, y, loi] of [['Người trong cõi nhớ', 'Đọc kịch bản', 'Day dứt', 'Người mẫu 1', 'Học sinh, sinh viên', 'Có', 'Đọc trên giấy tôi không hình dung được chỗ đứng của người đã khuất. Xem cảnh diễn mới thấy họ đứng cao hơn một bậc.'], ['Tôi và chúng ta', 'Xem trên sân khấu', 'Hy vọng, Băn khoăn', 'Người mẫu 2', 'Giáo viên, giảng viên', 'Có', 'Cảnh Lê Sơn rời ghế sang đứng cạnh Hoàng Việt nói được nhiều hơn lời thoại.']]) { const s = new URLSearchParams({ 'vo-kich': vo, 'cach-gap': cach, 'cam-xuc': cam, ten, vai, 'phan-hoi': '(Dữ liệu mẫu) ' + loi, 'dong-y-trich-dan': y }); await goi(env, '/api/phan-hoi', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: s.toString() }); }

const do_ = P => {
  const hex = c => { const m = c.match(/[\d.]+/g)?.map(Number); return !m ? c : m[3] === 0 ? '' : '#' + m.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('') + (m[3] != null && m[3] < 1 ? ` ${Math.round(m[3] * 100)}%` : ''); }, r1 = x => Math.round(x);
  return P.map(([s, ten]) => { const thay = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 1 && r.height > 1 && c.visibility !== 'hidden' && c.opacity !== '0'; }, L = [...document.querySelectorAll(s)], e = L.find(thay); if (!e) return { s, ten, co: L.length > 0, an: true }; const r = e.getBoundingClientRect(), c = getComputedStyle(e);
    return { s, ten, x: r1(r.left), y: r1(r.top), w: r1(r.width), h: r1(r.height), phong: c.fontFamily.split(',')[0].replace(/"/g, ''), co_chu: Math.round(parseFloat(c.fontSize) * 10) / 10, dam: +c.fontWeight, dong: c.lineHeight === 'normal' ? 'normal' : Math.round(parseFloat(c.lineHeight) * 10) / 10, mau: hex(c.color), nen: hex(c.backgroundColor) }; });
};
const danh = M => { const g = document.createElement('div'); g.id = 'so-mockup'; g.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none'; const cu = []; M.forEach((m, i) => { if (m.an || m.y >= innerHeight - 8 || m.y + m.h <= 0) return; const o = document.createElement('div'), b = document.createElement('b'); o.style.cssText = `position:absolute;left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;outline:1.5px dashed #00c8ff;outline-offset:-1px`; let x = Math.min(innerWidth - 26, Math.max(2, m.x - 11)), y = Math.min(innerHeight - 26, Math.max(2, m.y - 11)); while (cu.some(([a, c]) => Math.abs(a - x) < 24 && Math.abs(c - y) < 24)) { x += 25; if (x > innerWidth - 26) { x = 2; y += 25; } } cu.push([x, y]); b.textContent = i + 1; b.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:24px;height:24px;border-radius:50%;background:#00c8ff;color:#001018;font:700 14px/24px Arial,sans-serif;text-align:center;box-shadow:0 0 0 2px #001018`; g.append(o, b); }); document.body.append(g); };

const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] }), KQ = {}, L = [], VIEC = [];
for (const m of MAN) if (!chon.length || chon.includes(m.ma)) for (const [tt, ten, khung, f, phan, o = {}] of m.anh) for (const k of khung) VIEC.push({ m, tt, ten, k, f, phan, o });
/* jobs of one list share a page: the home page loads its 3D once and is then scrolled from picture to picture */
const lam = async V => {
  const { m, k, o } = V[0], [w, h] = KHUNG[k], c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: k !== 'may', reducedMotion: o.giam ? 'reduce' : undefined }), p = await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', e => L.push(`${m.ma}-${k}: lỗi trong trang ${e.message}`)); p.on('dialog', d => d.accept());
  let ma = `${m.ma}-${V[0].tt}-${k}`; try { await p.goto(U + m.trang); await p.evaluate(() => document.fonts.ready); if (m.ma === 'MH-01') await p.waitForFunction(() => document.documentElement.classList.contains('co-3d'), null, { timeout: 40000 });
    for (const { tt, f, phan } of V) { ma = `${m.ma}-${tt}-${k}`; await f(p, dat); const D = await p.evaluate(do_, phan); KQ[ma] = D; for (const d of D) if (d.an && !d.co) L.push(`${ma}: không có phần tử ${d.s}`); if (!kiem) { await p.evaluate(danh, D); await p.screenshot({ path: path.join(RA, ma + '.jpg'), type: 'jpeg', quality: 72 }); await p.evaluate(() => document.querySelector('#so-mockup').remove()); } }
  } catch (e) { L.push(`${ma}: ${String(e.message).split('\n')[0]}`); } await c.close();
};
if (!kiem) fs.mkdirSync(RA, { recursive: true });
/* pages with 3D three at a time, the rest beside them */
const NHOM = new Map(); for (const v of VIEC) { const a = v.m.ma === 'MH-01' && v.tt !== 'muc-luc' ? v.k + (/^chu/.test(v.tt) ? 2 : /^coi|^chan/.test(v.tt) ? 3 : 1) : NHOM.size + 'r'; NHOM.has(a) ? NHOM.get(a).push(v) : NHOM.set(a, [v]); }
const N = [...NHOM.values()], la3d = ([v]) => ['MH-01', 'MH-05'].includes(v.m.ma) || ['dang-dien', 'soan'].includes(v.tt), nang = N.filter(la3d).sort((a, b) => b.length - a.length), nhe = N.filter(x => !la3d(x) && !x[0].o.rieng), rieng = N.filter(x => x[0].o.rieng);
await Promise.all([...[0, 1, 2].map(async () => { while (nhe.length) await lam(nhe.shift()); }), ...[0, 1, 2].map(async () => { while (nang.length) await lam(nang.shift()); })]); for (const x of rieng) await lam(x);
await b.close(); may.close();

const cu = fs.existsSync(SO) ? JSON.parse(fs.readFileSync(SO, 'utf8')) : {};
if (kiem) {
  const LECH = 4; let n = 0; for (const [ma, D] of Object.entries(KQ)) { const C = cu[ma]; if (!C) { L.push(`${ma}: chưa có trong so-do.json`); continue; } D.forEach((d, i) => { const e = C[i]; n++; if (!e || e.s !== d.s) return L.push(`${ma}: danh sách phần tử đã đổi ở ${d.s}`); if (!!e.an !== !!d.an) return L.push(`${ma}: ${d.s} ${d.an ? 'không còn hiện' : 'trước đây không hiện'}`); if (d.an) return; for (const k of ['x', 'y', 'w', 'h']) if (Math.abs(e[k] - d[k]) > LECH) L.push(`${ma}: ${d.s} ${k} ${e[k]} → ${d[k]}`); for (const k of ['phong', 'co_chu', 'dam', 'dong', 'mau', 'nen']) if (e[k] !== d[k]) L.push(`${ma}: ${d.s} ${k} ${e[k] || 'không'} → ${d[k] || 'không'}`); }); }
  if (L.length) { console.log(`✖ ${L.length} chỗ khác mockup:`); for (const x of L) console.log('  -', x); process.exit(1); } console.log(`✔ Giao diện khớp mockup (${n} phần tử, ${Object.keys(KQ).length} hình)`); process.exit(0);
}
const T = { ...cu, ...KQ }, CO = new Set(MAN.flatMap(m => m.anh.flatMap(([tt, , khung]) => khung.map(k => `${m.ma}-${tt}-${k}`)))); for (const k of Object.keys(T)) if (!CO.has(k)) { delete T[k]; fs.rmSync(path.join(RA, k + '.jpg'), { force: true }); }
fs.writeFileSync(SO, '{\n' + [...CO].filter(k => T[k]).map(k => ` ${JSON.stringify(k)}: [\n${T[k].map(d => '  ' + JSON.stringify(d)).join(',\n')}\n ]`).join(',\n') + '\n}\n');
for (const m of MAN) {
  let s = `# ${m.ma} ${m.ten}: mockup\n\nTệp này do \`kiem-tra/mockup.mjs\` tạo từ trang thật, đừng sửa tay. Thiết kế chi tiết: [${m.tep}](../thiet-ke/man-hinh/${m.tep}.md).\n\nVị trí và cỡ tính bằng px trong khung ghi ở mỗi hình, chữ ghi theo cỡ/khoảng cách dòng.\n`;
  for (const [tt, ten, khung] of m.anh) { s += `\n## ${ten}\n`; for (const k of khung) { const ma = `${m.ma}-${tt}-${k}`, D = T[ma]; if (!D) continue; s += `\n### ${KHUNG[k][2][0].toUpperCase() + KHUNG[k][2].slice(1)}, ${KHUNG[k][0]} × ${KHUNG[k][1]}\n\n![${ten}, ${KHUNG[k][2]}](${ma}.jpg)\n\n| Số | Phần | Phần tử | Vị trí | Rộng × cao | Chữ | Màu chữ | Nền |\n|---|---|---|---|---|---|---|---|\n` + D.map((d, i) => d.an ? `| ${i + 1} | ${d.ten} | \`${d.s}\` | không hiện ở khung này | | | | |` : `| ${i + 1} | ${d.ten} | \`${d.s}\` | ${d.x}, ${d.y}${d.y >= KHUNG[k][1] - 8 ? ' (dưới khung hình)' : ''} | ${d.w} × ${d.h} | ${d.phong} ${d.dam}, ${String(d.co_chu).replace('.', ',')}/${String(d.dong).replace('.', ',')} | ${d.mau} | ${d.nen || '—'} |`).join('\n') + '\n'; } }
  fs.writeFileSync(path.join(RA, m.ma + '.md'), s);
}
console.log(`${Object.keys(KQ).length} hình, ${L.length} lỗi`); for (const x of L) console.log('  -', x); process.exit(L.length ? 1 : 0);
