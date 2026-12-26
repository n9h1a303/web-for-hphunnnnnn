// One table of JSON documents in D1: 'ph/<time>-<id>' for feedback, 'vo/<id>' for plays. The free plan allows 50 queries per request, so lists take one.
let san;
export async function kho(db) {
  san ||= db.prepare('CREATE TABLE IF NOT EXISTS kho (k TEXT PRIMARY KEY, v TEXT NOT NULL) WITHOUT ROWID').run().catch(e => { san = null; throw e; }); await san;
  const q = (s, ...b) => db.prepare(s).bind(...b), het = p => p.slice(0, -1) + String.fromCharCode(p.charCodeAt(p.length - 1) + 1);
  return {
    get: async k => { const r = await q('SELECT v FROM kho WHERE k = ?1', k).first('v'); return r ? JSON.parse(r) : null; },
    set: (k, v) => q('INSERT INTO kho (k, v) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET v = excluded.v', k, JSON.stringify(v)).run(),
    delete: k => q('DELETE FROM kho WHERE k = ?1', k).run(),
    /** every document under a prefix, newest key first, without the heavy fields named in bo */
    tatCa: async (p, bo = []) => (await q(`SELECT k, ${bo.length ? `json_remove(v, ${bo.map(b => `'$.${b}'`).join(', ')})` : 'v'} AS v FROM kho WHERE k >= ?1 AND k < ?2 ORDER BY k DESC`, p, het(p)).all()).results.map(r => [r.k, JSON.parse(r.v)]),
    /** number the plays 1, 2, 3... in the order given */
    xep: ids => q("UPDATE kho SET v = json_set(v, '$.thuTu', (SELECT key + 1 FROM json_each(?1) WHERE 'vo/' || value = k)) WHERE k IN (SELECT 'vo/' || value FROM json_each(?1))", JSON.stringify(ids)).run()
  };
}
