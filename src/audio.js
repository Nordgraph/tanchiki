// Выстрелы, попадания и взрывы лежат готовыми в web/snd (их просчитывает tools/sound.py), остальное и музыка синтезируются на лету.
import { TANKS } from './data.js';
let ac, sfx, mus, shot, noise, dly, last = {}, mode = 'menu', zone = 0, step = 0, next = 0;
export const vol = { sfx: 0.7, mus: 0.45, eng: 0.7 };
export function initAudio(only) {
  if (ac) { ac.resume(); return; } if (only) return;
  ac = new AudioContext(); const c = ac.createDynamicsCompressor(); c.threshold.value = -13; c.ratio.value = 4; c.attack.value = 0.012; c.release.value = 0.16; c.connect(ac.destination);
  sfx = ac.createGain(); mus = ac.createGain(); sfx.connect(c); mus.connect(c); setVol();
  dly = ac.createDelay(1); dly.delayTime.value = 0.363; const fb = ac.createGain(); fb.gain.value = 0.35; const dg = ac.createGain(); dg.gain.value = 0.3; dly.connect(fb).connect(dly); dly.connect(dg).connect(mus);
  // выстрелы и взрывы идут через перегруз и короткое эхо открытого поля
  shot = ac.createGain(); const ws = ac.createWaveShaper(), cv = ac.createConvolver(), wet = ac.createGain(), ir = ac.createBuffer(2, ac.sampleRate * 1.3, ac.sampleRate); ws.curve = Float32Array.from({ length: 513 }, (_, i) => Math.tanh(((i - 256) / 256) * 2.1)); for (let c2 = 0; c2 < 2; c2++) { const q = ir.getChannelData(c2); let lp = 0; for (let i = 0; i < q.length; i++) { const f = i / q.length; lp += (Math.random() * 2 - 1 - lp) * (0.5 - 0.42 * f); q[i] = lp * (1 - f) ** 3.2 * (i < 900 ? i / 900 : 1); } } cv.buffer = ir; wet.gain.value = 0.3; shot.connect(ws); ws.connect(sfx); ws.connect(cv).connect(wet).connect(sfx);
  noise = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  next = ac.currentTime + 0.1; setInterval(tick, 40); SND.forEach(load);
}
const load = (n) => { if (asked[n]) return; asked[n] = 1; fetch(`snd/${n}.mp3?2`).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((b) => { if (n[1] === '_') { const d = b.getChannelData(0), N = b.sampleRate * 0.05 | 0, A = Math.round(b.sampleRate * 0.1), E = Math.round(b.sampleRate * 2.5); for (let i = 0; i < N; i++) d[E - N + i] += (d[A - N + i] - d[E - N + i]) * (i + 1) / N; } smp[n] = b; }).catch(() => { /* без файла сыграет простой звук */ }); };
const SND = ['auto1', 'auto2', 'small1', 'small2', 'mid1', 'mid2', 'big1', 'big2', 'huge', 'hit1', 'hit2', 'boom1', 'boom2', 'blast1', 'blast2', 'ric1', 'ric2', 'hitme', 'e_track'], smp = {}, asked = {};
// голос танка: «ключ пушка высота мотор высота». Пушки и моторы просчитывает tools/sound.py, высота делает двух соседей разными
const VOICE = Object.fromEntries(`scout mg 1.05 v8 1.12|hammer how 1.12 v12 .86|engineer pak .95 six 1|porcupine rkt 1.15 six .9|t34 long 1.06 v12 1.06|sherman pak .9 radial 1|renault pak 1.25 four 1.16|kv2 how .96 v12 .8|tiger long .88 petrol .88|merkava smooth 1.02 turbo .92|abrams smooth 1.06 turbine 1|maus long .8 petrol .72
t26 pak 1.18 four 1.06|bt7 pak 1.1 petrol 1.24|luchs mg 1.14 petrol 1.32|stuart pak 1.14 radial 1.16|chaffee pak .98 v8 1|amx13 long 1.18 v8 1.2|tankette mg 1.26 four 1.34|pt76 pak .92 six 1.16|sheridan rkt 1 two 1.14|pz4 long 1.12 petrol 1.06|panther long .98 petrol .96|cromwell pak .94 petrol 1.14|centurion long .92 petrol .92|t55 long .9 v12 .98|patton long .94 two .92|t72 smooth .98 v12 .94|leo2 smooth 1.1 turbo 1.06|challenger smooth .94 turbo .86|leclerc smooth 1.16 turbo 1.18|t90 smooth .96 v12 .9|k2 smooth 1.12 turbo 1.12|armata smooth .9 turbo 1|strv smooth 1.2 turbine .86
kv1 long 1.02 v12 .88|is2 heavy 1.06 v12 .84|is7 heavy .98 v12 .76|churchill pak .88 four .82|matilda pak 1.06 six .82|kingtiger heavy 1.12 petrol .8|t35 pak 1.02 petrol .84|charb1 pak .86 six .88|mark4 pak .84 four .72|isu152 how .9 v12 .82|su85 long 1 v12 1.02|stug long 1.08 petrol 1.1|hetzer long 1.14 six 1.1|katyusha rkt 1.08 six 1.06|shilka mg .92 six .96|buratino rkt .86 v12 .92|sturmtiger how .8 petrol .78
teapot pak 1.3 steam 1|duck pak 1.36 moto 1|pumpkin how 1.3 moto .72|ufo mg .8 hum 1|crab pak .96 two .8|fridge pak .8 cool 1|piano mg .86 cool 1.3|dragon rkt .94 beast 1`.split(/[|\n]/).map((l) => { const [k, g, a, e, b] = l.split(' '); return [k, { g, gr: +a, e, er: +b }]; }));
// готовый звук: чем дальше, тем тише и глуше
function hitS(n, v, { pan = 0, rate = 1, far = 1, t = ac.currentTime } = {}) {
  const b = smp[n] || smp[n + (Math.random() < 0.5 ? 1 : 2)]; if (!b) return false; const s = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner(); s.buffer = b; s.playbackRate.value = rate * R(0.95, 1.06); g.gain.value = v; p.pan.value = pan; let o = s;
  if (far < 0.85) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500 + 12000 * far * far; o = o.connect(f); } o.connect(g).connect(p).connect(sfx); s.start(t); return true;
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

