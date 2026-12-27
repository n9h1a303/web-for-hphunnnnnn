// Does the specification still say what the code does? Exits with 1 and names every difference.
import fs from 'node:fs'; import path from 'node:path'; import { inflateRawSync } from 'node:zlib'; import { createHash } from 'node:crypto';
const GOC = path.resolve(import.meta.dirname, '..'), doc = f => fs.readFileSync(path.join(GOC, f), 'utf8').replace(/\r/g, ''), co = f => fs.existsSync(path.join(GOC, f)), L = []; let n = 0;
const xem = (ok, loi) => { n++; if (!ok) L.push(loi); }, tap = (a, b, ten) => { for (const x of a) xem(b.has(x), `${ten}: "${x}" có trong code nhưng thiếu trong tài liệu`); for (const x of b) xem(a.has(x), `${ten}: "${x}" có trong tài liệu nhưng không có trong code`); }, S = (t, re, g = 1) => new Set([...t.matchAll(re)].map(m => m[g]));
const ls = d => fs.readdirSync(path.join(GOC, d)), SPEC = ls('docs/spec').map(f => 'docs/spec/' + f), MD = ['GIOI_THIEU_WEB.md', 'HUONG_DAN.md', 'docs/README.md', ...SPEC], y = doc('docs/spec/01-yeu-cau.md'), t = doc('docs/spec/02-thiet-ke.md'), m = doc('docs/spec/03-man-hinh.md'), k = doc('docs/spec/04-kiem-thu.md');

