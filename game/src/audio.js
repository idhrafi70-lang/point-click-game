// Tiny synth sounds made with the Web Audio API: no audio files, no network. Every
// sound is one short envelope so it never holds the game up.
let ctx = null;
let muted = false;

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** One tone that fades out. */
function tone(freq, seconds, type, gain, when = 0) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + seconds + 0.05);
}

export function clickSound() {
  tone(620, 0.07, 'triangle', 0.08);
}

export function pickupSound() {
  tone(523, 0.12, 'sine', 0.12);
  tone(784, 0.18, 'sine', 0.12, 0.09);
}

export function unlockSound() {
  tone(392, 0.1, 'square', 0.06);
  tone(523, 0.14, 'square', 0.06, 0.1);
}

export function sparkSound() {
  tone(1800, 0.05, 'sawtooth', 0.05);
  tone(2400, 0.06, 'sawtooth', 0.04, 0.05);
}

export function winSound() {
  // A low foghorn swell, then a rising chime.
  tone(98, 1.4, 'sine', 0.16);
  tone(147, 1.4, 'sine', 0.1, 0.05);
  [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, 'sine', 0.1, 0.5 + i * 0.12));
}
