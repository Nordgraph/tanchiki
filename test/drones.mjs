// Дроны: вызов всегда уводит снаряжение на перезарядку, картинка ровная. node test/drones.mjs
import './seed.mjs'; import { World } from '../src/sim.js'; import { GADS } from '../src/data.js';
const id = Object.keys(GADS).find((k) => GADS[k].n === 'Пара дронов'); let bad = 0;
const mk = (b) => { const w = new World({ me: 0 }); w.startRange('t34', {}); w.my.b = { ...b, [id]: 1 }; w.recalc(w.my); w.my.gadN = w.my.st.gads; return w; }, idle = { mx: 0, my: 0, ax: 40, ay: 22 };
for (const [n, b] of [['просто', {}], ['запасной магазин', { r_mag: 1 }]]) {
  const w = mk(b), p = w.my, log = []; let prev = p.gadN; for (let t = 0; t < 70; t += 1 / 60) { const inp = { ...idle, gad: Math.abs(t % 1) < 1 / 60 }, a = p.gadN; w.update(1 / 60, inp); if (p.gadN < a) log.push(`${t.toFixed(0)}с заряд ${a}->${p.gadN} кд ${p.gadCd.toFixed(0)} дронов ${p.tdr.length}`); }
  console.log(n, 'зарядов', p.st.gads, '|', log.join(' | '));
}
