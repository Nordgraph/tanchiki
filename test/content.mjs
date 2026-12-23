// Проверка контента: всё разбирается, иконки есть, условия выполнимы. node test/content.mjs
import * as D from '../src/data.js'; import { check } from './icons.mjs';
const n = (o) => Object.keys(o).length, foes = Object.values(D.EN).filter((e) => !e.boss).length;
console.log(`танки ${n(D.TANKS)}, детали ${n(D.UPS)}, реликвии ${n(D.RELICS)}, снаряжение ${n(D.GADS)}, проклятия ${n(D.CURSES)}, ангар ${n(D.PERKS)}, враги ${foes}, боссы ${n(D.EN) - foes}, элита ${n(D.AFFIX)}, зоны ${D.ZONES.length}, задания ${n(D.OBJ)}, условия ${n(D.MUTS)}, события ${D.EVENTS.length}`);
for (const [k, o] of Object.entries({ UPS: D.UPS, RELICS: D.RELICS, GADS: D.GADS, CURSES: D.CURSES, PERKS: D.PERKS })) { check(Object.values(o).map((x) => [x.n, x.i])); const names = new Map(); for (const [id, x] of Object.entries(o)) { if (names.has(x.n)) console.log('повтор имени', k, x.n); names.set(x.n, id); if (!x.d || /undefined|NaN/.test(x.d)) console.log('плохой текст', id, x.d); } }
check(D.ZONES.map((z) => [z.n, z.i])); for (const k in D.TANKS) { const s = D.calcStats(k, {}); for (const q in s) if (!Number.isFinite(s[q])) console.log('NaN', k, q); }
for (const a of D.ACTS) if (a.length < 2) console.log('мало зон в акте', a); console.log('акты', D.ACTS.map((a) => a.length).join(' '));
for (const k in D.EN) for (const q in D.EN[k]) if (Number.isNaN(D.EN[k][q])) console.log('NaN', k, q);
const all = { ...D.UPS }; let ok = 0; for (let i = 0; i < 300; i++) { const b = {}; for (let j = 0; j < 25; j++) { const c = D.rollCards(b, 3, { luck: 1 })[0]; b[c] = (b[c] || 0) + 1; } const m = Math.max(...Object.values(D.famCount(b))); ok += m >= 6; } console.log('школу до 6 собирает случайный игрок в', Math.round(ok / 3) + '% сборок из 25');
