import { getStore } from '@netlify/blobs';
export const kho = () => { const s = getStore({ name: 'kich-luu-quang-vu', consistency: 'strong' }); return { get: k => s.get(k, { type: 'json' }), set: (k, v) => s.setJSON(k, v), delete: k => s.delete(k), list: async p => (await s.list({ prefix: p })).blobs.map(b => b.key) }; };
