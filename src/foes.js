// Новые враги, повадки элиты, приёмы боссов и опасности зон. Всё решает хост. Подмешивается в World.
import { EN, WW, HH, AFFIX, MUTS, ZONES, rng } from './data.js';
import { TAU, adiff, clamp, r2 } from './util.js';
const { cos, sin, atan2, hypot, min, max, abs, random, PI, floor, sign } = Math;

export const HAZ = { meteor: 'Камнепад', bolt: 'Молнии', geyser: 'Гейзеры', gas: 'Газ', train: 'Поезда', lane: 'Бомбёжка', belt: 'Течение', hole: 'Чёрная дыра', slick: 'Скользко', wind: 'Ветер', mines: 'Мины' };

export const FOES = {
  // местные этой зоны, а позже и гости из других
  locals(n) {
    const a = 'z' + this.run.zi + 'a', b = 'z' + this.run.zi + 'b', out = [], k = max(1, Math.round(n * 0.3)); if (EN[a]) { for (let i = 0; i < k; i++) { out.push(a); if (this.run.layer > 0 || this.run.zone) out.push(b); } }
    if (this.depth > 6 || (this.depth > 2 && !EN[a])) { const all = Object.keys(EN).filter((q) => EN[q].zi !== undefined && EN[q].zi !== this.run.zi && ZONES[EN[q].zi].act <= this.run.zone), r = rng(this.node.seed + 77); for (let i = 0; i < 2 && all.length; i++) for (let j = 0; j < max(1, k >> 1); j++) out.push(all[r.int(all.length)]); }
    return out;
  },
  affix() { const l = Object.keys(AFFIX); return l[floor(random() * (this.depth < 3 ? 9 : l.length))]; },
  hazard(n) { const m = MUTS[n.mut]?.haz || (n.mut === 'wind' || n.mut === 'mines' ? n.mut : ''), z = ZONES[this.run.zi].hz; if (m) return m; if (z === 'slick') return z; return z && n.t !== 'boss' && this.run.fights > 1 && n.obj !== 'ball' && n.seed % 10 < 6 ? z : ''; },
  drift(p) {
    if (this.phase !== 'fight') return [0, 0]; let x = 0, y = 0;
    if (this.haz === 'belt') { const a = ((this.node.seed % 4) * PI) / 2 + (floor(this.fightT / 14) % 2) * PI; x += cos(a) * 2.6; y += sin(a) * 2.6; }
    if (this.haz === 'hole') { const dx = WW / 2 - p.x, dy = HH / 2 - p.y, d = hypot(dx, dy) || 1, f = d < 3 ? 0 : 3.4 * min(1, 14 / d); x += (dx / d) * f; y += (dy / d) * f; }
    for (const v of this.vx) if (v.own === 2) { const dx = v.x - p.x, dy = v.y - p.y, d = hypot(dx, dy) || 1; if (d < v.r) { x += (dx / d) * 5; y += (dy / d) * 5; } }
    return [x, y];
  },
  updateExtra(dt) {
    const p = this.my, m = this.mul().dmg;
    for (const v of this.vx) {
      v.t -= dt; v.tk -= dt; const tick = v.tk <= 0; if (tick) v.tk = 0.3;
      if (v.own !== 2) { for (const e of [...this.enemies]) { if (e.born || e.dead) continue; const dx = v.x - e.x, dy = v.y - e.y, d = hypot(dx, dy) || 1; if (d > v.r + e.r) continue; if (this.host && !EN[e.k].boss && EN[e.k].spd) { e.vx += (dx / d) * 38 * dt; e.vy += (dy / d) * 38 * dt; } if (tick && v.own === this.me) this.hit(e, this.fxd(p) * 0.16, { fx: 1, quiet: 1 }); } if (v.t <= 0 && v.own === this.me) this.blast(v.x, v.y, 3.4 * p.st.boomr, this.fxd(p) * 1.3, 'salute', 1); } else if (tick && hypot(v.x - p.x, v.y - p.y) < 2.4) this.hurt(9 * m, v.x, v.y);
    }
    this.vx = this.vx.filter((v) => v.t > 0);
    for (const q of this.pud) if (q.own === 2 && p.state === 'ok' && p.dashT <= 0 && hypot(q.x - p.x, q.y - p.y) < q.r) { if (q.k === 'ice') p.slow = 0.2; else if ((p.pudT = (p.pudT || 0) - dt) <= 0) { p.pudT = 0.45; this.hurt((q.k === 'acid' ? 5 : 7) * m, q.x, q.y); } }
    for (const l of this.lanes) { // полоса: сначала мигает, потом по ней проносится поезд
      if (l.t > 0) { l.t -= dt; continue; } l.a += 52 * dt; const L = l.v ? HH : WW, head = l.d > 0 ? l.a : L - l.a, tail = head - l.d * 17, a = min(head, tail), b = max(head, tail), on = (x, y, r) => { const s = l.v ? y : x, c = l.v ? x : y; return s > a - r && s < b + r && abs(c - l.c) < l.w + r; };
      if (p.state === 'ok' && on(p.x, p.y, 0.6) && !(p.trT > this.time)) { p.trT = this.time + 0.8; p.inv = 0; this.hurt(l.dmg, l.v ? p.x : head, l.v ? head : p.y); if (l.v) p.vx += sign(p.x - l.c || 1) * 24; else p.vy += sign(p.y - l.c || 1) * 24; }
      if (this.host) for (const e of [...this.enemies]) if (!e.born && !e.dead && !EN[e.k].fly && !(e.trT > this.time) && on(e.x, e.y, e.r * 0.6)) { e.trT = this.time + 0.8; if (!EN[e.k].boss) this.applyHit(e, 60 * this.pw(), 0, [0, 0, 0, 0, 14, l.v ? (e.x > l.c ? 0 : PI) : e.y > l.c ? PI / 2 : -PI / 2]); }
      l.done = l.a > L + 17;
    }
    this.lanes = this.lanes.filter((l) => !l.done);
    if (this.host && this.phase === 'fight') this.tickHazard(dt);
  },
  lane(v, c, w, t, dmg) { this.emit('ln', { v, c: r2(c), w, t, dmg: r2(dmg * this.mul().dmg), d: random() < 0.5 ? 1 : -1 }); },
  tickHazard(dt) {
    const h = this.haz; if (!h || (this.hzT -= dt) > 0) return; const near = (R) => { const l = this.actives(), p = l[floor(random() * l.length)]; return [clamp(p.x + (random() - 0.5) * R, 2, WW - 2), clamp(p.y + (random() - 0.5) * R, 2, HH - 2)]; }, any = () => [2 + random() * (WW - 4), 2 + random() * (HH - 4)];
    switch (h) {
      case 'meteor': this.hzT = 1.5; for (let i = 0; i < 3; i++) this.zone(...(i ? any() : near(12)), 2.6, 1.5, 17, 'rain'); break;
      case 'bolt': this.hzT = 1.1; for (let i = 0; i < 2; i++) this.zone(...(i ? any() : near(14)), 2.1, 1.05, 15, 'bolt'); break;
      case 'geyser': this.hzT = 1.9; for (let i = 0; i < 2; i++) this.zone(...(i ? any() : near(12)), 2.3, 1.4, 16, 'geyser'); break;
      case 'gas': this.hzT = 2.6; { const [x, y] = random() < 0.5 ? near(18) : any(); this.puddle(x, y, 2.6 + random() * 1.4, 8, 'acid'); } break;
      case 'train': this.hzT = 6.5; { const v = random() < 0.35 ? 1 : 0, [x, y] = near(6); this.lane(v, v ? x : y, 2.1, 2, 26); } break;
      case 'lane': this.hzT = 5.5; { const v = random() < 0.4, [x, y] = near(8), n = v ? 8 : 11, d = random() < 0.5; for (let i = 0; i < n; i++) { const f = ((d ? i : n - 1 - i) + 0.5) / n; this.zone(v ? x : f * WW, v ? f * HH : y, 2.7, 1.3 + i * 0.1, 18, 'rain'); } } break;
      default: this.hzT = 9e9;
    }
  },
  puddle(x, y, r, t, k) { this.emit('pd', { x: r2(clamp(x, 1, WW - 1)), y: r2(clamp(y, 1, HH - 1)), r: r2(r), t, own: 2, k }); },
  zoneEnd(z) { // у хоста, когда зона рванула
    if (z.k === 'geyser') this.puddle(z.x, z.y, 2, 3, 'fire'); if (z.pud) this.puddle(z.x, z.y, z.r, 5, z.pud);
    if (['rain', 'bolt', 'geyser'].includes(z.k) && this.haz && !this.enemies.some((e) => EN[e.k].boss)) for (const e of [...this.enemies]) if (!e.born && !e.dead && hypot(e.x - z.x, e.y - z.y) < z.r + e.r * 0.5) this.applyHit(e, 26 * this.pw(), 0, [0, 0, 0, 0, 5, random() * TAU]);
  },

  // ---------- повадки ----------
  tired() { return this.fightT < 70 ? 1 : max(0, 1 - (this.fightT - 70) / 50); }, // починка врагов выдыхается, иначе слабая сборка их не добьёт никогда
  guarded(e) { return this.enemies.some((q) => q !== e && !q.born && (q.aff === 'guard' || EN[q.k].tr?.guard) && hypot(q.x - e.x, q.y - e.y) < 7.5); },
  has(e, k) { return e.aff === k || EN[e.k].tr?.[k]; },
  onHit(e) { if (this.has(e, 'thorn') && !(e.thT > this.time)) { e.thT = this.time + 1.7; for (let i = 0; i < 8; i++) this.eshoot(e, (i / 8) * TAU, { spd: 10, dmg: 8, life: 1.4, tw: 1 }); } },
  undying(e) { if (!this.has(e, 'revive') || e.rv) return false; e.rv = 1; e.hp = e.max * 0.45; e.stun = 1.1; e.burn = 0; this.fxr('text', { x: r2(e.x), y: r2(e.y), s: 'не сегодня' }); return true; },
  lastWord(e) {
    const s = EN[e.k]; if (this.has(e, 'blast') || MUTS[this.node?.mut]?.blast) this.zone(e.x, e.y, 3, 0.75, 16, 'zone'); if (e.aff === 'fire' || e.aff === 'acid') this.puddle(e.x, e.y, 2.6, 5, e.aff);
    if (s.tr?.split) { const [k, n] = String(s.tr.split).split(','); if (this.enemies.length < 24) for (let i = 0; i < +n; i++) this.spawnEnemy(k, clamp(e.x + cos(i * 2.1) * 1.8, 2, WW - 2), clamp(e.y + sin(i * 2.1) * 1.8, 2, HH - 2)); }
  },
  quirk(e, dt) {
    const s = EN[e.k], a = e.aff, rg = (this.has(e, 'regen') ? 0.025 : 0) + (MUTS[this.node?.mut]?.regen || 0); if (rg && !s.boss) e.hp = min(e.max, e.hp + e.max * rg * dt * this.tired()); if (e.acid > 0) e.acid -= dt;
    if (!a && !s.tr) return; e.qT = (e.qT ?? random() * 2) - dt; e.hurry = 1;
    if (s.tr?.key) { const f = (e.age + e.id) % 4.4; e.hurry = f < 3 ? 1.45 : 0.25; }
    if (a === 'rage') e.hurry = 1 + 0.9 * (1 - e.hp / e.max);
    if (this.has(e, 'dodge') && !(e.dgT > this.time)) for (const b of this.bullets) if (b.own !== 2 && hypot(b.x - e.x, b.y - e.y) < 5.5 && abs(adiff(atan2(e.y - b.y, e.x - b.x), atan2(b.vy, b.vx))) < 0.35) { e.dgT = this.time + 1.7; const q = atan2(b.vy, b.vx) + (random() < 0.5 ? 1 : -1) * PI / 2; e.vx += cos(q) * 17; e.vy += sin(q) * 17; break; }
    if (e.qT > 0) return; const l = this.actives().filter((p) => p.state === 'ok'), p = l[floor(random() * l.length)];
    if (a === 'fire' || a === 'acid') { e.qT = 2.1; if (s.spd) this.puddle(e.x, e.y, 1.7, 4, a); } else if (a === 'mines') { e.qT = 3; this.emit('mn', { id: this.id(), own: 2, x: r2(e.x), y: r2(e.y), r: 2.6, dmg: r2(17 * this.mul().dmg) }); } else if (a === 'storm' && p) { e.qT = 2.4; this.zone(p.x + p.vx * 0.3, p.y + p.vy * 0.3, 2.2, 1, 15, 'bolt'); } else if (a === 'jump' && p && s.spd) { e.qT = 4; const q = this.spawnPoint(p); this.fxr('blink', { i: 0, x: r2(e.x), y: r2(e.y) }); e.x = q.x; e.y = q.y; this.fxr('blink', { i: 0, x: r2(q.x), y: r2(q.y) }); } else e.qT = 1;
  },
  lures() { return this.node?.obj === 'defend' && this.marks[0]?.hp > 0 ? [{ ...this.marks[0], vx: 0, vy: 0, i: 8, bait: 0.55 }] : []; },

  // ---------- мозги врага: движение и оружие по описанию ----------
  think2(e, s, p, pa, pd, los, dt) {
    e.stT -= dt; if (e.stT <= 0) { e.stT = 1.2 + random() * 2.2; e.st = -e.st; } const m = s.mv, fly = !!s.fly, see = los || fly;
    const go = () => (fly || (los && pd < 30) ? [cos(pa), sin(pa)] : this.flowDir(e)), side = (k, f) => [cos(pa) * f - sin(pa) * e.st * k, sin(pa) * f + cos(pa) * e.st * k], f = pd > s.pref * 1.15 ? 0.75 : pd < s.pref * 0.65 ? -0.85 : 0;
    const w = s.wp, melee = w === 'ram' || w === 'saw' || w === 'boom' || w === 'none'; if (melee) e.t = e.a; else e.t += clamp(adiff(pa, e.t), -4 * dt, 4 * dt);
    if (w === 'boom') { e.aim = pd < 6 ? 1 : 0; if (pd < 2.2) { this.zone(e.x, e.y, 3.2, 0.42, s.dmg, 'bomber'); this.kill(e, -1); return [0, 0]; } }
    if ((w === 'saw' || w === 'ram') && pd < e.r + 1.35 && !(e.bite > this.time)) { e.bite = this.time + (w === 'saw' ? 0.5 : 0.9); this.zone(p.x, p.y, 1.5, 0.01, s.dmg * (w === 'saw' ? 0.6 : e.charge > 0 ? 1.2 : 0.7), 'bite'); }
    if (w === 'heal') { let q = null, qf = 0.97; for (const o of this.enemies) if (o !== e && !o.born && !EN[o.k].boss && EN[o.k].wp !== 'heal') { const v = o.hp / o.max; if (v < qf && hypot(o.x - e.x, o.y - e.y) < 20) { qf = v; q = o; } } if (q && hypot(q.x - e.x, q.y - e.y) < 11) { q.hp = min(q.max, q.hp + q.max * 0.08 * dt * this.tired()); q.healed = 0.3; } } else if (!melee && !e.burst) this.arm(e, s, p, pa, pd, see);
    if (e.burst) { e.bcd -= dt; if (e.bcd <= 0) { e.bcd = e.bgap; e.burst--; this.eshoot(e, e.t + (random() - 0.5) * 0.14, { r: 0.27 }); if (e.burst % 2) this.pew(e); } }
    switch (m) {
      case 'rush': return pd > max(1, s.pref) ? go() : side(0.8, -0.2);
      case 'charge': if (e.charge > 0) return [0, 0]; if (e.wind > 0) { e.wind -= dt; e.aim = 1; if (e.wind <= 0) { e.aim = 0; e.ca = pa; e.charge = 0.75; this.fxr('dash', { i: 0, x: r2(e.x), y: r2(e.y), a: r2(pa) }); } return [0, 0]; } if (see && pd < 13 && !(e.chT > this.time)) { e.chT = this.time + 3.4; e.wind = 0.65; return [0, 0]; } return go();
      case 'hop': { e.hopT = (e.hopT ?? random()) - dt; if (e.hopT <= 0) { e.hopT = 1.15; e.hopA = 0.5; } if (e.hopA > 0) { e.hopA -= dt; const [a, b] = !see || pd > s.pref || !s.pref ? go() : side(1, f); e.hurry = 2.2; return [a, b]; } e.hurry = 1; return [0, 0]; }
      case 'crab': return see && pd < s.range ? side(1.3, f * 0.5) : this.flowDir(e);
      case 'orbit': return see && pd < s.range * 1.2 ? side(1.1, pd > s.pref * 1.2 ? 0.6 : pd < s.pref * 0.8 ? -0.6 : 0) : go();
      case 'keep': return pd > s.pref ? go() : pd < s.pref * 0.6 ? [-cos(pa), -sin(pa)] : side(0.5, 0);
      case 'fly': return side(0.9, pd > s.pref * 1.2 ? 1 : pd < s.pref * 0.7 ? -0.8 : 0);
      case 'flee': { let bx = 0, by = 0, bv = -1; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, x = e.x + cos(a) * 2.6, y = e.y + sin(a) * 2.6, g = this.flow[this.idx(x, y)]; if (g === undefined || g > 1e8 || this.tileAt(x, y)) continue; const v = g + random() * 1.5 + cos(adiff(a, e.a)) * 2.5 + (abs(x - WW / 2) > WW / 2 - 5 || abs(y - HH / 2) > HH / 2 - 5 ? -5 : 0); if (v > bv) { bv = v; bx = cos(a); by = sin(a); } } return pd < 24 ? [bx, by] : [bx * 0.4, by * 0.4]; }
      default: return see && pd < s.range ? side(0.8, f) : this.flowDir(e);
    }
  },
  pew(e, k) { this.fxr('eshot', { x: r2(e.x + cos(e.t) * (e.r + 0.5)), y: r2(e.y + sin(e.t) * (e.r + 0.5)), a: r2(e.t), k: k || 'grunt' }); },
  arm(e, s, p, pa, pd, see) {
    const [n = 1, q = 0.15] = s.wa, w = s.wp, blind = w === 'mort' || w === 'seek' || w === 'pud' || w === 'spawn'; if (e.cd > 0 || pd > s.range || (!blind && (!see || abs(adiff(pa, e.t)) > 0.35))) return;
    e.cd = s.cd * (0.85 + random() * 0.3); const lead = min(0.65, 0.3 + 0.03 * this.depth), tt = pd / (s.bspd || 14), a = atan2(p.y + p.vy * tt * lead - e.y, p.x + p.vx * tt * lead - e.x);
    switch (w) {
      case 'fan': for (let i = 0; i < n; i++) this.eshoot(e, a + (i - (n - 1) / 2) * q); break;
      case 'aim': for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 0.9; this.eshoot(e, a, { sx: e.x - sin(a) * o, sy: e.y + cos(a) * o }); } break;
      case 'burst': e.burst = n; e.bgap = q; e.bcd = 0; return;
      case 'ring': case 'spiral': { const o = random() * 6; for (let i = 0; i < n; i++) this.eshoot(e, o + (i / n) * TAU, w === 'spiral' ? { spd: s.bspd * (0.6 + (i % 3) * 0.25) } : {}); break; }
      case 'cross': e.n++; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) this.eshoot(e, (i * PI) / 2 + (e.n % 2) * 0.785, { spd: s.bspd * (1 - j * 0.25) }); break;
      case 'spray': this.eshoot(e, e.t + (random() - 0.5) * n * 1.4, { r: 0.34, life: s.range / s.bspd, k: 3 }); return;
      case 'seek': for (let i = 0; i < n; i++) this.eshoot(e, e.t + (i - (n - 1) / 2) * 0.6, { r: 0.36, life: 4.2, k: 4 }); break;
      case 'mort': for (let i = 0; i < n; i++) this.zone(p.x + p.vx * 0.5 * random() + (i ? (random() - 0.5) * 8 : 0), p.y + p.vy * 0.5 * random() + (i ? (random() - 0.5) * 8 : 0), 2.5, 1.3 + i * 0.15, s.dmg, 'mortar'); this.fxr('mortar', { x: r2(e.x), y: r2(e.y), tx: r2(p.x), ty: r2(p.y) }); return;
      case 'pud': this.emit('zn', { x: r2(p.x), y: r2(p.y), r: 2.4, t: 1.1, dmg: r2(s.dmg * this.mul().dmg), k: 'mortar', pud: n }); this.fxr('mortar', { x: r2(e.x), y: r2(e.y), tx: r2(p.x), ty: r2(p.y) }); return;
      case 'wall': for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 1.15; this.eshoot(e, a, { sx: e.x - sin(a) * o, sy: e.y + cos(a) * o }); } break;
      case 'spawn': if (this.enemies.length < 16) for (let i = 0; i < 2; i++) { const o = this.spawnPoint(e); this.spawnEnemy(i ? 'bomber' : this.mob(2.4)[0] || 'scout', o.x, o.y); } this.zone(p.x, p.y, 2.6, 1.3, 16, 'rain'); break;
      default: return;
    }
    this.pew(e);
  },

  // ---------- новые боссы: набор приёмов из данных ----------
  bossBag(e, phase) { const [a, b] = EN[e.k].moves; return phase ? [...a, ...b] : [...a]; },
  bossMove(e, A, p, pa, pd, phase, lv, dt) { // true: приём закончен; массив: движение
    const sfx = () => this.fxr('eshot', { x: r2(e.x), y: r2(e.y), a: r2(e.t), k: 'boss' }), side = [-sin(pa) * 0.5 * e.st, cos(pa) * 0.5 * e.st];
    switch (A.k) {
      case 'mines': for (let i = 0; i < 7 + phase * 2; i++) { const l = this.actives(), q = l[i % l.length]; this.emit('mn', { id: this.id(), own: 2, x: r2(clamp(q.x + (random() - 0.5) * 22, 1, WW - 1)), y: r2(clamp(q.y + (random() - 0.5) * 18, 1, HH - 1)), r: 2.6, dmg: r2(17 * this.mul().dmg) }); } sfx(); return true;
      case 'stomp': if (A.c <= 0) { A.c = 0.95; const R = 5 + A.n * 3.2; this.zone(e.x, e.y, min(R, 12), 0.9, 20, 'jump'); for (let i = 0; i < 10 + lv * 3; i++) this.eshoot(e, (i / (10 + lv * 3)) * TAU + A.n * 0.2, { spd: 8 + A.n * 1.5 }); this.fxr('warn', { x: r2(e.x), y: r2(e.y) }); if (++A.n >= 3) return true; } return [cos(pa) * 0.7, sin(pa) * 0.7];
      case 'puddle': if (A.c <= 0) { A.c = 0.5; const k = ['acid', 'fire', 'ice'][(e.id + A.n) % 3 && ZONES[+e.k.slice(4)].act > 1 ? 1 : (+e.k.slice(4) * 7) % 3 === 2 ? 1 : 0]; for (const q of this.actives()) this.emit('zn', { x: r2(clamp(q.x + (random() - 0.5) * 7, 1, WW - 1)), y: r2(clamp(q.y + (random() - 0.5) * 7, 1, HH - 1)), r: 2.6, t: 1.15, dmg: r2(14 * this.mul().dmg), k: 'mortar', pud: k }); if (++A.n >= 5 + phase) return true; } return side;
      case 'vortex': if (!A.n) { A.n = 1; this.emit('vx', { x: r2(e.x + cos(pa) * 5), y: r2(e.y + sin(pa) * 5), r: 17, t: 4.2, own: 2 }); this.fxr('warn', { x: r2(e.x), y: r2(e.y) }); A.c = 0.8; } else if (A.c <= 0) { A.c = 0.5; for (let i = 0; i < 6 + lv; i++) this.eshoot(e, A.n * 0.37 + (i / (6 + lv)) * TAU, { spd: 8 }); A.n++; } return A.t > 4.6;
      case 'flower': if (A.c <= 0) { A.c = 0.34; const n = 5 + lv; for (let i = 0; i < n; i++) for (const s of [-0.09, 0, 0.09]) this.eshoot(e, A.n * 0.24 + (i / n) * TAU + s, { spd: 10 - abs(s) * 18, r: 0.3 }); if (A.n++ % 2) sfx(); } return A.t > 3.4 + phase * 0.5 ? true : side;
      case 'meteor': if (A.c <= 0) { A.c = 0.4; for (const q of this.actives()) this.zone(q.x + (random() - 0.5) * 5, q.y + (random() - 0.5) * 5, 2.4, 1.15, 18, 'rain'); for (let i = 0; i < 2 + phase; i++) this.zone(2 + random() * (WW - 4), 2 + random() * (HH - 4), 3, 1.4, 18, 'rain'); if (++A.n >= 7 + phase * 2) return true; } return side;
      case 'bombs': if (A.c <= 0) { A.c = 1.05; const a = pa + (A.n % 2 ? PI / 2 : 0), n = 9; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 4.2; this.zone(p.x + cos(a) * o, p.y + sin(a) * o, 2.5, 1 + abs(i - 4) * 0.09, 19, 'rain'); } sfx(); if (++A.n >= 3 + phase) return true; } return side;
      case 'train': if (A.c <= 0) { A.c = 0.9; const q = this.actives()[A.n % this.actives().length]; this.lane(A.n % 2, A.n % 2 ? q.x : q.y, 2, 1.35, 24); if (++A.n >= 3 + phase) return true; } return side;
      case 'snipe': if (!A.n) { A.n = 1; A.g = pa; } e.aim = A.t % 1; if (A.c <= 0 && A.t > 0.9) { A.c = 0.75; for (const o of [-1.1, 0, 1.1]) this.eshoot(e, pa, { sx: e.x - sin(pa) * o, sy: e.y + cos(pa) * o, spd: 34, r: 0.34, life: 2, k: 2, dmg: 16 }); sfx(); if (++A.n > 4 + phase) return true; } return side;
      case 'spit': if (A.c <= 0) { A.c = 0.07; this.eshoot(e, e.t + sin(A.t * 3.4) * 0.55 + (random() - 0.5) * 0.14, { spd: 15, r: 0.42, life: 1.5, k: 3, dmg: 8 }); if (A.n++ % 6 === 0) { sfx(); const d = 7 + random() * 7; this.puddle(e.x + cos(e.t) * d, e.y + sin(e.t) * d, 2, 4, 'fire'); } } return A.t > 3 + phase * 0.6 ? true : [cos(pa) * 0.5, sin(pa) * 0.5];
    }
    return true;
  },
};
