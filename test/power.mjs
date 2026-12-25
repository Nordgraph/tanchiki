// Сила сборок: игрок собирает одну школу, как настоящий, и выходит на босса зоны 1, 2 и 4. Сколько секунд живёт босс и сколько прочности теряет игрок.
// node test/power.mjs [сборок на школу] [зона 0..3] [school|all]
import './seed.mjs';
import { bot } from '../src/bot.js'; import { World } from '../src/sim.js';
import { TANKS, UPS, RELICS, GADS, FAM, PERKS, rollCards, rollRelic, rollGads, famCount } from '../src/data.js';
const N = +process.argv[2] || 6, only = process.argv[4], zones = process.argv[3] ? [+process.argv[3]] : [0, 3], TOP = process.env.TOP; const keys = Object.keys(TANKS).filter((k) => !process.env.TANK || k === process.env.TANK), perks = process.env.PERKS === '0' ? {} : Object.fromEntries(Object.keys(PERKS).map((k) => [k, Math.min(2, PERKS[k].max)]));
const rows = [];
for (const z of zones) for (const f of Object.keys(FAM).filter((k) => !only || k === only)) for (let g = 0; g < N; g++) {
  const w = new World({ me: 0, coop: false, send() {} }); w.players[0].active = true; w.players[1].active = false; const p = w.my; p.tank = keys[Math.floor(Math.random() * keys.length)]; p.perks = perks; w.recalc(p); w.startRun(0, 500 + g * 13 + z * 7);
  w.run.zone = z; w.run.layer = 3; const parts = Math.round((z * 5 + 4) * 1.35) + 2, rel = 1 + z * 2; // деталь за бой, плюс лавка и события
  for (let i = 0; i < parts; i++) { const l = rollCards(p.b, 3, { luck: 2, min: i % 5 === 4 ? 1 : 0 }); l.sort((a, b) => (UPS[b].f === f) * 3 + UPS[b].r - (UPS[a].f === f) * 3 - UPS[a].r); w.give(l[0]); } for (let i = 0; i < rel; i++) w.give(rollRelic(p.b, false)); w.give(rollGads(p.b, 1)[0]);
  const m = { t: 'boss', obj: 'boss', seed: 5 + g, to: [] }; w.run.map = [[], [], [], [], [m]]; w.run.layer = 4; w.startFight(m); const S = {}; let t = 0, lost = 0, hp = p.hp = p.st.maxHp, live = 0, mx = 0, deaths = 0;
  while (t < 120 && w.phase === 'fight') { w.update(1 / 60, bot(w, S, 0.8)); t += 1 / 60; if (p.hp < hp) lost += hp - p.hp; if (p.state !== 'ok') { deaths++; p.state = 'ok'; p.hp = p.st.maxHp; p.inv = 1; } hp = p.hp; mx = Math.max(mx, w.bullets.filter((b) => b.own === 0).length); }
  rows.push({ z, f, t: w.phase === 'fight' ? 999 : t - 2, mx, lost: lost / p.st.maxHp, deaths, tank: p.tank, b: p.b, max: p.st.maxHp });
}
const med = (l) => [...l].sort((a, b) => a - b)[l.length >> 1];
for (const z of zones) { console.log('зона', z + 1); for (const f of Object.keys(FAM)) { const l = rows.filter((r) => r.z === z && r.f === f); if (!l.length) continue; console.log(' ', FAM[f].n.padEnd(11), 'босс живёт, с: половина', med(l.map((r) => r.t)).toFixed(0).padStart(3), 'быстрее всех', Math.min(...l.map((r) => r.t)).toFixed(0).padStart(3), 'дольше всех', Math.max(...l.map((r) => r.t)).toFixed(0).padStart(3), ' снарядов до', Math.max(...l.map((r) => r.mx)), ' смертей', (l.reduce((a, r) => a + r.deaths, 0) / l.length).toFixed(1)); } const a = rows.filter((r) => r.z === z).map((r) => r.t); console.log('  всего: половина', med(a).toFixed(0), 'быстрее 8 с:', a.filter((t) => t < 8).length, 'из', a.length); }
if (TOP) for (const r of rows.sort((a, b) => a.t - b.t).slice(0, +TOP)) console.log(r.z + 1, r.t.toFixed(1) + 'с', r.tank, Object.entries(r.b).map(([k, n]) => ((UPS[k] || RELICS[k] || GADS[k])?.n || k) + (n > 1 ? '×' + n : '')).join(', '));
