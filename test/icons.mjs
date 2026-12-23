// Проверка иконок в контенте: чего нет в game-icons, к тому предлагает похожие
import fs from 'node:fs'; const all = Object.keys(JSON.parse(fs.readFileSync('node_modules/@iconify-json/game-icons/icons.json')).icons), S = new Set(all);
const like = (q) => { const w = q.replace('?', '').split('-'); return all.map((n) => [w.reduce((s, x) => s + (n.split('-').includes(x) ? 3 : n.includes(x) ? 1.5 : x.length > 3 && n.includes(x.slice(0, 4)) ? 0.7 : 0), 0) - n.length / 60, n]).filter((x) => x[0] > 0.2).sort((a, b) => b[0] - a[0]).slice(0, 7).map((x) => x[1]).join(' '); };
export const check = (l) => { for (const [who, i] of l) if (!S.has(i)) console.log(who, '·', i, '→', like(i)); };
if (process.argv[2]) for (const q of process.argv.slice(2)) console.log(q, S.has(q) ? 'есть' : '→ ' + like(q));
