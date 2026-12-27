// First guess at what a device can do, before anything heavy is loaded. The real size of the picture is measured later.
export function doMay() {
  const q = new URLSearchParams(location.search).get('muc');
  if (q) return q;
  const cham = matchMedia('(pointer:coarse)').matches, nhan = navigator.hardwareConcurrency || 4;
  if (navigator.connection?.saveData || (navigator.deviceMemory || 4) <= 3 || nhan <= 2) return 'nhe';
  return cham ? 'dt' : nhan <= 4 ? 'vua' : 'cao';
}
/** 'khong': no 3D at all, 'mem': 3D painted by the processor, 'co': a real graphics chip. Only the first two may ever be shown pictures instead. */
export function doGL() {
  const g = document.createElement('canvas').getContext('webgl2'); if (!g) return 'khong';
  const e = g.getExtension('WEBGL_debug_renderer_info'), ten = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext();
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(ten) ? 'mem' : 'co';
}
