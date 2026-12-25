// Мир игры. Один и тот же код крутится у обоих игроков, но хозяева у вещей разные:
//  - каждый сам хозяин своего танка, своих снарядов и их попаданий (поэтому задержки не чувствуется);
//  - хост (игрок 0) хозяин врагов, стен, волн и карты забега.
// Без DOM и three: тот же файл гоняют боты в test/bots.mjs.
import { T, W, H, WW, HH, rng, TANKS, EN, GADS, UPS, CURSES, ZONES, MUTS, bossHp, ACTS, actPool, RELICS, AFFIX, genMap, calcStats, collect, rollCards, gadOf } from './data.js';
import { TAU, adiff, clamp, r2, segDist } from './util.js';
import { FX } from './effects.js';
import { FOES } from './foes.js';
import { GOALS, goalSpots } from './goals.js';
export { adiff, segDist };

const { sin, cos, atan2, hypot, min, max, abs, floor, random, PI } = Math;

export const STEEL = 1, BRICK = 2, BARREL = 3, DITCH = 4;
const TILE_HP = [0, 0, 55, 12, 0];

export class World {
  constructor({ me = 0, coop = false, send = () => {}, fx = () => {}, ui = () => {} }) {
    Object.assign(this, { me, host: me === 0, coop, send, fx, ui });
    this.time = 0; this.uid = 1 + me; this.phase = 'lobby'; this.heat = 0; this.run = null;
    this.players = [this.mkPlayer(0), this.mkPlayer(1)];
    this.players[me].active = true;
    this.reset();
  }
  id() { this.uid += 2; return this.uid; }
  get my() { return this.players[this.me]; }
  get ally() { return this.players[1 - this.me]; }
  mkPlayer(i) {
    return { i, active: false, name: i ? 'Кент' : 'Командир', tank: 'scout', b: {}, perks: {}, st: calcStats('scout', {}), x: 6, y: HH / 2 + (i ? 3 : -3),
      vx: 0, vy: 0, a: 0, t: 0, hp: 90, state: 'ok', rev: 0, bleed: 0, inv: 0, dashT: 0, dashCd: 0, dashN: 1, dashA: 0, abCd: 0, abT: 0,
      fireCd: 0, shots: 0, hits: 0, scrap: 0, kills: 0, dmg: 0, tk: 0, f0: {}, rerolls: 0, downs: 0, saves: 0, lives: 2, tape: 1, thorn: 0, rdy: false, vote: -1, auraT: 0, shotFx: 0, rally: 0, gadN: 1, gadCd: 0, hy: 0, hyT: 0, sp: 0, shT: 0, safe: 0, orbT: 3, lz: 0, cuck: 0, echo: 0, sh: 0, xl: 0, gh: 0, tn: 0, swT: 0, tdr: [], bf: [], dy: {}, dyT: 0, kilT: 99, dshT: 99, fxN: 0, st0: 0, fxs: collect('scout', {}), trg: {}, mark: 0 };
  }
  reset() {
    this.grid = new Uint8Array(W * H); this.hp = new Float32Array(W * H); this.gridV = (this.gridV || 0) + 1;
    this.enemies = []; this.bullets = []; this.zones = []; this.beams = []; this.pickups = []; this.mines = []; this.turrets = []; this.domes = []; this.smokes = []; this.fz = []; this.pud = []; this.decoys = []; this.vx = []; this.lanes = []; this.marks = []; this.ball = null; this.tally = 0; this.haz = ''; this.hzT = 3; this.cart = null; this.path = null;
    this.waves = []; this.waveN = 0; this.waveT = 0; this.point = null; this.prog = 0; this.flowT = 0; this.flow = null; this.node = null; this.over = false; this.trick = 0;
  }

  // ================= забег =================
  duo(two, bot, one) { return !this.coop ? one : this.withBot ? bot : two; } // сложность: вдвоём, с ботом, одному. С ботом игроку должно доставаться не больше работы, чем в соло
  crew(p) { const al = this.players[1 - p.i]; return p.lives > 0 && (!this.coop || !al.active || (!!this.withBot && !p.i && al.state !== 'ok')); } // запасные жизни: одному или когда бот сам лежит
  startRun(heat, seed = floor(random() * 1e9)) {
    this.emit('run', { heat, seed });
  }
  // событие, которое должно одинаково отработать у обоих
  emit(t, d) { this.send(t, d); this.on(t, d, this.me); }

  on(t, d, from) {
    const p = this.players[from];
    switch (t) {
      case 'run': {
        this.reset(); this.heat = d.heat; this.run = { seed: d.seed, zone: 0, zi: rng(d.seed + 9).pick(ACTS[0]), layer: -1, idx: 0, map: genMap(d.seed, 0), path: [], fights: 0, t0: this.time };
        for (const q of this.players) {
          Object.assign(q, { b: {}, scrap: 0, kills: 0, dmg: 0, tk: 0, downs: 0, saves: 0, lives: 2, state: 'ok', sh: 0, bf: [], tdr: [], abCd: 0 });
          this.recalc(q); q.hp = q.st.maxHp; q.scrap = 35 * (q.perks.scrap || 0); q.rerolls = (q.perks.reroll || 0) + q.st.reroll; q.xl = q.st.lives;
        }
        for (let i = 0; i < (this.my.perks.start || 0); i++) this.give(rollCards(this.my.b, 1, { coop: this.coop, min: 1 })[0]);
        this.setPhase('map'); break;
      }
      case 'phase': this.setPhase(d.ph, d); break;
      case 'vote': p.vote = d; this.ui('vote', { i: from, v: d }); if (this.host) this.checkVotes(); break;
      case 'rdy': p.rdy = true; this.ui('rdy', { i: from }); if (this.host) this.checkReady(); break;
      case 'build': p.b = d.b; p.tank = d.tank; p.perks = d.perks || p.perks; if (d.name !== undefined) p.name = d.name; this.recalc(p); if (d.got) this.ui('allygot', d.got); this.ui('build', { i: from }); break;
      case 'b': for (const b of d) this.addBullet(b, from); break;
      case 'eb': for (const b of d) this.addEB(b); break;
      case 'bx': { const b = this.bullets.find((q) => q.id === d && q.own === 2); if (b) b.life = 0; break; }
      case 'he': { const e = this.enemy(d[0]); if (e) this.applyHit(e, d[1], from, d); break; }
      case 'td': this.dmgTile(d[0], d[1]); break;
      case 'tl': this.setTile(d[0], d[1]); break;
      case 'es': this.addEnemy(d); break;
      case 'ed': this.enemyDead(d); break;
      case 'zn': this.zones.push({ ...d, max: d.t }); break;
      case 'bm': this.beams.push({ ...d, t: 0, tick: 0 }); this.fx('beam', d); break;
      case 'mn': this.mines.push({ ...d, age: 0 }); break;
      case 'mx': this.mines = this.mines.filter((m) => m.id !== d); break;
      case 'dome': this.domes.push({ ...d, max: d.t }); this.fx('dome', d); break;
      case 'tur': if (!d.add) this.turrets = this.turrets.filter((q) => q.own !== d.own); this.turrets.push({ ...d, a: 0, cd: 0, max: d.t }); this.fx('turret', d); break;
      case 'fx': this.fx(d[0], d[1]); break;
      case 'smk': this.smokes.push({ ...d, max: d.t }); this.fx('smoke', d); break;
      case 'fz': this.fz.push({ ...d, max: d.t }); break;
      case 'pd': this.pud.push({ ...d, max: d.t }); if (this.pud.length > 24) this.pud.shift(); break;
      case 'dec': this.decoys.push({ ...d, max: d.t }); this.fx('decoy', d); break;
      case 'rally': this.my.rally = d.t; this.fx('rally', d); break;
      case 'emp': if (!d.s) for (const b of this.bullets) if (b.own === 2 && hypot(b.x - d.x, b.y - d.y) < d.r) b.life = 0; if (this.host) for (const e of this.enemies) if (!e.born && hypot(e.x - d.x, e.y - d.y) < d.r + e.r) e.stun = max(e.stun || 0, d.t * (EN[e.k].boss ? 0.4 : 1)); this.fx('emp', d); break;
      case 'tb': for (const i of d) if (!this.grid[i]) { this.grid[i] = BRICK; this.hp[i] = 80; } this.flowT = 0; this.fx('build', d); break;
      case 'ar': if (this.host) for (const e of this.enemies) if (!e.born && hypot(e.x - d.x, e.y - d.y) < d.r + e.r) { if (d.k === 'chill') e.frost = max(e.frost, 2.5); else e.acid = max(e.acid || 0, 4); } this.fx('ring', { x: d.x, y: d.y, r: d.r, c: d.k === 'chill' ? '#9fe4ff' : '#a8ff5a' }); break;
      case 'st': { const e = this.enemy(d[0]); if (!e || !this.host) break; const bs = EN[e.k].boss ? 0.3 : 1; if (d[1] === 'frz') { e.stun = max(e.stun || 0, d[2] * bs); e.frost = max(e.frost, 2.5); } else if (d[1] === 'acidt') e.acid = 4; else { e.burn = 2; e.burnD = max(e.burnD, d[3] * d[2]); e.burnBy = from; } break; }
      case 'healq': this.heal(this.my, this.my.st.maxHp * d); break;
      case 'shd': this.my.sh = min(3, this.my.sh + d); this.fx('ring', { x: this.my.x, y: this.my.y, r: 2.6, c: '#8fe8ff' }); break;
      case 'rv': if (this.my.state === 'down') this.revive(this.my, 0.5); break;
      case 'vx': this.vx.push({ ...d, max: d.t, tk: 0 }); break;
      case 'ln': this.lanes.push({ ...d, max: d.t, a: 0 }); this.fx('warn', d); break;
      case 'mk': this.markHit(d); break;
      case 'bk': if (this.host && this.ball) { this.ball.vx += d[0]; this.ball.vy += d[1]; } break;
      case 'sm': this.smash(d[0], d[1], d[2]); break;
      case 'healp': if (this.my.state === 'down') this.my.rev += 0.6; else this.heal(this.my, this.my.st.maxHp * d); break;
      case 'gift': this.my.scrap += d; this.ui('gift', d); break;
      case 'heal': this.heal(this.my, d); break;
      case 'ping': this.fx('ping', d); break;
      case 'saved2': this.my.saves++; break;
      case 'mark': { const e = this.enemy(d); if (e) e.last[from] = this.time; break; }
      case 'drop': this.drop('heart', d.x, d.y, 25); this.drop('heart', d.x, d.y, 25); break;
      case 'prog': this.prog = d; break;
      case 'over': this.finish(d); break;
    }
  }
  fxr(t, d) { this.send('fx', [t, d]); this.fx(t, d); }

  recalc(p) { const old = p.st.maxHp; p.fxs = collect(p.tank, p.b, p.perks, (this.phase === 'fight' && MUTS[this.node?.mut]?.p) || ''); p.st = calcStats(p.tank, p.b, p.perks, p.fxs); if (p === this.my) this.compile(p); p.hp = min(p.hp, p.st.maxHp); return p.st.maxHp - old; }
  give(id) {
    const p = this.my; if (!id) return;
    if (GADS[id]) { for (const k of Object.keys(p.b)) if (GADS[k]) delete p.b[k]; p.gadN = p.st.gads; p.gadCd = 0; }
    const lv = p.st.lives;
    p.b[id] = (p.b[id] || 0) + 1;
    const d = this.recalc(p); if (d > 0) p.hp += d;
    if (id === 'r_second') p.xl++; p.xl += max(0, p.st.lives - lv);
    this.sendBuild(id); this.ui('got', id);
  }
  // продать одну штуку: вместе с ней уходит всё, что она давала
  sell(id) {
    const p = this.my, lv = p.st.lives; if (!p.b[id] || CURSES[id]) return false; if (!--p.b[id]) delete p.b[id];
    if (GADS[id]) p.gadCd = 0; this.recalc(p); p.xl = max(0, p.xl - max(0, lv - p.st.lives) - (id === 'r_second' ? 1 : 0)); this.sendBuild(); return true;
  }
  cleanse() { const p = this.my; const c = Object.keys(p.b).filter((k) => CURSES[k]); if (!c.length) return null; const id = c[floor(random() * c.length)]; delete p.b[id]; this.recalc(p); this.sendBuild(); return id; }
  sendBuild(got) { const p = this.my; this.send('build', { b: p.b, tank: p.tank, name: p.name, perks: p.perks, got }); }
  heal(p, v) { // в бою чинит не больше 6% прочности в секунду, запас на разовый ремонт 40%
    if (p.state !== 'ok') return; let h = min(v * p.st.heal, p.st.maxHp - p.hp); if (this.phase === 'fight') { const m = p.st.maxHp; p.hq = min(m * 0.4, (p.hq ?? m * 0.4) + (this.time - (p.hqT || 0)) * m * 0.06); p.hqT = this.time; h = min(h, p.hq); p.hq -= max(0, h); } if (h > 0) { p.hp += h; if (h >= 1) this.fx('heal', { x: p.x, y: p.y, v: h }); } }

  get depth() { return this.run ? this.run.zone * 5 + max(0, this.run.layer) : 0; }
  options() { const r = this.run; if (r.opts) return r.opts.map((_, i) => i); return r.layer < 0 ? [0] : r.map[r.layer][r.idx].to; }
  vote(i) { this.emit('vote', i); }
  ready() { if (!this.my.rdy) this.emit('rdy', 1); }
  actives() { return this.players.filter((p) => p.active); }
  checkVotes() {
    if (this.phase !== 'map' && this.phase !== 'zones') return;
    const v = this.actives().map((p) => p.vote); if (v.some((q) => q < 0)) return;
    const coin = v.length > 1 && v[0] !== v[1];
    this.emit('phase', { ph: 'go', idx: v[floor(random() * v.length)], coin });
    this.goT = coin ? 2.4 : 1.1;
  }
  checkReady() {
    if (!['loot', 'shop', 'event', 'rest'].includes(this.phase)) return;
    if (this.actives().some((p) => !p.rdy)) return;
    this.toMap();
  }
  toMap() {
    const r = this.run;
    if (r.layer >= 4) { const seen = r.seen || [], all = actPool(r.zone + 1).filter((z) => z !== r.zi), f = all.filter((z) => !seen.includes(z)), p = (f.length > 2 ? f : all).sort(() => random() - 0.5).slice(0, 3); if (p.length < 2) this.emit('phase', { ph: 'map', zone: r.zone + 1, zi: p[0] }); else this.emit('phase', { ph: 'zones', opts: p }); } else this.emit('phase', { ph: 'map', zone: r.zone });
  }
  setPhase(ph, d = {}) {
    const r = this.run;
    this.phase = ph; this.phT = 0;
    for (const p of this.players) { p.rdy = false; if (ph !== 'go') p.vote = -1; }
    if (ph === 'map') {
      if (d.zone !== undefined && d.zone !== r.zone) { (r.seen ||= []).push(r.zi); r.zone = d.zone; r.zi = d.zi; r.opts = null; r.layer = -1; r.idx = 0; r.path = []; r.map = genMap(r.seed, d.zone); }
      this.reset();
    } else if (ph === 'zones') { r.opts = d.opts; this.reset(); } else if (ph === 'go') { r.next = d.idx; r.coin = d.coin; } else if (ph === 'node') {
      r.layer++; r.idx = d.idx; r.path.push(d.idx);
      const n = r.map[r.layer][r.idx]; this.node = n;
      if (n.t === 'fight' || n.t === 'elite' || n.t === 'boss') this.startFight(n); else this.phase = n.t;
      this.ui('phase', this.phase); return;
    }
    const q = this.my;
    if (ph === 'clear' && q.state !== 'ok') { q.state = 'ok'; q.hp = q.st.maxHp * 0.35; q.inv = 3; }
    if (ph === 'loot') q.hp = min(q.st.maxHp, q.hp + q.st.maxHp * (0.15 + (q.b.r_sandwich ? 0.3 : 0)));
    this.ui('phase', ph);
  }

