// Комнаты: создал, друг увидел в списке и зашёл без ссылки, скрытая не видна, выгнать, перезаход. node test/rooms.mjs [url]
import { chromium } from 'playwright-core'; import path from 'node:path';
const out = path.join(import.meta.dirname, 'shots'), url = process.argv[2] || 'http://localhost:5190/'; let bad = 0;
const ok = (c, n, x = '') => { console.log(c ? 'ок ' : 'НЕТ', n, x); if (!c) bad++; };
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const N = 'К' + Math.random().toString(36).slice(2, 8);
const mk = async (n, o = {}) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, ...o })).newPage(); p.on('pageerror', (e) => ok(false, 'ошибка ' + n, e.stack.slice(0, 300))); await p.goto(url); await p.waitForSelector('#rm'); return p; };
const shot = (p, n) => p.screenshot({ path: path.join(out, `rm-${n}.jpg`), type: 'jpeg' });
const row = (p) => p.locator('.rm', { hasText: N });
const seen = (p, t = 12000) => row(p).waitFor({ timeout: t }).then(() => true, () => false), gone = (p, t = 12000) => row(p).waitFor({ state: 'detached', timeout: t }).then(() => true, () => false);
try {
  const [A, B, C] = await Promise.all([mk('хозяин'), mk('друг'), mk('телефон', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })]);
  await B.click('#rm'); await C.tap('#rm'); await B.waitForTimeout(2500); await shot(B, 'пусто');
  await A.fill('#nm', N); await A.click('#rm'); await A.click('#mk'); await A.waitForSelector('#pub');
  const t = Date.now(); ok(await seen(B), 'друг видит комнату', ((Date.now() - t) / 1000).toFixed(1) + ' с'); ok(await seen(C), 'и телефон видит'); await shot(A, 'жду'); await shot(B, 'список'); await shot(C, 'список-тел');
  await A.uncheck('#pub'); ok(await gone(B, 5000), 'скрыл: из списка пропала'); await A.check('#pub'); ok(await seen(B), 'открыл: вернулась');
  await A.evaluate(() => Object.defineProperty(document, 'hidden', { get: () => true })); await B.waitForTimeout(10500); ok(await row(B).count() === 1, 'через 10 секунд комната всё ещё на месте');
  await row(B).click(); await A.waitForSelector('#go:not([disabled])', { timeout: 25000 }); ok(true, 'друг зашёл без ссылки'); await A.waitForTimeout(400); await shot(A, 'вдвоём');
  ok(await gone(C, 5000), 'занятая комната из списка ушла');
  await B.reload(); await B.waitForSelector('#join', { timeout: 9000 }); await B.click('#join'); await A.waitForFunction(() => game.net.up && game.world.ally.active, null, { timeout: 25000 }); ok(true, 'обновил страницу и вернулся');
  const c0 = await A.evaluate(() => game.code); await A.waitForSelector('#kick'); await A.click('#kick'); await B.waitForSelector('#rm', { timeout: 9000 }); ok(true, 'выгнали: вернулся в меню');
  await A.waitForSelector('#pub'); ok(c0 !== await A.evaluate(() => game.code) && !(await B.evaluate(() => location.hash)), 'код комнаты новый'); ok(await seen(C), 'комната снова в списке');
  await row(C).tap(); await A.waitForSelector('#go:not([disabled])', { timeout: 25000 }); await A.click('#go'); await C.waitForSelector('.node.can', { timeout: 9000 }); ok(true, 'с телефона зашёл, забег начался');
  await B.click('#rm'); await B.waitForTimeout(3500); ok(await row(B).count() === 0, 'идущий забег в списке не висит');
  await B.keyboard.press('Escape'); ok(await B.isVisible('#rm') && await B.evaluate(() => !game.rooms), 'Esc возвращает в меню и отключает список');
  await B.fill('#nm', '<b>x'); await B.click('#rm'); await B.click('#mk'); const D = await mk('чужой'); await D.click('#rm'); await D.waitForFunction(() => [...document.querySelectorAll('.rm b')].some((e) => e.textContent === '<b>x'), null, { timeout: 12000 }).then(() => ok(true, 'странное имя показано как текст'), () => ok(false, 'странное имя сломало список'));
  await B.close({ runBeforeUnload: false });
} catch (e) { ok(false, 'упало', e.message.slice(0, 400)); }
console.log(bad ? 'ПРОБЛЕМ: ' + bad : 'всё работает'); await b.close();