// requirements, the trace table and the tests
const YC = S(y, /^### ((?:YC|PC)-\d+)/gm), BANG = new Map([...k.matchAll(/^\| ((?:YC|PC)-\d+) \| ([^|]+) \|/gm)].map(x => [x[1], x[2].trim()])), BAI = S(doc('kiem-tra/may-chu.test.mjs') + doc('kiem-tra/trang.mjs') + '[PC-07]', /\[((?:YC|PC)-\d+)\]/g); /* PC-07 is checked below */
for (const x of YC) { xem(BANG.has(x), `${x} chưa có trong bảng truy vết`); if (BANG.get(x) === 'tự động') xem(BAI.has(x), `${x} ghi "tự động" nhưng không có bài thử`); }
for (const x of BANG.keys()) xem(YC.has(x), `Bảng truy vết có ${x} nhưng 01 không có`); for (const x of BAI) xem(YC.has(x), `Bài thử gắn mã ${x} nhưng 01 không có`);
for (const f of MD) for (const x of S(doc(f), /\b((?:YC|PC)-\d+)\b/g)) xem(YC.has(x), `${f} nhắc ${x} nhưng 01 không có`);

// pages, storage on the reader's device, form fields and their limits, the API
const js = ls('.').filter(f => f.endsWith('.js')).map(doc).join('\n'), loi = doc('may-chu/loi.js'), may = ls('may-chu').filter(f => f.endsWith('.js')).map(f => doc('may-chu/' + f)).join('\n');
tap(new Set(ls('.').filter(f => f.endsWith('.html'))), S(m, /^\| `([\w-]+\.html)`/gm), 'Trang'); tap(S(js, /KHO = '([^']+)'/g), S(t.split('## Dữ liệu trên máy người đọc')[1].split('\n## ')[0], /^\| `([^`]+)`/gm), 'localStorage');
const { TRUONG } = await import('../may-chu/loi.js').catch(() => ({})), F = TRUONG ? new Map(Object.entries(TRUONG)) : new Map([...(loi.match(/\{\s*ghe: ?\d+[^}]*\}/)?.[0] || '').matchAll(/'?([\w-]+)'?: ?(\d+)/g)].map(x => [x[1], +x[2]])); xem(F.size > 5, 'Không đọc được danh sách trường của phiếu trong may-chu/loi.js');
const FT = new Map([...t.split('một phiếu phản hồi')[1].split('Máy chủ thêm')[0].matchAll(/^\| `([\w-]+)` \| ([\d ]+) \|/gm)].map(x => [x[1], +x[2].replace(/ /g, '')])); tap(new Set(F.keys()), new Set(FT.keys()), 'Trường của phiếu'); for (const [a, b] of F) if (FT.has(a)) xem(FT.get(a) === +b, `Trường ${a}: code ${b}, tài liệu ${FT.get(a)}`);
const PF = S(doc('phan-hoi.html') + doc('phan-hoi.js'), /name="([\w-]+)"/g); for (const x of F.keys()) xem(PF.has(x) || new RegExp(`'${x}'`).test(doc('phan-hoi.js')), `Phiếu trên web thiếu trường ${x}`);
const API = t.split('\n## API')[1].split('\n## ')[0]; for (const x of S(may, /'(\/api\/[a-z-]+)'/g)) xem(API.includes(x), `API ${x} thiếu trong 02`); for (const x of S(API, /(\/api\/(?!quan-tri)[a-z-]+)/g)) xem(may.includes(x), `API ${x} có trong 02 nhưng không có trong may-chu`);
for (const x of S(may, /(?:loi|tra|json|status:?)\(?[^\n]{0,80}?\b(4\d\d|503)\b/g)) xem(API.includes(x), `Mã lỗi ${x} thiếu trong 02`);

// files and links named in the documents
for (const f of MD) { const d = path.dirname(f), v = doc(f); for (const x of S(v, /\]\((?!https?:)([^)#]+)/g)) xem(co(path.join(d, x)), `${f}: đường dẫn hỏng ${x}`); if (f.endsWith('mau-tinh-nang.md')) continue; for (const x of S(v, /`((?:[\w-]+\/)*[\w-]+\.(?:html|js|mjs|css|jsonc|json|svg|jpg|bat|ps1))`/g)) xem(co(x), `${f}: không có tệp ${x}`); }

// [PC-07] what goes on the web, and one version number for all 3D scripts
const BO = new Set(doc('.assetsignore').split('\n').map(x => x.trim().replace(/^\/|\/$/g, '')).filter(x => x && x[0] !== '#')), khop = f => [...BO].some(b => { const re = new RegExp('^' + b.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$'); return re.test(f) || re.test(f.split('/')[0]) || re.test(path.basename(f)); });
for (const f of ['docs/README.md', 'docs/anh/01-mo-man.jpg', 'kiem-tra/trang.mjs', 'package.json', 'may-chu/loi.js', 'wrangler.jsonc', 'GIOI_THIEU_WEB.md', 'GIOI_THIEU_WEB.docx', 'HUONG_DAN.md', '.dev.vars', '.git/config', 'node_modules/x/y.js', 'MO-WEB.bat', 'may-chu.ps1']) xem(khop(f), `.assetsignore chưa chặn ${f}`); for (const f of ['index.html', '3d/dien.js', 'kich/coi-nho.json']) xem(!khop(f), `.assetsignore đang chặn nhầm ${f}`);
const MA = [...ls('.').filter(f => /\.(js|html)$/.test(f)), ...ls('3d').filter(f => f.endsWith('.js')).map(f => '3d/' + f)].map(doc).join('\n'), SO = S(MA, /(?:3d\/|\.\/)(?:cau|dien|ghep|chung|muc|tho|san-khau|phim|rem|ban-viet|canh-cua|phong-hop|chan|tieng)\.js\?v=(\d+)/g); xem(SO.size <= 1, `Mã 3D đang gọi nhiều số ?v= khác nhau: ${[...SO].join(', ')}`);

// the Word file is made from the .md
try { const b = fs.readFileSync(path.join(GOC, 'GIOI_THIEU_WEB.docx')); let i = b.lastIndexOf(Buffer.from([80, 75, 5, 6])), p = b.readUInt32LE(i + 16), x = ''; for (let c = b.readUInt16LE(i + 10); c--;) { const l = b.readUInt16LE(p + 28), ten = b.toString('utf8', p + 46, p + 46 + l); if (ten === 'docProps/core.xml') { const q = b.readUInt32LE(p + 42), dl = q + 30 + b.readUInt16LE(q + 26) + b.readUInt16LE(q + 28), z = b.subarray(dl, dl + b.readUInt32LE(p + 20)); x = (b.readUInt16LE(p + 10) ? inflateRawSync(z) : z).toString(); } p += 46 + l + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32); }
  xem(x.includes('md:' + createHash('sha1').update(doc('GIOI_THIEU_WEB.md')).digest('hex')), 'GIOI_THIEU_WEB.docx cũ hơn bản .md. Chạy: npm run word'); } catch (e) { xem(false, 'Không đọc được GIOI_THIEU_WEB.docx: ' + e.message); }

if (L.length) { console.log(`✖ ${L.length} chỗ lệch:`); for (const x of L) console.log('  -', x); process.exit(1); } console.log(`✔ Tài liệu khớp với code (${n} điểm)`);
