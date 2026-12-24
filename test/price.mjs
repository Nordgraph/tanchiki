// Цена танка видна и на плитке, и на кнопке, когда он выбран. node test/price.mjs [url]
import { chromium } from 'playwright-core'; import path from 'node:path';
const out = path.join(import.meta.dirname, 'shots'), url = process.argv[2] || 'http://localhost:5190/'; let bad = 0;
const ok = (c, n, x = '') => { console.log(c ? 'ок ' : 'НЕТ', n, x); if (!c) bad++; };
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const lum = (c) => c.match(/[\d.]+/g).slice(0, 3).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
for (const [n, o] of [['комп', { viewport: { width: 1280, height: 720 } }], ['тел', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }]]) {
  const p = await (await b.newContext(o)).newPage(); p.on('pageerror', (e) => ok(false, 'ошибка', e.message)); await p.goto(url); await p.waitForTimeout(1800); await p.evaluate(() => { game.save.tokens = 30; game.save.xp = 900; game.go('tanks'); });
  for (const i of [0, 6]) {
    await p.locator('.tanks button.lock').nth(i).click(); await p.waitForTimeout(400); const cost = await p.innerText('.tanks [aria-pressed=true] small'), buy = (await p.innerText('#buy')).replace(/\s+/g, ' ');
    const [fg, bg] = await p.evaluate(() => { const c = getComputedStyle(document.querySelector('.tanks [aria-pressed=true] small')); return [c.color, c.backgroundColor]; });
    ok(Math.abs(lum(fg) - lum(bg)) > 120, n + ': цена на плитке читается', cost + ', ' + fg + ' на ' + bg); ok(buy.includes(cost.trim()), n + ': цена на кнопке', buy); await p.screenshot({ path: path.join(out, `pr-${n}${i}.jpg`), type: 'jpeg' });
  }
}
console.log(bad ? 'ПРОБЛЕМ: ' + bad : 'всё работает'); await b.close();
