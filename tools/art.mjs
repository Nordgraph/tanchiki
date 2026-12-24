// Картинки для интерфейса из самих моделей игры: танки, боссы, зоны -> web/img. node tools/art.mjs [t] [b] [z]
// Запускать, когда добавил или перерисовал танк, босса или зону. Для зон нужен dev-сервер (node build.mjs --serve).
import { build } from 'esbuild';
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { ZONES } from '../src/data.js';

const root = path.join(import.meta.dirname, '..'), out = path.join(root, 'web/img'), a = process.argv.slice(2), want = (k) => !a.length || a.includes(k);
for (const d of ['t', 'u', 'b', 'z']) fs.mkdirSync(path.join(out, d), { recursive: true });
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
const save = (f, s) => fs.writeFileSync(path.join(out, f), Buffer.from(s, 'base64'));

if (want('t') || want('b')) {
  const js = (await build({ entryPoints: [path.join(root, 'tools/art.entry.js')], bundle: true, write: false, format: 'iife', target: 'es2022' })).outputFiles[0].text;
  const p = await b.newPage(); p.on('pageerror', (e) => console.log('ОШИБКА', e.message)); await p.setContent('<body></body>'); await p.addScriptTag({ content: js });
  const k = await p.evaluate(() => window.keys);
  // t: оранжевые (свой цвет хозяина), u: бирюзовые (напарник), turret: оторванная башня для логотипа
  if (want('t')) { for (const q of k.t) { save(`t/${q}.webp`, await p.evaluate((q) => shot(q, '#ff7a2f', 320, 220), q)); save(`u/${q}.webp`, await p.evaluate((q) => shot(q, '#19c3b2', 320, 220), q)); } save('turret.webp', await p.evaluate(() => shot('t34', '#ff7a2f', 420, 260, 0.62, 0.42, true))); }
  if (want('b')) for (const q of k.b) save(`b/${q.slice(4)}.webp`, await p.evaluate((q) => shot('e_' + q, '', 300, 220), q));
  console.log('танков', k.t.length, 'боссов', k.b.length);
}

if (want('z')) {
  const n = Object.keys(ZONES).length;
  const work = async (from) => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); p.on('pageerror', (e) => console.log('ОШИБКА', e.message));
    await p.goto('http://localhost:5190/'); await p.waitForFunction(() => window.game?.view);
    await p.evaluate(() => { game.setMate(false); game.solo(); }); await p.addStyleTag({ content: '#hud,#toasts,#screen,#ov,#load{display:none!important}' });
    for (let z = from; z < n; z += 4) {
      await p.evaluate((z) => { const w = game.world; w._o ||= w.update; w.update = w._o; w.run.zi = z; w.run.fights = 3; w.run.layer = 1; w.node = { t: 'fight', obj: 'clear', seed: 11 + z, to: [] }; w.setPhase('fight'); w.haz = ''; }, z);
      await p.waitForTimeout(500);
      save(`z/${z}.webp`, await p.evaluate(() => {
        const v = game.view, f = v.frame, m = game.world.my, C = v.cam; v.zoom = 1; m.x = 22; m.y = 15; f.call(v, game.world, 0.016, { ax: 30, ay: 15, mx: -99, my: -99 });
        v.pt.forEach((t) => t && (t.root.visible = false)); v.under.forEach((t) => (t.visible = false)); C.position.set(24, 15, 40); C.lookAt(24, 0, 12); C.fov = 38; C.updateProjectionMatrix(); v.scene.fog = null; v.comp.render();
        const c = document.createElement('canvas'); c.width = 960; c.height = 540; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(v.r.domElement, 0, 0, 960, 540); C.fov = 40; C.updateProjectionMatrix(); return c.toDataURL('image/webp', 0.74).split(',')[1];
      }));
    }
  };
  await Promise.all([0, 1, 2, 3].map(work)); console.log('зон', n);
}
await b.close();
