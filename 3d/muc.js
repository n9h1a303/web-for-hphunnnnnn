// First guess at what a device can do, before anything heavy is loaded. The real size of the picture is measured later.
export function doMay() {
  const q = new URLSearchParams(location.search).get('muc');
  if (q) return q;
  const cham = matchMedia('(pointer:coarse)').matches, nhan = navigator.hardwareConcurrency || 4;
  if (navigator.connection?.saveData || (navigator.deviceMemory || 4) <= 3 || nhan <= 2) return 'nhe';
  return cham || nhan <= 4 ? 'vua' : 'cao';
}