// звон брони и железа: несколько негармоничных призвуков
function clank(f, v, d, { t = ac.currentTime, pan = 0, out = sfx } = {}) { [1, 1.51, 2.13, 2.87].forEach((k, i) => tone(i % 2 ? 'triangle' : 'sine', f * k * R(0.98, 1.02), f * k * 0.97, d / (1 + i * 0.5), v / (1 + i * 0.7), { t, pan, out })); hiss(0.02, v * 0.8, f * 6, f * 3, { t, pan, out, type: 'bandpass', q: 1.5 }); }
// выстрел из пушки: щелчок волны, удар в грудь, гул ствола, раскат, потом затвор и гильза. z калибр 0..1
function cannon(v, pan, z, auto, foe, as) {
  const o = { pan, out: shot }, t = ac.currentTime, w = R(0.93, 1.07);
  if (hitS(as ? as.g : auto ? 'auto' : z > 0.92 ? 'huge' : z > 0.5 ? 'big' : z > 0.18 ? 'mid' : 'small', v * (auto ? 0.62 : 0.8 + z * 0.35) * (as?.g === 'how' ? 0.78 : 1), { pan, far: v / (foe ? 0.5 : 0.9), rate: as ? as.gr : auto ? 1 : 1.08 - z * 0.12 })) return lock(v, pan, z, auto, foe, t);
  if (auto) { hiss(0.014, 0.5 * v, 10000, 4500, o); hiss(0.08, 0.5 * v, 3000 * w, 300, o); tone('sine', 150 * w, 48, 0.11, 0.66 * v, o); tone('sawtooth', 92 * w, 50, 0.07, 0.2 * v, { ...o, cut: 700 }); if (!foe && every('gz', 130)) clank(R(2100, 2900), 0.014 * v, 0.07, { pan, t: t + 0.12 }); return; }
  hiss(0.02 + z * 0.02, 0.7 * v, 12000, 2600, o); tone('sine', (150 - z * 60) * w, 27, 0.24 + z * 0.42, (0.8 + z * 0.35) * v, o); tone('sawtooth', (84 - z * 26) * w, 30, 0.16 + z * 0.22, (0.3 + z * 0.12) * v, { ...o, cut: 420 }); hiss(0.16 + z * 0.3, (0.56 + z * 0.16) * v, (2500 - z * 1200) * w, 110, o);
  hiss(0.2 + z * 0.14, 0.2 * v, (430 - z * 170) * w, (360 - z * 150) * w, { ...o, type: 'bandpass', q: 7 }); // гудит ствол
  if (every(foe ? 'tf' : 'tl', 170)) { hiss(0.8 + z * 1.1, (0.1 + z * 0.08) * v, 620, 55, { ...o, a: 0.06 }); if (z > 0.3) hiss(0.7, 0.05 * v, 300, 60, { ...o, t: t + 0.32 + z * 0.1, a: 0.12 }); }
  lock(v, pan, z, auto, foe, t);
}
// затвор, гильза и место для выстрела в музыке
function lock(v, pan, z, auto, foe, t) {
  if (foe) return; if (auto) { if (every('gz', 130)) clank(R(2100, 2900), 0.014 * v, 0.07, { pan, t: t + 0.12 }); return; } if (z > 0.35 && v > 0.8 && mus) { const m = vol.mus * 0.5; mus.gain.cancelScheduledValues(t); mus.gain.setTargetAtTime(m * 0.45, t, 0.012); mus.gain.setTargetAtTime(m, t + 0.13, 0.14); }
  if (z > 0.1 && every('mc', 420)) { const q = t + 0.24 + z * 0.3; clank(R(300, 340) - z * 90, 0.05 * v, 0.09, { pan, t: q }); clank(R(1500, 1900), 0.018 * v, 0.2, { pan, t: q + 0.07 }); hiss(0.05, 0.09 * v, 1500, 800, { pan, t: q + 0.17, type: 'bandpass', q: 4 }); clank(210 - z * 50, 0.075 * v, 0.1, { pan, t: q + 0.2 }); }
}
// мотор, гусеницы и привод башни: звучат всё время, пока танк жив. Две кольцевые записи (холостые и ход) перетекают друг в друга по оборотам
const eng = [], WHEELS = ['katyusha', 'ufo', 'duck'];
const ring = (n, to) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = smp[n]; s.loop = true; s.loopStart = 0.1; s.loopEnd = 2.5; g.gain.value = 0; s.connect(g).connect(to); s.start(0, 0.1 + Math.random() * 2); return { s, g: g.gain, r: s.playbackRate }; };
export function engine(i, on, { k = 't34', speed = 0, turn = 0, v = 1, pan = 0 } = {}) {
  if (!ac) return; let e = eng[i]; const t = ac.currentTime, V = VOICE[k] || VOICE.t34, a = `e_${V.e}0`, b = `e_${V.e}1`, S = (p, x, c = 0.07) => p.setTargetAtTime(x, t, c);
  if (e && (e.k !== k || !on)) { S(e.m.gain, 0, 0.09); if (e.k !== k || (e.off += 1) > 90) { for (const q of [e.a, e.b, e.tr]) q?.s.stop(t + 0.6); e.o.stop(t + 0.6); eng[i] = null; } return; } if (!on) return;
  if (!e) {
    load(a); load(b); load(V.g + 1); load(V.g + 2); if (!smp[a] || !smp[b]) return; e = eng[i] = { k, off: 0, rpm: 0, sp: 0, t, born: t }; e.p = ac.createStereoPanner(); e.p.connect(sfx); e.m = ac.createGain(); e.m.gain.value = 0; e.m.connect(e.p);
    e.lp = ac.createBiquadFilter(); e.lp.type = 'lowpass'; e.lp.frequency.value = 900; e.lp.connect(e.m); e.a = ring(a, e.lp); e.b = ring(b, e.lp); e.tr = smp.e_track && !WHEELS.includes(k) ? ring('e_track', e.m) : null;
    const f = ac.createBiquadFilter(), g = ac.createGain(); e.o = ac.createOscillator(); e.o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 3; g.gain.value = 0; e.o.connect(f).connect(g).connect(e.m); e.o.start(); e.sg = g.gain; // привод башни
  }
  // обороты: завёлся с рыком, на разгоне ревёт, на ходу переключает передачи, на сбросе газа опадает
  const dt = Math.min(0.1, t - e.t); e.t = t; e.off = 0; const push = Math.max(0, Math.min(1, (speed - e.sp) * 5)); e.sp += (speed - e.sp) * Math.min(1, dt * 3.2);
  const boot = Math.max(0, 1 - Math.abs(t - e.born - 0.35) / 0.45), gear = e.sp < 0.42 ? e.sp / 0.42 : 0.55 + (e.sp - 0.42) * 0.62, want = Math.max(boot * 0.75, speed < 0.05 ? 0 : 0.3 + gear * 0.55 + push * 0.25); e.rpm += (want - e.rpm) * Math.min(1, dt * (want > e.rpm ? 7 : 3.5));
  const r = Math.min(1.1, e.rpm), mix = Math.min(1, Math.max(0, (r - 0.12) / 0.34)), wob = 1 + Math.sin(t * 7.3 + i) * 0.012 * (1 - mix); v *= vol.eng;
  S(e.p.pan, pan); S(e.m.gain, 1, 0.12); S(e.lp.frequency, 700 + r * 4200 + push * 1500, 0.09); S(e.a.r, V.er * (0.94 + r * 0.9) * wob, 0.05); S(e.b.r, V.er * (0.62 + r * 0.5) * wob, 0.05);
  S(e.a.g, 0.42 * v * Math.cos(mix * 1.571), 0.05); S(e.b.g, (0.58 + push * 0.25) * v * Math.sin(mix * 1.571), 0.05); if (e.tr) { S(e.tr.r, 0.45 + speed * 0.8, 0.07); S(e.tr.g, speed > 0.05 ? (0.08 + speed * 0.2) * v : 0, 0.06); }
  S(e.o.frequency, 210 + turn * 160); S(e.sg, turn > 0.12 ? turn * 0.035 * v : 0, 0.06);
}
function gun(k, i, v, pan) {
  const T = TANKS[k], as = VOICE[k]; if (!every('sh' + i, 45)) return; if (as) { load(as.g + 1); load(as.g + 2); } const z = Math.max(0, Math.min(1, (T.dmg * Math.min(2, T.pellets) - 12) / 78)); if (T.boom > 2.4 && as?.g !== 'rkt') { cannon(v, pan, Math.max(0.75, z), 0, 0, as); return; }
  if (as?.g === 'rkt') { if (hitS('rkt', 0.8 * v, { pan, far: v, rate: as.gr })) return; hiss(0.55, 0.3 * v, 700, 3600, { pan, out: shot, type: 'bandpass', q: 1.1, a: 0.02 }); hiss(0.1, 0.4 * v, 4200, 500, { pan, out: shot }); tone('sine', 120, 45, 0.2, 0.4 * v, { pan, out: shot }); return; }
  if (k === 'duck') tone('sawtooth', 560, 330, 0.12, 0.09 * v, { pan, cut: 1700 }); if (k === 'ufo') tone('sine', 1500, 260, 0.14, 0.12 * v, { pan }); if (k === 'piano') tone('triangle', [262, 330, 392, 523][Math.floor(Math.random() * 4)], 262, 0.4, 0.14 * v, { pan });
  cannon(v * (T.rate >= 4.5 ? 0.62 : 0.9), pan, z, T.rate >= 4.5, 0, as);
}

