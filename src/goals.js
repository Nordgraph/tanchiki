// Новые задания боя: охота, ящики, эстафета, гонка, тир, перехват, сапёры, вышка, футбол, авианосцы.
import { EN, WW, HH } from './data.js';
import { clamp, r2 } from './util.js';
const { cos, sin, atan2, hypot, min, max, random, ceil, floor } = Math;
export const BALL_R = 1.5, GOAL = { x: WW - 2, y: HH / 2, h: 5 };

// места для меток: считаются из сида, у обоих одинаковые
export function goalSpots(n, r) {
  const put = (k, o = {}, far = 9) => { const l = []; for (let t = 0; l.length < k && t < 400; t++) { const x = 6 + r() * (WW - 12), y = 5 + r() * (HH - 10); if (hypot(x - 5, y - HH / 2) < 13 || l.some((q) => hypot(q.x - x, q.y - y) < far)) continue; l.push({ x: r2(x), y: r2(y), d: 0, ...o }); } return l; };
  let marks = [], ball = null;
  if (n.obj === 'crates') marks = put(9, { k: 'crate' }); if (n.obj === 'relay') marks = put(3, { k: 'flag', cl: 4.6 }, 17).sort((a, b) => a.x - b.x); if (n.obj === 'bombs') marks = put(3, { k: 'bomb', cl: 3.4 }, 16).map((m, i) => ({ ...m, t: 38 + i * 17 })); if (n.obj === 'defend') marks = [{ k: 'tower', x: WW / 2, y: HH / 2, d: 0, cl: 5, hp: 1 }];
  if (n.obj === 'race') { const a0 = r() * 6; marks = [...Array(10).keys()].map((i) => ({ k: 'gate', d: 0, x: r2(WW / 2 + cos(a0 + i * 2.1) * WW * (0.24 + 0.14 * r())), y: r2(HH / 2 + sin(a0 + i * 2.1) * HH * (0.22 + 0.14 * r())), cl: 3 })); }
  if (n.obj === 'ball') { ball = { x: WW / 2 - 6, y: HH / 2, vx: 0, vy: 0, a: 0, n: 0 }; marks = [{ k: 'goal', x: GOAL.x - 2, y: GOAL.y, d: 0, cl: 6 }]; }
  return { marks, ball };
}
export const GOALS = {
  goalPlan(n) {
    const m = this.mul(); if (n.obj === 'hunt') { this.spawnEnemy('ace', WW - 12, HH / 2, this.depth > 4 ? this.affix() : null); this.group(this.mob((5 + this.depth) * m.cnt), 0); }
    if (n.obj === 'carrier') for (const y of [HH * 0.25, HH * 0.75]) this.spawnEnemy('carrier', WW - 10, y); this.trN = 0; this.trT = 1;
  },
  tallyGoal() { return Math.round((15 + this.depth * 0.9) * this.mul().cnt); },
  markHit([i, v, k]) { const m = this.marks[i]; if (!m) return; if (k === 'hp') { m.hp = v; return; } m.d = v; if (v === 1) { this.fx('mark', { x: m.x, y: m.y, k: m.k }); if (m.k === 'crate' || m.k === 'gate' || m.k === 'flag') { for (let q = 0; q < 3; q++) this.drop('scrap', m.x, m.y, m.k === 'flag' ? 2 : 1); if (random() < 0.12) this.drop('heart', m.x, m.y, 20); } } if (v === 2) this.fx('boom', { x: m.x, y: m.y, r: 9, k: 'big' }); },
  goal(n, dt) {
    const l = this.actives().filter((p) => p.state === 'ok'), M = this.marks, d = this.depth, near = (m, R) => l.filter((p) => hypot(p.x - m.x, p.y - m.y) < R).length, done = () => M.filter((m) => m.d).length;
    switch (n.obj) {
      case 'range': this.tickRange(dt); break;
      case 'hunt': this.trickle(dt, 7 + d * 0.35, 6.5); if (this.fightT > 1 && !this.enemies.some((e) => e.k === 'ace')) this.win(); break;
      case 'carrier': this.trickle(dt, 5 + d * 0.3, 8); if (this.fightT > 1 && !this.enemies.some((e) => e.k === 'carrier')) this.win(); break;
      case 'crates': M.forEach((m, i) => { if (!m.d && near(m, 2.2)) this.emit('mk', [i, 1]); }); this.prog = (done() / M.length) * 100; this.trickle(dt, 9 + d * 0.45); if (done() === M.length) this.win(); break;
      case 'race': { const i = M.findIndex((m) => !m.d); if (i < 0) return this.win(); this.prog = (i / M.length) * 100; if (near(M[i], 2.8)) { this.emit('mk', [i, 1]); this.fast = this.fightT; } this.trickle(dt, 7 + d * 0.35); break; }
      case 'relay': { const i = M.findIndex((m) => !m.d); if (i < 0) return this.win(); const c = near(M[i], 4.4); this.prog = c ? this.prog + dt * (c > 1 ? 12 : 8.5) : max(0, this.prog - dt * 2); if (this.prog >= 100) { this.prog = 0; this.emit('mk', [i, 1]); } this.trickle(dt, 9 + d * 0.45); break; }
      case 'tally': { const g = this.tallyGoal(); this.prog = min(100, (this.tally / g) * 100); this.trickle(dt, 11 + d * 0.5, 3.2); if (this.tally >= g) this.win(); break; }
      case 'trucks': { this.trT -= dt; const on = this.enemies.filter((e) => e.k === 'runner'); if (this.trN < 4 && (this.trT <= 0 || (!on.length && this.trT < 6))) { this.trN++; this.trT = 11; const q = this.spawnPoint(); this.spawnEnemy('runner', q.x, q.y); } for (const e of on) if (e.age > 34) { this.fxr('text', { x: r2(e.x), y: r2(e.y), s: 'ушёл' }); this.fxr('smoke', { x: r2(e.x), y: r2(e.y), r: 3 }); this.kill(e, -1); } this.prog = ((this.trN - on.length) / 4) * 100; this.trickle(dt, 6 + d * 0.35, 6.5); if (this.trN >= 4 && !on.length) this.win(); break; }
      case 'bombs': M.forEach((m, i) => { if (m.d) return; m.t -= dt; m.f = near(m, 3.2) ? min(1, (m.f || 0) + dt / (near(m, 3.2) > 1 ? 2 : 3.2)) : max(0, (m.f || 0) - dt * 0.3); if (m.f >= 1) this.emit('mk', [i, 1]); else if (m.t <= 0) { this.emit('mk', [i, 2]); this.zone(m.x, m.y, 9, 0.05, 34, 'big'); } }); this.prog = (done() / M.length) * 100; this.trickle(dt, 8 + d * 0.4); if (done() === M.length) this.win(); break;
      case 'defend': { const t = M[0]; if (t.hp > 0) { this.prog += (dt * 100) / 45; for (const b of this.bullets) if (b.own === 2 && b.life > 0 && hypot(b.x - t.x, b.y - t.y) < 1.8) { b.life = 0; this.send('bx', b.id); t.hp -= b.dmg / (420 * (1 + d * 0.1)); } if (t.hp <= 0) { t.hp = 0; t.t = 7; this.fxr('boom', { x: t.x, y: t.y, r: 4 }); } } else { this.prog = max(0, this.prog - dt * 1.5); if ((t.t -= dt * (near(t, 4) ? 2.5 : 1)) <= 0) t.hp = 1; } this.trickle(dt, 9 + d * 0.45, 4.6); if (this.prog >= 100) this.win(); break; }
      case 'ball': this.kickBall(dt, l); this.trickle(dt, 7 + d * 0.35); if (this.ball.n >= 2) this.win(); break;
    }
  },
  kickBall(dt, l) {
    const b = this.ball; b.vx *= 1 - 0.7 * dt; b.vy *= 1 - 0.7 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
    for (const o of [...l, ...this.enemies.filter((e) => !e.born && !EN[e.k].fly)]) { const dx = b.x - o.x, dy = b.y - o.y, q = hypot(dx, dy) || 1, R = BALL_R + (o.r || 1); if (q < R) { const f = (o.dashT > 0 ? 26 : 5) + max(0, (o.vx * dx + o.vy * dy) / q) * (o.r ? 0.5 : 1.15), v = (b.vx * dx + b.vy * dy) / q; if (v < f) { b.vx += (dx / q) * (f - v); b.vy += (dy / q) * (f - v); } b.x = o.x + (dx / q) * R; b.y = o.y + (dy / q) * R; } }
    const ox = b.x, oy = b.y; this.collide(b, BALL_R - 0.2); if (Math.abs(b.x - ox) > 0.001) b.vx = -b.vx * 0.7 + (b.x - ox); if (Math.abs(b.y - oy) > 0.001) b.vy = -b.vy * 0.7 + (b.y - oy); const v = hypot(b.vx, b.vy); if (v > 34) { b.vx *= 34 / v; b.vy *= 34 / v; } b.a += v * dt / BALL_R;
    b.st = v < 0.8 ? (b.st || 0) + dt : 0; if (b.st > 14) { b.x = WW / 2; b.y = HH / 2; b.st = 0; } // закатился в угол: выносим в центр
    if (b.x > GOAL.x - 1.6 && Math.abs(b.y - GOAL.y) < GOAL.h) { b.n++; this.fxr('goal', { x: GOAL.x, y: GOAL.y, n: b.n }); b.x = WW / 2 - 6; b.y = HH / 2; b.vx = b.vy = 0; } this.prog = b.n * 50;
  },
  // снаряды толкают мяч: каждый считает свои
  ballShots() { const b = this.ball; if (!b || this.phase !== 'fight') return; for (const q of this.bullets) if (q.own === this.me && q.life > 0 && q.k !== 3 && hypot(q.x - b.x, q.y - b.y) < BALL_R + q.r) { q.life = 0; const v = hypot(q.vx, q.vy) || 1, f = min(13, 2.2 + q.dmg * 0.16); this.emitHost('bk', [r2((q.vx / v) * f), r2((q.vy / v) * f)]); this.fx('wall', { x: q.x, y: q.y }); } },
  goalPack() { const o = this.node?.obj; if (o === 'ball' && this.ball) return [r2(this.ball.x), r2(this.ball.y), this.ball.n, r2(this.ball.a)]; if (o === 'bombs' || o === 'defend') return this.marks.map((m) => [ceil(m.t || 0), r2(m.f || 0), r2(m.hp || 0)]); return this.tally; },
  goalUnpack(d) { const o = this.node?.obj; if (o === 'ball' && this.ball) { const b = this.ball; [b.tx, b.ty, b.n, b.a] = d; b.x += (b.tx - b.x) * 0.5; b.y += (b.ty - b.y) * 0.5; } else if (Array.isArray(d)) d.forEach((q, i) => { const m = this.marks[i]; if (m) [m.t, m.f, m.hp] = q; }); else this.tally = d; },
  // подпись сверху экрана: [текст, доля полоски или null, подпись на полоске]
  goalText() {
    const n = this.node, M = this.marks, dn = M.filter((m) => m.d).length, c = (k) => this.enemies.filter((e) => e.k === k), pr = this.prog / 100, pc = floor(this.prog) + '%';
    switch (n?.obj) {
      case 'range': return [`Полигон: ${this.dps} урона/с`, null, ''];
      case 'hunt': { const e = c('ace')[0]; return ['Подбейте Туза', e ? e.hp / e.max : 1, '']; } case 'carrier': { const l = c('carrier'); return [`Авианосцы: осталось ${l.length}`, l.length ? l.reduce((s, e) => s + e.hp / e.max, 0) / 2 : 0, '']; }
      case 'crates': return [`Ящики: ${dn} из ${M.length}`, pr, '']; case 'race': return [`Кольцо ${min(dn + 1, M.length)} из ${M.length}`, pr, '']; case 'relay': return [`Точка ${min(dn + 1, 3)} из 3`, pr, pc]; case 'tally': return [`Подбито ${min(this.tally, this.tallyGoal())} из ${this.tallyGoal()}`, pr, ''];
      case 'trucks': return ['Не дайте грузовикам уйти', pr, '']; case 'bombs': { const q = M.filter((m) => !m.d).sort((a, b) => a.t - b.t)[0]; return [`Бомбы: осталось ${M.length - dn}`, q ? q.f || 0 : 1, q ? `рванёт через ${max(0, ceil(q.t))} с` : '']; }
      case 'defend': return [M[0]?.hp > 0 ? 'Берегите вышку' : 'Вышка сломана, чинится', M[0]?.hp || 0, pc]; case 'ball': return [`Забито ${this.ball?.n || 0} из 2`, null, ''];
    }
    return null;
  },
};
