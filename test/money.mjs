// Скупщик и снаряжение приходят обоим, деньги видны, полный экран. node test/money.mjs [url]
import { chromium } from 'playwright-core'; import path from 'node:path';
const out = path.join(import.meta.dirname, 'shots'), url = process.argv[2] || 'http://localhost:5190/'; let bad = 0;
const ok = (c, n, x = '') => { console.log(c ? 'ок ' : 'НЕТ', n, x); if (!c) bad++; };
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const mk = async (n, o = {}) => { const p = await (await b.newContext({ viewport: { width: 1414, height: 875 }, ...o })).newPage(); p.on('pageerror', (e) => ok(false, 'ошибка ' + n, e.stack.slice(0, 300))); await p.goto(url); await p.waitForSelector('#rm'); return p; };
const shot = (p, n) => p.screenshot({ path: path.join(out, `mn-${n}.jpg`), type: 'jpeg' });
const duo = async () => {
  const A = await mk('хозяин'), B = await mk('друг', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  await A.click('#rm'); await A.click('#mk'); await B.goto('about:blank'); await B.goto(await A.inputValue('#ln')); await B.click('#join'); await A.waitForSelector('#go:not([disabled])', { timeout: 25000 }); await A.click('#go'); await A.waitForSelector('.node.can'); await B.waitForSelector('.node.can');
  // 60 разных точек: предложения у обоих должны совпасть
  const roll = (p) => p.evaluate(() => { const w = game.world, r = []; w.run.fights = 5; for (let s = 1; s <= 60; s++) { w.node = { t: 'fight', obj: 'clear', seed: s * 7919131 }; w.phase = 'loot'; game.S = null; w.ui('phase', 'loot'); r.push([game.S.buyer ?? '-', !!game.S.gads].join()); } return r; });
  const [a, c] = [await roll(A), await roll(B)], n = a.filter((x) => x[0] !== '-').length, g = a.filter((x) => x.endsWith('true')).length;
  ok(JSON.stringify(a) === JSON.stringify(c), 'скупщик и снаряжение у обоих одинаково'); ok(n >= 8 && n <= 30 && g >= 4 && g <= 22, 'и не слишком часто', `скупщик ${n} из 60, снаряжение ${g} из 60`); ok(new Set(a.map((x) => x[0])).size > 3, 'скупщики разные');
  const s = a.findIndex((x) => x[0] !== '-' && x.endsWith('false')) + 1;
  for (const [p, m] of [[A, 'комп'], [B, 'тел']]) {
    await p.evaluate((s) => { const w = game.world; w.my.b = { gun0: 2, barrel: 1, ice1: 1 }; w.recalc(w.my); w.my.scrap = 137; w.my.hp = 60; w.fightT = 79; w.node = { t: 'fight', obj: 'clear', seed: s * 7919131 }; w.ui('phase', 'loot'); }, s); await p.waitForTimeout(400); await shot(p, 'деталь-' + m);
    ok(await p.isVisible('#sl') && await p.innerText('.ttl .wal') === '137', m + ': скупщик на месте, деньги у заголовка');
    ok(await p.evaluate(() => [...document.querySelectorAll('.wal,.acts .btn,.card')].every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1; })), m + ': ничего не вылезло вбок');
    await p.click('#sl'); await p.click('.sell'); ok(+(await p.innerText('.ttl .wal')) > 137, m + ': продал, денег прибавилось', await p.innerText('.ttl .wal')); await shot(p, 'скупщик-' + m);
  }
};
const solo = async () => {
  const p = await mk('один', { viewport: { width: 1280, height: 720 } }), full = () => p.evaluate(() => !!document.fullscreenElement); await p.waitForTimeout(1500); await shot(p, 'меню');
  await p.click('.tb .fs'); await p.waitForTimeout(500); ok(await full(), 'кнопка в меню разворачивает'); ok(await p.evaluate(() => game.save.full), 'и запоминает');
  await p.click('#solo'); await p.waitForSelector('.node.can'); ok(await full(), 'забег идёт в полном экране'); await p.waitForTimeout(400); await shot(p, 'карта');
  await p.click('.node.can'); await p.waitForFunction(() => game.world.phase === 'fight', null, { timeout: 9000 }); await p.evaluate(() => { game.world.my.scrap = 245; }); await p.waitForTimeout(600); await shot(p, 'бой');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(await p.isVisible('#modal .fs') && /Свернуть/.test(await p.innerText('#modal .fs')), 'в паузе есть «Свернуть в окно»'); await shot(p, 'пауза'); await p.click('#modal .fs'); await p.waitForTimeout(500);
  ok(!(await full()) && !(await p.evaluate(() => game.save.full)) && /весь экран/.test(await p.innerText('#modal .fs')), 'свернулось, больше само не лезет');
  await p.click('#modal .fs'); await p.waitForTimeout(400); await p.reload(); await p.waitForSelector('#solo'); await p.click('#solo'); await p.waitForTimeout(600); ok(await full(), 'после обновления страницы разворачивается со стартом забега');
};
await Promise.all([duo(), solo()].map((q) => q.catch((e) => ok(false, 'упало', e.message.slice(0, 400))))); console.log(bad ? 'ПРОБЛЕМ: ' + bad : 'всё работает'); await b.close();
