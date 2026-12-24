// Every sound is synthesised. Nothing plays until the visitor turns sound on.
let ctx = null, on = false;
export function setSound(v) {
  on = v;
  if (v && !ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (v) ctx.resume();
}
function tone(freq, dur, type = 'square', vol = 0.05, at = 0, to = freq) {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur);
}
function noise(dur, cut, vol = 0.12) {
  const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = b; f.type = 'bandpass'; f.frequency.value = cut; g.gain.value = vol;
  s.connect(f).connect(g).connect(ctx.destination); s.start();
}
const sounds = {
  click: () => noise(0.035, 2400, 0.35),
  clunk: () => { noise(0.07, 500, 0.6); tone(130, 0.08, 'sine', 0.16, 0, 60); },
  alarm: () => { tone(880, 0.12); tone(660, 0.14, 'square', 0.05, 0.14); },
  good: () => { tone(660, 0.1, 'triangle', 0.12); tone(990, 0.2, 'triangle', 0.12, 0.1); },
  bad: () => tone(170, 0.35, 'sawtooth', 0.07, 0, 90),
  shred: () => noise(0.7, 1300, 0.3),
  trip: () => { tone(420, 1.6, 'sawtooth', 0.09, 0, 40); noise(0.4, 200, 0.6); },
};
export const play = (name) => { if (on && ctx) sounds[name]?.(); };
