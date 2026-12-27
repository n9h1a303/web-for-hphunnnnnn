// Server rules, run against the real worker. [YC-..] and [PC-..] point to docs/spec/01-yeu-cau.md.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { goi, moiTruong, sach, tatCa, han } from './d1-gia.mjs';
const gui = (env, o, h = {}) => goi(env, '/api/phan-hoi', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', ...h }, body: new URLSearchParams(o).toString() });
const vao = async (env, mk = 'mat-khau-thu-1') => { const r = await goi(env, '/api/vao', { method: 'POST', body: JSON.stringify({ mk }) }); return { r, banh: r.headers.get('set-cookie')?.split(';')[0] }; };
const qt = (env, banh, d, method = 'GET', b, h = { 'X-Quan-Tri': '1' }) => goi(env, '/api/quan-tri/' + d, { method, headers: { ...(banh ? { cookie: banh } : {}), ...h }, body: b && JSON.stringify(b) });
const VO = (o = {}) => ({ id: 'vo-thu', ten: 'Vở thử', boi: 'hop', an: false, canh: [{ id: 'canh-1', ten: 'Cảnh 1', giay: 20, nguoi: [{ ai: 'HoangViet', buoc: [{ t: 0 }] }], may: [{ t: 0 }], den: [] }], ...o });
beforeEach(sach);

test('[YC-13] a slip is stored and can be read back by the owner', async () => {
  const env = moiTruong(); assert.equal((await gui(env, { 'phan-hoi': 'Rất xúc động', 'vo-kich': 'Tôi và chúng ta' })).status, 200);
  const { banh } = await vao(env), L = await (await qt(env, banh, 'phan-hoi')).json(); assert.equal(L.length, 1); assert.equal(L[0]['phan-hoi'], 'Rất xúc động'); assert.equal(L[0].daDoc, false);
});
test('[YC-13] an empty slip is refused, a slip caught by the hidden field is dropped quietly', async () => {
  const env = moiTruong(); assert.equal((await gui(env, { ten: 'A' })).status, 400); assert.equal((await gui(env, { 'phan-hoi': 'x', 'dung-dien': 'bot' })).status, 200); assert.equal(tatCa().length, 0);
});
test('[YC-13] too many slips in a minute are refused', async () => { const env = moiTruong({ HAN_GUI: han(1) }); assert.equal((await gui(env, { 'phan-hoi': 'a' })).status, 200); assert.equal((await gui(env, { 'phan-hoi': 'b' })).status, 429); });
test('[PC-04] only the fields on the slip are kept, never the address of the sender', async () => {
  await gui(moiTruong(), { 'phan-hoi': 'a', email: 'x@y.z', la: '1' }, { 'cf-connecting-ip': '203.0.113.9' }); const v = tatCa()[0].v;
  assert.deepEqual(Object.keys(JSON.parse(v)).sort(), ['daDoc', 'ghiChu', 'luc', 'phan-hoi']); assert.ok(!v.includes('203.0.113.9'));
});
test('[YC-15] consent to be quoted is stored only when it was given', async () => {
  const env = moiTruong(); await gui(env, { 'phan-hoi': 'a', 'dong-y-trich-dan': 'có' }); await gui(env, { 'phan-hoi': 'b' }); const D = tatCa().map(x => JSON.parse(x.v)); assert.equal(D.filter(x => x['dong-y-trich-dan']).length, 1);
});
test('[YC-16] sign-in: right, wrong, missing and short passwords', async () => {
  const env = moiTruong(), { r, banh } = await vao(env); assert.equal(r.status, 200); assert.match(r.headers.get('set-cookie'), /^__Host-.*HttpOnly; Secure; SameSite=Strict$/); assert.equal((await (await goi(env, '/api/ai', { headers: { cookie: banh } })).json()).vao, true);
  assert.equal((await vao(env, 'sai')).r.status, 401); assert.equal((await vao(moiTruong({ QUAN_TRI_MAT_KHAU: undefined }))).r.status, 503); assert.equal((await vao(moiTruong({ QUAN_TRI_MAT_KHAU: 'ngan' }), 'ngan')).r.status, 503);
});
test('[YC-16] guessing is slowed down, and a new password ends old sessions', async () => {
  const it = moiTruong({ HAN_VAO: han(1) }); await vao(it, 'sai'); assert.equal((await vao(it)).r.status, 429);
  const { banh } = await vao(moiTruong()); assert.equal((await qt(moiTruong({ QUAN_TRI_MAT_KHAU: 'mat-khau-moi-2' }), banh, 'phan-hoi')).status, 401);
});
test('[PC-05] admin addresses are closed without a session, a forged one, the header, or from another site', async () => {
  const env = moiTruong(), { banh } = await vao(env); for (const d of ['phan-hoi', 'vo', 'vo/vo-thu']) assert.equal((await qt(env, null, d)).status, 401); assert.equal((await qt(env, banh.slice(0, -1) + (banh.endsWith('0') ? '1' : '0'), 'phan-hoi')).status, 401);
  assert.equal((await qt(env, banh, 'vo/vo-thu', 'PUT', VO(), {})).status, 403); assert.equal((await qt(env, banh, 'vo/vo-thu', 'PUT', VO(), { 'X-Quan-Tri': '1', origin: 'https://khac.example' })).status, 403);
});
test('[YC-17] mark as read, add a private note, delete', async () => {
  const env = moiTruong(); await gui(env, { 'phan-hoi': 'a' }); const { banh } = await vao(env), [p] = await (await qt(env, banh, 'phan-hoi')).json(), s = await (await qt(env, banh, 'phan-hoi/' + p.khoa, 'PATCH', { daDoc: true, ghiChu: 'hay' })).json(); assert.equal(s.daDoc, true); assert.equal(s.ghiChu, 'hay');
  assert.equal((await qt(env, banh, 'phan-hoi/' + p.khoa, 'DELETE')).status, 200); assert.equal(tatCa().length, 0);
});
test('[YC-18] a play is saved, shown, hidden, ordered and deleted', async () => {
  const env = moiTruong(), { banh } = await vao(env), P = async (V) => (await qt(env, banh, 'vo/' + V.id, 'PUT', V)).json(), xem = async d => (await goi(env, '/api/kich' + d)).json();
  const a = await P(VO()); await P(VO({ id: 'vo-hai', ten: 'Vở hai' })); assert.equal((await xem('/vo-thu')).ten, 'Vở thử'); assert.equal((await qt(env, banh, 'vo/thu-tu', 'PUT', ['vo-hai', 'vo-thu'])).status, 200); assert.equal((await xem('')).find(x => x.id === 'vo-hai').thuTu, 1);
  await P({ ...a, ...VO({ an: true }), ban: a.ban }); assert.deepEqual(await xem('/vo-thu'), { id: 'vo-thu', an: true }); assert.equal((await qt(env, banh, 'vo/vo-thu', 'DELETE')).status, 200); assert.equal((await goi(env, '/api/kich/vo-thu')).status, 404);
});
test('[YC-18] bad data and an edit over a newer copy are refused', async () => {
  const env = moiTruong(), { banh } = await vao(env), P = V => qt(env, banh, 'vo/vo-thu', 'PUT', V); assert.equal((await P(VO({ ten: '' }))).status, 400); assert.equal((await P(VO({ canh: [{ id: 'x1' }] }))).status, 400); assert.equal((await P(VO({ anhBia: 'javascript:1' }))).status, 400);
  assert.equal((await P(VO())).status, 200); assert.equal((await P(VO())).status, 409); assert.equal((await P(VO({ ban: 1, tomTat: 'x'.repeat(950_000) }))).status, 413);
});
test('[PC-05] unknown addresses answer 404 and never leak an error', async () => { const env = moiTruong(); assert.equal((await goi(env, '/api/la', { method: 'POST' })).status, 404); assert.equal((await goi(env, '/khong-co')).status, 404); const hong = await goi(moiTruong({ DB: { prepare() { throw Error('bi mat'); } } }), '/api/kich'); assert.ok(hong.status >= 200); assert.ok(!(await hong.text()).includes('bi mat')); });
