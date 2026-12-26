// Sign-in for one administrator: a password kept as a Cloudflare secret, and a signed cookie. Changing the password ends every session.
const TEN = '__Host-qt', HAN = 7 * 86400, B = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const ky = async (mk, t) => hex(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', B.encode('kich-lqv:' + mk), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), B.encode(t)));
const bang = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ (b.charCodeAt(i) || 0); return !d; };
const banh = (v, giay) => `${TEN}=${v}; Path=/; Max-Age=${giay}; HttpOnly; Secure; SameSite=Strict`;
export const duMat = mk => typeof mk === 'string' && mk.length >= 12, xoaPhien = banh('', 0);
export async function dungMat(mk, thu) { return bang(await ky(mk, 'so:' + mk), await ky(mk, 'so:' + thu)); }
export async function moPhien(mk, gio = Date.now()) { const h = Math.floor(gio / 1000) + HAN; return banh(`${h}.${await ky(mk, 'phien:' + h)}`, HAN); }
export async function aiDo(req, mk, gio = Date.now()) {
  if (!duMat(mk)) return null; const c = (req.headers.get('cookie') || '').split(/;\s*/).find(x => x.startsWith(TEN + '=')), m = /^(\d{10})\.([0-9a-f]{64})$/.exec(c?.slice(TEN.length + 1) || '');
  return m && +m[1] > gio / 1000 && bang(m[2], await ky(mk, 'phien:' + m[1])) ? { roles: ['admin'] } : null;
}
