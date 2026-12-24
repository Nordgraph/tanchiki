// Каждое задание, условие, зона с боссом по одному бою: не падает, не виснет, проходится. node test/all.mjs [goals|muts|zones|aff] [solo|coop]
import './seed.mjs'; import { World } from '../src/sim.js'; import { OBJ, MUTS, ZONES, EN, AFFIX, rollCards, ACTS } from '../src/data.js'; import { bot, setSkill } from '../src/bot.js';
const what = process.argv[2] || 'goals', coop = process.argv[3] === 'coop', dt = 1 / 60; setSkill(0.75); let bad = 0;
function fight(node, zone, layer, zi, o = {}) {
  const Q = [[], []]; const mk = (me) => new World({ me, coop, send: (t, d) => coop && Q[1 - me].push(JSON.stringify([t, d])) }); const A = mk(0), ws = coop ? [A, mk(1)] : [A], S = [{}, {}];
  const pump = () => { if (coop) for (const i of [0, 1]) while (Q[i].length) { const [t, d] = JSON.parse(Q[i].shift()); if (t === 'p') ws[i].unpack(d, 1 - i); else if (t === 'e') ws[i].unpackEnemies(d); else ws[i].on(t, d, 1 - i); } };
  ws.forEach((w, i) => { w.players.forEach((p) => (p.active = coop || !p.i)); w.my.tank = ['t72', 'panther'][i]; w.recalc(w.my); w.sendBuild(); }); pump(); A.startRun(0, 77); pump();
  for (const w of ws) { Object.assign(w.run, { zone, zi, layer: layer - 1, idx: 0, fights: 3 }); w.run.map[layer] = [JSON.parse(JSON.stringify(node))]; for (let k = 0; k < zone * 6 + layer + 1; k++) w.give(rollCards(w.my.b, 1, { coop, min: k % 4 ? 0 : 1 })[0]); } pump(); A.emit('phase', { ph: 'node', idx: 0 }); pump(); if (o.after) o.after(A);
  let t = 0, sn = 0; while (t < (o.max || 260) && A.phase === 'fight') { t += dt; ws.forEach((w, i) => { if (o.god) w.my.hp = w.my.st.maxHp; w.update(dt, w.phase === 'fight' ? bot(w, S[i]) : { mx: 0, my: 0, ax: 0, ay: 0 }); if (!Number.isFinite(w.my.x + w.my.hp + w.my.scrap)) throw new Error('NaN'); }); if (coop && (sn += dt) > 0.05) { sn = 0; ws.forEach((w) => w.send('p', w.pack())); A.send('e', A.packEnemies()); } pump(); }
  return { r: A.phase === 'clear' ? 'победа' : A.phase === 'over' ? 'поражение' : 'НЕ ДОШЁЛ', t, A, k: A.my.kills, d: A.my.downs };
}
const show = (n, q) => { if (q.r === 'НЕ ДОШЁЛ') bad++; console.log(n.padEnd(30), q.r, q.t.toFixed(0) + ' с', 'фраги', q.k, 'падений', q.d, q.r === 'НЕ ДОШЁЛ' ? JSON.stringify([q.A.node.obj, Math.round(q.A.prog), q.A.marks, q.A.ball, q.A.enemies.length]).slice(0, 300) : ''); };
if (what === 'goals') for (const obj in OBJ) if (obj !== 'boss') show(OBJ[obj].n, fight({ t: 'fight', obj, seed: 12345, to: [] }, 0, 2, 0));
if (what === 'muts') for (const mut in MUTS) show(MUTS[mut].n, fight({ t: 'fight', obj: 'clear', seed: 555, mut, to: [] }, 0, 3, 3));
if (what === 'zones') { const from = +process.argv[4] || 0, to = +process.argv[5] || 99; ZONES.forEach((z, zi) => { if (zi < from || zi >= to) return; show(z.n + ', бой', fight({ t: 'fight', obj: 'clear', seed: 550, to: [] }, z.act, 2, zi)); show('  ' + EN['boss' + zi].n, fight({ t: 'boss', obj: 'boss', seed: 77, to: [] }, z.act, 4, zi, { max: 330 })); }); }
if (what === 'aff') for (const a in AFFIX) show(AFFIX[a], fight({ t: 'elite', obj: 'clear', seed: 9, to: [] }, 1, 1, 7, { after: (A) => { A.affix = () => a; } }));
console.log(bad ? 'ПРОБЛЕМ: ' + bad : 'всё проходится');
