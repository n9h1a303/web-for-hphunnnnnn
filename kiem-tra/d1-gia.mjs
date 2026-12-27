// A stand-in for Cloudflare on this machine: the same worker, a throw-away SQLite database, and a counter for the rate limits.
import { DatabaseSync } from 'node:sqlite';
import worker from '../may-chu/worker.js';
/** one database for the whole process, because kho.js creates its table only once; `sach` empties it */
const db = new DatabaseSync(':memory:'), lenh = (s, b = []) => { const thuc = () => { const st = db.prepare(s), m = [...s.matchAll(/\?(\d)/g)].map(x => +x[1]), n = m.length ? Math.max(...m) : 0, o = Object.fromEntries(b.slice(0, n).map((v, i) => ['?' + (i + 1), v])); return n ? { all: () => st.all(o), run: () => st.run(o) } : st; }; return { bind: (...x) => lenh(s, x), run: async () => thuc().run(), all: async () => ({ results: thuc().all() }), first: async c => { const r = thuc().all()[0]; return r ? c ? r[c] : r : null; } }; };
export const DB = { prepare: s => lenh(s) }, sach = () => { try { db.exec('DELETE FROM kho'); } catch { } }, tatCa = () => { try { return db.prepare('SELECT k, v FROM kho').all(); } catch { return []; } };
export const han = n => { let c = 0; return { limit: async () => ({ success: ++c <= n }) }; };
export const moiTruong = (o = {}) => ({ DB, QUAN_TRI_MAT_KHAU: 'mat-khau-thu-1', HAN_VAO: han(99), HAN_GUI: han(99), ...o });
export const goi = (env, d, o = {}) => worker.fetch(new Request('https://thu.local' + d, o), env);