// at: { v громкость по расстоянию, pan }
export function play(k, d = {}, at = { v: 1, pan: 0 }) {
  if (!ac || at.v < 0.03) return; const { v, pan } = at, p = { pan };
  switch (k) {
    case 'shot': gun(d.k, d.i, v, pan); break;
    case 'eshot': if (every('es', 55)) cannon(v * 0.5, pan, { sniper: 0.55, boss: 0.9, heavy: 0.7, tower: 0.3, scout: 0.02 }[d.k] ?? 0.2, d.k === 'scout', 1); break;
    case 'far': { const q = R(0.05, 0.11); tone('sine', R(60, 80), 26, 1.1, q * 2.2, { pan: d.pan, a: 0.03 }); hiss(1.6, q, 420, 60, { pan: d.pan, a: 0.05 }); if (Math.random() < 0.45) for (let n = 3 + Math.floor(Math.random() * 6), i = 0; i < n; i++) hiss(0.07, 0.035, 900, 260, { pan: -d.pan, t: ac.currentTime + 1.2 + i * 0.1 }); break; }
    case 'boom': { if (!every('bm', 35)) return; const s = Math.min(1, d.r / 5), o = { pan, out: shot }; if (hitS(s > 0.62 ? 'blast' : 'boom', (0.5 + s * 0.5) * v, { pan, far: v, rate: 1.2 - s * 0.3 })) { if (d.m && every('dm', 90)) for (let i = 0; i < 3; i++) clank(R(260, 900), 0.05 * v, R(0.1, 0.25), { pan, t: ac.currentTime + 0.05 + i * R(0.08, 0.2) }); break; } hiss(0.03, 0.5 * v, 9000, 2600, o); hiss(0.3 + s * 0.45, (0.42 + s * 0.4) * v, 2300 - s * 900, 70, o); tone('sine', 125 - s * 35, 25, 0.35 + s * 0.4, (0.5 + s * 0.4) * v, o); if (every('bt', 160)) hiss(0.9 + s, 0.1 * v, 500, 60, { ...o, a: 0.05 }); if (every('db', 120)) for (let i = 0; i < 3 + s * 4; i++) hiss(0.03, 0.09 * v * Math.random(), R(900, 2600), 500, { pan, t: ac.currentTime + 0.22 + Math.random() * 0.6 }); if (d.m && every('dm', 90)) for (let i = 0; i < 3; i++) clank(R(260, 900), 0.05 * v, R(0.1, 0.25), { pan, t: ac.currentTime + 0.05 + i * R(0.08, 0.2) }); if (d.k === 'salute') tone('triangle', R(700, 1300), 300, 0.25, 0.1 * v, p); break; }
    case 'spark': if (every('sp', 45)) { if (hitS('hit', (d.crit ? 0.6 : 0.36) * v, { pan, far: v, rate: d.crit ? 0.85 : R(0.95, 1.2) })) break; hiss(0.03, 0.12 * v, 5000, 1800, { pan, type: 'bandpass', q: 1.5 }); clank(d.crit ? R(620, 760) : R(380, 560), (d.crit ? 0.075 : 0.04) * v, d.crit ? 0.2 : 0.1, p); } break; // снаряд в броню
    case 'ric': if (every('rc', 70)) { if (hitS('ric', 0.5 * v, { pan, far: v })) break; const f = R(1900, 2900); tone('sine', f, f * 0.32, 0.38, 0.075 * v, p); tone('triangle', f * 1.02, f * 0.3, 0.3, 0.035 * v, p); clank(R(900, 1300), 0.03 * v, 0.08, p); } break;
    case 'tiledie': hiss(0.22, 0.3 * v, 1200, 160, p); for (let i = 0; i < 4; i++) hiss(0.04, 0.12 * v * Math.random(), R(700, 1600), 300, { pan, t: ac.currentTime + 0.06 + i * R(0.04, 0.09) }); break;
    case 'hurt': if (every('hu', 60)) { if (hitS('hitme', 0.75 * v, { pan })) break; tone('sine', 120, 42, 0.26, 0.5 * v, { pan, out: shot }); clank(R(150, 190), 0.17 * v, 0.34, p); hiss(0.1, 0.34 * v, 1500, 200, { pan, out: shot }); } break; // прилетело в корпус
    case 'down': tone('sawtooth', 330, 40, 0.9, 0.3, { cut: 900 }); hiss(0.9, 0.4, 900, 50); break;
    case 'revive': [392, 523, 659, 784].forEach((f, i) => tone('triangle', f, f, 0.22, 0.16, { t: ac.currentTime + i * 0.07 })); break;
    case 'dash': tone('sawtooth', 58, 150, 0.34, 0.34 * v, { pan, cut: 620, a: 0.02 }); hiss(0.3, 0.26 * v, 300, 1700, { pan, type: 'bandpass', q: 0.9, a: 0.02 }); break;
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
  const bpm = mode === 'boss' ? 138 : mode === 'fight' ? BPM[zone % 7] : mode === 'menu' ? 94 : 100, d = 60 / bpm / 4;
  while (next < ac.currentTime + 0.14) { note(step++, next, d); next += d; }
}
// меню: военный марш. Барабаны, низкие струнные, медь ведёт тему через раз, вдали бахает
const MC = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 53, 57, 60], [48, 55, 60, 64], [50, 57, 62, 65], [43, 55, 58, 62], [45, 52, 57, 61], [50, 57, 62, 65]];
const TH = [[[0, 62, 6], [6, 65, 2], [8, 69, 8]], [[0, 70, 6], [6, 69, 2], [8, 65, 8]], [[0, 65, 4], [4, 67, 4], [8, 69, 8]], [[0, 67, 11], [12, 64, 4]], [[0, 62, 6], [6, 65, 2], [8, 69, 8]], [[0, 70, 6], [6, 72, 2], [8, 74, 8]], [[0, 73, 8], [8, 69, 8]], [[0, 74, 14]]];
function march(s, t, d) {
  const i = s % 16, bar = (s >> 4) % 8, ch = MC[bar], lead = (s >> 7) % 2 === 1, o = mus, drum = (v, f = 92) => { tone('sine', f, 44, 0.34, v, { t, out: o }); hiss(0.06, v * 0.22, 900, 200, { t, out: o }); };
  if (i === 0) { drum(0.62); for (const c of ch) { tone('sawtooth', hz(c), hz(c), d * 15.5, 0.042, { t, out: o, cut: 520, a: 0.18 }); tone('sawtooth', hz(c) * 1.006, hz(c) * 1.006, d * 15.5, 0.03, { t, out: o, cut: 700, a: 0.3 }); } }
  if ([6, 8].includes(i)) drum(0.34, 78); if (i === 14 || (bar % 4 === 3 && i > 10)) drum(0.26, 110);
  const sn = { 4: 0.17, 12: 0.17, 7: 0.045, 10: 0.06, 11: 0.05, 14: 0.05, 15: 0.07 }[i] || (bar === 7 && i > 7 ? 0.03 + (i - 7) * 0.014 : 0); if (sn) { hiss(0.12, sn, 3600, 1500, { t, out: o, type: 'bandpass', q: 0.6 }); tone('triangle', 190, 140, 0.06, sn * 0.5, { t, out: o }); }
  if (i % 2 === 0) { const m = ch[0] + (i % 8 === 6 ? 7 : i % 8 === 4 ? 12 : 0); tone('sawtooth', hz(m), hz(m), d * 1.3, i % 4 ? 0.09 : 0.13, { t, out: o, cut: 480, a: 0.008 }); }
  if (lead) for (const [q, m, l] of TH[bar]) if (q === i) for (const [k, v, c] of [[1, 0.075, 1250], [1.004, 0.05, 900], [0.5, 0.07, 700]]) { const g = tone('sawtooth', hz(m) * k, hz(m) * k, d * l * 1.25, v, { t, out: o, cut: c, a: 0.05 }); if (k === 1) g.connect(dly); }
  if (i === 0 && bar % 4 === 2) { const b = smp[Math.random() < 0.5 ? 'big1' : 'blast1']; if (b) { const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner(); n.buffer = b; n.playbackRate.value = 0.72; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = 0.4; p.pan.value = R(-0.7, 0.7); n.connect(f).connect(g).connect(p).connect(o); n.start(t + d * R(2, 9)); } }
}
function note(s, t, d) {
  if (vol.mus < 0.01) return; if (mode === 'menu') return march(s, t, d); const i = s % 16, bar = (s >> 4) % 4, ch = CH[mode === 'boss' ? 2 : zone % 7][bar], r = ROOT[zone % 7] + ch[0], o = mus, F = mode === 'fight' || mode === 'boss', B = mode === 'boss';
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
