import { getUser } from '@netlify/identity'; import { congKhai, quanTri, nhanPhieu } from './loi.js'; import { kho } from './kho.js';
export const kich = req => congKhai(req, kho()), quanTriVao = async req => quanTri(req, kho(), await getUser().catch(() => null)), phieu = d => nhanPhieu(kho(), d);
