// Весь звук синтезируется на лету: выстрелы, взрывы и музыка. Ни одного файла.
let ac, sfx, mus, noise, dly, last = {}, mode = 'menu', zone = 0, step = 0, next = 0;
export const vol = { sfx: 0.7, mus: 0.45 };
export function initAudio(only) {
  if (ac) { ac.resume(); return; } if (only) return;
  ac = new AudioContext(); const c = ac.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 6; c.connect(ac.destination);
  sfx = ac.createGain(); mus = ac.createGain(); sfx.connect(c); mus.connect(c); setVol();
  dly = ac.createDelay(1); dly.delayTime.value = 0.363; const fb = ac.createGain(); fb.gain.value = 0.35; const dg = ac.createGain(); dg.gain.value = 0.3; dly.connect(fb).connect(dly); dly.connect(dg).connect(mus);
  noise = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  next = ac.currentTime + 0.1; setInterval(tick, 40);
}
export function setVol() { if (sfx) { sfx.gain.value = vol.sfx * 0.9; mus.gain.value = vol.mus * 0.5; } }
export const setMusic = (m, z = 0) => { mode = m; zone = z; };

function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function tone(type, f0, f1, d, v, { t = ac.currentTime, a = 0.002, pan = 0, out = sfx, cut = 0 } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); env(g, t, a, v, d); let n = o;
  if (cut) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; n = n.connect(f); } n = n.connect(g); if (pan) { const p = ac.createStereoPanner(); p.pan.value = pan; n = n.connect(p); } n.connect(out); o.start(t); o.stop(t + a + d + 0.03); return g;
}
function hiss(d, v, f0, f1, { t = ac.currentTime, type = 'lowpass', q = 0.8, pan = 0, out = sfx, a = 0.001 } = {}) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d); env(g, t, a, v, d); let n = s.connect(f).connect(g); if (pan) { const p = ac.createStereoPanner(); p.pan.value = pan; n = n.connect(p); } n.connect(out); s.start(t, Math.random()); s.stop(t + a + d + 0.03);
}
const every = (k, ms) => { const n = performance.now(); if (n - (last[k] || 0) < ms) return false; last[k] = n; return true; };
const R = (a, b) => a + Math.random() * (b - a);