  startFight(n) {
    this.reset(); this.node = n; this.phase = 'fight'; this.fightT = 0; this.run.fights++;
    this.haz = this.hazard(n); Object.assign(this, genArena(n));
    if (this.path) this.cart = { x: this.path[0][0], y: this.path[0][1], a: 0, i: 0 };
    this.gridV++;
    for (const p of this.players) {
      p.f0 = { dmg: p.dmg, kills: p.kills, tk: p.tk, downs: p.downs, saves: p.saves }; this.recalc(p); p.sh = p.st0 = p.gh = p.tn = p.swT = p.fxN = 0; p.tdr = []; p.bf = []; p.kilT = p.dshT = 99; p.lastE = null; p.x = 5; p.y = HH / 2 + (this.coop ? (p.i ? 2.6 : -2.6) : 0); p.vx = p.vy = 0; p.a = p.t = 0; p.tx = p.x; p.ty = p.y;
      p.state = 'ok'; p.dashT = 0; p.dashN = p.st.dashes; p.abT = 0; p.abCd = min(p.abCd, 3); p.inv = 2; p.tape = 1; p.rev = 0; p.rally = p.lz = p.hy = p.sp = p.echo = 0; p.gadN = p.st.gads; p.gadCd = 0; p.safe = 0; p.orbT = 2;
    }
    const q = this.my; if (q.hp <= 0) q.hp = q.st.maxHp * 0.5;
    if (this.host) this.plan(n);
  }

