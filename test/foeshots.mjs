// Вражеские снаряды крупно, комп. node test/foeshots.mjs
import { chromium } from 'playwright-core'; import path from 'node:path';
const out = path.join(import.meta.dirname, 'shots'), b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); p.on('pageerror', (e) => console.log('ОШИБКА', e.stack.slice(0, 300))); await p.goto('http://localhost:5190/'); await p.waitForTimeout(1500); await p.click('#solo'); await p.waitForSelector('.node.can');
await p.evaluate(() => { const w = game.world; w.run.zone = 1; w.run.layer = 3; const m = { t: 'boss', obj: 'boss', seed: 5, to: [] }; w.run.layer = 4; w.run.map[4] = [m]; w.startFight(m); w.ui('phase', 'fight'); w.my.b = { rockets: 2, gun0: 2, twin: 1 }; w.recalc(w.my); w.my.st.maxHp = w.my.hp = 9999; });
await p.mouse.move(1000, 300); await p.mouse.down(); for (let i = 0; i < 3; i++) { await p.waitForTimeout(i ? 1800 : 6500); await p.screenshot({ path: path.join(out, `fs-${i}.jpg`), type: 'jpeg', quality: 90 }); } await b.close();