// at: { v громкость по расстоянию, pan }
export function play(k, d = {}, at = { v: 1, pan: 0 }) {
  if (!ac || at.v < 0.03) return; const { v, pan } = at, p = { pan };
  switch (k) {
    case 'shot': if (d.k === 'scout') { if (!every('ss' + d.i, 40)) return; tone('square', R(420, 480), 120, 0.07, 0.09 * v, p); hiss(0.06, 0.16 * v, 5000, 900, p); } else if (d.k === 'hammer') { tone('sine', 190, 38, 0.32, 0.6 * v, p); hiss(0.24, 0.42 * v, 2600, 160, p); } else if (d.k === 'porcupine') { hiss(0.2, 0.42 * v, 4200, 260, p); tone('triangle', 210, 55, 0.16, 0.36 * v, p); } else { tone('square', 320, 75, 0.11, 0.14 * v, p); hiss(0.1, 0.22 * v, 3600, 400, p); } break;
    case 'eshot': if (every('es', 55)) { tone('sawtooth', d.k === 'sniper' ? 900 : d.k === 'boss' ? 180 : 260, d.k === 'sniper' ? 120 : 90, d.k === 'sniper' ? 0.25 : 0.12, 0.09 * v, { pan, cut: 1800 }); } break;
    case 'boom': { if (!every('bm', 35)) return; const s = Math.min(1, d.r / 5); hiss(0.35 + s * 0.5, (0.35 + s * 0.4) * v, 1500 - s * 600, 60, p); tone('sine', 120 - s * 30, 26, 0.35 + s * 0.35, (0.4 + s * 0.35) * v, p); if (d.k === 'salute') tone('triangle', R(700, 1300), 300, 0.25, 0.1 * v, p); break; }
    case 'spark': if (every('sp', 45)) hiss(0.045, 0.1 * v, d.crit ? 7000 : 4200, 1800, { pan, type: 'bandpass', q: 2 }); if (d.crit && every('cr', 80)) tone('square', 1200, 700, 0.07, 0.05 * v, p); break;
    case 'ric': if (every('rc', 60)) tone('triangle', R(1500, 2400), R(600, 900), 0.14, 0.07 * v, p); break;
    case 'tiledie': hiss(0.22, 0.26 * v, 1200, 200, p); break;
    case 'hurt': tone('sawtooth', 210, 60, 0.2, 0.26 * v, { pan, cut: 1300 }); hiss(0.14, 0.3 * v, 900, 150, p); break;
    case 'down': tone('sawtooth', 330, 40, 0.9, 0.3, { cut: 900 }); hiss(0.9, 0.4, 900, 50); break;
    case 'revive': [392, 523, 659, 784].forEach((f, i) => tone('triangle', f, f, 0.22, 0.16, { t: ac.currentTime + i * 0.07 })); break;
    case 'dash': hiss(0.24, 0.24 * v, 500, 3800, { pan, type: 'bandpass', q: 1.2 }); break;
    case 'ability': tone('sawtooth', 160, 640, 0.3, 0.14 * v, { pan, cut: 2400 }); tone('sine', 80, 320, 0.3, 0.25 * v, p); break;
    case 'pick': if (d.k === 'scrap') { if (every('pk', 28)) { last.pn = performance.now() - (last.pt || 0) < 400 ? Math.min(14, (last.pn || 0) + 1) : 0; last.pt = performance.now(); tone('triangle', 780 * 2 ** (last.pn / 24), 780 * 2 ** (last.pn / 24), 0.07, 0.07); } } else { tone('sine', 520, 1040, 0.18, 0.2); } break;
    case 'arc': case 'bolt': if (every('ar', 60)) { hiss(0.13, 0.22 * v, 8000, 2200, { pan, type: 'highpass' }); tone('sawtooth', 1300, 90, 0.12, 0.08 * v, p); } break;
    case 'spawn': if (every('sw', 90)) tone('sine', 700, 180, 0.35, 0.05 * v, p); break;
    case 'roar': tone('sawtooth', 70, 150, 0.7, 0.4, { cut: 700, a: 0.05 }); hiss(0.8, 0.3, 300, 1200, { a: 0.1 }); break;
    case 'warn': for (let i = 0; i < 3; i++) tone('square', 640, 640, 0.09, 0.09, { t: ac.currentTime + i * 0.16, cut: 2400 }); break;
    case 'emp': tone('sawtooth', 1800, 60, 0.6, 0.2 * v, { pan, cut: 3000 }); hiss(0.5, 0.25 * v, 9000, 400, p); break;
    case 'laser': tone('sawtooth', 220, 205, 1.4, 0.14 * v, { pan, cut: 2600 }); tone('square', 1320, 1250, 1.4, 0.04 * v, { pan, cut: 4000 }); break;
    case 'blink': tone('sine', 300, 1800, 0.16, 0.22 * v, p); break;
    case 'rally': [392, 523, 659].forEach((f, i) => tone('sawtooth', f, f, 0.22, 0.12, { t: ac.currentTime + i * 0.1, cut: 2200, a: 0.01 })); break;
    case 'smoke': hiss(0.7, 0.2 * v, 3000, 500, p); break;
    case 'decoy': tone('sine', 200, 700, 0.3, 0.2 * v, p); break;
    case 'build': hiss(0.16, 0.25 * v, 900, 200, p); tone('triangle', 160, 90, 0.12, 0.2 * v, p); break;
    case 'jump': tone('sawtooth', 90, 340, 0.5, 0.25 * v, { pan, cut: 900 }); break;
    case 'text': tone('triangle', 1900, 900, 0.12, 0.1 * v, p); break;
    case 'land': if (d.k?.startsWith('boss')) { hiss(0.6, 0.5 * v, 700, 50, p); tone('sine', 90, 24, 0.6, 0.6 * v, p); } break;
    case 'wave': tone('sawtooth', 196, 196, 0.35, 0.16, { cut: 1400, a: 0.02 }); tone('sawtooth', 294, 294, 0.5, 0.16, { cut: 1400, a: 0.02, t: ac.currentTime + 0.2 }); break;
    case 'win': [392, 494, 587, 784, 988].forEach((f, i) => { tone('triangle', f, f, 0.4, 0.17, { t: ac.currentTime + i * 0.09 }); tone('square', f / 2, f / 2, 0.3, 0.04, { t: ac.currentTime + i * 0.09, cut: 1600 }); }); break;
    case 'lose': [392, 349, 311, 233].forEach((f, i) => tone('sawtooth', f, f * 0.97, 0.5, 0.14, { t: ac.currentTime + i * 0.24, cut: 1100, a: 0.02 })); break;
    case 'ping': tone('sine', 880, 880, 0.12, 0.2); tone('sine', 1318, 1318, 0.2, 0.2, { t: ac.currentTime + 0.1 }); break;
    case 'mark': [660, 880, 1320].forEach((f, i) => tone('triangle', f, f, 0.16, 0.14, { t: ac.currentTime + i * 0.07 })); break;
    case 'goal': [392, 523, 659, 784, 1046].forEach((f, i) => tone('sawtooth', f, f, 0.3, 0.1, { t: ac.currentTime + i * 0.09, cut: 3000 })); hiss(1.2, 0.25, 1500, 900, { a: 0.2 }); break;
    case 'ui': tone('triangle', 520, 660, 0.05, 0.12); break;
    case 'card': tone('triangle', 330, 660, 0.12, 0.2); tone('sine', 990, 1320, 0.2, 0.1, { t: ac.currentTime + 0.07 }); break;
    case 'no': tone('square', 170, 130, 0.13, 0.09, { cut: 900 }); break;
    case 'coin': for (let i = 0; i < 9; i++) tone('triangle', 1500 + (i % 2) * 400, 1500 + (i % 2) * 400, 0.05, 0.08, { t: ac.currentTime + i * i * 0.022 }); break;
  }
}

