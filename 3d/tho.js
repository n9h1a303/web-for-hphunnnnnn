// Worker: all 3D of a page is built and drawn here, away from the thread that scrolls and shows text.
let san; const hang = []; let ban = false;
const lam = {
  async mo({ loai, canvas, ...o }) {
    const { default: SanKhau } = await import('./san-khau.js?v=8'); san = new SanKhau(canvas, { ...o, hong: l => postMessage({ hong: l }) }); san.bao = k => postMessage({ co: k }); await san.tai(); san.chay(); postMessage({ xong: san.ms }); san.con.then(() => postMessage({ du: 1 })).catch(e => postMessage({ hong: String(e) }));
    setInterval(() => postMessage({ so: { khung: san.so || 0, luc: performance.now(), ty: san.dt.ty, tran: san.dt.tran, ms: san.dt.ms, goi: san.r.info.render.calls, bo: san.r.info.memory, co: Object.keys(san.co) } }), 1500);
  },
  k(k) { if (san) san.k2 = k; else hang[0] = k; }, co([w, h]) { san?.kichCo(w, h); }, tay([x, y]) { san?.tay(x, y); }
};
onmessage = async ({ data }) => { for (const k in data) try { await lam[k](data[k]); if (k === 'mo' && hang[0]) san.k2 ??= hang[0]; } catch (e) { postMessage({ hong: String(e?.stack || e) }); } };
