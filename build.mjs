// Сборка в docs/ (её раздаёт GitHub Pages). node build.mjs [--serve]
import { build } from 'esbuild'; import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
const root = import.meta.dirname, out = path.join(root, 'docs');
const d = await import(pathToFileURL(path.join(root, 'src/data.js')).href), all = JSON.parse(fs.readFileSync(path.join(root, 'node_modules/@iconify-json/game-icons/icons.json'))).icons, ic = {};
for (const o of [d.UPS, d.RELICS, d.CURSES, d.PERKS, d.NODES]) for (const k in o) ic[o[k].i] = all[o[k].i].body;
for (const k of ['gears', 'ping-pong-bat', 'speaker', 'medal', 'rolling-dices', 'wrench', 'token', 'fire-dash', 'armoured-shell', 'turret', 'missile-swarm', 'dome', 'base-dome', 'rocket-thruster', 'checked-shield']) if (all[k]) ic[k] = all[k].body;
fs.writeFileSync(path.join(root, 'src/icons.gen.js'), '// собрано build.mjs из game-icons.net (CC BY 3.0)\nexport default ' + JSON.stringify(ic) + ';\n');
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
const js = (await build({ entryPoints: [path.join(root, 'src/main.js')], bundle: true, minify: true, format: 'esm', target: 'es2022', write: false, legalComments: 'none' })).outputFiles[0].contents, css = fs.readFileSync(path.join(root, 'web/style.css'));
fs.writeFileSync(path.join(out, 'game.js'), js); fs.writeFileSync(path.join(out, 'style.css'), css);
const v = crypto.createHash('md5').update(js).update(css).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(root, 'web/index.html'), 'utf8').replaceAll('{{v}}', v)); fs.copyFileSync(path.join(root, 'web/icon.svg'), path.join(out, 'icon.svg')); fs.writeFileSync(path.join(out, '.nojekyll'), '');
const f = [['@fontsource/dela-gothic-one/files/dela-gothic-one-', '-400-normal.woff2', 'dela-'], ['@fontsource-variable/golos-text/files/golos-text-', '-wght-normal.woff2', 'golos-']]; for (const [a, b, c] of f) for (const s of ['cyrillic', 'latin']) fs.copyFileSync(path.join(root, 'node_modules', a + s + b), path.join(out, 'fonts', c + s + '.woff2'));
console.log('готово', (js.length / 1024).toFixed(0) + ' КБ', v);
if (process.argv.includes('--serve')) { const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }; http.createServer((q, r) => { const p = path.join(out, path.normalize(new URL(q.url, 'http://x').pathname).replace(/^[\\/]$/, 'index.html')); if (!p.startsWith(out) || !fs.existsSync(p)) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': mime[path.extname(p)] || 'text/plain', 'cache-control': 'no-store' }).end(fs.readFileSync(p)); }).listen(5190, '127.0.0.1', () => console.log('http://localhost:5190')); }