// ---------- музыка: 16 шагов, 4 аккорда, слои включаются по режиму ----------
const CH = [[[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], [[0, 3, 7], [5, 8, 12], [-4, 0, 3], [-5, -1, 2]], [[0, 3, 7], [1, 5, 8], [0, 3, 7], [-2, 1, 5]], [[0, 4, 7], [5, 9, 12], [7, 11, 14], [5, 9, 12]], [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]], [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]], [[0, 3, 7], [-1, 2, 5], [0, 3, 7], [3, 7, 10]]], ROOT = [45, 43, 40, 41, 38, 43, 36], BPM = [126, 120, 132, 128, 116, 136, 122];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
function tick() {
  if (ac.state !== 'running') return; if (next < ac.currentTime - 0.3) next = ac.currentTime + 0.05;
  const bpm = mode === 'boss' ? 138 : mode === 'fight' ? BPM[zone % 7] : 100, d = 60 / bpm / 4;
  while (next < ac.currentTime + 0.14) { note(step++, next, d); next += d; }
}
function note(s, t, d) {
  if (vol.mus < 0.01) return; const i = s % 16, bar = (s >> 4) % 4, ch = CH[mode === 'boss' ? 2 : zone % 7][bar], r = ROOT[zone % 7] + ch[0], o = mus, F = mode === 'fight' || mode === 'boss', B = mode === 'boss';
  if (F) {
    if (i % 4 === 0 || (B && i === 14)) { tone('sine', 130, 42, 0.17, 0.75, { t, out: o }); }
    if (i === 4 || i === 12) { hiss(0.14, 0.32, 3200, 900, { t, out: o, type: 'bandpass', q: 0.7 }); tone('triangle', 210, 130, 0.09, 0.2, { t, out: o }); }
    if (i % 2 === 0 || B) hiss(i % 4 === 2 ? 0.07 : 0.025, i % 4 === 2 ? 0.12 : 0.07, 9000, 7000, { t, out: o, type: 'highpass' });
    if ([0, 3, 6, 8, 11, 14].includes(i) || B) tone('sawtooth', hz(r - 12 + (i === 14 ? 12 : 0)), hz(r - 12), d * 1.5, 0.27, { t, out: o, cut: B ? 760 : 520 });
    if (i % 2 === 0 && (s >> 6) % 2 === 0) { const m = r + 24 + [0, ch[1] - ch[0], ch[2] - ch[0], 12][(i / 2 + bar) % 4]; tone('square', hz(m), hz(m), d * 1.2, 0.055, { t, out: o, cut: 2400 }).connect(dly); }
    if ((s >> 6) % 2 === 1 && [0, 6, 10].includes(i)) { const m = r + 24 + [ch[2] - ch[0], 12, ch[1] - ch[0]][[0, 6, 10].indexOf(i)]; tone('sawtooth', hz(m), hz(m), d * 3, 0.06, { t, out: o, cut: 1900, a: 0.01 }).connect(dly); }
  } else {
    if (i === 0) for (const c of ch) tone('triangle', hz(ROOT[zone % 7] + 12 + c), hz(ROOT[zone % 7] + 12 + c), d * 15, 0.11, { t, out: o, a: 0.25 });
    if (i % 4 === 0) { const m = ROOT[zone % 7] + 24 + ch[(i / 4 + bar) % 3]; tone('sine', hz(m), hz(m), 0.4, 0.13, { t, out: o }).connect(dly); }
    if (i === 0 || i === 10) tone('sine', hz(r - 12), hz(r - 12), 0.35, 0.3, { t, out: o }); if (i === 8) hiss(0.05, 0.05, 7000, 5000, { t, out: o, type: 'highpass' });
  }
}
