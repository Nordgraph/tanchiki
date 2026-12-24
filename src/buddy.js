// Бот-напарник для игры в одиночку: второй «игрок» живёт в той же вкладке и говорит с миром теми же сообщениями, что и кент по сети.
import { World } from './sim.js';
import { bot, path } from './bot.js';
import { TANKS, UPS, rollCards, rollRelic, rollGads } from './data.js';
const rnd = (l) => l[Math.floor(Math.random() * l.length)], NAMES = ['Жорик', 'Михалыч', 'Гайка', 'Болт', 'Степаныч', 'Шплинт'];
const SKILL = 0.45; // точность и увороты, у проверочных ботов 0.7

export class Buddy {
  constructor(host) {
    this.host = host; this.q = []; this.back = []; this.S = {}; this.sp = this.se = 0; host.coop = host.withBot = true;
    this.w = new World({ me: 1, coop: true, send: (t, d) => this.back.push(JSON.stringify([t, d])) }); this.w.withBot = true;
    const a = host.ally; Object.assign(a, { active: true, name: rnd(NAMES), tank: rnd(Object.keys(TANKS)) }); host.recalc(a);
    const me = this.w.my; this.w.ally.active = true; Object.assign(me, { name: a.name, tank: a.tank }); this.w.recalc(me); host.sendBuild();
  }
  recv(t, d) { this.q.push(JSON.stringify([t, d])); }
  // старое сохранение без напарника: собираем боту похожую сборку
  static mate(me) { const b = {}; for (let n = Object.entries(me.b).reduce((s, [k, v]) => s + (UPS[k] ? v : 0), 0); n > 0; n--) { const [c] = rollCards(b, 1, { coop: true }); if (c) b[c] = (b[c] || 0) + 1; } return { b, scrap: 0, kills: 0, dmg: 0, tk: 0, downs: 0, saves: 0, lives: 2, xl: 0, rerolls: 0, tank: rnd(Object.keys(TANKS)), name: rnd(NAMES), perks: {} }; }
  drive(dt) {
    const w = this.w, p = w.my, a = w.ally, i = bot(w, this.S, SKILL); i.fire &&= w.time % 3 < 2.1; i.ability &&= w.time % 9 < 4;
    if (a.state === 'ok' && Math.hypot(a.x - p.x, a.y - p.y) > 15) { const f = path(w, p, a); i.mx += f[0] * 1.6; i.my += f[1] * 1.6; } return i; // далеко не уезжает
  }
  // между боями: берёт случайную деталь, голосует как ты
  chores(dt) {
    const w = this.w, p = w.my, S = this.S, k = w.phase + w.run.zone + '.' + w.run.path.length; if (S.k !== k) { S.k = k; S.wait = 0.8 + Math.random(); S.done = false; }
    if (S.done || (S.wait -= dt) > 0) return; if (w.phase === 'map' || w.phase === 'zones') { if (w.ally.vote >= 0) { S.done = true; w.vote(w.ally.vote); } return; }
    S.done = true; const card = () => { const c = rnd(rollCards(p.b, 3, { coop: true })); if (c) w.give(c); };
    if (w.phase === 'loot') { card(); if (w.node.t !== 'fight') { const r = rollRelic(p.b, true); if (r) w.give(r); } if (w.run.fights === 1) { const g = rollGads(p.b, 1)[0]; if (g) w.give(g); } }
    if (w.phase === 'event') card(); if (w.phase === 'rest') w.heal(p, p.st.maxHp * 0.5);
    while (p.scrap >= 60) { p.scrap -= 60; card(); } w.ready();
  }
  tick(dt) {
    const w = this.w, h = this.host, put = (to, q, from) => { for (const s of q.splice(0)) { const [t, d] = JSON.parse(s); if (t === 'sync') { to.ally.active = true; to.applySync(d); } else if (t !== 'heat') to.on(t, d, from); } };
    put(w, this.q, 0); if (!w.run) return;
    if (w.phase !== 'fight' && w.phase !== 'clear' && w.phase !== 'go' && w.phase !== 'over') this.chores(dt);
    w.update(Math.min(dt, 0.3), w.phase === 'fight' ? this.drive(dt) : { mx: 0, my: 0, ax: w.my.x + 5, ay: w.my.y }); put(h, this.back, 1);
    if ((this.sp += dt) > 0.033) { this.sp = 0; w.unpack(JSON.parse(JSON.stringify(h.pack())), 0); h.unpack(JSON.parse(JSON.stringify(w.pack())), 1); }
    if (h.phase === 'fight' && w.phase === 'fight' && (this.se += dt) > 0.05) { this.se = 0; w.unpackEnemies(JSON.parse(JSON.stringify(h.packEnemies()))); }
  }
}
