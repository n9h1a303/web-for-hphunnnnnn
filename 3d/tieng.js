// Stage sounds made on the spot (no audio files): footsteps, clock, factory, a few plucked notes.
let ac, ra, on;
export const bat = () => { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); ra = ac.createGain(); ra.gain.value = .55; ra.connect(ac.destination); const d = ac.sampleRate, b = on = ac.createBuffer(1, d * 2, d), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } ac.resume(); };
export const tat = () => ac?.suspend();
const bao = (g, t, a, d) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .006); g.gain.exponentialRampToValueAtTime(.0004, t + d); };
const go = (f, q, a, d, loai = 'bandpass', cham = 0) => { const t = ac.currentTime + cham, s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = on; l.type = loai; l.frequency.value = f; l.Q.value = q; bao(g, t, a, d); s.connect(l).connect(g).connect(ra); s.start(t, Math.random()); s.stop(t + d + .05); };
const gay = (f, a) => { for (const [h, m, d] of [[1, 1, 3.2], [2.003, .42, 2], [3.01, .22, 1.2], [5.02, .08, .6]]) { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * h * 1.012, t); o.frequency.exponentialRampToValueAtTime(f * h, t + .09); bao(g, t, a * m, d); o.connect(g).connect(ra); o.start(t); o.stop(t + d + .1); } };
const NOT = [293.7, 440, 392, 329.6, 293.7, 220, 261.6, 329.6, 440, 523.3];
const LOAI = {
  buocchan: { nhip: () => .52, choi: i => { go(150, .8, .5, .13, 'lowpass'); go(900 + i % 2 * 260, 1.2, .07, .05); } },
  dongho: { nhip: x => 1 + x * .55, choi: (i, x) => go(i % 2 ? 2100 : 2700, 9, .5 * (1 - x * .75), .05) },
  may: { nhip: () => .46, choi: (i, x) => { const m = Math.min(1, x * 5) * Math.min(1, (1 - x) * 6); go(85, .7, .34 * m, .34, 'lowpass'); go(420, .5, .035 * m, .4); if (i % 2) go(1500, 3, .03 * m, .07); } },
  nhac: { nhip: () => 1.7, choi: i => gay(NOT[i % NOT.length], .10) }
};
/** play whatever falls between two moments of a scene */
export function phat(K, t0, t1) {
  if (!ac || ac.state !== 'running' || t1 <= t0 || t1 - t0 > .5) return;
  for (const [bd, ten, dai] of K.tieng || []) { const L = LOAI[ten]; if (!L || t1 < bd || t0 > bd + dai) continue; let t = bd, i = 0; while (t <= t1 && t < bd + dai) { const x = (t - bd) / dai; if (t > t0) L.choi(i, x); t += L.nhip(x); i++; } }
}
