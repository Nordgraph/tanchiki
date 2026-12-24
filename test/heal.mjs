// Потерянные сообщения: друг сам догоняет хозяина. И подарочный код. node test/heal.mjs [url]
import { chromium } from 'playwright-core';
const url = process.argv[2] || 'http://localhost:5190/'; let bad = 0;
const ok = (c, n, x = '') => { console.log(c ? 'ок ' : 'НЕТ', n, x); if (!c) bad++; };
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const mk = async (n, q = '') => { const p = await (await b.newContext({ viewport: { width: 960, height: 540 } })).newPage(); p.on('pageerror', (e) => ok(false, 'ошибка ' + n, e.stack.slice(0, 300))); await p.goto(url + q); await p.waitForSelector('#rm'); return p; };
const pair = async (q) => { const A = await mk('хозяин', q), B = await mk('друг', q); await A.click('#rm'); await A.click('#mk'); await A.uncheck('#pub'); await B.goto('about:blank'); await B.goto(await A.evaluate(() => game.link())); await B.click('#join'); await A.waitForSelector('#go:not([disabled])', { timeout: 25000 }); return [A, B]; };
const lose = (A, ts) => A.evaluate((ts) => { const n = game.net, f = n.raw.bind(n); n.raw = (m, l) => (ts.includes(m[0]) ? undefined : f(m, l)); window.back = () => { n.raw = f; }; }, ts);
const st = (p) => p.evaluate(() => [game.world.phase, game.world.run?.seed, game.world.run?.layer].join()), same = async (A, B) => { for (let i = 0; i < 24; i++) { await B.waitForTimeout(500); if (await st(A) === await st(B)) return ((i + 1) / 2) + ' с'; } return ''; };
const duo = async (name, q) => {
  const [A, B] = await pair(q); let calls = 0; await lose(A, ['run']); await A.click('#go'); await A.waitForSelector('.node.can'); let r = await same(A, B); ok(r, name + ': пропал старт, друг догнал', r); await A.evaluate(() => window.back());
  await B.waitForSelector('.node.can'); await B.evaluate(() => { const n = game.net, f = n.send.bind(n); window.h = 0; n.send = (t, d, l) => { if (t === 'hello') window.h++; f(t, d, l); }; });
  await lose(A, ['phase']); await A.click('.node.can'); await B.click('.node.can'); await A.waitForFunction(() => game.world.phase === 'fight', null, { timeout: 9000 }); r = await same(A, B); ok(r, name + ': пропало начало боя, друг в бою', r); await A.evaluate(() => window.back());
  await A.evaluate(() => { game.god = setInterval(() => { for (const p of game.world.players) p.hp = p.st.maxHp; }, 50); }); await B.evaluate(() => { window.h = 0; }); await B.waitForTimeout(7000); calls = await B.evaluate(() => window.h); ok(calls === 0, name + ': без потерь ничего лишнего не просит');
};
const gift = async () => {
  const p = await mk('подарок'), use = async (c) => { await p.fill('#cod', c); await p.click('#cin'); await p.waitForTimeout(150); if (!(await p.isVisible('#cod'))) await p.click('.mv summary'); return p.evaluate(() => game.save.tokens); };
  await p.click('#hang'); await p.click('.mv summary'); const t0 = await p.evaluate(() => game.save.tokens);
  ok(await use(' танк-30-9001 ') === t0 + 30, 'код даёт 30 жетонов'); ok(await use('ТАНК-30-9001') === t0 + 30, 'второй раз не даёт'); ok(await use('ТАНК-300-9002') === t0 + 30, 'кривой код не проходит');
  await p.click('#cl'); await p.click('#opt'); await p.fill('#pc', 'ТАНК-05-9004'); await p.click('#pcb'); ok(await p.evaluate(() => game.save.tokens) === t0 + 35, 'поле «Промокод» в настройках'); await p.fill('#pc', 'танк-05-9004'); await p.keyboard.press('Enter'); ok(/уже забран/.test(await p.innerText('#toasts')) && await p.evaluate(() => game.save.tokens) === t0 + 35, 'повтор: сказали прямо'); await p.screenshot({ path: 'test/shots/hl-промокод.jpg', type: 'jpeg' }); await p.evaluate(() => { game.save.tokens -= 5; game.gift(0, '9005'); });
  await p.reload(); await p.waitForSelector('#hang'); ok(await p.evaluate(() => game.save.tokens === 30 && game.save.got.includes('9001')), 'после обновления страницы всё на месте');
  // второе устройство того же аккаунта: облако со старым счётом не съедает подарок и не удваивает его
  ok(await p.evaluate(() => { game.merge({ o: game.save.open, t: 0, p: {}, g: [] }); return game.save.tokens; }) === 30, 'старое облако подарок не съело'); ok(await p.evaluate(() => { game.merge({ o: game.save.open, t: 30, p: {}, g: ['9001'] }); return game.save.tokens; }) === 30, 'и не удвоило');
};
await Promise.all([duo('напрямую', ''), duo('через брокер', '?relay'), gift()].map((q) => q.catch((e) => ok(false, 'упало', e.message.slice(0, 300))))); console.log(bad ? 'ПРОБЛЕМ: ' + bad : 'всё работает'); await b.close();
