// The site on this machine: plain files plus the real worker code over a throw-away database. Shared by the page tests and the mockups.
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path';
import { goi, moiTruong } from './d1-gia.mjs';
const GOC = path.resolve(import.meta.dirname, '..'), KIEU = { html: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2', glb: 'model/gltf-binary', mp4: 'video/mp4' };
/** dat.sap = true makes every /api call fail, as when the server is down */
export async function moMay() {
  const env = moiTruong(), dat = { sap: false };
  const may = http.createServer(async (q, r) => {
    const u = new URL(q.url, 'http://localhost');
    if (u.pathname.startsWith('/api/')) { if (dat.sap) return q.socket.destroy(); const c = []; for await (const x of q) c.push(x); const h = { ...q.headers }; delete h.host; delete h.connection; delete h['content-length']; if (h.origin) h.origin = 'https://thu.local'; const a = await goi(env, q.url, { method: q.method, headers: h, body: c.length ? Buffer.concat(c) : undefined }); r.writeHead(a.status, Object.fromEntries(a.headers)); return r.end(Buffer.from(await a.arrayBuffer())); }
    const f = path.join(GOC, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)); if (!f.startsWith(GOC)) return r.writeHead(403).end();
    try { const b = await readFile(f); r.writeHead(200, { 'Content-Type': KIEU[path.extname(f).slice(1)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404).end(); }
  });
  await new Promise(r => may.listen(0, r)); return { U: `http://localhost:${may.address().port}/`, may, env, dat };
}
