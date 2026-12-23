// Весь звук синтезируется на лету: выстрелы, взрывы и музыка. Ни одного файла.
import { TANKS } from './data.js';
let ac, sfx, mus, shot, noise, dly, last = {}, mode = 'menu', zone = 0, step = 0, next = 0;
export const vol = { sfx: 0.7, mus: 0.45 };
export function initAudio(only) {
  if (ac) { ac.resume(); return; } if (only) return;
  ac = new AudioContext(); const c = ac.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 6; c.connect(ac.destination);
  sfx = ac.createGain(); mus = ac.createGain(); sfx.connect(c); mus.connect(c); setVol();
  dly = ac.createDelay(1); dly.delayTime.value = 0.363; const fb = ac.createGain(); fb.gain.value = 0.35; const dg = ac.createGain(); dg.gain.value = 0.3; dly.connect(fb).connect(dly); dly.connect(dg).connect(mus);
  // выстрелы и взрывы идут через перегруз и короткое эхо открытого поля
  shot = ac.createGain(); const ws = ac.createWaveShaper(), cv = ac.createConvolver(), wet = ac.createGain(), ir = ac.createBuffer(2, ac.sampleRate * 1.3, ac.sampleRate); ws.curve = Float32Array.from({ length: 513 }, (_, i) => Math.tanh(((i - 256) / 256) * 2.1)); for (let c2 = 0; c2 < 2; c2++) { const q = ir.getChannelData(c2); let lp = 0; for (let i = 0; i < q.length; i++) { const f = i / q.length; lp += (Math.random() * 2 - 1 - lp) * (0.5 - 0.42 * f); q[i] = lp * (1 - f) ** 3.2 * (i < 900 ? i / 900 : 1); } } cv.buffer = ir; wet.gain.value = 0.3; shot.connect(ws); ws.connect(sfx); ws.connect(cv).connect(wet).connect(sfx);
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

// выстрел из пушки: щелчок волны, удар, раскат и лязг затвора. z калибр 0..1
function cannon(v, pan, z, auto, foe) {
  const o = { pan, out: shot }, t = ac.currentTime, w = R(0.93, 1.07);
  if (auto) { hiss(0.018, 0.4 * v, 9500, 4000, o); hiss(0.075, 0.42 * v, 3400 * w, 420, o); tone('sine', 175 * w, 62, 0.085, 0.5 * v, o); return; }
  hiss(0.022 + z * 0.02, 0.55 * v, 11000, 2800, o); tone('sine', (185 - z * 75) * w, 33, 0.17 + z * 0.26, (0.62 + z * 0.3) * v, o); tone('triangle', (95 - z * 25) * w, 28, 0.12 + z * 0.2, 0.34 * v, o); hiss(0.13 + z * 0.24, (0.46 + z * 0.14) * v, (3300 - z * 1500) * w, 150, o);
  if (every(foe ? 'tf' : 'tl', 170)) hiss(0.55 + z * 0.8, (0.07 + z * 0.05) * v, 850, 80, { ...o, a: 0.04 });
  if (!foe && z > 0.12 && every('mc', 420)) { const q = t + 0.2 + z * 0.28; hiss(0.035, 0.07 * v, 3400, 2300, { pan, t: q, type: 'bandpass', q: 5 }); tone('square', 540, 380, 0.03, 0.022 * v, { pan, t: q, cut: 2600 }); hiss(0.05, 0.08 * v, 2100, 1400, { pan, t: q + 0.11, type: 'bandpass', q: 6 }); }
}
function gun(k, i, v, pan) {
  const T = TANKS[k]; if (!every('sh' + i, 45)) return; const z = Math.max(0, Math.min(1, (T.dmg * Math.min(2, T.pellets) - 12) / 48)); if (T.boom > 2.4) { cannon(v, pan, Math.max(0.75, z)); return; }
  if (['katyusha', 'buratino', 'porcupine'].includes(k)) { hiss(0.55, 0.3 * v, 700, 3600, { pan, out: shot, type: 'bandpass', q: 1.1, a: 0.02 }); hiss(0.1, 0.4 * v, 4200, 500, { pan, out: shot }); tone('sine', 120, 45, 0.2, 0.4 * v, { pan, out: shot }); return; }
  if (k === 'duck') tone('sawtooth', 560, 330, 0.12, 0.09 * v, { pan, cut: 1700 }); if (k === 'ufo') tone('sine', 1500, 260, 0.14, 0.12 * v, { pan }); if (k === 'piano') tone('triangle', [262, 330, 392, 523][Math.floor(Math.random() * 4)], 262, 0.4, 0.14 * v, { pan });
  cannon(v * (T.rate >= 4.5 ? 0.62 : 0.9), pan, z, T.rate >= 4.5);
}

// at: { v громкость по расстоянию, pan }
export function play(k, d = {}, at = { v: 1, pan: 0 }) {
  if (!ac || at.v < 0.03) return; const { v, pan } = at, p = { pan };
  switch (k) {
    case 'shot': gun(d.k, d.i, v, pan); break;
    case 'eshot': if (every('es', 55)) cannon(v * 0.42, pan, { sniper: 0.55, boss: 0.9, heavy: 0.7, tower: 0.3, scout: 0.02 }[d.k] ?? 0.2, d.k === 'scout', 1); break;
    case 'far': { const q = R(0.05, 0.11); tone('sine', R(60, 80), 26, 1.1, q * 2.2, { pan: d.pan, a: 0.03 }); hiss(1.6, q, 420, 60, { pan: d.pan, a: 0.05 }); if (Math.random() < 0.45) for (let n = 3 + Math.floor(Math.random() * 6), i = 0; i < n; i++) hiss(0.07, 0.035, 900, 260, { pan: -d.pan, t: ac.currentTime + 1.2 + i * 0.1 }); break; }
    case 'boom': { if (!every('bm', 35)) return; const s = Math.min(1, d.r / 5), o = { pan, out: shot }; hiss(0.03, 0.5 * v, 9000, 2600, o); hiss(0.3 + s * 0.45, (0.42 + s * 0.4) * v, 2300 - s * 900, 70, o); tone('sine', 125 - s * 35, 25, 0.35 + s * 0.4, (0.5 + s * 0.4) * v, o); if (every('bt', 160)) hiss(0.9 + s, 0.1 * v, 500, 60, { ...o, a: 0.05 }); if (d.k === 'salute') tone('triangle', R(700, 1300), 300, 0.25, 0.1 * v, p); break; }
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
    if ([0, 3, 6, 10, 12].includes(i)) { tone('sine', i === 0 ? 105 : 82, 40, 0.26, i === 0 ? 0.3 : 0.2, { t, out: o }); hiss(0.05, 0.05, 700, 200, { t, out: o }); }
    if (bar === 3 && i > 11) hiss(0.05, 0.05 + (i - 11) * 0.03, 2600, 1500, { t, out: o, type: 'bandpass', q: 0.9 });
    if (i === 0 && bar % 2 === 0) tone('sawtooth', hz(r), hz(r), d * 10, 0.075, { t, out: o, cut: 460, a: 0.12 });
    if (i % 2 === 0 && (s >> 6) % 2 === 0) { const m = r + 24 + [0, ch[1] - ch[0], ch[2] - ch[0], 12][(i / 2 + bar) % 4]; tone('square', hz(m), hz(m), d * 1.2, 0.055, { t, out: o, cut: 2400 }).connect(dly); }
    if ((s >> 6) % 2 === 1 && [0, 6, 10].includes(i)) { const m = r + 24 + [ch[2] - ch[0], 12, ch[1] - ch[0]][[0, 6, 10].indexOf(i)]; tone('sawtooth', hz(m), hz(m), d * 3, 0.06, { t, out: o, cut: 1900, a: 0.01 }).connect(dly); }
  } else {
    if (i === 0) for (const c of ch) tone('triangle', hz(ROOT[zone % 7] + 12 + c), hz(ROOT[zone % 7] + 12 + c), d * 15, 0.11, { t, out: o, a: 0.25 });
    if (i % 4 === 0) { const m = ROOT[zone % 7] + 24 + ch[(i / 4 + bar) % 3]; tone('sine', hz(m), hz(m), 0.4, 0.13, { t, out: o }).connect(dly); }
    if (i === 0 || i === 10) tone('sine', hz(r - 12), hz(r - 12), 0.35, 0.3, { t, out: o }); if (i === 8) hiss(0.05, 0.05, 7000, 5000, { t, out: o, type: 'highpass' });
  }
}
