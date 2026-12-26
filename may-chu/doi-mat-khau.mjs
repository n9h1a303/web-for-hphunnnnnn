// Lets the owner type a new admin password; it goes straight to Cloudflare and is never written to disk.
import readline from 'node:readline'; import { Writable } from 'node:stream'; import { spawnSync } from 'node:child_process';
const TEN = 'kichluuquangvu', WEB = 'https://kichluuquangvu.tnnghia471.workers.dev', noi = t => process.stdout.write(t + '\n');
const rl = readline.createInterface({ input: process.stdin, output: new Writable({ write: (a, b, c) => c() }), terminal: !!process.stdin.isTTY }), dong = rl[Symbol.asyncIterator]();
const hoi = async t => { process.stdout.write(t); const r = await dong.next(); noi(''); if (r.done) process.exit(1); return r.value; };
noi('\n  ĐỔI MẬT KHẨU TRANG QUẢN LÝ\n\n  Ít nhất 8 ký tự. Dùng chữ không dấu, số và ký tự đặc biệt.\n  Khi gõ, màn hình không hiện gì. Cứ gõ xong rồi bấm Enter.\n'); let mk;
for (;;) { mk = await hoi('  Mật khẩu mới: '); if (mk.length < 8) { noi(`  Mới có ${mk.length} ký tự, cần ít nhất 8. Thử lại nhé.\n`); continue; } if (!/^[!-~]([ -~]*[!-~])?$/.test(mk)) { noi('  Có chữ có dấu, hoặc dấu cách ở đầu hay cuối. Thử lại nhé.\n'); continue; } if (await hoi('  Gõ lại lần nữa: ') === mk) break; noi('  Hai lần gõ không giống nhau. Thử lại nhé.\n'); }
rl.close(); if (process.env.THU) { noi('  Thử xong, chưa gửi gì.'); process.exit(0); } noi('  Đang lưu lên Cloudflare...');
const a = ['secret', 'put', 'QUAN_TRI_MAT_KHAU', '--name', TEN], o = { input: mk, encoding: 'utf8', env: { ...process.env, WRANGLER_SEND_METRICS: 'false', WRANGLER_HIDE_BANNER: 'true' } }, W = process.env.WRANGLER_JS;
const r = W ? spawnSync(process.execPath, [W, ...a], o) : spawnSync('npx -y wrangler@latest ' + a.join(' '), { ...o, shell: true });
if (r.status !== 0) { noi('\n  CHƯA ĐỔI ĐƯỢC. Mật khẩu cũ vẫn dùng.\n  ' + (r.stderr || r.stdout || '').trim().slice(-500)); process.exit(1); }
for (let i = 0; i < 6; i++) { await new Promise(k => setTimeout(k, 3000)); const v = await fetch(WEB + '/api/vao', { method: 'POST', body: JSON.stringify({ mk }) }).catch(() => null); if (v?.status === 200) { noi(`\n  XONG. Mật khẩu mới đã đăng nhập được ở:\n  ${WEB}/quan-tri`); process.exit(0); } if (v?.status === 429) break; }
noi('\n  Đã lưu, nhưng chưa kiểm tra được. Chờ một phút rồi đăng nhập thử.');
