// WebAudio synth sounds for The Paper Kite at Dawn. No audio files.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(v) { muted = v; }
export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const c = ensure();
  if (!c) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.08); },
  step() { tone(180, 0.05, 'sine', 0.03); },
  pickup() { tone(523, 0.1, 'triangle', 0.1); tone(784, 0.14, 'triangle', 0.1, null, 0.08); },
  snap() { tone(220, 0.12, 'square', 0.06, 90); },
  mend() { tone(392, 0.12, 'triangle', 0.1); tone(523, 0.12, 'triangle', 0.1, null, 0.1); tone(659, 0.2, 'triangle', 0.1, null, 0.2); },
  chirp() {
    tone(2400, 0.09, 'sine', 0.09, 3200);
    tone(2800, 0.08, 'sine', 0.09, 3600, 0.12);
    tone(2400, 0.12, 'sine', 0.09, 3400, 0.24);
  },
  wind() {
    if (muted) return;
    const c = ensure();
    if (!c) return;
    const len = c.sampleRate * 1.2;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 600;
    const g = c.createGain();
    g.gain.value = 0.12;
    src.connect(f).connect(g).connect(c.destination);
    src.start();
  },
  win() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, 'triangle', 0.11, null, i * 0.13));
  },
};
