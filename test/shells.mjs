// Снаряды крупно: каждый танк стреляет на полигоне. node test/shells.mjs танк,танк...
import { chromium } from 'playwright-core'; import path from 'node:path';
const out = path.join(import.meta.dirname, 'shots'), list = (process.argv[2] || 't34,shilka,kv2,tiger,scout,dragon,teapot,pumpkin,duck,ufo,katyusha,sheridan').split(','), name = process.argv[3] || 'sh';
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); p.on('pageerror', (e) => console.log('ОШИБКА', e.stack.slice(0, 300))); await p.goto('http://localhost:5190/'); await p.waitForTimeout(1500);
for (const [i, k] of list.entries()) { if (!i) { await p.click('#tk'); } if (await p.$('#rb')) { await p.click('#rb'); await p.waitForTimeout(200); }
  await p.evaluate((k) => { const c = game.constructor; for (const t of document.querySelectorAll('.tabs [data-v]')) { t.click(); const q = document.querySelector(`.tanks [data-v=${k}]`); if (q) { q.click(); break; } } }, k); await p.click('#try'); await p.waitForTimeout(700); await p.mouse.move(900, 330); await p.mouse.down(); await p.waitForTimeout(list.length > 6 ? 900 : 700);
  for (let j = 0; j < 40; j++) { if (await p.evaluate(() => { const w = game.world, l = w.bullets.filter((q) => q.mine && Math.hypot(q.x - w.my.x, q.y - w.my.y) > 2.5 && Math.hypot(q.x - w.my.x, q.y - w.my.y) < 9); return l.length > 0; })) break; await p.waitForTimeout(16); }
  const c = await p.evaluate(() => { const w = game.world, q = game.view.scr(w.my.x, w.my.y, 1); return q.slice(0, 2); }); await p.screenshot({ path: path.join(out, `${name}-${k}.jpg`), type: 'jpeg', quality: 92, clip: { x: Math.max(0, Math.min(1280 - 420, c[0] - 70)), y: Math.max(0, Math.min(720 - 236, c[1] - 130)), width: 420, height: 236 } }); await p.mouse.up(); }
await b.close();
