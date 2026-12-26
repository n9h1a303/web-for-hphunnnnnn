import { quanTriVao } from '../goi/goi.mjs';
export default async req => quanTriVao(req);
export const config = { path: '/api/quan-tri/*', rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
