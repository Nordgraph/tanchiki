// Боты проходят забеги без браузера: проверка логики, обмена хост-гость и баланса.
// node test/bots.mjs [забегов] [solo|coop|mate] (mate: игрок и бот-напарник из игры) [жара] [навык 0..1]
import './seed.mjs';
import { bot, setSkill } from '../src/bot.js';
import { World } from '../src/sim.js'; import { Buddy } from '../src/buddy.js';
import { rollGads, ZONES, rollCards, rollRelic, TANKS, UPS, famCount } from '../src/data.js';
const N = +process.argv[2] || 6, mate = process.argv[3] === 'mate', coop = !mate && process.argv[3] !== 'solo', heat = +process.argv[4] || 0, skill = +(process.argv[5] ?? 0.7);
const LAG = 0.06, dt = 1 / 60;
const agg = {}; setSkill(skill);
const best = (b, l) => l.map((id) => [UPS[id].r * 0.8 + (famCount(b)[UPS[id].f] || 0) * 0.6 + Math.random(), id]).sort((a, c) => c[0] - a[0])[0][1]; // берёт редкое и своё
function shopAndGo(w, S) { // экраны между боями
  const p = w.my; if (S.done === w.phase + w.run.path.length + w.run.zone) return; S.done = w.phase + w.run.path.length + w.run.zone;
  if (w.phase === 'map' || w.phase === 'zones') return w.vote(w.options()[Math.floor(Math.random() * w.options().length)]);
  if (w.phase === 'loot') { const t = w.node.t; w.give(best(p.b, rollCards(p.b, 3, { coop, min: t === 'boss' ? 1 : 0 }))); if (t !== 'fight') w.give(rollRelic(p.b, coop)); if (w.run.fights === 1 || Math.random() < 0.15) w.give(rollGads(p.b, 1)[0]); while (p.scrap > 45) { p.scrap -= 45; w.give(rollCards(p.b, 1, { coop })[0]); } if (p.hp < p.st.maxHp * 0.6 && p.scrap > 20) { p.scrap -= 20; w.heal(p, p.st.maxHp * 0.35); } }
  if (w.phase === 'rest') w.heal(p, p.st.maxHp * 0.5);
  if (w.phase === 'event') w.give(rollCards(p.b, 1, { coop })[0]);
  w.ready();
}
let wins = 0; const t0 = Date.now();
for (let g = 0; g < N; g++) {
  let M = null; const Q = [[], []]; let now = 0, bytes = 0; const mk = (me) => new World({ me, coop, send: (t, d) => { if (mate) return M?.recv(t, d); if (!coop) return; const s = JSON.stringify([t, d]); bytes += s.length; Q[1 - me].push([now + LAG, s]); } });
  const A = mk(0), B = coop ? mk(1) : null, ws = coop ? [A, B] : [A]; const keys = Object.keys(TANKS);
  ws.forEach((w, i) => { w.players.forEach((p) => (p.active = coop || p.i === 0)); w.my.tank = keys[process.env.TANK ? (g * 2 + i + +process.env.TANK) % keys.length : Math.floor(Math.random() * keys.length)]; w.recalc(w.my); w.sendBuild(); }); if (mate) M = new Buddy(A);
  const S = [{}, {}]; A.startRun(heat, 1000 + g + (+process.env.SEED || 0)); let last = '', t1 = 0, snap = 0;
  const log = [];
  while (now < 2100 && A.phase !== 'over') {
    now += dt; if (coop) for (const i of [0, 1]) { while (Q[i].length && Q[i][0][0] <= now) { const [t, d] = JSON.parse(Q[i].shift()[1]); if (t === 'p') ws[i].unpack(d, 1 - i); else if (t === 'e') ws[i].unpackEnemies(d); else ws[i].on(t, d, 1 - i); } }
    ws.forEach((w, i) => { let inp = { mx: 0, my: 0, ax: 0, ay: 0 }; if (w.phase === 'fight') inp = bot(w, S[i]); else if (w.phase !== 'clear' && w.phase !== 'go' && w.run) shopAndGo(w, S[i]); w.update(dt, inp); for (const k of ['x', 'y', 'hp', 'scrap']) if (!Number.isFinite(w.my[k])) throw new Error('NaN ' + k + ' ' + w.phase); }); M?.tick(dt);
    if (coop && (snap += dt) > 1 / 25) { snap = 0; ws.forEach((w) => w.send('p', w.pack())); if (A.phase === 'fight') A.send('e', A.packEnemies()); }
    if (A.phase !== last) { if (last === 'fight') { const k = A.run.zone + '.' + A.run.layer + ' ' + (A.node.t === 'boss' ? ZONES[A.run.zi].n + ' ' : '') + (A.node.t === 'fight' ? A.node.obj : A.node.t); (agg[k] ||= []).push([now - t1, A.phase === 'over' ? 1 : 0]); log.push(k + ' ' + (now - t1).toFixed(0) + 'с'); } if (A.phase === 'fight') t1 = now; last = A.phase; }
  }
  if (coop) while (Q[1].length) { const [t, d] = JSON.parse(Q[1].shift()[1]); if (t === 'p') B.unpack(d, 0); else if (t === 'e') B.unpackEnemies(d); else B.on(t, d, 0); } // дочитать то, что было в пути
  if (coop) { let k = 0; for (const e of A.enemies) if (!B.enemy(e.id)) k++; if (k > 3) console.log('  рассинхрон врагов', k); }
  if (!A.result) { console.log('  застряли:', A.enemies.map((e) => [e.k, e.x.toFixed(1), e.y.toFixed(1), 'v' + Math.hypot(e.vx, e.vy).toFixed(1), 'hp' + Math.round(e.hp), 'inv' + e.inv, 'born' + e.born, 'кл' + A.tileAt(e.x, e.y), A.flow[A.idx(e.x, e.y)] > 1e8 ? 'НЕ ДОЕХАТЬ' : 'доехать можно'].join(' ')), 'волна', A.waveN, A.waves.length, 'игроки', A.players.map((p) => [p.tank, p.state, p.x.toFixed(1), p.y.toFixed(1), Object.keys(p.b).join('+')].join(' '))); for (let j = 0; j < 22; j++) console.log('  ' + Array.from(A.grid.slice(j * 32, j * 32 + 32)).map((g, i) => A.enemies.some((e) => A.idx(e.x, e.y) === j * 32 + i) ? 'E' : A.actives().some((q) => A.idx(q.x, q.y) === j * 32 + i) ? 'P' : '.#bo~'[g]).join('')); }
  if (A.result?.win) wins++;
  console.log(`${g + 1}. ${ws.map((w) => w.my.tank).join('+')} ${A.result ? (A.result.win ? 'ПОБЕДА' : 'проиграли') : 'ЗАВИС ' + A.phase + ' ' + A.node?.obj} зона ${A.run.zone + 1}.${A.run.layer} за ${(now / 60).toFixed(1)} мин, ${(bytes / 1024 / now).toFixed(1)} КБ/с, фраги ${ws.map((w) => w.my.kills)}, урон ${A.players.map((p) => Math.round(p.dmg))}, падений ${A.players.map((p) => p.downs)}`);
  if (process.argv[6]) console.log('   ' + log.join(' | '));
}
console.log(`побед ${wins}/${N}, ${((Date.now() - t0) / 1000).toFixed(0)} с`);
for (const k of Object.keys(agg).sort()) { const a = agg[k]; console.log(k.padEnd(24), 'боёв', String(a.length).padEnd(3), 'сек', (a.filter((x) => !x[1]).reduce((s, x) => s + x[0], 0) / (a.filter((x) => !x[1]).length || 1)).toFixed(0).padEnd(4), 'поражений', a.reduce((s, x) => s + x[1], 0)); }
