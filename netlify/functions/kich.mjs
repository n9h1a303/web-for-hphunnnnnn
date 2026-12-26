import { kich } from '../goi/goi.mjs';
export default async req => kich(req);
export const config = { path: ['/api/kich', '/api/kich/:id'] };
