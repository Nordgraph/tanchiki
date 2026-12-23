// Снимки зон, заданий и опасностей. node test/scenes.mjs zones 7 14 | goals | haz
import { chromium } from 'playwright-core'; import path from 'node:path';
const [, , what = 'zones', from = 0, to = 34] = process.argv, out = path.join(import.meta.dirname, 'shots');
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage({ viewport: { width: 960, height: 540 } }); let err = 0;
p.on('pageerror', (e) => { if (err++ < 4) console.log('ОШИБКА', e.stack.slice(0, 400)); }); p.on('console', (m) => { if (m.type() === 'error' && err++ < 4) console.log('КОНСОЛЬ', m.text().slice(0, 300)); });
await p.goto('http://localhost:5190/'); await p.waitForTimeout(600); await p.click('#solo');
const list = what === 'zones' ? [...Array(to - from + 1)].map((_, i) => ({ z: +from + i, o: 'clear' })) : what === 'boss' ? [...Array(to - from + 1)].map((_, i) => ({ z: +from + i, o: 'boss' })) : what === 'goals' ? ['hunt', 'carrier', 'crates', 'race', 'relay', 'tally', 'trucks', 'bombs', 'defend', 'ball'].map((o, i) => ({ z: 7 + i * 2, o })) : ['meteor', 'bolt', 'geyser', 'gas', 'train', 'lane', 'belt', 'hole', 'slick', 'wind', 'mines'].map((h, i) => ({ z: [7, 9, 25, 27, 15, 13, 14, 34, 32, 11, 8][i], o: 'clear', h }));
for (const q of list) {
  await p.evaluate((q) => { const w = game.world; w.run.zi = q.z; w.run.layer = 1; w.run.zone = 1; w.run.fights = 5; w.node = { t: q.o === 'boss' ? 'boss' : 'fight', obj: q.o, seed: q.z * 7 + 3, w: 1, to: [] }; w.my.b = { armor0: 1 }; w.startFight(w.node); w.ui('phase', 'fight'); if (q.h) w.haz = q.h; w.my.hp = w.my.st.maxHp = 9999; const c = w.marks[0] || w.ball || { x: 32, y: 24 }; w.my.x = c.x - 5; w.my.y = c.y + 2; w.fixPos = 1; }, q);
  await p.waitForTimeout(q.h ? 6500 : 4200); await p.screenshot({ path: path.join(out, `s-${what}-${q.h || (what === 'goals' ? q.o : q.z)}.jpg`), type: 'jpeg', quality: 80 });
}
console.log('ошибок', err); await b.close();