  // ---------- полигон: обкатать любой танк до покупки ----------
  startRange(tank, perks) {
    const p = this.my; Object.assign(p, { tank, perks, b: {}, dmg: 0, kills: 0, abCd: 0 }); this.recalc(p); p.hp = p.st.maxHp;
    this.run = { seed: 1, zone: 0, zi: 0, layer: 0, idx: 0, map: [], path: [], fights: 0, t0: this.time, range: 1 }; this.startFight({ t: 'fight', obj: 'range', seed: 7, to: [] });
    this.grid.fill(0); this.hp.fill(0); const put = (x, y, w, h, v) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { this.grid[j * W + i] = v; this.hp[j * W + i] = TILE_HP[v]; } };
    put(10, 4, 1, 4, BRICK); put(10, 14, 1, 4, BRICK); put(20, 9, 2, 1, STEEL); put(20, 12, 2, 1, STEEL); put(26, 4, 1, 2, BARREL); put(26, 16, 1, 2, BARREL); this.gridV++;
    this.slots = [[24, 22], [32, 13], [32, 31], [48, 22], [48, 9], [48, 35], [38, 17, 1], [38, 27, 1]].map(([x, y, m]) => ({ x, y, k: m ? 'dummy2' : 'dummy', t: 0.2 })); this.dl = []; this.dps = 0;
    this.ui('phase', 'fight');
  }
  tickRange(dt) {
    const p = this.my; p.hp = p.st.maxHp; if (p.state !== 'ok') p.state = 'ok';
    for (const s of this.slots) { if (s.id && this.enemy(s.id)) { s.t = 1.6; continue; } if ((s.t -= dt) < 0) { s.t = 1.6; this.spawnEnemy(s.k, s.x, s.y); s.id = this.enemies[this.enemies.length - 1].id; } }
    if ((this.dlT = (this.dlT || 0) - dt) < 0) { this.dlT = 0.5; this.dl.push(p.dmg); if (this.dl.length > 7) this.dl.shift(); this.dps = Math.round((p.dmg - this.dl[0]) / (0.5 * max(1, this.dl.length - 1))); }
  }

  // ---------- режиссёр (хост) ----------
  // толпа: в начале забега врагов мало и каждый опасный, к концу их много и каждый по отдельности слабее
  get crowd() { return 0.58 + 0.05 * this.depth; }
  mul() {
    const d = this.depth, h = this.heat;
    const q = MUTS[this.node?.mut] || {}; return { hp: (1 + 0.26 * d + 0.06 * d * d + 0.0022 * d * d * d) * (1 + 0.07 * max(0, d - 4)) * (1 + 0.14 * h) * this.duo(0.92, 0.72, 0.5) * (q.hp || 1), dmg: this.duo(0.82, 0.84, 0.64) * (1 + 0.085 * d + 0.004 * max(0, d - 4) ** 2) * (1 + 0.09 * h) * (q.dmg || 1), cnt: this.duo(1.1, 0.86, 0.7) * (1 + 0.06 * h) * (q.cnt || 1) * this.crowd };
  }
  mob(budget) {
    const d = this.depth, out = []; let types = Object.keys(EN).filter((k) => EN[k].from <= d); types.push(...this.locals(types.length));
    if (this.node.mut === 'swarm') types = types.filter((k) => EN[k].cost < 1.6);
    const lim = {}; 
    while (budget > 0.5 && out.length < 34) {
      const k = types[floor(random() * types.length)];
      lim[k] = (lim[k] || 0) + 1;
      if (EN[k].cost > budget + 0.6 && k !== 'scout') { budget -= 0.2; continue; }
      if (lim[k] > ({ medic: 1, sniper: 2, mortar: 2, tower: 2, miner: 2, shield: 3, copter: 3, rocketeer: 2, flamer: 3 }[k] || (EN[k].wp === 'heal' ? 1 : EN[k].wp === 'mort' || EN[k].tr?.guard ? 2 : EN[k].cost > 3 ? 3 : 99))) continue;
      out.push(k); budget -= EN[k].cost;
    }
    return out;
  }
  plan(n) {
    const m = this.mul(), base = (8.5 + this.depth * 1.5) * m.cnt * (n.mut === 'gold' ? 1.3 : n.mut === 'swarm' ? 1.15 : 1);
    this.waves = [];
    if (n.obj === 'clear') {
      const k = n.t === 'elite' ? 3 : this.depth ? 4 : 3;
      for (let i = 0; i < k; i++) this.waves.push({ mobs: this.mob(base * (0.8 + 0.2 * i)), elites: n.t === 'elite' ? 1 + (i > 1) : this.depth > 4 && i === k - 1 ? 1 : 0 });
    } else if (n.obj === 'boss') this.spawnEnemy('boss' + this.run.zi, WW - 12, HH / 2);
    else if (n.obj === 'nests') for (const p of this.nests) this.spawnEnemy('nest', p.x, p.y); else this.goalPlan(n);
    if (this.haz === 'mines') for (let i = 0; i < 26; i++) { const p = this.spawnPoint(); this.emit('mn', { id: this.id(), own: 3, x: r2(p.x), y: r2(p.y), r: 2.6, dmg: r2(16 * m.dmg) }); }
    this.waveT = 1.2; this.trick = 0;
  }
  spawnPoint(near) {
    for (let k = 0; k < 60; k++) {
      let x, y;
      if (near) { const a = random() * TAU, r = 3 + random() * 4; x = near.x + cos(a) * r; y = near.y + sin(a) * r; } else { x = 3 + random() * (WW - 6); y = 3 + random() * (HH - 6); }
      if (x < 2 || y < 2 || x > WW - 2 || y > HH - 2 || this.tileAt(x, y) || (this.flow && this.flow[this.idx(x, y)] > 1e8)) continue;
      const dd = min(...this.actives().map((p) => hypot(p.x - x, p.y - y)));
      if (dd > (near ? 5 : 13) && (near || dd < 34 || k > 40)) return { x, y };
    }
    return { x: WW - 5, y: HH / 2 };
  }
  group(list, elites = 0) {
    let c = this.spawnPoint();
    list.forEach((k, i) => { if (i % 4 === 0) c = this.spawnPoint(); const p = this.spawnPoint(c); this.spawnEnemy(k, p.x, p.y, null, 0.25 * i); });
    for (let i = 0; i < elites; i++) {
      const pool = ['grunt', 'heavy', 'shield', 'scout', 'sniper', 'rocketeer', 'copter'].filter((k) => EN[k].from <= max(3, this.depth)).concat(this.locals(9));
      const p = this.spawnPoint(); this.spawnEnemy(pool[floor(random() * pool.length)], p.x, p.y, this.affix());
    }
  }
  spawnEnemy(k, x, y, aff = null, delay = 0) {
    const d = EN[k], m = this.mul();
    let hp = d.hp * m.hp * (!d.boss && d.from < 99 ? this.crowd ** -0.8 : 1);
    const q = MUTS[this.node?.mut]; if (!aff && !d.boss && d.from < 99 && q?.elite && random() < q.elite) aff = this.affix();
    if (d.boss) hp = bossHp(this.run.zi) * (1 + 0.14 * this.heat) * this.duo(1.1, 0.66, 0.42) * (1 + 0.9 * max(0, this.run.zone - 3));
    if (aff) hp = hp * (aff === 'big' ? 3.4 : 2.4) + 60;
    this.emit('es', { id: this.id(), k, x: r2(x), y: r2(y), hp: Math.round(hp), aff, born: (d.boss ? 2 : 1) + delay });
  }
  addEnemy(d) {
    const s = EN[d.k];
    this.enemies.push({ ...d, max: d.hp, hp: d.hpNow ?? d.hp, r: s.r * (d.aff === 'big' ? 1.6 : d.aff ? 1.3 : 1) * (s.boss || d.k === 'nest' ? 1 : MUTS[this.node?.mut]?.size || 1), acid: 0, sz: s.boss ? 1 : MUTS[this.node?.mut]?.size || 1, a: PI, t: PI, vx: 0, vy: 0, cd: s.cd * (0.6 + random() * 0.7), aim: 0, burn: 0, burnD: 0, frost: 0, inv: false, tx: d.x, ty: d.y, ta: PI, tt: PI,
      st: random() < 0.5 ? 1 : -1, stT: 1 + random() * 2, last: [-9, -9], flash: 0, n: 0, age: 0 });
    this.fx('spawn', d);
  }
  enemy(id) { return this.enemies.find((e) => e.id === id); }

  direct(dt) {
    const n = this.node, alive = this.enemies.length;
    if (this.over) return;
    if (n.obj === 'clear') {
      if (this.waveT > 0) this.waveT -= dt;
      else if (this.waveN < this.waves.length && (alive === 0 || (this.waveN && alive <= 2))) { const w = this.waves[this.waveN++]; this.group(w.mobs, w.elites); this.waveT = 2; this.send('fx', ['wave', [this.waveN, this.waves.length]]); this.fx('wave', [this.waveN, this.waves.length]); } else if (this.waveN >= this.waves.length && !alive) this.win();
    } else if (n.obj === 'capture') {
      const c = this.actives().filter((p) => p.state === 'ok' && hypot(p.x - this.point.x, p.y - this.point.y) < this.point.r).length;
      if (c) this.prog = min(100, this.prog + dt * (c > 1 ? 3.3 : 2.3)); else this.prog = max(0, this.prog - dt * 0.6);
      this.trickle(dt, 9 + this.depth * 0.5);
      if (this.prog >= 100) this.win();
    } else if (n.obj === 'nests') {
      const left = this.enemies.filter((e) => e.k === 'nest').length;
      this.prog = ((3 - left) / 3) * 100;
      this.trickle(dt, 7 + this.depth * 0.35);
      if (!left) this.win();
    } else if (n.obj === 'convoy') {
      const c = this.cart, k = this.actives().filter((p) => p.state === 'ok' && hypot(p.x - c.x, p.y - c.y) < 7.5).length;
      this.trickle(dt, 8 + this.depth * 0.4);
      if (k) { let s = (k > 1 ? 2.1 : 1.6) * dt; while (s > 0 && c.i < this.path.length - 1) { const [tx, ty] = this.path[c.i + 1], d = hypot(tx - c.x, ty - c.y); if (d < 0.01) { c.i++; continue; } const m = min(s, d); c.x += ((tx - c.x) / d) * m; c.y += ((ty - c.y) / d) * m; c.a += adiff(atan2(ty - c.y, tx - c.x), c.a) * min(1, 6 * dt); s -= m; const i = this.idx(c.x + cos(c.a), c.y + sin(c.a)); if (i >= 0 && this.grid[i]) this.emit('tl', [i, 0]); if (m === d) c.i++; } }
      this.prog = (c.i / (this.path.length - 1)) * 100; if (c.i >= this.path.length - 1) this.win();
    } else if (n.obj === 'survive') {
      this.prog += (dt * 100) / 55; this.trickle(dt, 11 + this.depth * 0.5, 4.2); if (this.prog >= 100) this.win();
    } else if (n.obj === 'boss') {
      if (this.fightT > 1 && !this.enemies.some((e) => EN[e.k].boss)) this.win();
    } else this.goal(n, dt);
  }
  trickle(dt, cap, every = 5.5) {
    this.trick -= dt; if (this.trick > 0) return;
    const m = this.mul(); this.trick = every;
    if (this.enemies.length < cap * m.cnt) this.group(this.mob((4 + this.depth * 0.6) * m.cnt * (this.node.mut === 'gold' ? 1.3 : 1)), random() < 0.06 * (this.depth - 3) ? 1 : 0);
  }
  win() {
    this.over = true;
    for (const e of [...this.enemies]) this.kill(e, -1);
    this.emit('phase', { ph: 'clear' });
  }
  finish(d) { this.phase = 'over'; this.result = d; this.ui('phase', 'over'); }

  // ================= шаг =================
  update(dt, inp) {
    let n = Math.ceil(dt / (1 / 60) - 1e-6); n = clamp(n, 1, 20);
    for (let i = 0; i < n; i++) this.step(dt / n, inp);
  }
  step(dt, inp) {
    this.time += dt; this.phT = (this.phT || 0) + dt;
    if (this.host && this.phase === 'go' && this.phT > this.goT) { const r = this.run; return this.emit('phase', r.opts ? { ph: 'map', zone: r.zone + 1, zi: r.opts[r.next] } : { ph: 'node', idx: r.next }); }
    if (this.phase !== 'fight' && this.phase !== 'clear') return;
    this.fightT += dt;
    this.updateMe(this.my, inp, dt);
    if (this.ally.active) this.updateRemote(this.ally, dt);
    this.updateGear(dt); this.updateExtra(dt);
    if (this.host) { if (this.phase === 'fight') this.direct(dt); if (this.phase === 'fight' || this.phase === 'clear') this.updateEnemies(dt); } else this.lerpEnemies(dt);
    this.updateBullets(dt); this.ballShots(); this.updateZones(dt); this.updateBeams(dt); this.updateMines(dt); this.updatePickups(dt);
    if (this.host) {
      if (this.phase === 'fight' && this.fightT > 1 && this.actives().every((p) => p.state !== 'ok')) {
        // хост ждёт секунду, вдруг кого-то поднимет реликвия
        this.deadT = (this.deadT || 0) + dt;
        const hope = this.actives().some((p) => this.crew(p) || p.xl > 0);
        if (this.deadT > 1.2 && !hope) { this.emit('over', { win: false }); this.deadT = 0; }
      } else this.deadT = 0;
      if (this.phase === 'clear' && this.phT > 3.2) {
        const last = this.node.t === 'boss' && this.run.zone === ACTS.length - 1;
        if (last) this.emit('over', { win: true }); else this.emit('phase', { ph: 'loot' });
      }
    }
  }
  // после победы можно ехать дальше
  endless() { this.emit('phase', { ph: 'loot' }); }

  // ---------- мой танк ----------
  updateMe(p, inp, dt) {
    const s = p.st, b = p.b;
    p.inv = max(0, p.inv - dt); p.abCd = max(0, p.abCd - dt); p.abT = max(0, p.abT - dt); p.fireCd -= dt; p.thorn -= dt; p.rally = max(0, p.rally - dt); p.cuck -= dt; p.shT -= dt; p.safe += dt; if (p.hyT > 0 && (p.hyT -= dt) <= 0) p.hy = 0;
    this.tickFx(p, dt); const gm = s.gads, gk = gadOf(b); if (gk && p.gadN < gm) { p.gadCd -= dt; if (p.gadCd <= 0) { p.gadN++; p.gadCd = this.gadCool(p, gk); } }
    if (p.dashN < s.dashes) { p.dashCd -= dt; if (p.dashCd <= 0) { p.dashN++; p.dashCd = s.dashCd; } }
    if (p.state !== 'ok') this.updateDown(p, dt);
    if (p.state === 'dead') return;
    const down = p.state === 'down';
    let mx = inp.mx, my = inp.my; const l = hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
    if (!down && inp.dash && p.dashN > 0 && p.dashT <= 0) {
      p.dashA = l > 0.1 ? atan2(my, mx) : p.a; p.dashT = 0.19; if (p.dashN === s.dashes) p.dashCd = s.dashCd; p.dashN--; p.inv = max(p.inv, 0.28); p.rammed = new Set(); p.dshT = 0; p.inp = { ax: inp.ax, ay: inp.ay }; this.trig('dash');
      this.fxr('dash', { i: p.i, x: r2(p.x), y: r2(p.y), a: r2(p.dashA) });
      if (b.dashfix) this.heal(p, 4 * b.dashfix);
      if (b.mine) for (let k = 0; k < b.mine; k++) this.emit('mn', { id: this.id(), own: p.i, x: r2(p.x + (random() - 0.5) * k * 2.4), y: r2(p.y + (random() - 0.5) * k * 2.4), r: 3.2, dmg: r2(this.dmgOf(p) * 0 + 40 + 18 * this.depth) });
      if (b.wave) {
        const R = 4 + b.wave; this.fxr('wave2', { x: r2(p.x), y: r2(p.y), r: R });
        for (const e of [...this.enemies]) if (!e.born && hypot(e.x - p.x, e.y - p.y) < R + e.r) this.hit(e, 14 * b.wave * (1 + this.depth * 0.25), { kb: 14, x: p.x, y: p.y });
        for (const q of this.bullets) if (q.own === 2 && hypot(q.x - p.x, q.y - p.y) < R) { q.life = 0; this.send('bx', q.id); }
      }
    }
    if (p.dashT > 0) {
      p.dashT -= dt; p.vx = cos(p.dashA) * 32; p.vy = sin(p.dashA) * 32;
      for (const e of this.enemies) if (!e.born && !p.rammed.has(e.id) && hypot(e.x - p.x, e.y - p.y) < e.r + 1.3) { p.rammed.add(e.id); this.hit(e, 18 * (1 + this.depth * 0.25) * s.ram, { kb: 12, x: p.x, y: p.y }); this.trig('ram', { e: e.id, x: e.x, y: e.y }); }
      if (b.r_mirror) for (const q of this.bullets) if (q.own === 2 && q.life > 0 && hypot(q.x - p.x, q.y - p.y) < 2.6) {
        q.life = 0; this.send('bx', q.id); this.shoot(p, [this.mkB(p, q.x, q.y, atan2(-q.vy, -q.vx), 30, q.dmg * 2.5 + s.dmg, 0.35, 1.2)]);
      }
      if (p.dashT <= 0) { p.vx *= 0.35; p.vy *= 0.35; }
    } else {
      const boost = (p.abT > 0 && p.tank === 'scout' ? 1.3 : 1) * (p.rally > 0 ? 1.2 : 1) * max(0.4, 1 + this.dyn(p, 'spd') / 100) * (p.slow > 0 ? 0.55 : 1), sp = (down ? 2 : s.speed * boost), k = this.node?.mut === 'ice' ? 2 : this.haz === 'slick' ? 3.6 : 11; p.slow = max(0, (p.slow || 0) - dt);
      p.vx += (mx * sp - p.vx) * min(1, k * dt); p.vy += (my * sp - p.vy) * min(1, k * dt);
    }
    const wd = this.wind(), dr = this.drift(p); p.x += (p.vx + wd[0] * 1.6 + dr[0]) * dt; p.y += (p.vy + wd[1] * 1.6 + dr[1]) * dt;
    const br = this.collide(p, min(0.9, s.hb), p.dashT > 0 ? BRICK : 0);
    if (br) for (const i of br) this.localTile(i, 99);
    if (p.dashT <= 0) for (const e of this.enemies) if (!e.born) { const dx = p.x - e.x, dy = p.y - e.y, d = hypot(dx, dy), m = e.r * 0.9 + 0.8; if (d < m && d > 0.01) { const f = min(1, dt * 14) * (m - d); p.x += (dx / d) * f; p.y += (dy / d) * f; } }
    this.bodyTurn(p, dt);
    p.t = atan2(inp.ay - p.y, inp.ax - p.x);
    if (down) return;
    if (this.phase === 'fight') p.hp = max(min(p.hp, 1), min(s.maxHp, p.hp + (s.regen + (b.r_cat && p.safe > 5 ? s.maxHp * 0.03 : 0)) * dt));
    if (this.phase !== 'fight') return;
    p.sp = b.spin ? clamp(p.sp + (inp.fire ? dt / 3 : -dt), 0, 1) : 0;
    if (inp.fire && p.fireCd <= 0) this.fire(p);
    if (p.echo > 0 && (p.echoT -= dt) <= 0) { p.echo--; p.echoT = 0.09; const c = p.fireCd; this.fire(p, true); p.fireCd = c; }
    if (inp.gad && gk && p.gadN > 0) { if (p.gadN === gm) p.gadCd = this.gadCool(p, gk); p.gadN--; inp.gad = false; p.inp = { ax: inp.ax, ay: inp.ay }; this.gadget(p, gk, inp); this.trig('gad'); }
    if (p.lz > 0) this.laser(p, dt);
    if (b.orb && (p.orbT -= dt) <= 0 && this.enemies.length) { p.orbT = 5; const l = []; for (let i = 0; i < b.orb; i++) l.push(this.mkB(p, p.x, p.y, p.t + i * PI, 6.5, this.dmgOf(p) * s.pellets * 0.9 + 9 * this.pw(), 0.75, 4.5, { pierce: 99, ric: 9, k: 6 })); this.shoot(p, l); }
    if (inp.ability && p.abCd <= 0) this.ability(p, inp);
    this.auras(p, dt);
  }
  bodyTurn(p, dt) {
    if (hypot(p.vx, p.vy) < 0.6) return;
    let d = adiff(atan2(p.vy, p.vx), p.a); if (abs(d) > PI / 2 + 0.25) d = adiff(d + PI, 0);
    p.a += clamp(d, -9 * dt, 9 * dt);
  }
  updateDown(p, dt) {
    if (p.state === 'dead') return;
    const al = this.ally;
    p.bleed -= dt;
    if (p.xl > 0) { p.rev += dt; if (p.rev >= 1) { p.xl--; delete p.b.r_second; this.sendBuild(); return this.revive(p, 1); } return; }
    if (!this.coop || !al.active || this.crew(p)) { // одиночка: две запасные жизни
      if (p.lives > 0) { p.rev += dt / 3; if (p.rev >= 1) { p.lives--; this.revive(p, 0.6); } } return;
    }
    if (al.state === 'ok' && hypot(al.x - p.x, al.y - p.y) < 3.6) p.rev += (dt / 2.4) * (al.b.medic ? 2 : 1); else p.rev = max(0, p.rev - dt * 0.3);
    if (p.rev >= 1) { this.revive(p, al.b.medic ? 0.85 : 0.45); this.send('saved2', 1); al.saves++; } else if (p.bleed <= 0) { p.state = 'dead'; this.fxr('boom', { x: r2(p.x), y: r2(p.y), r: 3, k: 'big' }); }
  }
  revive(p, f) { p.state = 'ok'; p.hp = p.st.maxHp * f; p.inv = 2.2; p.rev = 0; this.fxr('revive', { i: p.i, x: r2(p.x), y: r2(p.y) }); }
  hurt(d, sx, sy) {
    const p = this.my, b = p.b;
    if (p.inv > 0 || p.state !== 'ok' || this.phase !== 'fight') return false;
    if (p.sh > 0) { p.sh--; p.inv = 0.4; this.fxr('text', { x: r2(p.x), y: r2(p.y), s: 'щит' }); return true; }
    if (random() < p.st.dodge + this.dyn(p, 'dodge') / 100) { p.inv = 0.1; this.fxr('text', { x: r2(p.x), y: r2(p.y), s: 'рикошет' }); return true; }
    if (b.shield && p.shT <= 0) { p.shT = 12 / b.shield; p.inv = 0.4; this.fxr('text', { x: r2(p.x), y: r2(p.y), s: 'щит' }); return true; }
    if ((p.tank === 'maus' && p.abT > 0) || p.tn > 0) d *= 0.25; if (this.inSmoke(p)) d *= 0.35;
    const lo = p.hp > p.st.maxHp * 0.34; d *= p.st.taken * max(0.6, 1 + this.dyn(p, 'taken') / 100); p.tk += min(d, p.hp); p.hp -= d; p.inv = 0.22; p.safe = 0;
    if (b.r_cuckoo && p.cuck <= 0) { p.cuck = 8; this.emit('emp', { x: r2(p.x), y: r2(p.y), r: 9, t: 1, i: p.i }); }
    this.fxr('hurt', { i: p.i, x: r2(p.x), y: r2(p.y), d: Math.round(d) });
    if (b.thorns && p.thorn <= 0) { p.thorn = 1.2; const l = []; const n = 6 + 6 * b.thorns; for (let i = 0; i < n; i++) l.push(this.mkB(p, p.x, p.y, (i / n) * TAU, 24, p.st.dmg * 0.6 + 6, 0.18, 0.4)); this.shoot(p, l); }
    if (p.hp <= 0) {
      if (b.r_tape && p.tape) { p.tape = 0; p.hp = 1; p.inv = 2; this.ui('tape'); return true; }
      this.trig('down'); p.hp = 0; p.state = 'down'; p.bleed = 24; p.rev = 0; p.downs++; p.dashT = 0; p.abT = 0;
      this.fxr('down', { i: p.i, x: r2(p.x), y: r2(p.y) }); p.lz = 0;
      if (b.r_last) this.blast(p.x, p.y, 8, 130 * this.pw(), 'big');
    } else { this.trig('hurt'); if (lo && p.hp <= p.st.maxHp * 0.34) this.trig('low'); }
    return true;
  }
  dmgOf(p) {
    const b = p.b; let d = p.st.dmg;
    if (b.berserk) d *= 1 + 0.8 * (1 - p.hp / p.st.maxHp);
    const al = this.ally; if (b.bond && al.active && al.state === 'ok' && hypot(al.x - p.x, al.y - p.y) < 10) d *= 1 + 0.3 * b.bond;
    if (p.rally > 0) d *= 1.3; if (b.r_collect) d *= 1 + 0.07 * Object.keys(b).filter((k) => RELICS[k]).length; if (b.r_pig) d *= 1 + min(0.4, p.scrap / 800); if (b.r_first && this.fightT < 10) d *= 2; if (b.r_paint && p.hp >= p.st.maxHp * 0.99) d *= 1.4; d *= max(0.3, 1 + this.dyn(p, 'dmg') / 100);
    return d;
  }
  // снаряд игрока: [id, x, y, a, скорость, урон, радиус, жизнь, рикошеты, пробития, взрыв, наведение, вид]
  mkB(p, x, y, a, spd, dmg, r, life, o = {}) { return [this.id(), r2(x), r2(y), Math.round(a * 1000) / 1000, r2(spd), r2(dmg), r2(r), r2(life), o.ric || 0, o.pierce || 0, r2(o.boom || 0), o.hom || 0, o.k || 0, o.fl || 0]; }
  pw() { return 1 + this.depth * 0.32; } // рост урона умений по ходу забега
  shoot(p, list) { if (!list.length) return; this.send('b', list); for (const b of list) this.addBullet(b, p.i); }
  fire(p, rep) {
    const s = p.st, b = p.b; if (!rep) { p.shots++; if (b.echo && p.shots % 4 === 0) { p.echo = b.echo; p.echoT = 0.09; } }
    const fast = p.abT > 0 && p.tank === 'scout' ? 2 : 1; p.fireCd = 1 / (s.rate * fast * max(0.4, 1 + this.dyn(p, 'rate') / 100) * (1 + 0.05 * p.hy * (b.hype || 0)) * (1 + 0.5 * p.sp));
    let dmg = this.dmgOf(p), k = 0, gold = false;
    if (b.r_gold && p.shots % 8 === 0) { dmg *= 5; gold = true; k = 4; }
    const o = { ric: s.ric, pierce: s.pierce, boom: s.boom, hom: s.hom + 3 * this.dyn(p, 'hom'), k: k || (s.boom ? 1 : 0), fl: (b.boomer ? 1 : 0) | (p.tank === 'renault' && p.abT > 0 ? 2 : 0) }, l = [];
    const nose = 1.7;
    const add = (a, m, off = 0) => { const sp = s.bspd * (s.pellets > 1 ? 0.85 + random() * 0.3 : 1); l.push(this.mkB(p, p.x + cos(a) * nose - sin(a) * off, p.y + sin(a) * nose + cos(a) * off, a + (random() - 0.5) * 2 * s.spread, sp, dmg * m, s.br * (gold ? 1.8 : 1), s.life, o)); };
    for (let i = 0; i < s.barrels; i++) { const off = (i - (s.barrels - 1) / 2) * 0.62; for (let j = 0; j < s.pellets; j++) add(p.t, 1, off); }
    if (b.side) { add(p.t + PI / 2, 0.45); add(p.t - PI / 2, 0.45); }
    if (b.back) add(p.t + PI, 0.7);
    if (b.rockets && p.shots % 6 === 0) for (let i = 0; i < 2 * b.rockets; i++) l.push(this.rocket(p, p.t + (i - b.rockets + 0.5) * 0.9, dmg * (s.pellets > 1 ? 3 : 1) + 8));
    this.shoot(p, l);
    this.fxr('shot', { i: p.i, x: r2(p.x + cos(p.t) * 1.8), y: r2(p.y + sin(p.t) * 1.8), a: r2(p.t), k: p.tank });
    const kb = min(4, s.dmg * s.pellets * s.barrels * 0.06); p.vx -= cos(p.t) * kb; p.vy -= sin(p.t) * kb;
    if (!rep) { p.inp = null; this.trig('shot'); }
  }
  rocket(p, a, dmg) { return this.mkB(p, p.x + cos(a), p.y + sin(a), a, 19, dmg, 0.3, 1.8, { boom: 2, hom: 8, k: 2 }); }
  ability(p, inp) {
    const t = TANKS[p.tank]; p.abCd = p.st.abCd; p.abT = t.abDur; p.inp = { ax: inp.ax, ay: inp.ay }; if (t.do) this.runOps(p, t.do, inp); this.trig('abil');
    if (p.tank === 'hammer') this.emit('dome', { own: p.i, x: r2(p.x), y: r2(p.y), r: 5, t: t.abDur });
    if (p.tank === 'engineer') this.emit('tur', { id: this.id(), own: p.i, x: r2(p.x), y: r2(p.y), t: t.abDur });
    if (p.tank === 'porcupine') { const l = []; for (let i = 0; i < 8; i++) l.push(this.rocket(p, p.t + (i - 3.5) * 0.35, 22 + this.dmgOf(p) * 1.6)); this.shoot(p, l); }
    if (p.tank === 't34') this.emit('rally', { i: p.i, t: t.abDur, x: r2(p.x), y: r2(p.y) });
    if (p.tank === 'sherman') this.emit('smk', { x: r2(p.x), y: r2(p.y), r: 6.5, t: t.abDur });
    if (p.tank === 'kv2') this.shoot(p, [this.mkB(p, p.x + cos(p.t) * 1.8, p.y + sin(p.t) * 1.8, p.t, 21, this.dmgOf(p) * 3.6 + 40 * this.pw(), 0.75, 1.6, { boom: 5.4 * p.st.boomr, k: 1, fl: 8 })]);
    if (p.tank === 'tiger') this.shoot(p, [this.mkB(p, p.x + cos(p.t) * 1.8, p.y + sin(p.t) * 1.8, p.t, 66, this.dmgOf(p) * 6, 0.5, 0.75, { pierce: 99, k: 5 })]);
    if (p.tank === 'merkava') for (const [i, a] of [PI, PI - 1.1, PI + 1.1].entries()) { const q = { x: p.x + cos(p.a + a) * 2.6, y: p.y + sin(p.a + a) * 2.6 }; this.collide(q, 0.6); this.emit('tur', { id: this.id(), own: p.i, x: r2(q.x), y: r2(q.y), t: t.abDur, add: i > 0 }); }
    if (p.tank === 'abrams') this.airstrike(p, inp, 34 * this.pw() + this.dmgOf(p) * 1.5);
    if (p.b.r_rod) { const l = [...this.enemies].filter((e) => !e.born && hypot(e.x - p.x, e.y - p.y) < 22).sort(() => random() - 0.5).slice(0, 6); for (const e of l) { this.fxr('bolt', { x: r2(e.x), y: r2(e.y) }); this.hit(e, 40 + this.dmgOf(p) * 1.5, {}); } }
    this.fxr('ability', { i: p.i, k: p.tank, x: r2(p.x), y: r2(p.y) });
  }
  // ---------- снаряжение ----------
  gadCool(p, g) { return GADS[g].cd * p.st.gcool; }
  reach(p, inp, R) { const a = atan2(inp.ay - p.y, inp.ax - p.x), d = min(R, hypot(inp.ax - p.x, inp.ay - p.y)); return [clamp(p.x + cos(a) * d, 1, WW - 1), clamp(p.y + sin(a) * d, 1, HH - 1), a]; }
  blast(x, y, R, dmg, k, fx) { if (!fx) R *= this.my.st.boomr; this.fxr('boom', { x: r2(x), y: r2(y), r: r2(R), k }); for (const e of [...this.enemies]) if (!e.born && !e.dead && hypot(e.x - x, e.y - y) < R + e.r) this.hit(e, dmg, { kb: 8, x, y, fx }); this.blastTiles(x, y, R, dmg); }
  airstrike(p, inp, dmg) { const a = atan2(inp.ay - p.y, inp.ax - p.x); for (let i = 0; i < 7; i++) this.emit('fz', { x: r2(p.x + cos(a) * (4 + i * 3.1)), y: r2(p.y + sin(a) * (4 + i * 3.1)), r: 3, t: 0.55 + i * 0.09, dmg: r2(dmg), own: p.i, k: 'air' }); }
  gadget(p, g, inp) {
    const f = this.pw(), d = this.dmgOf(p) * p.st.pellets, [x, y, a] = this.reach(p, inp, g === 'g_blink' ? 14 : 17); if (GADS[g].fx) this.runOps(p, GADS[g].fx, inp);
    if (g === 'g_nade') this.emit('fz', { x: r2(x), y: r2(y), r: 4, t: 0.55, dmg: r2(48 * f + d), own: p.i, k: 'nade', fx: r2(p.x), fy: r2(p.y) });
    if (g === 'g_air') this.airstrike(p, inp, 34 * f + d);
    if (g === 'g_emp') this.emit('emp', { x: r2(p.x), y: r2(p.y), r: 11, t: 2.5, i: p.i });
    if (g === 'g_smoke') this.emit('smk', { x: r2(p.x), y: r2(p.y), r: 5.5, t: 6 });
    if (g === 'g_laser') { p.lz = 1.5; p.lzT = 0; this.fxr('laser', { i: p.i, t: 1.5, x: r2(p.x), y: r2(p.y) }); }
    if (g === 'g_decoy') { const q = { x: p.x + cos(a) * 2.4, y: p.y + sin(a) * 2.4 }; this.collide(q, 0.9); this.emit('dec', { id: this.id(), x: r2(q.x), y: r2(q.y), t: 6, own: p.i, a: r2(p.a) }); }
    if (g === 'g_kit') { this.heal(p, p.st.maxHp * 0.35); const al = this.ally; if (al.active && hypot(al.x - p.x, al.y - p.y) < 9) this.send('healp', 0.35); this.fxr('ring', { x: r2(p.x), y: r2(p.y), r: 9, c: '#6dff9a' }); }
    if (g === 'g_blink') { const q = { x, y }; for (let i = 0; i < 28 && this.tileAt(q.x, q.y); i++) { q.x -= cos(a) * 0.5; q.y -= sin(a) * 0.5; } const ox = p.x, oy = p.y; p.x = q.x; p.y = q.y; this.collide(p, min(0.9, p.st.hb)); p.inv = max(p.inv, 0.5); this.blast(ox, oy, 3.6, 30 * f + d * 0.6, 'shell'); this.fxr('blink', { i: p.i, x: r2(p.x), y: r2(p.y) }); }
    if (g === 'g_wall') { const l = []; for (let i = -2; i <= 2; i++) { const wx = p.x + cos(a) * 3.8 - sin(a) * i * 1.9, wy = p.y + sin(a) * 3.8 + cos(a) * i * 1.9, n = this.idx(wx, wy); if (n < 0 || this.grid[n] || l.includes(n)) continue; const cx = ((n % W) + 0.5) * T, cy = (floor(n / W) + 0.5) * T; if ([...this.players, ...this.enemies].some((e) => hypot(e.x - cx, e.y - cy) < (e.r || 0.8) + 1.1)) continue; l.push(n); } if (l.length) this.emit('tb', l); else p.gadN++; }
  }
  laser(p, dt) {
    p.lz -= dt; p.lzT -= dt; if (p.lzT > 0) return; p.lzT = 0.1; const L = this.castSteel(p.x, p.y, p.t, 28), x = p.x + cos(p.t) * L, y = p.y + sin(p.t) * L, d = this.dmgOf(p) * p.st.pellets * 0.45 + 9 * this.pw();
    for (const e of [...this.enemies]) if (!e.born && segDist(e.x, e.y, p.x, p.y, x, y) < e.r + 0.45) this.hit(e, d, { quiet: 1 });
    for (let k = 1; k < L; k += 1) { const i = this.idx(p.x + cos(p.t) * k, p.y + sin(p.t) * k); if (i >= 0 && (this.grid[i] === BRICK || this.grid[i] === BARREL)) this.localTile(i, 30); }
  }
  castSteel(x, y, a, L) { let i = 0; const c = cos(a) * 0.4, s = sin(a) * 0.4; for (; i * 0.4 < L; i++) { x += c; y += s; if (this.tileAt(x, y) === STEEL) break; } return i * 0.4; }
  inSmoke(p) { return this.smokes.some((s) => hypot(s.x - p.x, s.y - p.y) < s.r); }
  wind() { if (this.haz !== 'wind' || this.phase !== 'fight') return [0, 0]; const a = this.fightT * 0.22 + (this.node.seed % 7), k = 0.65 + 0.35 * sin(this.fightT * 0.9); return [cos(a) * k, sin(a) * k]; }
  smash(x, y, R) { if (!this.host) return this.send('sm', [r2(x), r2(y), r2(R)]); for (let i = 0; i < W * H; i++) if (this.grid[i] && this.grid[i] !== DITCH && hypot(((i % W) + 0.5) * T - x, (floor(i / W) + 0.5) * T - y) < R) this.emit('tl', [i, 0]); }

  auras(p, dt) {
    const b = p.b, al = this.ally; p.auraT -= dt; if (p.auraT > 0) return; p.auraT = 0.25;
    const f = 1 + this.depth * 0.3;
    const sw = p.st.saw + (p.swT > 0 ? 3 : 0); if (sw) for (const e of [...this.enemies]) if (!e.born && abs(hypot(e.x - p.x, e.y - p.y) - 2.8) < e.r + 0.6) this.hit(e, 6 * f * sw + p.st.dmg * p.st.pellets * 0.12, { quiet: 1 });
    for (const q of this.pud) if (q.own === p.i) for (const e of [...this.enemies]) if (!e.born && hypot(e.x - q.x, e.y - q.y) < q.r + e.r * 0.6) { this.hit(e, 4.5 * f * (q.k ? q.m || 1 : b.napalm || 1) * p.st.pow, { fx: 1, quiet: 1, ...(q.k === 'ice' ? { frost: 1 } : q.k === 'acid' ? {} : { burn: 3 * f * p.st.burnm }) }); if (q.k === 'acid' && !(e.acid > 1)) this.emitHost('st', [e.id, 'acidt', 1]); }
    if (p.st.aura) for (const e of [...this.enemies]) if (!e.born && hypot(e.x - p.x, e.y - p.y) < 6 + e.r) this.hit(e, 4 * f * p.st.aura, { quiet: 1, fx: 1, burn: p.st.aura > 1 ? 2 * f * p.st.burnm : 0 });
    if (b.r_wire && al.active && al.state === 'ok' && hypot(al.x - p.x, al.y - p.y) < 20) for (const e of [...this.enemies]) if (!e.born && segDist(e.x, e.y, p.x, p.y, al.x, al.y) < e.r + 0.4) this.hit(e, 9 * f, { quiet: 1 });
  }

  updateRemote(p, dt) {
    p.shotFx = max(0, p.shotFx - dt);
    if (p.tx === undefined) return; p.tx += p.vx * dt; p.ty += p.vy * dt; const k = min(1, 16 * dt); // после перезахода ждём первую весточку
    if (hypot(p.tx - p.x, p.ty - p.y) > 8) { p.x = p.tx; p.y = p.ty; }
    p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k; p.a += adiff(p.ta || 0, p.a) * k; p.t += adiff(p.tt || 0, p.t) * k;
    p.abT = max(0, p.abT - dt);
  }
  // состояние моего танка для напарника
  pack() { const p = this.my; return [r2(p.x), r2(p.y), r2(p.vx), r2(p.vy), r2(p.a), r2(p.t), r2(p.hp), { ok: 0, down: 1, dead: 2 }[p.state], r2(p.rev), r2(p.dashT), p.kills, Math.round(p.dmg), p.downs, r2(max(0, p.bleed)), Math.round(p.scrap), r2(p.abT), r2(p.abCd), p.lives, p.hy, p.xl, (p.gh > 0 ? 1 : 0) | (p.tn > 0 ? 2 : 0) | (p.sh > 0 ? 4 : 0) | (p.swT > 0 ? 8 : 0), p.tdr.length, Math.round(p.tk)]; }
  unpack(d, i) {
    const p = this.players[i];
    [p.tx, p.ty, p.vx, p.vy, p.ta, p.tt, p.hp] = d; p.state = ['ok', 'down', 'dead'][d[7]]; p.rev = d[8]; p.dashT = d[9]; p.kills = d[10]; p.dmg = d[11]; p.downs = d[12]; p.bleed = d[13]; p.scrap = d[14]; p.abT = d[15]; p.abCd = d[16]; p.lives = d[17]; p.xl = d[19] || 0; p.gh = d[20] & 1 ? 0.3 : 0; p.tn = d[20] & 2 ? 0.3 : 0; p.sh = d[20] & 4 ? 1 : 0; p.swT = d[20] & 8 ? 0.3 : 0; p.tk = d[22] || 0; if (p.tdr.length !== d[21]) p.tdr = Array(d[21] || 0).fill({ t: 1 });
  }
  packEnemies() { return [r2(this.prog), this.waveN, this.waves.length + (this.cart ? 0 : 0), this.enemies.map((e) => [e.id, r2(e.x), r2(e.y), r2(e.a), r2(e.t), Math.round(e.hp), (e.burn > 0 ? 1 : 0) | (e.frost > 0 ? 2 : 0) | (e.inv ? 4 : 0) | (e.healed > 0 ? 8 : 0) | (e.stun > 0 ? 16 : 0) | (e.air > 0 ? 32 : 0) | (e.acid > 0 ? 64 : 0), r2(e.aim), r2(e.vx), r2(e.vy)]), this.cart ? [r2(this.cart.x), r2(this.cart.y), r2(this.cart.a)] : 0, this.goalPack()]; }
  unpackEnemies(d) {
    this.prog = d[0]; this.waveN = d[1]; this.waveTotal = d[2]; if (d[4] && this.cart) [this.cart.tx, this.cart.ty, this.cart.ta] = d[4]; if (d[5]) this.goalUnpack(d[5]);
    for (const q of d[3]) { const e = this.enemy(q[0]); if (!e) continue; [, e.tx, e.ty, e.ta, e.tt, e.hp] = q; e.burn = q[6] & 1 ? 0.3 : 0; e.frost = q[6] & 2 ? 0.3 : 0; e.inv = !!(q[6] & 4); e.healed = q[6] & 8 ? 0.3 : 0; e.stun = q[6] & 16 ? 0.3 : 0; e.air = q[6] & 32 ? 0.3 : 0; e.acid = q[6] & 64 ? 0.3 : 0; e.aim = q[7]; e.vx = q[8]; e.vy = q[9]; }
  }
  lerpEnemies(dt) {
    this.guestBossTouch(dt);
    const k = min(1, 13 * dt), c = this.cart; if (c && c.tx !== undefined) { c.x += (c.tx - c.x) * k * 0.5; c.y += (c.ty - c.y) * k * 0.5; c.a += adiff(c.ta, c.a) * k * 0.5; }
    for (const e of this.enemies) { e.age += dt; if (e.born > 0) { e.born = max(0, e.born - dt); if (!e.born) this.fx('land', e); } e.tx += e.vx * dt; e.ty += e.vy * dt; e.x += (e.tx - e.x) * k; e.y += (e.ty - e.y) * k; e.a += adiff(e.ta, e.a) * k; e.t += adiff(e.tt, e.t) * k; }
  }

  // ---------- турели, купола, дроны ----------
  updateGear(dt) {
    for (const s of this.smokes) s.t -= dt; this.smokes = this.smokes.filter((s) => s.t > 0); for (const s of this.pud) s.t -= dt; this.pud = this.pud.filter((s) => s.t > 0);
    for (const z of this.fz) { z.t -= dt; if (z.t <= 0) { if (z.own === this.me) this.blast(z.x, z.y, z.r, z.dmg, 'rocket'); } } this.fz = this.fz.filter((z) => z.t > 0);
    for (const d of this.decoys) { d.t -= dt; if (d.t <= 0 && d.own === this.me) this.blast(d.x, d.y, 5, 60 * this.pw() + this.dmgOf(this.my), 'salute'); } this.decoys = this.decoys.filter((d) => d.t > 0);
    for (const d of this.domes) d.t -= dt; this.domes = this.domes.filter((d) => d.t > 0);
    for (const t of this.turrets) {
      t.t -= dt; t.cd -= dt; const e = this.nearest(t.x, t.y, 19, true); if (e) t.a += adiff(atan2(e.y - t.y, e.x - t.x), t.a) * min(1, 10 * dt);
      if (t.own === this.me && e && t.cd <= 0) { t.cd = 0.22; const p = this.my; this.shoot(p, [this.mkB(p, t.x + cos(t.a) * 1.2, t.y + sin(t.a) * 1.2, t.a + (random() - 0.5) * 0.08, 32, (p.st.dmg * 0.55 + 2 + this.depth * 0.6) * p.st.pow, 0.2, 0.7, { k: 3 })]); }
      const m = this.my; if (m.state === 'ok' && hypot(m.x - t.x, m.y - t.y) < 5.5) m.hp = min(m.st.maxHp, m.hp + 5 * dt);
    }
    this.turrets = this.turrets.filter((t) => t.t > 0);
    const p = this.my, n = this.drones(p);
    if (n && p.state === 'ok' && this.phase === 'fight') {
      p.dcd = (p.dcd || 0) - dt;
      if (p.dcd <= 0) { p.dcd = 0.75 / n; p.dk = ((p.dk || 0) + 1) % n; const d = this.dronePos(p, p.dk), e = this.nearest(d.x, d.y, 16, true); if (e) this.shoot(p, [this.mkB(p, d.x, d.y, atan2(e.y - d.y, e.x - d.x), 28, (7 + p.st.dmg * 0.35 + this.depth * 1.5) * p.st.pow, 0.18, 0.8, { k: 3 })]); }
    }
  }
  dronePos(p, k) { // до шести на ближнем круге, остальные на дальнем и навстречу
    const n = this.drones(p) || 1, far = k >= 6, m = far ? n - 6 : min(n, 6), R = far ? 3.9 : 2.6, a = this.time * (far ? -1.3 : 1.8) + ((far ? k - 6 : k) / m) * TAU; return { x: p.x + cos(a) * R, y: p.y + sin(a) * R };
  }
  nearest(x, y, R, los) { let b = null, bd = R; for (const e of this.enemies) { if (e.born || e.inv) continue; const d = hypot(e.x - x, e.y - y); if (d < bd && (!los || this.free(x, y, e.x, e.y))) { bd = d; b = e; } } return b; }

  // ---------- снаряды ----------
  addBullet(d, own) { this.bullets.push({ id: d[0], own, x: d[1], y: d[2], vx: cos(d[3]) * d[4], vy: sin(d[3]) * d[4], spd: d[4], dmg: d[5], r: d[6], life: d[7], ric: d[8], pierce: d[9], boom: d[10], hom: d[11], k: d[12], fl: d[13] || 0, hit: [], mine: own === this.me, age: 0 }); }
  addEB(d) { this.bullets.push({ id: d[0], own: 2, x: d[1], y: d[2], vx: cos(d[3]) * d[4], vy: sin(d[3]) * d[4], spd: d[4], dmg: d[5], r: d[6], life: d[7], ric: 0, pierce: 0, boom: 0, hom: 0, k: d[8] || 0, hit: [], mine: false, age: 0 }); }
  updateBullets(dt) {
    const me = this.my, wd = this.wind();
    for (const b of this.bullets) {
      if (b.life <= 0) continue;
      b.life -= dt; b.age += dt; b.x += wd[0] * 2.2 * dt; b.y += wd[1] * 2.2 * dt;
      if (b.life <= 0 && b.fl & 1) { b.fl &= ~1; b.vx *= -1; b.vy *= -1; b.life = b.age * 0.95; b.hit.length = 0; }
      if (b.k === 6 && b.own !== 2 && (b.tk = (b.tk || 0) + dt) > 0.35) { b.tk = 0; b.hit.length = 0; }
      if (b.own === 2 && b.k === 4) { let q = null, qd = 40; for (const p of this.players) if (p.active && p.state === 'ok') { const d = hypot(p.x - b.x, p.y - b.y); if (d < qd) { qd = d; q = p; } } if (q) { const a = atan2(b.vy, b.vx), na = a + clamp(adiff(atan2(q.y - b.y, q.x - b.x), a), -1.35 * dt, 1.35 * dt); b.vx = cos(na) * b.spd; b.vy = sin(na) * b.spd; } }
      if (b.hom) { const e = this.nearest(b.x, b.y, 13); if (e) { const a = atan2(b.vy, b.vx), d = adiff(atan2(e.y - b.y, e.x - b.x), a); if (abs(d) < 1.7 || b.k === 2) { const na = a + clamp(d, -b.hom * dt, b.hom * dt); b.vx = cos(na) * b.spd; b.vy = sin(na) * b.spd; } } }
      if (b.life <= 0) { if (b.boom) this.bexplode(b); continue; }
      const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
      let hx = this.shotSolid(nx, b.y), hy = this.shotSolid(b.x, ny); if (!hx && !hy && this.shotSolid(nx, ny)) hx = true;
      if (hx || hy) {
        const tx = hx ? nx : b.x, ty = hy ? ny : b.y, i = this.idx(tx, ty), g = i < 0 ? STEEL : this.grid[i];
        if ((b.mine || (b.own === 2 && this.host)) && i >= 0 && g !== STEEL) this.localTile(i, b.own === 2 ? 18 : b.dmg);
        if (b.ric > 0 && g !== BARREL) { b.ric--; b.hit.length = 0; if (hx) b.vx *= -1; if (hy) b.vy *= -1; this.fx('ric', { x: b.x, y: b.y }); continue; }
        b.life = 0; if (b.boom) this.bexplode(b); else this.fx('wall', { x: b.x, y: b.y, g, own: b.own }); continue;
      }
      b.x = nx; b.y = ny;
      for (const d of this.domes) { const dd = hypot(b.x - d.x, b.y - d.y); if (b.own === 2) { if (dd < d.r) { b.life = 0; this.fx('absorb', { x: b.x, y: b.y }); } } else if (dd < d.r && !b.pow) { b.pow = 1; b.dmg *= 1.4; } }
      if (b.life <= 0) continue;
      if (b.own === 2) {
        if (this.decoys.some((d) => hypot(d.x - b.x, d.y - b.y) < 1.3)) { b.life = 0; this.fx('absorb', { x: b.x, y: b.y }); continue; }
        if (me.state === 'ok' && hypot(b.x - me.x, b.y - me.y) < me.st.hb + b.r) { if (me.dashT > 0) continue; if (me.inv > 0 && me.inv > 0.23) continue; if (this.hurt(b.dmg, b.x, b.y) && b.k === 7) me.slow = 1.3; b.life = 0; this.send('bx', b.id); this.fx('wall', { x: b.x, y: b.y, own: 2 }); }
        continue;
      }
      for (const e of this.enemies) {
        if (e.born || b.hit.includes(e.id)) continue;
        const dx = b.x - e.x, dy = b.y - e.y, R = e.r + b.r + 0.12; if (dx * dx + dy * dy > R * R) continue;
        if (EN[e.k].sh && !b.boom && abs(adiff(atan2(-b.vy, -b.vx), e.a)) < 0.95) { b.life = 0; this.fx('ric', { x: b.x, y: b.y, s: 1 }); if (b.mine) this.hit(e, b.dmg * 0.22, { quiet: 1 }); break; }
        b.hit.push(e.id); e.flash = 1;
        if (b.boom) { b.life = 0; this.bexplode(b, e); break; }
        if (b.mine) this.bhit(b, e); else this.fx('spark', { x: b.x, y: b.y, a: atan2(b.vy, b.vx) });
        if (b.pierce-- <= 0) { b.life = 0; break; }
      }
    }
    if (this.bullets.length > 0) this.bullets = this.bullets.filter((b) => b.life > 0);
  }
  bhit(b, e, f = 1) {
    const p = this.my, bb = p.b, crit = b.fl & 2 || (b.k !== 3 && b.k !== 6 && random() < p.st.crit + (this.dyn(p, 'crit') + this.tgt(p, e, 'crit')) / 100); let d = b.dmg * f * (crit ? p.st.critMul + this.dyn(p, 'critx') / 100 : 1); const s = EN[e.k], ed = hypot(e.x - p.x, e.y - p.y);
    if (bb.hunter && (s.boss || e.aff || s.from === 99)) d *= 1 + 0.2 * bb.hunter; if (bb.far) d *= 1 + 0.5 * bb.far * min(1, ed / 22); if (bb.close && ed < 7) d *= 1 + 0.4 * bb.close; if (bb.exec && s.from < 99 && !e.aff && e.hp - d < e.max * 0.15) d = max(d, e.hp + 5);
    if (bb.splitter && !(b.fl & 4) && b.k !== 3 && b.k !== 6) { const a = atan2(b.vy, b.vx), l = [], n = 1 + 2 * bb.splitter; for (let i = 0; i < n; i++) l.push(this.mkB(p, b.x, b.y, a + (i - (n - 1) / 2) * 0.55, 26, b.dmg * 0.35, 0.16, 0.32, { fl: 4, k: 3 })); this.shoot(p, l); for (const q of this.bullets.slice(-n)) q.hit.push(e.id); }
    this.fx('spark', { x: b.x, y: b.y, a: atan2(b.vy, b.vx), crit });
    if (bb.tesla && ++p.hits % 4 === 0) { // цепная молния
      const pts = [[r2(e.x), r2(e.y)]], used = new Set([e.id]); let c = e;
      for (let i = 0; i < 2 + bb.tesla; i++) { let n = null, nd = 8; for (const q of this.enemies) if (!q.born && !used.has(q.id)) { const dd = hypot(q.x - c.x, q.y - c.y); if (dd < nd) { nd = dd; n = q; } } if (!n) break; used.add(n.id); pts.push([r2(n.x), r2(n.y)]); this.hit(n, p.st.dmg * p.st.pellets * 0.6 + 10, {}); c = n; }
      if (pts.length > 1) this.fxr('arc', pts);
    }
    p.lastE = e; p.lastET = this.time; this.hit(e, d, { crit, burn: p.st.burn ? (d * p.st.burn * p.st.burnm) / 2 : 0, frost: p.st.frost ? 1 : 0, kb: 2.5, x: b.x - b.vx, y: b.y - b.vy });
    if (!(b.fl & 20) && b.k !== 3 && b.k !== 6 && f > 0.5) { const c = { e: e.id, x: e.x, y: e.y }; if (p.st.pellets < 2 || random() < 1.4 / p.st.pellets) this.trig('hit', c); if (crit) this.trig('crit', c); }
  }
  bexplode(b, direct) {
    const R = b.boom, x = b.x, y = b.y; this.fx('boom', { x, y, r: R, k: b.k === 2 ? 'rocket' : 'shell', own: b.own });
    if (!b.mine) return;
    const full = b.k === 1 || b.k === 2 || b.k === 4;
    if (direct) this.bhit(b, direct);
    for (const e of [...this.enemies]) if (e !== direct && !e.born) { const d = hypot(e.x - x, e.y - y) - e.r; if (d < R) this.bhit(b, e, (full ? 0.75 : 0.4) * (1 - 0.4 * max(0, d) / R)); }
    if (b.fl & 8) this.smash(x, y, R * 0.75); else this.blastTiles(x, y, R, b.dmg * 0.7);
  }
  blastTiles(x, y, R, d) {
    for (let j = max(0, floor((y - R) / T)); j <= min(H - 1, floor((y + R) / T)); j++) for (let i = max(0, floor((x - R) / T)); i <= min(W - 1, floor((x + R) / T)); i++) {
      const g = this.grid[j * W + i]; if ((g === BRICK || g === BARREL) && hypot((i + 0.5) * T - x, (j + 0.5) * T - y) < R + 0.8) this.localTile(j * W + i, d);
    }
  }
  // ---------- урон по врагам ----------
  hit(e, dmg, o = {}) {
    if (e.inv) { this.fx('num', { x: e.x, y: e.y, v: 0 }); return; }
    const p = this.my, S = EN[e.k]; if (p.fxs.c.length) dmg *= max(0.3, 1 + this.tgt(p, e, 'dmg') / 100); if (e.acid > 0) dmg *= 1.25; if (S.tr?.armor && !o.crit) dmg *= 0.72; if (!S.boss && this.guarded(e)) dmg *= 0.6; dmg = max(1, dmg); p.dmg += min(dmg, max(0, e.hp));
    const cross = this.coop && this.time - (e.last[1 - this.me] ?? -9) < 1.2; // перекрёстный огонь
    if (cross) dmg *= 1.2;
    this.fx('num', { x: e.x, y: e.y - e.r, v: dmg, crit: o.crit, cross, q: o.quiet, w: e.r > 2 ? e.r * 1.6 : 0 });
    const a = o.kb ? atan2(e.y - o.y, e.x - o.x) : 0;
    const m = [e.id, r2(dmg), r2(o.burn || 0), o.frost || 0, o.kb || 0, r2(a)];
    if (this.host) this.applyHit(e, dmg, this.me, m); else { e.last[1] = this.time; this.send('he', m); }
  }
  // броня босса: чем больше урона в секунду, тем меньше проходит. Сильная сборка бьёт его быстрее слабой, но одним залпом не снимет никакая
  gate(e, dmg) {
    if (!EN[e.k].boss || !this.host) return dmg;
    e.dq = (e.dq || 0) * Math.exp(e.dqT - this.time || 0) + dmg; e.dqT = this.time; const r = (e.dq * [24, 32, 44, 60][min(3, this.run.zone)]) / e.max; return r > 1 ? dmg * r ** -0.8 : dmg;
  }
  applyHit(e, dmg, by, m) {
    if (e.inv || e.hp <= 0) return;
    dmg = this.gate(e, dmg);
    e.last[by] = this.time; e.hp -= dmg; e.by = by; e.hitT = this.time;
    if (!this.host) return; this.onHit(e);
    if (m[2]) { e.burn = 2; e.burnD = max(e.burnD, m[2]); e.burnBy = by; }
    if (m[3]) e.frost = 1.8;
    if (m[4] && !EN[e.k].boss && EN[e.k].spd) { const k = m[4] / (0.6 + e.r); e.vx += cos(m[5]) * k; e.vy += sin(m[5]) * k; }
    if (e.hp <= 0) return this.kill(e, by);
    if (EN[e.k].boss) { const h = floor((1 - e.hp / e.max) * 6); if (h > (e.hd || 0)) { e.hd = h; this.emit('drop', { x: r2(e.x), y: r2(e.y) }); } }
    if (by === this.me && this.coop && !e.mk) { e.mk = 0.5; this.send('mark', e.id); }
  }
  kill(e, by) {
    if (e.dead || (by >= 0 && this.undying(e))) return; e.dead = true; if (by >= 0) this.lastWord(e);
    if (e.aff === 'split' && by >= 0) for (let i = 0; i < 3; i++) this.spawnEnemy('scout', clamp(e.x + cos(i * 2.1) * 1.8, 2, WW - 2), clamp(e.y + sin(i * 2.1) * 1.8, 2, HH - 2));
    this.emit('ed', { id: e.id, x: r2(e.x), y: r2(e.y), by, k: e.k, aff: e.aff ? 1 : 0, s: (e.burn > 0 ? 1 : 0) | (e.frost > 0 ? 2 : 0) | (e.acid > 0 ? 4 : 0) });
  }
  enemyDead(d) {
    const e = this.enemy(d.id); this.enemies = this.enemies.filter((q) => q.id !== d.id);
    const s = EN[d.k], p = this.my; this.fx('die', { ...d, r: e ? e.r : s.r, a: e ? e.a : 0 });
    const rare = s.from < 99 ? 1 / this.crowd : 1; // врагов меньше, зато с каждого падает больше
    let n = s.scrap * rare * (d.aff ? 3 : 1) * (this.node?.mut === 'gold' ? 2 : 1) * (MUTS[this.node?.mut]?.scrap || 1) * (s.tr?.drop ? 3 : 1); n = floor(n + random()); if (d.by < 0) n = 0; else this.tally++;
    while (n > 0) { const v = n >= 10 ? 5 : n >= 4 ? 2 : 1; n -= v; this.drop('scrap', d.x, d.y, v); }
    if (d.by >= 0 && random() < (d.aff ? 0.6 : (0.045 + 0.035 * (p.b.trophy || 0)) * rare) * p.st.hearts && !s.boss) this.drop('heart', d.x, d.y, 20);
    if (d.by !== this.me) return;
    const b = p.b; p.kills++; p.kilT = 0; { const c = { x: d.x, y: d.y }; this.trig('kill', c); if (d.s & 1) this.trig('killburn', c); if (d.s & 2) this.trig('killcold', c); if (d.s & 4) this.trig('killacid', c); }
    if (b.vamp) this.heal(p, 2 * b.vamp); if (b.hype) { p.hy = min(10, p.hy + 1); p.hyT = 6; }
    if (b.napalm) this.emit('pd', { x: d.x, y: d.y, r: 2.3 + 0.4 * b.napalm, t: 3.5, own: p.i, k: 'fire', m: b.napalm });
    if (b.r_blood) this.send('heal', 3);
    if (b.r_perpetual) p.abCd = max(0, p.abCd - 0.7);
    if (b.salute) { const R = 2.6 + 0.6 * b.salute; this.fxr('boom', { x: d.x, y: d.y, r: R, k: 'salute' }); for (const q of [...this.enemies]) if (!q.born && !q.dead && hypot(q.x - d.x, q.y - d.y) < R + q.r) this.hit(q, (16 + this.depth * 6) * b.salute, {}); }
  }
  drop(k, x, y, v) { const a = random() * TAU, s = 3 + random() * 7; this.pickups.push({ k, x, y, v, vx: cos(a) * s, vy: sin(a) * s, age: 0 }); }
  updatePickups(dt) {
    const p = this.my, all = this.phase === 'clear';
    for (const q of this.pickups) {
      q.age += dt; const dx = p.x - q.x, dy = p.y - q.y, d = hypot(dx, dy) || 1; q.vx *= 1 - 4 * dt; q.vy *= 1 - 4 * dt;
      if (q.age > 0.45 && p.state !== 'dead' && (all || q.pull || d < (q.k === 'heart' && p.hp >= p.st.maxHp ? 0 : p.st.magnet))) { const f = all || q.pull ? 34 : 24; q.vx = (dx / d) * f; q.vy = (dy / d) * f; }
      q.x = clamp(q.x + q.vx * dt, 0.5, WW - 0.5); q.y = clamp(q.y + q.vy * dt, 0.5, HH - 0.5);
      if (q.age > 0.45 && d < 1.3 && p.state !== 'dead' && !(q.k === 'heart' && p.hp >= p.st.maxHp && !all)) {
        q.got = 1; if (q.k === 'scrap') { p.scrap += q.v * p.st.scrapMul; this.trig('pick'); } else { this.heal(p, q.v); this.trig('fix'); } this.fx('pick', { k: q.k, x: q.x, y: q.y });
      }
    }
    this.pickups = this.pickups.filter((q) => !q.got);
  }

  // ---------- мины, зоны, лучи ----------
  updateMines(dt) {
    for (const m of [...this.mines]) {
      m.age += dt; if (m.age < 0.7) continue;
      if (m.own === 3 && this.host) { const e = this.enemies.find((e) => !e.born && !EN[e.k].fly && EN[e.k].spd && hypot(e.x - m.x, e.y - m.y) < e.r + 0.7); if (e) { this.emit('mx', m.id); this.fxr('boom', { x: m.x, y: m.y, r: 2.6, k: 'mine' }); this.applyHit(e, 45 * this.pw(), 0, [0, 0, 0, 0, 6, random() * TAU]); continue; } }
      if (m.own >= 2) { const p = this.my; if (p.state === 'ok' && p.dashT <= 0 && hypot(p.x - m.x, p.y - m.y) < 1.7) { this.emit('mx', m.id); this.fxr('boom', { x: m.x, y: m.y, r: 2.6, k: 'mine' }); this.hurt(m.dmg, m.x, m.y); } } else if (m.own === this.me) {
        if (this.enemies.some((e) => !e.born && hypot(e.x - m.x, e.y - m.y) < e.r + 1)) { this.emit('mx', m.id); this.fxr('boom', { x: m.x, y: m.y, r: m.r, k: 'mine' }); for (const e of [...this.enemies]) if (!e.born && hypot(e.x - m.x, e.y - m.y) < e.r + m.r) this.hit(e, m.dmg, { kb: 8, x: m.x, y: m.y }); }
      }
    }
    if (this.mines.length > 60) this.mines.splice(0, this.mines.length - 60);
  }
  updateZones(dt) {
    for (const z of this.zones) { z.t -= dt; if (z.t <= 0) { this.fx('boom', { x: z.x, y: z.y, r: z.r, k: z.k || 'zone' }); const p = this.my; if (hypot(p.x - z.x, p.y - z.y) < z.r + 0.4 && !this.domes.some((d) => hypot(d.x - p.x, d.y - p.y) < d.r)) this.hurt(z.dmg, z.x, z.y); if (this.host) { this.blastTiles(z.x, z.y, z.r * 0.8, 40); this.zoneEnd(z); } } }
    this.zones = this.zones.filter((z) => z.t > 0);
  }
  updateBeams(dt) {
    const p = this.my;
    for (const b of this.beams) {
      b.t += dt; const e = this.enemy(b.e); if (!e) { b.t = 99; continue; }
      b.x = e.x; b.y = e.y; if (b.t > b.warn) b.a += b.av * dt; b.len = b.vis ? b.L : this.cast(b.x, b.y, b.a, b.L);
      if (b.vis || b.t < b.warn) continue; b.tick -= dt;
      const ex = b.x + cos(b.a) * b.len, ey = b.y + sin(b.a) * b.len;
      if (b.tick <= 0 && p.state === 'ok' && p.dashT <= 0 && segDist(p.x, p.y, b.x, b.y, ex, ey) < 0.75 + b.w && !this.domes.some((d) => hypot(d.x - p.x, d.y - p.y) < d.r)) { if (this.hurt(b.dmg, b.x, b.y)) b.tick = 0.35; }
    }
    this.beams = this.beams.filter((b) => b.t < b.warn + b.dur);
  }

  // ---------- стены ----------
  idx(x, y) { const i = floor(x / T), j = floor(y / T); return i < 0 || j < 0 || i >= W || j >= H ? -1 : j * W + i; }
  tileAt(x, y) { const i = this.idx(x, y); return i < 0 ? STEEL : this.grid[i]; }
  shotSolid(x, y) { const g = this.tileAt(x, y); return g === STEEL || g === BRICK || g === BARREL; }
  free(x0, y0, x1, y1, bricks = false) { const d = hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 0.6); for (let i = 1; i < n; i++) { const g = this.tileAt(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n); if (g === STEEL || (!bricks && (g === BRICK || g === BARREL))) return false; } return true; }
  cast(x, y, a, L) { const c = cos(a) * 0.3, s = sin(a) * 0.3, n = L / 0.3; let i = 0; for (; i < n; i++) { x += c; y += s; const g = this.tileAt(x, y); if (g === STEEL || g === BRICK) break; } return i * 0.3; }
  collide(o, r, mask = 0) { // выталкивание из стен; возвращает задетые тайлы из mask
    let br = null;
    for (let k = 0; k < 2; k++) for (let j = floor((o.y - r) / T); j <= floor((o.y + r) / T); j++) for (let i = floor((o.x - r) / T); i <= floor((o.x + r) / T); i++) {
      if (i < 0 || j < 0 || i >= W || j >= H) continue; const g = this.grid[j * W + i]; if (!g) continue;
      const cx = clamp(o.x, i * T, i * T + T), cy = clamp(o.y, j * T, j * T + T), dx = o.x - cx, dy = o.y - cy, d = hypot(dx, dy); if (d >= r) continue;
      if (g === BRICK || g === BARREL) { if (mask) { (br ||= new Set()).add(j * W + i); if (mask === BRICK) continue; } }
      if (d > 0.001) { o.x += (dx / d) * (r - d); o.y += (dy / d) * (r - d); } else { const l = o.x - i * T, rr = T - l, u = o.y - j * T, dn = T - u, m = min(l, rr, u, dn); if (m === l) o.x = i * T - r; else if (m === rr) o.x = i * T + T + r; else if (m === u) o.y = j * T - r; else o.y = j * T + T + r; }
    }
    o.x = clamp(o.x, r, WW - r); o.y = clamp(o.y, r, HH - r); return br;
  }
  localTile(i, d) { if (this.host) this.dmgTile(i, d); else { this.send('td', [i, r2(d)]); if (this.grid[i] === BRICK && this.hp[i] <= d) this.setTile(i, 0); else this.fx('tile', { i }); } }
  dmgTile(i, d) { const g = this.grid[i]; if (g !== BRICK && g !== BARREL) return; this.emit('tl', [i, r2(max(0, this.hp[i] - d))]); }
  setTile(i, hp) {
    const g = this.grid[i]; if (!g) return; this.hp[i] = hp; if (hp > 0) { this.fx('tile', { i }); return; }
    this.grid[i] = 0; this.flowT = 0; const x = ((i % W) + 0.5) * T, y = (floor(i / W) + 0.5) * T; this.fx('tiledie', { i, g, x, y });
    if (g === BARREL) {
      const R = 4.6; this.fx('boom', { x, y, r: R, k: 'barrel' }); const p = this.my; if (hypot(p.x - x, p.y - y) < R) this.hurt(20, x, y);
      if (this.host) { for (const e of [...this.enemies]) if (!e.born && !e.dead && hypot(e.x - x, e.y - y) < R + e.r) this.applyHit(e, 70 * (1 + this.depth * 0.3), e.last[1] > e.last[0] ? 1 : 0, [0, 0, 0, 0, 8, atan2(e.y - y, e.x - x)]); this.blastTiles(x, y, R, 60); }
    }
  }

  // ================= враги (только хост) =================
  calcFlow() { // карта расстояний до ближайшего живого игрока
    const D = (this.flow ||= new Float32Array(W * H)); D.fill(1e9); const q = [];
    for (const p of this.actives()) if (p.state !== 'dead') { const i = this.idx(p.x, p.y); if (i >= 0) { D[i] = 0; q.push(i); } }
    for (let h = 0; h < q.length && h < 9000; h++) {
      const i = q[h], x = i % W, y = floor(i / W);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= W || b >= H) continue; const n = b * W + a, g = this.grid[n]; if (g === STEEL || g === DITCH) continue; const c = D[i] + (g === BRICK ? 5 : g === BARREL ? 7 : 1); if (c < D[n]) { D[n] = c; q.push(n); } }
    }
  }
  flowDir(e) {
    const i = this.idx(e.x, e.y); if (i < 0) return [0, 0]; const x = i % W, y = floor(i / W); let b = this.flow[i], bx = 0, by = 0;
    const G = (a, c) => (a < 0 || c < 0 || a >= W || c >= H ? 1e9 : this.flow[c * W + a]);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const v = G(x + dx, y + dy); if (dx && dy && (G(x + dx, y) > 1e8 || G(x, y + dy) > 1e8 || this.grid[y * W + x + dx] || this.grid[(y + dy) * W + x])) continue; if (v < b) { b = v; bx = dx; by = dy; } }
    const tx = (x + bx + 0.5) * T - e.x, ty = (y + by + 0.5) * T - e.y, l = hypot(tx, ty) || 1; return [tx / l, ty / l];
  }
  eshoot(e, a, o = {}) { // вражеские снаряды копятся за шаг и уходят одной пачкой
    const s = EN[e.k], m = this.mul().dmg * (e.aff ? 1.25 : 1) * (s.boss ? 1 : this.crowd ** -0.45), n = o.off ?? e.r + 0.4, mb = (MUTS[this.node?.mut]?.bspd || 1) * (e.aff === 'aim' ? 1.35 : 1);
    const b = [this.id(), r2((o.sx ?? e.x) + cos(a) * n), r2((o.sy ?? e.y) + sin(a) * n), Math.round(a * 1000) / 1000, r2((o.spd || s.bspd) * mb), r2((o.dmg || s.dmg) * m), o.r || 0.32, o.life || 4, o.k || (e.aff === 'hom' ? 4 : e.aff === 'frost' ? 7 : 0)];
    (this.ebq ||= []).push(b); if (e.aff === 'twin' && !o.tw && !s.boss) this.eshoot(e, a + 0.13, { ...o, tw: 1 });
  }
  zone(x, y, r, t, dmg, k) { this.emit('zn', { x: r2(clamp(x, 0, WW)), y: r2(clamp(y, 0, HH)), r, t, dmg: r2(dmg * this.mul().dmg), k }); }
  updateEnemies(dt) {
    this.flowT -= dt; if (this.flowT <= 0 || !this.flow) { this.calcFlow(); this.flowT = 0.3; }
    const alive = this.actives().filter((p) => p.state === 'ok'), tg = alive.length ? alive : this.actives().filter((p) => p.state === 'down');
    const seen = alive.length ? [...alive.filter((p) => !this.hidden(p) && !this.inSmoke(p)), ...this.lures(), ...this.decoys.map((d) => ({ x: d.x, y: d.y, vx: 0, vy: 0, i: 9, bait: 0.4 }))] : tg;
    for (const e of [...this.enemies]) {
      if (e.dead) continue; e.age += dt; if (e.mk) e.mk = max(0, e.mk - dt); e.healed = max(0, (e.healed || 0) - dt);
      if (e.born > 0) { e.born = max(0, e.born - dt); if (!e.born) this.fx('land', e); continue; }
      if (e.burn > 0) { e.burn -= dt; e.bt = (e.bt || 0) + dt; if (e.bt > 0.4) { e.bt = 0; e.hp -= this.gate(e, e.burnD * 0.4); if (e.hp <= 0) { this.kill(e, e.burnBy ?? 0); continue; } } if (e.burn <= 0) e.burnD = 0; }
      if (e.stun > 0) { e.stun -= dt; e.vx = e.vy = 0; e.aim = 0; continue; }
      this.quirk(e, dt); if (e.dead) continue;
      e.frost = max(0, e.frost - dt);
      const s = EN[e.k], slow = e.frost > 0 ? (s.boss ? 0.88 : 0.65) : 1, sp = s.spd * (s.boss ? 1 : 0.88) * slow * (e.aff === 'fast' ? 1.5 : 1) * (MUTS[this.node?.mut]?.spd || 1) * (e.hurry || 1);
      let p = null, pd = 1e9; for (const q of s.boss ? tg : seen) { const d = hypot(q.x - e.x, q.y - e.y) * (q.i === e.tg ? 0.8 : 1) * (q.bait || ((q.tank === 'maus' && q.abT > 0) || q.tn > 0 ? 0.25 : 1)); if (d < pd) { pd = d; p = q; } } if (!p) { e.vx *= 1 - min(1, 4 * dt); e.vy *= 1 - min(1, 4 * dt); e.t += e.st * dt; continue; } e.tg = p.i; pd = hypot(p.x - e.x, p.y - e.y);
      const los = this.free(e.x, e.y, p.x, p.y), pa = atan2(p.y - e.y, p.x - e.x); e.cd -= dt * slow * (e.aff === 'fast' ? 1.3 : 1) * (MUTS[this.node?.mut]?.cd || 1) * (e.hurry || 1) * (s.boss ? 1 : this.crowd ** -0.25); if (!s.boss && s.spd) this.dodge(e, dt);
      if (s.spd && !s.boss && !s.fly && this.flow[this.idx(e.x, e.y)] > 1e8) { if ((e.lost = (e.lost || 0) + dt) > 5) { e.lost = 0; const q = this.spawnPoint(); e.x = q.x; e.y = q.y; } } else e.lost = 0; // замуровало: переезжает
      let mx = 0, my = 0;
      if (s.boss) { [mx, my] = this.boss(e, p, pa, pd, dt); } else if (s.mv) [mx, my] = this.think2(e, s, p, pa, pd, los, dt); else if (s.spd) [mx, my] = this.think(e, s, p, pa, pd, los, dt); else this.still(e, s, p, pa, pd, los, dt);
      if (e.dead) continue;
      // расталкивание
      if (!s.boss && s.spd) for (const q of this.enemies) if (q !== e && !q.born) { const dx = e.x - q.x, dy = e.y - q.y, d = hypot(dx, dy), m = e.r + q.r + 0.3; if (d < m && d > 0.01) { mx += (dx / d) * 1.1; my += (dy / d) * 1.1; } }
      if (s.spd) {
        const l = hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
        if (e.air > 0) { e.air -= dt; e.x += e.jx * dt; e.y += e.jy * dt; e.vx = e.jx; e.vy = e.jy; if (e.air <= 0) { e.vx = e.vy = 0; } else continue; }
        if (e.charge > 0) { e.charge -= dt; e.vx = cos(e.ca) * 25; e.vy = sin(e.ca) * 25; } else { const k = min(1, 5 * dt); e.vx += (mx * sp - e.vx) * k; e.vy += (my * sp - e.vy) * k; }
        e.x += e.vx * dt; e.y += e.vy * dt;
        if (s.fly) { e.x = clamp(e.x, 1, WW - 1); e.y = clamp(e.y, 1, HH - 1); }
        const br = s.fly ? null : this.collide(e, s.boss ? 1.7 : min(e.r, 0.95), s.boss ? 9 : 8);
        if (s.boss) this.crush(e); else if (br && (e.rb = (e.rb || 0) + dt) > 0.2) { e.rb = 0; for (const i of br) this.dmgTile(i, 14); }
        if (hypot(e.vx, e.vy) > 0.5) { const d = adiff(s.sh ? pa : atan2(e.vy, e.vx), e.a); e.a += clamp(d, -(s.sh ? 1.7 : 5) * dt, (s.sh ? 1.7 : 5) * dt); }
      }
    }
    if (this.ebq?.length) { const l = this.ebq; this.ebq = []; this.emit('eb', l); }
  }
  dodge(e, dt) { // видит летящий в него снаряд и отскакивает вбок, но не чаще раза в три секунды
    if ((e.dg = (e.dg ?? random() * 2) - dt) > 0 || EN[e.k].cost < 1.4 || e.frost > 0 || e.charge > 0) return;
    for (const b of this.bullets) {
      if (b.own === 2) continue; const dx = e.x - b.x, dy = e.y - b.y, d = hypot(dx, dy); if (d > 7 || d < 2) continue;
      const v = hypot(b.vx, b.vy) || 1, c = (dx * b.vy - dy * b.vx) / v; if ((dx * b.vx + dy * b.vy) / v < 0 || abs(c) > e.r + 0.5) continue;
      e.dg = 2.4 + random() * 1.4; const s = c > 0 ? -1 : 1, nx = (-b.vy / v) * -s, ny = (b.vx / v) * -s; if (!this.tileAt(e.x + nx * 2, e.y + ny * 2)) { e.vx += nx * 13; e.vy += ny * 13; } return;
    }
  }
  crush(e) { for (let j = floor((e.y - e.r) / T); j <= floor((e.y + e.r) / T); j++) for (let i = floor((e.x - e.r) / T); i <= floor((e.x + e.r) / T); i++) { if (i < 0 || j < 0 || i >= W || j >= H) continue; const n = j * W + i, g = this.grid[n]; if (g === BRICK || g === BARREL) this.emit('tl', [n, 0]); else if (g === STEEL) { this.emit('tl', [n, 0]); } } }

  think(e, s, p, pa, pd, los, dt) {
    e.stT -= dt; if (e.stT <= 0) { e.stT = 1.2 + random() * 2.2; e.st = -e.st; }
    if (s.fly) { turn2(e, pa, dt); if (e.cd <= 0 && los && pd < s.range) { this.eshoot(e, pa + (random() - 0.5) * 0.2, { r: 0.26 }); e.cd = ++e.n % 5 ? 0.11 : s.cd; this.fxr('eshot', { x: r2(e.x), y: r2(e.y), a: r2(e.t), k: e.k }); } const f = pd > s.pref * 1.2 ? 1 : pd < s.pref * 0.7 ? -0.8 : 0; return [cos(pa) * f - sin(pa) * e.st * 0.9, sin(pa) * f + cos(pa) * e.st * 0.9]; }
    const go = () => (los && pd < 30 && e.k !== 'x' ? [cos(pa), sin(pa)] : this.flowDir(e));
    const turn = (k) => (e.t += clamp(adiff(pa, e.t), -k * dt, k * dt));
    const strafe = () => { const f = pd > s.pref * 1.15 ? 0.7 : pd < s.pref * 0.65 ? -0.8 : 0; return [cos(pa) * f - sin(pa) * e.st * 0.8, sin(pa) * f + cos(pa) * e.st * 0.8]; };
    if (e.k === 'bomber') {
      e.t = e.a; e.aim = pd < 6 ? 1 : 0;
      if (pd < 2.1) { this.zone(e.x, e.y, 3, 0.4, s.dmg, 'bomber'); this.kill(e, -1); }
      return go();
    }
    if (e.k === 'medic') {
      let w = null, wf = 0.95; for (const q of this.enemies) if (q !== e && !q.born && q.k !== 'medic' && !EN[q.k].boss) { const f = q.hp / q.max; if (f < wf && hypot(q.x - e.x, q.y - e.y) < 22) { wf = f; w = q; } }
      e.link = 0; if (w) { const a = atan2(w.y - e.y, w.x - e.x), d = hypot(w.x - e.x, w.y - e.y); e.t += clamp(adiff(a, e.t), -4 * dt, 4 * dt); if (d < 9) { w.hp = min(w.max, w.hp + w.max * 0.09 * dt * this.tired()); w.healed = 0.3; } else return [cos(a), sin(a)]; }
      return pd < s.pref ? [-cos(pa) * 0.8 - sin(pa) * e.st * 0.5, -sin(pa) * 0.8 + cos(pa) * e.st * 0.5] : !los || pd > s.pref * 1.5 ? this.flowDir(e) : [0, 0]; // лечить некого: едет к игрокам, а не прячется
    }
    if (e.k === 'miner') {
      if (e.cd <= 0) { e.cd = s.cd; this.emit('mn', { id: this.id(), own: 2, x: r2(e.x), y: r2(e.y), r: 2.6, dmg: r2(s.dmg * this.mul().dmg) }); }
      e.t = e.a; return los ? strafe() : this.flowDir(e);
    }
    if (e.k === 'sniper') {
      if (e.aim > 0 || (e.cd <= 0 && los && pd < s.range)) {
        e.aim += dt / 1.15; if (e.aim < 0.72) turn(3.2);
        if (e.aim >= 1) { e.aim = 0; e.cd = s.cd; this.eshoot(e, e.t, { spd: 42, r: 0.3, life: 1.4, k: 2 }); this.fxr('eshot', { x: r2(e.x), y: r2(e.y), a: r2(e.t), k: 'sniper' }); }
        return [0, 0];
      }
      turn(3); return los ? strafe() : this.flowDir(e);
    }
    if (e.k === 'mortar') {
      turn(2); if (e.cd <= 0 && pd < s.range) { e.cd = s.cd * (0.85 + random() * 0.3); this.zone(p.x + p.vx * 0.7 * random(), p.y + p.vy * 0.7 * random(), 2.7, 1.3, s.dmg, 'mortar'); if (e.aff) this.zone(p.x + (random() - 0.5) * 8, p.y + (random() - 0.5) * 8, 2.7, 1.6, s.dmg, 'mortar'); this.fxr('mortar', { x: r2(e.x), y: r2(e.y), tx: r2(p.x), ty: r2(p.y) }); }
      return pd > s.pref ? this.flowDir(e) : pd < 9 ? [-cos(pa), -sin(pa)] : [-sin(pa) * e.st * 0.5, cos(pa) * e.st * 0.5];
    }
    if (e.k === 'flamer') { turn(3); if (e.cd <= 0 && los && pd < s.range && abs(adiff(pa, e.t)) < 0.5) { e.cd = s.cd; this.eshoot(e, e.t + (random() - 0.5) * 0.45, { spd: 9 + random() * 4, r: 0.36, life: 0.62, k: 3 }); } return pd > s.pref ? go() : strafe(); }
    if (e.k === 'rocketeer') { turn(2.6); if (e.cd <= 0 && pd < s.range) { e.cd = s.cd; for (const i of [-1, 1]) this.eshoot(e, e.t + i * 0.5, { r: 0.36, life: 4.2, k: 4 }); this.fxr('eshot', { x: r2(e.x), y: r2(e.y), a: r2(e.t), k: e.k }); } return los ? strafe() : this.flowDir(e); }
    // обычные стрелки
    turn(e.k === 'scout' ? 6 : 3.4);
    if (e.cd <= 0 && los && pd < s.range && abs(adiff(pa, e.t)) < 0.25) {
      const lead = min(0.65, 0.3 + 0.03 * this.depth), tt = pd / s.bspd, a = atan2(p.y + p.vy * tt * lead - e.y, p.x + p.vx * tt * lead - e.x);
      if (e.k === 'heavy') { for (let i = -1; i <= 1; i++) this.eshoot(e, a + i * 0.2, { r: 0.45 }); e.cd = s.cd; } else if (e.k === 'scout') { this.eshoot(e, a + (random() - 0.5) * 0.15, { r: 0.24 }); e.cd = ++e.n % 3 ? 0.16 : s.cd; } else { this.eshoot(e, a); if (this.depth > 5 && ++e.n % 2) e.cd = 0.25; else e.cd = s.cd * (0.85 + random() * 0.3); }
      if (e.aff === 'ring') for (let i = 0; i < 8; i++) this.eshoot(e, a + (i / 8) * TAU + 0.39, { spd: 9, r: 0.28 });
      this.fxr('eshot', { x: r2(e.x + cos(e.t) * (e.r + 0.6)), y: r2(e.y + sin(e.t) * (e.r + 0.6)), a: r2(e.t), k: e.k });
    }
    return los && pd < s.range ? strafe() : this.flowDir(e);
  }
  still(e, s, p, pa, pd, los, dt) {
    if (e.k === 'tower' && pd < s.range) { e.t += dt * 0.8; if (e.cd <= 0) { e.cd = s.cd; const n = 10, o = ++e.n % 2 ? 0 : PI / n; for (let i = 0; i < n; i++) this.eshoot(e, o + (i / n) * TAU); this.fxr('eshot', { x: r2(e.x), y: r2(e.y), a: 0, k: 'tower' }); } }
    if (e.k === 'nest') { e.t += dt; if (e.cd <= 0) { e.cd = s.cd; if (this.enemies.length < 20) { const q = this.spawnPoint(e), k = this.mob(1.6)[0] || 'scout'; this.spawnEnemy(k, q.x, q.y); } } }
    if (e.k === 'gen') { e.t += dt * 3; const b = this.enemies.find((q) => EN[q.k].boss); if (!b) this.kill(e, -1); }
  }

  // ---------- боссы: очередь приёмов, у каждого приёма свой таймер ----------
  boss(e, p, pa, pd, dt) {
    const z = +e.k.slice(4), lv = min(2, this.run.zone), big = z === 2 || ZONES[z].act === 3, f = e.hp / e.max, s = EN[e.k], phase = f > 0.66 ? 0 : f > 0.33 ? 1 : 2, hot = 1 + this.heat * 0.05 + phase * 0.12;
    if (big && e.gens === undefined) e.gens = 0;
    if (big && phase > e.gens && !(e.air > 0)) { // генераторы: пока живы, босс неуязвим
      e.gens = phase; e.inv = true; this.fxr('shieldup', { x: r2(e.x), y: r2(e.y) });
      for (const [x, y] of [[9, 7], [WW - 9, HH - 7]]) { const i = this.idx(x, y); if (this.grid[i]) this.emit('tl', [i, 0]); this.spawnEnemy('gen', x, y); }
    }
    if (e.inv && !this.enemies.some((q) => q.k === 'gen')) { e.inv = false; this.fxr('shielddown', { x: r2(e.x), y: r2(e.y) }); }
    const A = e.act; e.t += clamp(adiff(pa, e.t), -2.2 * dt, 2.2 * dt);
    if (!A) {
      e.rest = (e.rest ?? 1.4) - dt * hot; if (e.rest > 0) return pd > s.pref ? [cos(pa), sin(pa)] : [-sin(pa) * e.st, cos(pa) * e.st];
      if (!e.bag?.length) e.bag = (EN[e.k].moves ? this.bossBag(e, phase) : [['fan', 'charge', 'ring', 'summon', 'charge', ...(phase ? ['spiral'] : [])], ['rain', 'sweep', 'fan', 'spiral', ...(phase ? ['ring', 'summon'] : [])], ['spiral', 'rain', 'sweep', 'ring', 'charge', 'fan', ...(phase ? ['wall'] : ['summon'])], ['jump', 'jump', 'fan', 'summon', 'minefield', ...(phase ? ['spiral'] : [])], ['charge', 'lanes', 'charge', 'seek', 'fan', ...(phase ? ['sweep'] : [])], ['rain', 'lanes', 'ring', 'seek', 'minefield', ...(phase ? ['sweep', 'summon'] : [])], ['jump', 'cross', 'sweep', 'seek', 'charge', 'rain', ...(phase ? ['wall', 'jump'] : ['ring'])]][z]).sort(() => random() - 0.5);
      e.act = { k: e.bag.pop(), t: 0, n: 0, c: 0 }; return [0, 0];
    }
    A.t += dt * hot; A.c -= dt * hot; let done = false, mv = [0, 0]; const beam = (a, av, warn, dur, w, o = {}) => this.emit('bm', { e: e.id, a: r2(a), av, warn, dur, w, L: 60, dmg: r2(15 * this.mul().dmg), ...o });
    const sfx = () => this.fxr('eshot', { x: r2(e.x), y: r2(e.y), a: r2(e.t), k: 'boss' });
    switch (A.k) {
      case 'fan': if (A.c <= 0) { A.c = 0.55; const n = 5 + lv + phase, o = A.n % 2 ? 0.07 : -0.07; for (let i = 0; i < n; i++) this.eshoot(e, pa + o + (i - (n - 1) / 2) * 0.15, { spd: 14, r: 0.38 }); sfx(); done = ++A.n >= 4 + phase; } mv = [-sin(pa) * 0.6 * e.st, cos(pa) * 0.6 * e.st]; break;
      case 'ring': if (A.c <= 0) { A.c = 0.75; const n = 18 + lv * 4 + phase * 2, o = A.n * 0.13, gap = floor(random() * n); for (let i = 0; i < n; i++) if ((i - gap + n) % n > 1) this.eshoot(e, o + (i / n) * TAU, { spd: 9.5, r: 0.36 }); sfx(); done = ++A.n >= 3 + phase; } break;
      case 'spiral': if (A.c <= 0) { A.c = 0.085; const arms = 2 + (lv > 1) + (phase > 1), dir = A.d ||= random() < 0.5 ? 1 : -1; for (let i = 0; i < arms; i++) this.eshoot(e, A.n * 0.17 * dir + (i / arms) * TAU, { spd: 10, r: 0.33 }); if (A.n % 3 === 0) sfx(); A.n++; } done = A.t > 3.6; break;
      case 'charge': if (!A.n) { A.n = 1; e.ca = pa; beam(pa, 0, 0, 0.85 / hot, e.r, { vis: 1, L: 34 }); this.fxr('warn', { x: r2(e.x), y: r2(e.y) }); } else if (A.n === 1 && A.t > 0.85) { A.n = 2; e.charge = 1.05; this.chHit = new Set(); this.fxr('roar', { x: r2(e.x), y: r2(e.y) }); } else if (A.n === 2 && e.charge <= 0) { e.vx *= 0.1; e.vy *= 0.1; if (phase && !A.r) { A.r = 1; A.n = 0; A.t = 0; } else done = true; for (let i = 0; i < 12; i++) this.eshoot(e, (i / 12) * TAU, { spd: 11 }); } break;
      case 'rain': if (A.c <= 0) { A.c = 0.8; for (const q of this.actives()) { this.zone(q.x, q.y, 2.8, 1.25, 20, 'rain'); for (let i = 0; i < 3 + phase; i++) this.zone(q.x + (random() - 0.5) * 20, q.y + (random() - 0.5) * 16, 2.6, 1.3 + random() * 0.4, 20, 'rain'); } sfx(); done = ++A.n >= 3 + phase; } mv = [cos(pa) * 0.5, sin(pa) * 0.5]; break;
      case 'sweep': if (!A.n) { A.n = 1; const n = 2 + (lv > 1) + (phase > 1), d = (random() < 0.5 ? 1 : -1) * (0.42 + phase * 0.06); for (let i = 0; i < n; i++) beam(pa + PI / n + (i / n) * TAU, d, 1.3, 4.2, 0.35); this.fxr('warn', { x: r2(e.x), y: r2(e.y) }); } done = A.t > 5.6 * hot; break;
      case 'summon': { const n = Math.round((3 + lv + phase) * this.mul().cnt); if (this.enemies.length < 12) for (let i = 0; i < n; i++) { const q = this.spawnPoint(); this.spawnEnemy(lv === 0 ? (i % 2 ? 'bomber' : 'scout') : this.mob(3)[0] || 'grunt', q.x, q.y); } sfx(); done = true; break; }
      case 'jump': if (!(e.air > 0)) { if (A.n > 0 && !A.l) { A.l = 1; A.c = 0.5; this.crush(e); this.fxr('land', { x: r2(e.x), y: r2(e.y), k: e.k }); for (let i = 0; i < 14; i++) this.eshoot(e, (i / 14) * TAU, { spd: 10 }); } else if (A.c <= 0) { if (A.n >= 2 + phase) { done = true; break; } A.n++; A.l = 0; const T0 = 1.05, tx = clamp(p.x + p.vx * 0.3, 4, WW - 4), ty = clamp(p.y + p.vy * 0.3, 4, HH - 4); e.air = T0; e.jx = (tx - e.x) / T0; e.jy = (ty - e.y) / T0; this.zone(tx, ty, 4.6, T0, 22, 'jump'); this.fxr('jump', { id: e.id, t: T0, x: r2(e.x), y: r2(e.y) }); } } break;
      case 'lanes': if (A.c <= 0) { A.c = 0.85; const n = 9, g = floor(random() * n), d = pa; for (let i = 0; i < n; i++) if (i !== g && i !== (g + 1) % n) { const o = (i - (n - 1) / 2) * 2.3; this.eshoot(e, d, { sx: e.x - sin(d) * o, sy: e.y + cos(d) * o, off: 1, spd: 13, r: 0.4 }); } sfx(); done = ++A.n >= 4 + phase; } mv = [-sin(pa) * 0.5 * e.st, cos(pa) * 0.5 * e.st]; break;
      case 'seek': if (A.c <= 0) { A.c = 0.42; for (const q of this.actives()) if (q.state === 'ok') this.zone(q.x + q.vx * 0.25, q.y + q.vy * 0.25, 2.3, 0.85, 17, 'rain'); done = ++A.n >= 8 + phase * 2; } mv = [cos(pa) * 0.5, sin(pa) * 0.5]; break;
      case 'minefield': for (let i = 0; i < 7 + phase * 2; i++) { const q = this.actives()[i % this.actives().length]; this.emit('mn', { id: this.id(), own: 2, x: r2(clamp(q.x + (random() - 0.5) * 22, 1, WW - 1)), y: r2(clamp(q.y + (random() - 0.5) * 18, 1, HH - 1)), r: 2.6, dmg: r2(17 * this.mul().dmg) }); } sfx(); done = true; break;
      case 'cross': if (A.c <= 0) { A.c = 0.13; for (const s of [1, -1]) for (let i = 0; i < 2; i++) this.eshoot(e, s * A.n * 0.15 + i * PI, { spd: 9.5, r: 0.33 }); if (A.n % 3 === 0) sfx(); A.n++; } done = A.t > 4; break;
      case 'wall': if (A.c <= 0) { A.c = 1.15; const n = 30, g = floor(random() * n); for (let i = 0; i < n; i++) if ((i - g + n) % n > 3 && (i - g + n / 2 + n) % n > 3) this.eshoot(e, (i / n) * TAU, { spd: 7.5, r: 0.42, life: 6 }); sfx(); done = ++A.n >= 3; } break;
      default: { const q = this.bossMove(e, A, p, pa, pd, phase, lv, dt); done = q === true; if (Array.isArray(q)) mv = q; }
    }
    if (e.charge > 0) for (const q of [this.my]) if (hypot(q.x - e.x, q.y - e.y) < e.r + 1 && !this.chHit.has(q.i)) { this.chHit.add(q.i); this.hurt(28 * this.mul().dmg, e.x, e.y); }
    if (done) { e.act = null; e.rest = 1.1 - phase * 0.2; e.st = -e.st; }
    return mv;
  }
  // гость сам проверяет, что босс его переехал
  guestBossTouch(dt) { const p = this.my; this.bt = max(0, (this.bt || 0) - dt); for (const e of this.enemies) if (EN[e.k].boss && !e.born && !e.air && hypot(e.vx, e.vy) > 14 && hypot(e.x - p.x, e.y - p.y) < e.r + 1 && this.bt <= 0) { this.bt = 1.2; this.hurt(28 * (1 + 0.085 * this.depth) * (1 + 0.09 * this.heat), e.x, e.y); } }

  // ---------- сохранение забега: снимок на карте и возврат к нему ----------
  snapshot() {
    const pick = (p) => Object.fromEntries(['b', 'tank', 'name', 'perks', 'scrap', 'kills', 'dmg', 'tk', 'downs', 'saves', 'lives', 'xl', 'rerolls', 'hp'].map((k) => [k, p[k]]));
    return JSON.parse(JSON.stringify({ v: 1, heat: this.heat, zones: this.phase === 'zones', run: { ...this.run, t0: this.run.t0 - this.time }, me: pick(this.my), mate: this.coop ? pick(this.ally) : null }));
  }
  restore(s) { // зовёт хост; напарнику уходит обычный sync
    s = JSON.parse(JSON.stringify(s)); this.reset(); this.heat = s.heat; this.run = { ...s.run, t0: s.run.t0 + this.time };
    for (const [p, d] of [[this.my, s.me], [this.ally, s.mate]]) if (d) { const { name, perks, hp, ...q } = d; Object.assign(p, q, { state: 'ok', sh: 0, bf: [], tdr: [], abCd: 0, f0: {} }); this.recalc(p); p.hp = max(1, min(hp > 0 ? hp : p.st.maxHp * 0.35, p.st.maxHp)); }
    if (s.zones) this.setPhase('zones', { opts: this.run.opts }); else this.setPhase('map');
    if (this.coop) this.send('sync', this.sync());
  }
  // полное состояние для того, кто (пере)зашёл посреди боя
  sync() {
    return { time: this.time, f0: this.players.map((p) => p.f0), heat: this.heat, run: this.run, phase: this.phase, node: this.node, grid: Array.from(this.grid).join(''), hp: Array.from(this.hp, (v) => Math.round(v)), point: this.point, nests: this.nests, path: this.path, cart: this.cart, prog: this.prog, fightT: this.fightT, marks: this.marks, ball: this.ball, haz: this.haz, tally: this.tally,
      en: this.enemies.map((e) => ({ id: e.id, k: e.k, x: r2(e.x), y: r2(e.y), hp: e.max, hpNow: Math.round(e.hp), aff: e.aff, born: e.born })), pl: this.players.map((p) => ({ b: p.b, tank: p.tank, name: p.name, perks: p.perks })),
      you: { hp: ['map', 'zones', 'go'].includes(this.phase) ? this.ally.hp : 0, tk: this.ally.tk, b: this.ally.b, scrap: this.ally.scrap, xl: this.ally.xl, kills: this.ally.kills, dmg: this.ally.dmg, downs: this.ally.downs, lives: this.ally.lives, tank: this.ally.tank }, rdy: this.players.map((p) => p.rdy), result: this.result };
  }
  applySync(d) {
    this.reset(); Object.assign(this, { heat: d.heat, run: d.run, phase: d.phase, node: d.node, point: d.point, nests: d.nests, path: d.path, cart: d.cart, prog: d.prog, marks: d.marks || [], ball: d.ball, haz: d.haz || '', tally: d.tally || 0, fightT: d.fightT || 0, result: d.result });
    this.grid = Uint8Array.from(d.grid, Number); this.hp = Float32Array.from(d.hp); this.gridV++;
    for (const e of d.en) this.addEnemy(e);
    const h = this.ally; Object.assign(h, { b: d.pl[0].b, tank: d.pl[0].tank, name: d.pl[0].name, perks: d.pl[0].perks }); this.recalc(h);
    if (d.run) { const p = this.my; d.run.t0 += this.time - d.time; Object.assign(p, d.you); this.recalc(p); p.hp = d.you.hp > 0 ? min(d.you.hp, p.st.maxHp) : p.st.maxHp * 0.6; this.players.forEach((q, i) => (q.f0 = d.f0?.[i] || {})); p.state = 'ok'; p.inv = 3; p.x = 5; p.y = HH / 2; }
    this.ui('phase', this.phase);
  }
}

