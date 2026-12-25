// Эффекты игрока: условные цифры, срабатывания и сами действия из языка fx.js. Подмешивается в World.
import { EN, WW, HH, T, W, UPS } from './data.js';
import { parse, TARGET } from './fx.js';
import { TAU, clamp, r2, adiff } from './util.js';
const { cos, sin, atan2, hypot, min, max, random, PI, floor } = Math;
const POS = { kill: 1, killburn: 1, killcold: 1, killacid: 1, hit: 1, crit: 1, ram: 1 }; // эти срабатывания происходят у врага, остальные у танка

export const FX = {
  // ---------- условия ----------
  cond(p, w) {
    const al = this.ally, near = () => al.active && al.state === 'ok' && hypot(al.x - p.x, al.y - p.y) < 10, f = p.hp / p.st.maxHp;
    switch (w) {
      case 'low': return f < 0.34; case 'full': return f > 0.98; case 'still': return hypot(p.vx, p.vy) < 1.2; case 'move': return hypot(p.vx, p.vy) > 3.5; case 'ally': return near(); case 'solo': return !near();
      case 'first': return this.fightT < 10; case 'late': return this.fightT > 30; case 'shield': return p.sh > 0; case 'crowd': { let n = 0; for (const e of this.enemies) if (!e.born && hypot(e.x - p.x, e.y - p.y) < 9) n++; return n > 3; }
      case 'rich': return p.scrap >= 100; case 'poor': return p.scrap < 20; case 'abil': return p.abCd <= 0; case 'dash': return p.dshT < 2; case 'kill': return p.kilT < 3; case 'safe': return p.safe > 5;
      default: return p.lastE && this.time - p.lastET < 1.2 && this.isTarget(p, p.lastE, w); // условие про цель для темпа и скорости: смотрим, в кого стреляли последним
    }
  },
  isTarget(p, e, w) {
    const s = EN[e.k];
    switch (w) { case 'boss': return !!s.boss; case 'elite': return !!e.aff || e.k === 'ace'; case 'burn': return e.burn > 0; case 'cold': return e.frost > 0; case 'acid': return e.acid > 0; case 'stun': return e.stun > 0; case 'near': return hypot(e.x - p.x, e.y - p.y) < 8 + e.r; case 'far': return hypot(e.x - p.x, e.y - p.y) > 15; case 'fresh': return e.hp >= e.max * 0.95; case 'weak': return e.hp < e.max * 0.5; }
    return false;
  },
  dyn(p, k) { return p.dy?.[k] || 0; },
  tgt(p, e, k) { let v = 0; for (const c of p.fxs.c) if (c.s[k] && TARGET.has(c.w) && this.isTarget(p, e, c.w)) v += c.s[k]; return v; },
  updateDyn(p) {
    const d = {}; for (const c of p.fxs.c) { const tg = TARGET.has(c.w), ks = tg ? ['rate', 'spd'].filter((k) => c.s[k]) : Object.keys(c.s); if (ks.length && this.cond(p, c.w)) for (const k of ks) d[k] = (d[k] || 0) + c.s[k]; }
    for (const q of p.bf) d[q.k] = (d[q.k] || 0) + q.v; p.dy = d;
  },
  buff(p, k, t, v, id) { const q = p.bf.find((o) => o.id === id); if (q) { q.t = max(q.t, t); q.v = v; } else p.bf.push({ k, t, v, id }); },
  tickFx(p, dt) { // раз в шаг для своего танка
    p.bf = p.bf.filter((q) => (q.t -= dt) > 0); p.kilT += dt; p.dshT += dt; p.gh = max(0, p.gh - dt); p.tn = max(0, p.tn - dt); p.swT = max(0, p.swT - dt); p.tdr = p.tdr.filter((q) => (q.t -= dt) > 0); p.fxN = max(0, p.fxN - dt * 12);
    if ((p.dyT -= dt) <= 0) { p.dyT = 0.12; this.updateDyn(p); }
    if (this.phase !== 'fight' || p.state !== 'ok') return;
    if (!p.st0 && this.fightT > 0.9) { p.st0 = 1; this.trig('start'); }
    for (const t of p.trg.every || []) if ((t.x -= dt) <= 0) { t.x = t.n; if (this.enemies.some((e) => !e.born)) this.runT(p, t, {}); }
  },
  // пересобрать таблицу срабатываний, не сбрасывая счётчики
  compile(p) {
    const old = p.trg || {}, m = {}; for (const t of p.fxs.t) { const l = (m[t.on] ||= []), q = Object.values(old).flat().find((o) => o.id === t.id); l.push({ ...t, x: q ? q.x : t.on === 'every' ? t.n * (0.4 + random() * 0.6) : 0, last: q ? q.last : -99 }); } p.trg = m;
  },
  trig(on, ctx = {}) {
    const p = this.my, l = p.trg?.[on]; if (!l || (this.phase !== 'fight' && on !== 'pick')) return;
    for (const t of l) { if (t.n > 1 && ++t.x < t.n) continue; if (t.n > 1) t.x = 0; if (t.ch < 1 && random() > t.ch * t.m) continue; if (t.cd && this.time - t.last < t.cd) continue; t.last = this.time; this.runT(p, t, ctx); }
  },
  runT(p, t, ctx) { if (p.fxN > 14) return; p.fxN++; // срабатываний не больше дюжины в секунду
    const k = t.ch < 1 ? 1 : t.m; this.op(p, t.op, t.a, { ...ctx, at: POS[t.on] && ctx.x !== undefined, on: t.on }, k); },
  runOps(p, src, inp) { for (const t of parse(src).t) this.op(p, t.op, t.a, { inp, act: 1 }, 1); },
  fxd(p) { return (this.dmgOf(p) * p.st.pellets * min(2, p.st.barrels) * 0.55 + 13 * this.pw()) * (p.st.pow + this.dyn(p, 'pow') / 100); },
  someone(p, R) { return [...this.enemies].filter((e) => !e.born && !e.dead && hypot(e.x - p.x, e.y - p.y) < R).sort((a, b) => hypot(a.x - p.x, a.y - p.y) - hypot(b.x - p.x, b.y - p.y)); },
  fxshot(p, x, y, a, spd, m, r, life, o = {}) { return this.mkB(p, x, y, a, spd, this.fxd(p) * m, r, life, { ...o, fl: (o.fl || 0) | 16 }); },
  // ---------- действия. a: числа из строки, c: где и что случилось, n: сколько копий детали ----------
  op(p, op, a, c, n) {
    const E = this.fxd(p) * (c.act ? 1.7 : 1), at = c.at, x = at ? c.x : p.x, y = at ? c.y : p.y, m1 = (a[1] ?? 1) * n, br = p.st.boomr, inp = c.inp || p.inp || { ax: p.x + cos(p.t) * 9, ay: p.y + sin(p.t) * 9 }, hitO = { fx: 1 }, X = c.act ? 1.7 : 1;
    const shots = (N, spread, m, from = p.t, o = {}) => { const l = []; for (let i = 0; i < N; i++) l.push(this.fxshot(p, x + cos(from + (i - (N - 1) / 2) * spread) * (at ? 0.5 : 1.5), y + sin(from + (i - (N - 1) / 2) * spread) * (at ? 0.5 : 1.5), from + (i - (N - 1) / 2) * spread, o.spd || 25, m * X, 0.24, o.life || 0.65, o)); this.shoot(p, l); if (at && c.e) for (const b of this.bullets.slice(-N)) b.hit.push(c.e); };
    switch (op) {
      case 'nova': this.blast(x, y, a[0] * br, E * 1.1 * m1, 'salute', 1); break;
      case 'ring': shots(min(40, a[0]), TAU / a[0], 0.42 * m1, random() * 6, { k: 3 }); break;
      case 'fan': shots(a[0], min(0.16, 1.5 / a[0]), 0.42 * m1, p.t, { k: 3 }); break;
      case 'missile': { const N = min(14, a[0] * n, 12 - this.bullets.filter((b) => b.mine && b.k === 2 && b.life > 0).length), l = []; // в воздухе не больше 12 своих ракет
        for (let i = 0; i < N; i++) { const q = p.t + (i - (N - 1) / 2) * 0.42; l.push(this.mkB(p, x + cos(q), y + sin(q), q, 19, E * 0.62 * (a[1] ?? 1), 0.3, 1.9, { boom: 2 * br, hom: 8, k: 2, fl: 16 })); } this.shoot(p, l); break; }
      case 'bolt': for (const e of (at ? [...this.enemies].filter((q) => !q.born && !q.dead && hypot(q.x - x, q.y - y) < 12).sort(() => random() - 0.5) : this.someone(p, 21)).slice(0, a[0] + n - 1)) { this.fxr('bolt', { x: r2(e.x), y: r2(e.y) }); this.hit(e, E * 0.8 * (a[1] ?? 1), hitO); } break;
      case 'arc': { let q = at && c.e ? this.enemy(c.e) || { x, y } : { x, y }; const pts = [[r2(x), r2(y)]], used = new Set([c.e]); for (let i = 0; i < a[0]; i++) { let b = null, bd = i || at ? 8 : 15; for (const e of this.enemies) if (!e.born && !e.dead && !used.has(e.id)) { const d = hypot(e.x - q.x, e.y - q.y); if (d < bd) { bd = d; b = e; } } if (!b) break; used.add(b.id); pts.push([r2(b.x), r2(b.y)]); this.hit(b, E * 0.6 * m1, hitO); q = b; } if (pts.length > 1) this.fxr('arc', pts); break; }
      case 'mine': for (let i = 0; i < min(10, a[0] * n); i++) { const R = i ? 1.6 + i * 0.35 : 0, q = i * 2.4; this.emit('mn', { id: this.id(), own: p.i, x: r2(clamp(x + cos(q) * R, 1, WW - 1)), y: r2(clamp(y + sin(q) * R, 1, HH - 1)), r: r2(3.2 * br), dmg: r2(E * 1.5) }); } break;
      case 'fire': case 'acid': case 'ice': { const q = c.act ? this.reach(p, inp, 14) : [x, y]; this.emit('pd', { x: r2(q[0]), y: r2(q[1]), r: r2(a[0] * (0.85 + 0.15 * n) * min(1.5, br)), t: a[1], own: p.i, k: op, m: r2(n * (c.act ? 1.6 : 1)) }); break; }
      case 'stun': this.emit('emp', { x: r2(x), y: r2(y), r: a[0], t: a[1], i: p.i, s: 1 }); break;
      case 'chill': case 'melt': this.emit('ar', { x: r2(x), y: r2(y), r: a[0], k: op }); for (const e of [...this.enemies]) if (!e.born && hypot(e.x - x, e.y - y) < a[0] + e.r) this.hit(e, E * 0.2, { fx: 1, quiet: 1 }); break;
      case 'frz': case 'acidt': case 'burnt': if (c.e) this.emitHost('st', [c.e, op, a[0] || 1, r2(E * 0.3 * p.st.burnm)]); break;
      case 'heal': this.heal(p, a[0] * n); break; case 'healp': this.heal(p, p.st.maxHp * a[0] / 100 * n); break; case 'pay': p.hp = max(1, p.hp - p.st.maxHp * a[0] / 100); break;
      case 'theal': this.heal(p, p.st.maxHp * a[0] / 100 * n); if (this.ally.active) this.send('healq', a[0] / 100 * n); this.fxr('ring', { x: r2(p.x), y: r2(p.y), r: 7, c: '#6dff9a' }); break;
      case 'tshield': if (this.ally.active) this.send('shd', a[0]); // и себе
      // falls through
      case 'shield': p.sh = min(3, p.sh + a[0] * n); this.fxr('ring', { x: r2(p.x), y: r2(p.y), r: 2.6, c: '#8fe8ff' }); break;
      case 'inv': p.inv = max(p.inv, a[0]); break;
      case 'rage': this.buff(p, 'dmg', a[0], a[1] * n, 'dmg' + a[1] + c.on); break; case 'fast': this.buff(p, 'rate', a[0], a[1] * n, 'rate' + a[1] + c.on); break; case 'rush': this.buff(p, 'spd', a[0], a[1], 'spd' + a[1] + c.on); break;
      case 'scrap': p.scrap = max(0, p.scrap + a[0] * n); if (a[0] < 0) this.fx('text', { x: p.x, y: p.y, s: a[0] }); break;
      case 'cd': p.abCd = max(0, p.abCd - a[0] * n); break; case 'gcd': p.gadCd = max(0, p.gadCd - a[0] * n); break; case 'dashr': p.dashN = min(p.st.dashes, p.dashN + 1); break;
      case 'turret': { const q = { x: x + (random() - 0.5) * 4, y: y + (random() - 0.5) * 4 }; if (c.act) { q.x = p.x + cos(p.t) * 2.2; q.y = p.y + sin(p.t) * 2.2; } this.collide(q, 0.6); if (this.turrets.filter((t) => t.own === p.i).length < 5) this.emit('tur', { id: this.id(), own: p.i, x: r2(q.x), y: r2(q.y), t: a[0], add: 1 }); break; }
      case 'decoy': { let q; for (const b of [PI, PI / 2, -PI / 2, 0]) { q = { x: x + cos(p.a + b) * 3.6, y: y + sin(p.a + b) * 3.6 }; this.collide(q, 0.9); if (hypot(q.x - p.x, q.y - p.y) > 2.9) break; } // рядом, а не внутри своего танка
        this.emit('dec', { id: this.id(), x: r2(q.x), y: r2(q.y), t: a[0], own: p.i, a: r2(p.a) }); break; }
      case 'smoke': this.emit('smk', { x: r2(x), y: r2(y), r: a[0], t: a[1] }); break; case 'dome': this.emit('dome', { own: p.i, x: r2(x), y: r2(y), r: a[0], t: a[1] }); break;
      case 'drone': if (p.tdr.length < 8) for (let i = 0; i < a[0]; i++) p.tdr.push({ t: a[1] }); break;
      case 'wall': this.wallAt(p, atan2(inp.ay - p.y, inp.ax - p.x)); break;
      case 'orb': { const l = []; for (let i = 0; i < a[0] * n; i++) l.push(this.mkB(p, x, y, p.t + (i * TAU) / (a[0] * n), 6.5, E * 0.8, 0.75, 4.5, { pierce: 99, ric: 9, k: 6, fl: 16 })); this.shoot(p, l); break; }
      case 'air': case 'line': { const N = op === 'air' ? 7 : a[0], q = atan2(inp.ay - p.y, inp.ax - p.x), M = op === 'air' ? a[0] || 1 : m1; for (let i = 0; i < N; i++) this.emit('fz', { x: r2(p.x + cos(q) * (4 + i * 2.7)), y: r2(p.y + sin(q) * (4 + i * 2.7)), r: r2(2.8 * br), t: 0.4 + i * 0.08, dmg: r2(E * M), own: p.i, k: 'air' }); break; }
      case 'laser': p.lz = a[0]; p.lzT = 0; this.fxr('laser', { i: p.i, t: a[0], x: r2(p.x), y: r2(p.y) }); break;
      case 'vortex': { const q = c.act ? this.reach(p, inp, 15) : [x, y]; this.emit('vx', { x: r2(q[0]), y: r2(q[1]), r: a[0], t: a[1], own: p.i }); break; }
      case 'push': this.fxr('wave2', { x: r2(x), y: r2(y), r: a[0] }); for (const e of [...this.enemies]) if (!e.born && hypot(e.x - x, e.y - y) < a[0] + e.r) this.hit(e, E * 0.35, { kb: 16, x, y, fx: 1 }); for (const q of this.bullets) if (q.own === 2 && hypot(q.x - x, q.y - y) < a[0]) { q.life = 0; this.send('bx', q.id); } break;
      case 'barrage': { const l = this.someone(p, 24), N = min(16, a[0] + (n - 1) * 2); if (!l.length) break; for (let i = 0; i < N; i++) { const e = l[i % l.length], s = i < l.length ? 0.6 : 2.6; this.emit('fz', { x: r2(e.x + e.vx * 0.5 + (random() - 0.5) * s), y: r2(e.y + e.vy * 0.5 + (random() - 0.5) * s), r: r2(2.3 * br), t: r2(0.55 + i * 0.07), dmg: r2(E * 0.85 * (a[1] ?? 1)), own: p.i, k: 'air' }); } break; }
      case 'snipe': { let q = p.t; if (!c.act) { const e = this.nearest(p.x, p.y, 26); if (e && Math.abs(adiff(atan2(e.y - p.y, e.x - p.x), p.t)) > 0.5 && c.on !== 'shot') q = atan2(e.y - p.y, e.x - p.x); } this.shoot(p, [this.mkB(p, p.x + cos(q) * 1.8, p.y + sin(q) * 1.8, q, 66, this.dmgOf(p) * p.st.pellets * a[0] * (c.act ? 1 : 0.8) + 10 * this.pw() * (c.act ? 2 : 1), 0.45, 0.75, { pierce: 99, k: 5, fl: 16 })]); break; }
      case 'saws': p.swT = a[0]; break; case 'ghost': p.gh = max(p.gh, a[0]); break; case 'taunt': p.tn = a[0]; break;
      case 'blink': this.blinkTo(p, inp, a[0]); break; case 'loot': for (const q of this.pickups) q.pull = 1; break;
      case 'rally': this.emit('rally', { i: p.i, t: a[0], x: r2(p.x), y: r2(p.y) }); break;
      case 'bomb': { const e = c.act ? null : this.nearest(p.x, p.y, 18), q = e ? [e.x, e.y] : this.reach(p, inp, 17); this.emit('fz', { x: r2(q[0]), y: r2(q[1]), r: r2(a[0] * br), t: 0.5, dmg: r2(E * 1.5 * m1), own: p.i, k: 'nade', fx: r2(p.x), fy: r2(p.y) }); break; }
      case 'big': this.shoot(p, [this.mkB(p, p.x + cos(p.t) * 1.8, p.y + sin(p.t) * 1.8, p.t, 21, this.dmgOf(p) * p.st.pellets * a[0] + 40 * this.pw(), 0.75, 1.6, { boom: r2((a[1] || 4.6) * br), k: 1, fl: 24 })]); break;
      case 'revive': if (this.ally.active) this.send('rv', 1); break;
    }
  },
  emitHost(t, d) { if (this.host) this.on(t, d, this.me); else this.send(t, d); },
  wallAt(p, a) { const l = []; for (let i = -2; i <= 2; i++) { const wx = p.x + cos(a) * 3.8 - sin(a) * i * 1.9, wy = p.y + sin(a) * 3.8 + cos(a) * i * 1.9, n = this.idx(wx, wy); if (n < 0 || this.grid[n] || l.includes(n)) continue; const cx = ((n % W) + 0.5) * T, cy = (floor(n / W) + 0.5) * T; if ([...this.players, ...this.enemies].some((e) => hypot(e.x - cx, e.y - cy) < (e.r || 0.8) + 1.1)) continue; l.push(n); } if (l.length) this.emit('tb', l); return l.length; },
  blinkTo(p, inp, R) { const [x, y, a] = this.reach(p, inp, R), q = { x, y }; for (let i = 0; i < 40 && this.tileAt(q.x, q.y); i++) { q.x -= cos(a) * 0.5; q.y -= sin(a) * 0.5; } p.x = q.x; p.y = q.y; this.collide(p, min(0.9, p.st.hb)); p.inv = max(p.inv, 0.5); this.fxr('blink', { i: p.i, x: r2(p.x), y: r2(p.y) }); },
  hidden(p) { return (p.tank === 'renault' && p.abT > 0) || p.gh > 0; },
  drones(p) { return p.st.drone + p.tdr.length; },
};
export const famOf = (id) => UPS[id]?.f;