Object.assign(World.prototype, FX, FOES, GOALS);

// ---------- арена: зеркальная раскладка из штампов ----------
const turn2 = (e, a, dt) => { e.t += clamp(adiff(a, e.t), -5 * dt, 5 * dt); };
export function genArena(n) {
  for (let s = 0; ; s++) { const a = tryArena(rng(n.seed + s * 7919), n); if (a || s > 30) return a || tryArena(rng(1), { obj: n.obj, mut: null, seed: 1 }, true); }
}
function tryArena(r, n, force) {
  const g = new Uint8Array(W * H), hp = new Float32Array(W * H);
  const put = (x, y, v) => { for (const [a, b] of [[x, y], [W - 1 - x, H - 1 - y]]) if (a >= 1 && b >= 1 && a < W - 1 && b < H - 1) g[b * W + a] = v; };
  const line = (x, y, dx, dy, l, v) => { for (let i = 0; i < l; i++) put(x + dx * i, y + dy * i, typeof v === 'function' ? v(i) : v); };
  // характер раскладки: обычная, коридоры, комнаты, острова, шахматка
  const boss = n.obj === 'boss' || n.obj === 'ball' || n.obj === 'race', style = boss ? 0 : r.int(5), cnt = boss ? 5 : style === 1 || style === 2 ? 5 + r.int(3) : style === 4 ? 4 : 11 + r.int(4);
  if (style === 1) for (let x = 6 + r.int(2); x < W / 2 + 1; x += 4 + r.int(2)) { const g0 = 2 + r.int(H - 7); for (let y = 1; y < H - 1; y++) if (y < g0 || y > g0 + 3) put(x, y, r() < 0.6 ? STEEL : BRICK); }
  if (style === 2) for (const [cx, cy] of [[9, 4], [9, H - 7], [15, 9]]) { const w = 5, h = 4; line(cx, cy, 1, 0, w, STEEL); line(cx, cy + h, 1, 0, w, (i) => (i === 2 ? 0 : BRICK)); line(cx, cy, 0, 1, h, (i) => (i === 2 ? 0 : STEEL)); line(cx + w - 1, cy, 0, 1, h + 1, (i) => (i === 1 ? 0 : BRICK)); }
  if (style === 3) for (let k = 0; k < 4; k++) { const x = 4 + r.int(10), y = 2 + r.int(H - 7), R = 2 + r.int(2); for (let j = 0; j <= R; j++) for (let i = 0; i <= R; i++) if (r() < 0.86) put(x + i, y + j, DITCH); }
  if (style === 4) for (let y = 2; y < H - 2; y += 3) for (let x = 4 + (y % 2) * 2; x < W / 2 + 1; x += 4) put(x, y, r() < 0.5 ? STEEL : r() < 0.8 ? BRICK : BARREL);
  for (let k = 0; k < cnt; k++) {
    const x = 2 + r.int(W / 2 - 2), y = 2 + r.int(H - 4), t = boss ? r.pick(['b2', 'b2', 'h', 'fuel']) : r.pick(['h', 'v', 'L', 'plus', 'b2', 'nest', 'pond', 'fuel', 'dots', 'h', 'v', 'mix']);
    if (t === 'h') line(x, y, 1, 0, 3 + r.int(3), r() < 0.55 ? BRICK : STEEL);
    if (t === 'v') line(x, y, 0, 1, 3 + r.int(3), r() < 0.55 ? BRICK : STEEL);
    if (t === 'L') { line(x, y, 1, 0, 4, STEEL); line(x, y, 0, 1, 3, BRICK); }
    if (t === 'plus') { line(x - 1, y, 1, 0, 3, BRICK); line(x, y - 1, 0, 1, 3, BRICK); put(x, y, STEEL); }
    if (t === 'b2') { line(x, y, 1, 0, 2, STEEL); line(x, y + 1, 1, 0, 2, STEEL); }
    if (t === 'nest') { line(x, y, 1, 0, 4, (i) => (i % 3 ? BRICK : STEEL)); put(x, y + 1, BRICK); put(x + 3, y + 1, BRICK); put(x + 1, y + 1, BARREL); }
    if (t === 'pond') for (let j = 0; j < 2 + r.int(2); j++) line(x, y + j, 1, 0, 3 + r.int(2), DITCH);
    if (t === 'fuel') { put(x, y, BARREL); put(x + 1, y, BARREL); if (r() < 0.6) put(x, y + 1, BARREL); }
    if (t === 'dots') for (let j = 0; j < 5; j++) put(x + r.int(5), y + r.int(4), BRICK);
    if (t === 'mix') line(x, y, 1, 0, 5, (i) => (i === 2 ? BARREL : i % 2 ? STEEL : BRICK));
  }
  if (n.mut === 'fuel') for (let k = 0; k < 14; k++) put(1 + r.int(W - 2), 1 + r.int(H - 2), BARREL);
  const clear = (cx, cy, R) => { for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (hypot((i + 0.5) * T - cx, (j + 0.5) * T - cy) < R) g[j * W + i] = 0; };
  clear(5, HH / 2, 6.5); if (boss) clear(WW - 12, HH / 2, 7);
  let point = null, nests = [], path = null; const { marks, ball } = goalSpots(n, r); for (const m of marks) clear(m.x, m.y, m.cl || 2.6); if (n.obj === 'convoy') clear(WW - 4, HH / 2, 4);
  if (n.obj === 'capture') { point = { x: WW / 2 + (r() - 0.3) * 14, y: HH / 2 + (r() - 0.5) * 12, r: 6 }; clear(point.x, point.y, 5); }
  if (n.obj === 'nests') { nests = [{ x: WW - 7, y: 7 }, { x: WW - 7, y: HH - 7 }, { x: WW / 2 + 5 + r() * 6, y: HH / 2 + (r() - 0.5) * 8 }]; for (const q of nests) clear(q.x, q.y, 3.6); }
  // всё, куда не доехать, засыпаем бетоном
  const seen = new Uint8Array(W * H), q = [floor(H / 2) * W + 2]; seen[q[0]] = 1; let c = 1;
  for (let h = 0; h < q.length; h++) { const x = q[h] % W, y = floor(q[h] / W); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + dx, b = y + dy, i = b * W + a; if (a < 0 || b < 0 || a >= W || b >= H || seen[i] || g[i] === STEEL || g[i] === DITCH) continue; seen[i] = 1; c++; q.push(i); } }
  const need = [...nests, ...marks, point, n.obj === 'convoy' ? { x: WW - 4, y: HH / 2 } : null, boss ? { x: WW - 12, y: HH / 2 } : null].filter(Boolean);
  if (!force && (c < W * H * 0.62 || need.some((p) => !seen[floor(p.y / T) * W + floor(p.x / T)]))) return null;
  for (let i = 0; i < W * H; i++) { if (g[i] !== DITCH && !seen[i]) g[i] = STEEL; hp[i] = TILE_HP[g[i]]; }
  if (n.obj === 'convoy') { // путь грузовика от старта до ворот, кирпич он сносит
    const D = new Float32Array(W * H).fill(1e9), S = floor(H / 2) * W + 3, E = floor(H / 2) * W + W - 2, Q = [E]; D[E] = 0;
    for (let h = 0; h < Q.length && h < 20000; h++) { const i = Q[h]; for (const o of [1, -1, W, -W]) { const k = i + o, x = i % W; if (k < 0 || k >= W * H || (o === 1 && x === W - 1) || (o === -1 && !x) || g[k] === STEEL || g[k] === DITCH) continue; const c = D[i] + (g[k] ? 3 : 1); if (c < D[k]) { D[k] = c; Q.push(k); } } }
    path = []; for (let i = S, s = 0; s < 400; s++) { path.push([((i % W) + 0.5) * T, (floor(i / W) + 0.5) * T]); if (i === E) break; let b = i; for (const o of [1, -1, W, -W]) if (D[i + o] < D[b] && abs((i % W) - ((i + o) % W)) < 2) b = i + o; if (b === i) break; i = b; }
    if (path.length < 10 && !force) return null;
  }
  return { grid: g, hp, point, nests, path, marks, ball };
}
